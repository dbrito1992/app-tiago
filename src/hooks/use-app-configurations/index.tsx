import { ReactNode, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { client } from "../../../src/client";

export function useAppConfigurations() {
    
    const queryResult = useQuery({
        queryKey: ["app-configurations"],
        queryFn: async () => {
            const res = await client({ url: "/configurations", method: "get" })
            return {paymentIsEnabled: true}
        },
        refetchInterval: 30000,
        staleTime: 0,
        gcTime: Infinity,
    });

    const memoizedData = useMemo(() => {
        return queryResult.data;
    }, [queryResult.data]);

    return {
        ...queryResult,
        data: memoizedData,
    };
}

interface FeatureFlagProps {
    appConfigurations: ("paymentIsEnabled")[];
    children: ReactNode;
    fallback?: ReactNode;
}

export function useFeatureFlag({ appConfigurations }: Omit<FeatureFlagProps, "children" | "fallback">) {
    const { data, isLoading, isError } = useAppConfigurations();

    return useMemo(() => {
        if (isLoading || isError || !data) {
            return false;
        }

        const isEnabled = appConfigurations.every((flag) => data[flag] === true);

        return isEnabled;
    }, [data, isLoading, isError, appConfigurations]);
}

export function FeatureFlag({ appConfigurations, children, fallback = null }: FeatureFlagProps) {
    const { data, isLoading, isError } = useAppConfigurations();

    const isEnabled = useMemo(() => {
        if (isLoading || isError || !data) {
            return false;
        }

        return appConfigurations.every((flag) => data[flag] === true);
    }, [data, isLoading, isError, appConfigurations]);

    if (!isEnabled) {
        return <>{fallback}</>;
    }

    return <>{children}</>;
}