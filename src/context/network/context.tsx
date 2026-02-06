import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import NetInfo, { NetInfoState } from "@react-native-community/netinfo";

interface NetworkContextData {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  /**
   * Indica se o app está efetivamente online
   * (conectado E internet acessível)
   */
  isOnline: boolean;
  /**
   * Força uma verificação de rede
   */
  checkConnection: () => Promise<void>;
}

const NetworkContext = createContext<NetworkContextData | undefined>(undefined);

export function NetworkProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(true);
  const [isInternetReachable, setIsInternetReachable] = useState<boolean | null>(true);

  const checkConnection = useCallback(async () => {
    const state = await NetInfo.fetch();
    setIsConnected(state.isConnected ?? false);
    setIsInternetReachable(state.isInternetReachable);
  }, []);

  useEffect(() => {
    // Verifica conexão inicial
    checkConnection();

    // Subscribe para mudanças de rede
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setIsConnected(state.isConnected ?? false);
      setIsInternetReachable(state.isInternetReachable);
    });

    return () => {
      unsubscribe();
    };
  }, [checkConnection]);

  // Considera online se está conectado E a internet está acessível (ou se ainda não verificou)
  const isOnline = isConnected && (isInternetReachable === true || isInternetReachable === null);

  return (
    <NetworkContext.Provider
      value={{
        isConnected,
        isInternetReachable,
        isOnline,
        checkConnection,
      }}
    >
      {children}
    </NetworkContext.Provider>
  );
}

export function useNetwork() {
  const context = useContext(NetworkContext);

  if (context === undefined) {
    throw new Error("useNetwork must be used within a NetworkProvider");
  }

  return context;
}
