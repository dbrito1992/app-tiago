import React, { createContext, useContext, useMemo } from "react";

import { DefaultTheme, ZetiContextProps } from "./types";
import type { ConfigurationsType } from "./types";
import { useAtena } from "../atena/hook";

type ZetiContextValue = ZetiContextProps<DefaultTheme>;

const ZetiContext = createContext<ZetiContextValue | undefined>(undefined);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function deepMerge<T>(base: T, override?: Partial<T>): T {
  if (!override) return base;
  if (!base) return override as T;

  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };

  for (const [key, overrideValue] of Object.entries(override)) {
    if (overrideValue === undefined) continue;
    const baseValue = (base as Record<string, unknown>)[key];

    if (isPlainObject(baseValue) && isPlainObject(overrideValue)) {
      result[key] = deepMerge(baseValue, overrideValue);
      continue;
    }

    result[key] = overrideValue;
  }

  return result as T;
}

export function ZetiProvider<Theme extends DefaultTheme = DefaultTheme>({
  children,
  ...props
}: { children: React.ReactNode } & ZetiContextProps<Theme>) {
  const { jsonContent } = useAtena<ConfigurationsType>({
    ref: "global_configurations",
  });

  const atenaStyles = useMemo<ZetiContextValue["styles"] | undefined>(() => {
    if (!jsonContent?.styles) return undefined;
    return {
      ...jsonContent.styles,
      buttons:
        (jsonContent.styles as ZetiContextValue["styles"])?.buttons ||
        (jsonContent.styles as ConfigurationsType["styles"])?.button,
    } as ZetiContextValue["styles"];
  }, [jsonContent?.styles]);

  const atenaConfig = useMemo<ZetiContextValue>(
    () => ({
      theme: jsonContent?.theme as DefaultTheme,
      styles: atenaStyles,
      auth: jsonContent?.auth,
      stacks: jsonContent?.stacks,
    }),
    [jsonContent?.auth, jsonContent?.stacks, jsonContent?.theme, atenaStyles]
  );

  const configurations = useMemo<ZetiContextValue>(() => {
    return deepMerge(atenaConfig, props as ZetiContextValue);
  }, [atenaConfig, props]);

  return (
    <ZetiContext.Provider value={configurations}>
      {children}
    </ZetiContext.Provider>
  );
}

export function useZeti<
  Theme extends DefaultTheme = DefaultTheme,
>(): ZetiContextProps<Theme> {
  const context = useContext(ZetiContext);
  if (!context) {
    throw new Error("ZetiContext must be used within a ZetiProvider");
  }
  return context as ZetiContextProps<Theme>;
}
