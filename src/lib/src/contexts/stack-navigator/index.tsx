import React, { createContext, useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View, ActivityIndicator, StyleSheet } from "react-native";

import { useAuth } from "../auth";
import { useFonts } from "../../hooks";
import { useAtenaContext } from "../atena";
import { useZeti } from "../zetti-provider";
import { SignInScreen, SignUpScreen, AuthLoadingScreen } from "../../screens";

const Stack = createNativeStackNavigator();

export type StackScreen<
  RouteName extends string = string,
  ParamList extends Record<string, any> = Record<string, any>,
  CustomProps = {},
> = {
  name: RouteName;
  component: React.ComponentType<
    NativeStackScreenProps<ParamList, RouteName> & CustomProps
  >;
} & CustomProps;

export type StackNavigatorZetiProps<
  ParamList extends Record<string, any> = Record<string, any>,
> = {
  initialRouteName: string;
  signInOnAppStart?: boolean;
  screens: StackScreen<string, ParamList>[];
};

type StackNavigatorZetiContextProps = StackNavigatorZetiProps & {
  isAppReady: boolean;
  isLoading: boolean;
};

const StackNavigatorZetiContext = createContext<StackNavigatorZetiContextProps | null>(null);

export function useStackNavigatorZeti() {
  const context = useContext(StackNavigatorZetiContext);

  if (!context) {
    throw new Error("useStackNavigatorZeti must be used within StackNavigatorZeti");
  }

  return context;
}

function LoadingScreen() {
  return (
    <View style={loadingStyles.container}>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
}

export function StackNavigatorZeti(props: StackNavigatorZetiProps) {
  const atena = useAtenaContext();
  const { user, loading } = useAuth();
  const { fonts, stacks } = useZeti();
  const fontsProvider = useFonts({ fonts });

  const isAppReady = fontsProvider.isReady && !atena.isFetching;
  const isLoading = loading || !isAppReady;

  const signInOnAppStart =
    typeof props?.signInOnAppStart !== "undefined"
      ? props.signInOnAppStart
      : !!stacks?.signInOnAppStart;

  const contextValue: StackNavigatorZetiContextProps = {
    ...props,
    isAppReady,
    isLoading,
  };

  if (isLoading) {
    return (
      <StackNavigatorZetiContext.Provider value={contextValue}>
        <LoadingScreen />
      </StackNavigatorZetiContext.Provider>
    );
  }

  const initialRouteName = signInOnAppStart
    ? user
      ? props.initialRouteName
      : "signIn"
    : props.initialRouteName;

  return (
    <StackNavigatorZetiContext.Provider value={contextValue}>
      <Stack.Navigator
        initialRouteName={initialRouteName}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="signIn" component={SignInScreen} />
        <Stack.Screen name="signUp" component={SignUpScreen} />

        {props.screens.map((screen) => (
          <Stack.Screen
            key={screen.name}
            name={screen.name}
            component={screen.component}
          />
        ))}
      </Stack.Navigator>
    </StackNavigatorZetiContext.Provider>
  );
}

const loadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1E1D1B",
  },
});
