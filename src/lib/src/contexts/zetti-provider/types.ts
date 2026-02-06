import { StyleLibrary } from "../../hooks/styler-processor/types";
import { FileSystemType } from "../atena/hook";

export type DefaultTheme = {
  primaryColor: string;
  secondaryColor: string;
  light: {
    textColor: string;
    backgroundColor: string;
  };
  dark: {
    backgroundColor: string;
    textColor: string;
  };
};

export type ButtonStyleProps<Theme extends DefaultTheme> = {
  styles?: StyleLibrary<Theme>;
  variants?: { [key in string]: StyleLibrary<Theme> };
};

export type InputStyleProps<Theme extends DefaultTheme> = {
  styles?: StyleLibrary<Theme>;
};

export type FontConfig = {
  name: string;
  iosName?: string;
  url?: string;
  weight?: string;
  source?: number; // require() result for local fonts
};

export type GoogleAuthConfig = {
  enabled?: boolean;
  webClientId?: string;
  iosClientId?: string;
  offlineAccess?: boolean;
  profileImageSize?: number;
  scopes?: string[];
};

export type AppleAuthConfig = {
  enabled?: boolean;
};

export type ToastVariantConfig = {
  backgroundColor?: string;
  textColor?: string;
  iconColor?: string;
  progressColor?: string;
  borderColor?: string;
};

export type ToastConfig = {
  success?: ToastVariantConfig;
  error?: ToastVariantConfig;
  warning?: ToastVariantConfig;
  info?: ToastVariantConfig;
  loading?: ToastVariantConfig;
};

export type ConfigurationsType = {
  auth?: {
    providers?: {
      google?: GoogleAuthConfig;
      apple?: AppleAuthConfig;
    };
  };
  admin: {
    logo: FileSystemType[];
    background: FileSystemType[];
    login: {
      logo: FileSystemType[];
    };
  };
  stacks?: {
    signInOnAppStart: boolean;
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    light: {
      textColor: string;
      backgroundColor: string;
    };
    dark: {
      textColor: string;
      backgroundColor: string;
    };
  };
  styles: {
    global: {
      textColor: string;
      borderRadius: number;
    };
    header: {
      styles: {
        backgroundColor: string;
      };
    };
    inputs: {
      styles: {
        backgroundColor: string;
        color: string;
      };
    };
    button: {
      styles: {
        height: number;
        paddingHorizontal: number;
      };
    };
    auth: {
      signIn: {
        background?: {
          overlay?: boolean;
          backgroundColor?: string;
          backgroundImage?: FileSystemType[];
        };
        input: {
          backgroundColor: string;
          color: string;
          borderColor: string;
        };
        logo: {
          image: FileSystemType[];
          width: number;
          height: number;
        };
        button: {
          styles: {
            backgroundColor: string;
            color: string;
            borderColor: string;
          };
        };
      };
      signUp?: {
        background?: {
          overlay?: boolean;
          backgroundColor?: string;
          backgroundImage?: FileSystemType[];
        };
        input?: {
          backgroundColor?: string;
          color?: string;
          borderColor?: string;
        };
        logo?: {
          image?: FileSystemType[];
          width?: number;
          height?: number;
        };
        button?: {
          styles?: {
            backgroundColor?: string;
            color?: string;
            borderColor?: string;
          };
        };
      };
    };
  };
};

export type ZetiContextProps<Theme extends DefaultTheme> = Partial<
  Omit<ConfigurationsType, "theme" | "styles">
> & {
  theme?: Theme;
  styles?: {
    inputs?: InputStyleProps<Theme>;
    buttons?: ButtonStyleProps<Theme>;
    auth?: ConfigurationsType["styles"]["auth"];
    global?: ConfigurationsType["styles"]["global"];
    header?: ConfigurationsType["styles"]["header"];
  };
  fonts?: FontConfig[];
  toast?: ToastConfig;
};
