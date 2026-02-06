import { useEffect, useState, useRef } from "react";
import { Platform } from "react-native";
import { loadExternalFonts } from "../../utils/font-loader";
import { FontConfig } from "../../contexts/zetti-provider/types";

export interface UseFontsOptions {
  fonts?: FontConfig[];
}

export function useFonts(options?: UseFontsOptions) {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    const initializeFonts = async () => {
      if (Platform.OS === "web") {
        if (mountedRef.current) {
          setFontsLoaded(true);
        }
        return;
      }

      const loadFonts = async () => {
        if (options?.fonts && options.fonts.length > 0) {
          try {
            await Promise.race([
              loadExternalFonts(options.fonts),
              new Promise<void>((resolve) => setTimeout(resolve, 5000))
            ]);
          } catch (error) {
            console.warn("Error loading external fonts:", error);
          }
        }
      };

      await loadFonts();

      if (mountedRef.current) {
        setFontsLoaded(true);
      }
    };

    initializeFonts();

    return () => {
      mountedRef.current = false;
    };
  }, [options?.fonts]);

  return {
    isReady: fontsLoaded,
  };
}
