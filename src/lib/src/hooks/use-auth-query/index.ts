import { useQuery, UseQueryOptions, QueryKey } from "@tanstack/react-query";
import { useAuth } from "../../contexts/auth";

/**
 * Intervalo de retry quando offline ou sem dados (5 segundos)
 */
const RETRY_INTERVAL_MS = 5000;

/**
 * Número máximo de retries automáticos
 */
const MAX_RETRY_COUNT = 3;

type UseAuthQueryOptions<
  TQueryFnData = unknown,
  TError = Error,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey
> = Omit<UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>, "queryKey"> & {
  queryKey: TQueryKey;
  /**
   * Se true, não inclui o userId na queryKey (útil para queries públicas)
   * @default false
   */
  skipUserId?: boolean;
  /**
   * Se true, habilita retry automático a cada 5s quando falhar por erro de rede
   * @default true
   */
  networkRetry?: boolean;
};

/**
 * Verifica se um erro é de rede (network error)
 */
function isNetworkError(error: unknown): boolean {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    return (
      message.includes("network") ||
      message.includes("fetch") ||
      message.includes("failed to fetch") ||
      message.includes("network request failed") ||
      message.includes("timeout") ||
      message.includes("econnrefused") ||
      message.includes("enotfound") ||
      message.includes("no internet") ||
      message.includes("offline")
    );
  }
  return false;
}

/**
 * Hook wrapper do useQuery que automaticamente inclui o userId na queryKey
 * quando o usuário está logado.
 * 
 * Isso garante que:
 * 1. Queries são automaticamente invalidadas quando o usuário muda
 * 2. Cache é separado por usuário
 * 3. Não precisa adicionar userId manualmente em cada queryKey
 * 4. Retry automático a cada 5s em caso de erro de rede ou sem dados
 * 
 * @example
 * ```ts
 * // Antes (manual):
 * useQuery({ queryKey: ["my-orders", userId], ... })
 * 
 * // Depois (automático):
 * useAuthQuery({ queryKey: ["my-orders"], ... })
 * // queryKey final: ["my-orders", { userId: 123 }]
 * ```
 */
export function useAuthQuery<
  TQueryFnData = unknown,
  TError = Error,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey
>(options: UseAuthQueryOptions<TQueryFnData, TError, TData, TQueryKey>) {
  const { user } = useAuth();
  const userId = user?.id;

  const { 
    queryKey, 
    skipUserId = false, 
    networkRetry = true,
    retry: userRetry,
    retryDelay: userRetryDelay,
    ...restOptions 
  } = options;

  // Cria a queryKey final incluindo o userId se disponível
  const finalQueryKey = skipUserId || !userId
    ? queryKey
    : [...queryKey, { userId }] as unknown as TQueryKey;

  // Configuração de retry para erros de rede
  const retryConfig = networkRetry
    ? (failureCount: number, error: TError) => {
        // Se o usuário definiu retry customizado, respeita
        if (userRetry !== undefined) {
          if (typeof userRetry === "function") {
            return userRetry(failureCount, error);
          }
          if (typeof userRetry === "number") {
            return failureCount < userRetry;
          }
          return userRetry;
        }

        // Se é erro de rede, faz retry até MAX_RETRY_COUNT vezes
        if (isNetworkError(error)) {
          return failureCount < MAX_RETRY_COUNT;
        }

        // Para outros erros, não faz retry por padrão
        return false;
      }
    : userRetry;

  // Delay de retry: 5s para erros de rede
  const retryDelayConfig = networkRetry
    ? (failureCount: number, error: TError) => {
        // Se o usuário definiu retryDelay customizado, respeita
        if (userRetryDelay !== undefined) {
          if (typeof userRetryDelay === "function") {
            return userRetryDelay(failureCount, error);
          }
          return userRetryDelay;
        }

        // Para erros de rede, usa intervalo de 5s
        if (isNetworkError(error)) {
          return RETRY_INTERVAL_MS;
        }

        // Para outros erros, usa exponential backoff padrão
        return Math.min(1000 * 2 ** failureCount, 30000);
      }
    : userRetryDelay;

  return useQuery({
    ...restOptions,
    queryKey: finalQueryKey,
    retry: retryConfig,
    retryDelay: retryDelayConfig,
  });
}
