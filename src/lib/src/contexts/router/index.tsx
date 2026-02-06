import { 
  useNavigation, 
  useRoute,
  StackActions, 
  CommonActions, 
  NavigationProp,
  RouteProp,
  ParamListBase 
} from '@react-navigation/native';

// 1. Atualizamos a interface para aceitar o nome da Rota atual (RouteName)
export type Router<
  T extends ParamListBase, 
  RouteName extends keyof T = keyof T
> = {
  back: () => void;
  canGoBack: () => boolean;
  push: <Target extends keyof T>(href: Target, params?: T[Target]) => void;
  navigate: <Target extends keyof T>(href: Target, params?: T[Target]) => void;
  replace: <Target extends keyof T>(href: Target, params?: T[Target]) => void;
  setParams: (params: Partial<T[RouteName]>) => void;
  reload: () => void;
  prefetch: (name: string) => void;
  currentRouteName: () => string;
  /**
   * Reseta a stack de navegação para uma única rota (limpa todo o histórico)
   * Útil após login para evitar que o usuário volte para tela de login
   */
  reset: <Target extends keyof T>(href: Target, params?: T[Target]) => void;
  /**
   * Reseta a stack de navegação com múltiplas rotas
   * Permite definir qual rota será a "voltar" e qual será a atual
   * Ex: resetWithHistory(["home", "cart"]) - ao clicar voltar, vai para home
   */
  resetWithHistory: <Target extends keyof T>(routes: Array<{ name: Target; params?: T[Target] }>) => void;
  
  // 2. Adicionamos a propriedade params tipada
  params: T[RouteName]; 
};

function normalizeRouteName(route: string): string {
  if (!route) return "index";
  const normalized = route.replace(/^\//, "").trim();
  return normalized === "" ? "index" : normalized;
}

// 3. O Hook agora aceita dois genéricos: A lista completa (T) e a rota atual (Current)
export function useRouter<
  T extends ParamListBase = ParamListBase,
  Current extends keyof T = keyof T
>(): Router<T, Current> {
  const navigation = useNavigation<NavigationProp<any>>();
  const route = useRoute<RouteProp<T, Current>>(); // Tipamos o useRoute

  return {
    back: () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    },

    canGoBack: () => navigation.canGoBack(),

    push: (href, params) => {
      const name = normalizeRouteName(href as string);
      navigation.dispatch(StackActions.push(name, params));
    },

    navigate: (href, params) => {
      const name = normalizeRouteName(href as string);
      navigation.navigate(name, params);
    },

    replace: (href, params) => {
      const name = normalizeRouteName(href as string);
      navigation.dispatch(StackActions.replace(name, params));
    },

    setParams: (params) => {
      navigation.setParams(params);
    },

    reload: () => {
      const state = navigation.getState();
      const currentRoute = state.routes[state.index];
      
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: currentRoute.name, params: currentRoute.params }],
        })
      );
    },

    prefetch: () => {},

    currentRouteName: () => route.name,

    reset: (href, params) => {
      const name = normalizeRouteName(href as string);
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name, params }],
        })
      );
    },

    resetWithHistory: (routes) => {
      const normalizedRoutes = routes.map(r => ({
        name: normalizeRouteName(r.name as string),
        params: r.params,
      }));
      
      navigation.dispatch(
        CommonActions.reset({
          index: normalizedRoutes.length - 1, // Última rota é a atual
          routes: normalizedRoutes,
        })
      );
    },

    // 4. Retornamos os params
    // O 'as' é necessário para garantir ao TS que isso corresponde ao RouteName específico
    params: route.params as T[Current], 
  };
}

export function useCurrentRoute(): string {
  const route = useRoute<RouteProp<any>>();
  return route.name;
}