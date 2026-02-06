import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";


interface RefreshContextValue {
  isRefreshing: boolean;
  onRefresh: () => Promise<void>;
}


const RefreshContext = createContext<RefreshContextValue | null>(null);


interface RefreshProviderProps {
  children: React.ReactNode;
  excludeKeys?: string[];
}

export function RefreshProvider({ 
  children, 
  excludeKeys = ["user/me", "user-me"] 
}: RefreshProviderProps) {
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const shouldExcludeQuery = useCallback((queryKey: readonly unknown[]) => {
    const queryKeyArray = queryKey as unknown[];
    
    return excludeKeys.some((excludeKey) => {
      return queryKeyArray.some((key) => 
        typeof key === "string" && key.toLowerCase().includes(excludeKey.toLowerCase())
      );
    });
  }, [excludeKeys]);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);

    try {

      await queryClient.refetchQueries({
        predicate: (query) => {
          const hasActiveObservers = query.getObserversCount() > 0;
          
          const isExcluded = shouldExcludeQuery(query.queryKey);
          
          return hasActiveObservers && !isExcluded;
        },
      });

    } catch (error) {
      console.error("Erro ao fazer refresh:", error);
    } finally {
      setIsRefreshing(false);
    }
  }, [queryClient, shouldExcludeQuery]);

  const value = useMemo(() => ({
    isRefreshing,
    onRefresh,
  }), [isRefreshing, onRefresh]);

  return (
    <RefreshContext.Provider value={value}>
      {children}
    </RefreshContext.Provider>
  );
}


export function useRefresh() {
  const context = useContext(RefreshContext);
  
  if (!context) {
    return {
      isRefreshing: false,
      onRefresh: async () => {},
    };
  }

  return context;
}
