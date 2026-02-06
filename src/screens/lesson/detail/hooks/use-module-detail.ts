import { client } from "../../../../../src/client";
import { useAuthQuery } from "../../../../../src/lib";

export function useModuleDetail(moduleId?: number) {
  const {
    data: moduleData,
    isFetching: isLoadingModule,
    error: moduleError,
  } = useAuthQuery({
    queryKey: ["module-detail", moduleId],
    queryFn: async () => {
      if (!moduleId) return null;
      return client({
        url: "/education/module/by-id/{id}",
        method: "get",
        body: { params: { id: moduleId } },
      });
    },
    enabled: !!moduleId,
  });

  const module = moduleData?.item;

  return {
    module,
    isLoadingModule,
    moduleError,
  };
}
