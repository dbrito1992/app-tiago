import { createContext, useState, useEffect, useContext, useRef, useCallback, RefObject } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainerRef, CommonActions } from "@react-navigation/native";
import { useQueryClient } from "@tanstack/react-query";

import type {
  User,
  SignInParams,
  AuthCallback,
  AuthContextProps,
  AuthProviderProps,
} from "./types";

import { api } from "../../utils";
import { useZeti } from "../zetti-provider";
import { GoogleAuthConfig } from "../zetti-provider/types";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { StackNavigatorZetiProps } from "../stack-navigator";

const TOKEN_KEY = "@auth_token";

export async function getAuthorizationToken() {
  return AsyncStorage.getItem(TOKEN_KEY);
}

const AuthContext = createContext<AuthContextProps>({
  loading: true,
  signOut: async () => { },
  signIn: async (_) => ({ token: "" }),
  signInWithGoogle: async () => ({ token: "" }),
  signInWithApple: async () => ({ token: "" }),
  loadUser: async () => null,
  refreshToken: async () => { },
  user: null,
  authCallback: null,
  setAuthCallback: () => { },
  clearAuthCallback: () => { },
});

function useGoogleSignIn(config?: GoogleAuthConfig) {
  const configuredRef = useRef(false);

  useEffect(() => {
    if (!config?.enabled || configuredRef.current) return;

    (async () => {
      try {
        if (!GoogleSignin?.configure) {
          console.warn("[Auth] Google Sign In não disponível no runtime.");
          return;
        }

        GoogleSignin.configure({
          webClientId: config.webClientId,
          iosClientId: config.iosClientId,
          offlineAccess: config.offlineAccess ?? true,
          scopes: config.scopes ?? ["openid", "profile", "email"],
          profileImageSize: config.profileImageSize ?? 256,
        });

        configuredRef.current = true;
      } catch (error) {
        console.warn("[Auth] Google Sign In não disponível:", error);
      }
    })();
  }, [config]);

  async function signIn(): Promise<{ token: string; user?: any }> {
    if (!config?.enabled) {
      throw new Error("Google Sign In não está habilitado");
    }

    if (!GoogleSignin?.signIn) {
      throw new Error(
        "Google Sign In não está disponível. Verifique se @react-native-google-signin/google-signin está instalado e o app foi rebuildado."
      );
    }

    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const googleResponse = await GoogleSignin.signIn();
    const gUser = (googleResponse as any)?.data?.user;

    let { accessToken } = await GoogleSignin.getTokens();
    if (!accessToken) {
      await GoogleSignin.signInSilently().catch(() => null);
      accessToken = (await GoogleSignin.getTokens())?.accessToken;
    }

    if (!gUser?.email || !accessToken) {
      throw new Error("Falha ao obter e-mail/accessToken do Google.");
    }

    return { token: accessToken, user: gUser };
  }

  return { signIn, enabled: config?.enabled ?? false };
}

type AuthProviderInternalProps = AuthProviderProps & {
  stacks: StackNavigatorZetiProps;
  navigationRef: RefObject<NavigationContainerRef<any> | null>;
};

export function AuthProvider(props: AuthProviderInternalProps) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authCallback, setAuthCallbackState] = useState<AuthCallback | null>(null);

  const zeti = useZeti();
  const googleAuth = useGoogleSignIn(zeti?.auth?.providers?.google);
  const queryClient = useQueryClient();

  const signInOnAppStart = props.stacks.signInOnAppStart ?? false;

  const navigateToInitialRoute = useCallback(() => {
    if (props.navigationRef.current) {
      props.navigationRef.current.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: props.stacks.initialRouteName }],
        })
      );
    }
  }, [props.navigationRef, props.stacks.initialRouteName]);

  const navigateToSignIn = useCallback(() => {
    if (props.navigationRef.current) {
      props.navigationRef.current.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "signIn" }],
        })
      );
    }
  }, [props.navigationRef]);

  const setAuthCallback = useCallback((callback: AuthCallback | null) => {
    setAuthCallbackState(() => callback);
  }, []);

  const clearAuthCallback = useCallback(() => {
    setAuthCallbackState(null);
  }, []);


  async function signIn(payload: SignInParams) {
    await AsyncStorage.removeItem(TOKEN_KEY);

    console.log("[SIGN_IN]: start", payload);

    const { token } = await props.signIn(payload);

    await AsyncStorage.setItem(TOKEN_KEY, token);

    const loadedUser = await props.loadUser();

    if (loadedUser) {
      setUser(loadedUser as User);
    }

    if (authCallback) {
      try {
        await authCallback?.();
      } catch (error) {
        console.error("[Auth] Error executing auth callback:", error);
      } finally {
        clearAuthCallback();
      }
    } else {
      navigateToInitialRoute();
    }

    return { token };
  }

  async function signInWithGoogle() {
    if (!googleAuth.enabled) {
      console.warn("[Auth] Google Sign In não está habilitado");
      return { token: "" };
    }

    try {
      await AsyncStorage.removeItem(TOKEN_KEY);

      const { token: accessToken } = await googleAuth.signIn();

      const response = await api({
        url: "GoogleAuth/google",
        method: "post",
        body: { token: accessToken },
      });

      const jwtToken = response?.data?.token ?? response?.token ?? "";

      if (!jwtToken) {
        throw new Error("Backend não retornou token no Google login.");
      }

      await AsyncStorage.setItem(TOKEN_KEY, jwtToken);

      const loadedUser = await props.loadUser();

      if (loadedUser) {
        setUser(loadedUser as User);
      }

      if (authCallback) {
        try {
          await authCallback();
        } catch (error) {
          console.error("[Auth] Error executing auth callback:", error);
        } finally {
          clearAuthCallback();
        }
      } else {
        navigateToInitialRoute();
      }

      return { token: jwtToken };
    } catch (error) {
      console.error("[Auth] Erro no Google Sign In:", error);
      throw error;
    }
  }

  async function signInWithApple() {
    return { token: "" };
  }

  async function signOut() {
    await AsyncStorage.removeItem(TOKEN_KEY);

    if (googleAuth.enabled) {
      try {
        if (GoogleSignin?.signOut) {
          await GoogleSignin.signOut();
        }
      } catch { }
    }

    // Limpa todo o cache do useQuery
    queryClient.clear();

    setUser(null);

    // Se signInOnAppStart está habilitado, redireciona para signIn
    // Caso contrário, apenas remove o usuário e permanece na tela atual
    if (signInOnAppStart) {
      navigateToSignIn();
    }
  }

  async function refreshToken() {
    if (!props.refreshToken) {
      console.warn("[Auth] refreshToken não está configurado");
      return;
    }

    try {
      const { token } = await props.refreshToken();

      if (token) {
        await AsyncStorage.setItem(TOKEN_KEY, token);

        const loadedUser = await props.loadUser();
        if (loadedUser) {
          setUser(loadedUser as User);
        }
      }
    } catch (error) {
      console.error("[Auth] Erro ao fazer refresh token:", error);
      await AsyncStorage.removeItem(TOKEN_KEY);
      setUser(null);
    }
  }

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem(TOKEN_KEY);

        if (token) {

          if (props.refreshToken) {
            try {
              const { token: newToken } = await props.refreshToken();

              if (newToken) {
                await AsyncStorage.setItem(TOKEN_KEY, newToken);
              }

              const loadedUser = await props.loadUser();
              if (loadedUser) {
                setUser(loadedUser as User);
              }
            } catch (error) {
              console.error("[Auth] Erro ao revalidar token no startup:", error);

              await AsyncStorage.removeItem(TOKEN_KEY);
              setUser(null);
            }
          } else {

            const loadedUser = await props.loadUser();
            if (loadedUser) {
              setUser(loadedUser as User);
            }
          }
        }
      } catch {
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        signInWithGoogle,
        signInWithApple,
        signOut,
        refreshToken,
        loading,
        loadUser: async () => {
          const user = await props.loadUser();

          if (user) {
            setUser(user as any);
          }

          return user;
        },
        signUp: props.signUp,
        authCallback,
        setAuthCallback,
        clearAuthCallback,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuthAdmin() must be used within a AuthProvider");
  }
  return context;
}
