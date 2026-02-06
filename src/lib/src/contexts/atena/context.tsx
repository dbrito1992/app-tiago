import React, { createContext, useContext } from "react";

import { useQuery } from "@tanstack/react-query";

import { api } from "../../utils";
import { DynamicSection } from "./hook";

const atenaContext = createContext<{
  isFetching: boolean;
  sections: DynamicSection<any>[] | undefined;
}>({ sections: [], isFetching: true });

export function AtenaProvider({ children }: { children: React.ReactNode }) {

  const sections = useQuery({
    queryKey: ["sections"],
    queryFn: async () => {
      const response = await api({
        url: "section",
        method: "get",
        body: { page: "/" },
      });

      return response as DynamicSection<any>[]
    },
    gcTime: Infinity,
    staleTime: 0,
    retry: false, // Não bloquear se falhar
  });

  // Usar isPending em vez de isFetching para não bloquear em refetch
  const isLoading = sections.isPending && !sections.isError;

  return (
    <atenaContext.Provider
      value={{ isFetching: isLoading, sections: sections.data }}
    >
      {children}
    </atenaContext.Provider>
  );
}

export const useAtenaContext = () => useContext(atenaContext);
