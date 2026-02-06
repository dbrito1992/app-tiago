import { Platform } from "react-native";
import { FontConfig } from "../../contexts/zetti-provider/types";

let RNFS: any;
let DynamicFonts: any;

try {
  RNFS = require("react-native-fs");
} catch (e) {
  console.warn("react-native-fs not found. External fonts will not be loaded.");
}

try {
  DynamicFonts = require("react-native-dynamic-fonts");
} catch (e) {
  console.warn(
    "react-native-dynamic-fonts not found. Using alternative method."
  );
}

const FONTS_CACHE_DIR = RNFS ? `${RNFS.CachesDirectoryPath}/fonts` : "";

async function ensureFontsDirectory(): Promise<void> {
  if (!RNFS) return;

  const exists = await RNFS.exists(FONTS_CACHE_DIR);
  if (!exists) {
    await RNFS.mkdir(FONTS_CACHE_DIR);
  }
}

async function downloadFont(fontConfig: FontConfig): Promise<string> {
  if (!RNFS) {
    throw new Error("react-native-fs is required to download fonts");
  }

  await ensureFontsDirectory();

  const fontFileName = `${fontConfig.name}-${
    fontConfig.weight || "Regular"
  }.ttf`;
  const fontPath = `${FONTS_CACHE_DIR}/${fontFileName}`;

  const exists = await RNFS.exists(fontPath);
  if (exists) {
    return fontPath;
  }

  const downloadResult = await RNFS.downloadFile({
    fromUrl: fontConfig.url,
    toFile: fontPath,
  }).promise;

  if (downloadResult.statusCode === 200) {
    return fontPath;
  }

  throw new Error(`Failed to download font: ${fontConfig.name}`);
}

async function loadFontWithDynamicFonts(
  fontPath: string,
  fontName: string
): Promise<void> {
  if (!DynamicFonts) {
    throw new Error("react-native-dynamic-fonts is required to load fonts");
  }

  const base64 = await RNFS.readFile(fontPath, "base64");
  await DynamicFonts.loadFont(fontName, base64, "ttf");
}

async function loadFontNative(
  fontPath: string,
  fontName: string
): Promise<void> {
  if (DynamicFonts) {
    await loadFontWithDynamicFonts(fontPath, fontName);
    return;
  }

  if (Platform.OS === "web") {
    const globalDoc = (globalThis as any).document;
    if (globalDoc && globalDoc.createElement && globalDoc.head) {
      const link = globalDoc.createElement("link");
      link.rel = "stylesheet";
      link.href = fontPath;
      globalDoc.head.appendChild(link);
      return;
    }
  }

  console.warn(
    "No font loader available. Please install react-native-dynamic-fonts or use local fonts."
  );
}

async function loadLocalFont(fontConfig: FontConfig): Promise<void> {
  // Fontes locais linkadas nativamente não precisam de carregamento em runtime
  // Elas são registradas automaticamente pelo react-native-asset
  // Apenas registramos o nome para uso posterior
  console.log(`Local font registered: ${fontConfig.name}`);
}

export async function loadExternalFonts(fonts?: FontConfig[]): Promise<void> {
  if (!fonts || fonts.length === 0) {
    return;
  }

  const localFonts = fonts.filter((f) => f.source);
  const remoteFonts = fonts.filter((f) => f.url && !f.source);

  if (localFonts.length > 0) {
    const localPromises = localFonts.map(async (fontConfig) => {
      try {
        await loadLocalFont(fontConfig);
      } catch (error) {
        console.warn(`Failed to load local font ${fontConfig.name}:`, error);
      }
    });
    await Promise.allSettled(localPromises);
  }

  if (remoteFonts.length === 0) {
    return;
  }

  if (!RNFS) {
    console.warn(
      "react-native-fs is not installed. External fonts cannot be loaded. Please install it as a peer dependency."
    );
    return;
  }

  if (!DynamicFonts) {
    console.warn(
      "react-native-dynamic-fonts is not installed. External fonts cannot be loaded. Please install it as a peer dependency."
    );
    return;
  }

  try {
    await ensureFontsDirectory();

    const loadPromises = remoteFonts.map(async (fontConfig) => {
      try {
        const fontPath = await downloadFont(fontConfig);
        const fontFamilyName = fontConfig.name;
        await loadFontNative(fontPath, fontFamilyName);
      } catch (error) {
        console.warn(`Failed to load font ${fontConfig.name}:`, error);
        throw error;
      }
    });

    await Promise.allSettled(loadPromises);
  } catch (error) {
    console.warn("Error loading external fonts:", error);
    throw error;
  }
}

export function getFontCachePath(): string {
  return FONTS_CACHE_DIR;
}

export async function clearFontCache(): Promise<void> {
  if (!RNFS) return;

  const exists = await RNFS.exists(FONTS_CACHE_DIR);
  if (exists) {
    await RNFS.unlink(FONTS_CACHE_DIR);
  }
}
