import { Linking, Platform, Alert } from "react-native";

type OpenLinkOptions = {
  fallbackMessage?: string;
  onError?: (error: Error) => void;
};

/**
 * Formata número de telefone removendo caracteres especiais
 * e mantendo apenas números
 */
function formatPhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * Tenta abrir uma URL diretamente, sem verificar canOpenURL primeiro
 * (canOpenURL pode falhar no Android 11+ mesmo quando o app suporta)
 */
async function tryOpenURL(url: string): Promise<boolean> {
  try {
    await Linking.openURL(url);
    return true;
  } catch (error) {
    console.warn("[Linking] Falha ao abrir URL:", url, error);
    return false;
  }
}

/**
 * Abre o discador do telefone com o número fornecido
 * Compatível com iOS e Android
 */
export async function openPhone(
  phoneNumber: string,
  options?: OpenLinkOptions
): Promise<boolean> {
  const formattedNumber = formatPhoneNumber(phoneNumber);
  
  // tel: funciona tanto no iOS quanto no Android
  const url = `tel:${formattedNumber}`;

  try {
    // Tenta abrir diretamente (mais confiável no Android 11+)
    const opened = await tryOpenURL(url);
    
    if (opened) {
      return true;
    }
    
    // Fallback: verifica se pode abrir
    const canOpen = await Linking.canOpenURL(url);
    
    if (canOpen) {
      await Linking.openURL(url);
      return true;
    }
    
    // Dispositivo pode não ter capacidade de fazer ligações (tablets, etc)
    const message = options?.fallbackMessage || 
      `Não foi possível abrir o discador. Número: ${phoneNumber}`;
    
    Alert.alert("Atenção", message, [
      { text: "OK", style: "default" }
    ]);
    return false;
  } catch (error) {
    console.error("[Linking] Erro ao abrir telefone:", error);
    options?.onError?.(error as Error);
    
    Alert.alert(
      "Erro",
      `Não foi possível abrir o discador. Número: ${phoneNumber}`,
      [{ text: "OK", style: "default" }]
    );
    return false;
  }
}

/**
 * Abre o WhatsApp com o número fornecido
 * Compatível com iOS e Android
 */
export async function openWhatsApp(
  phoneNumber: string,
  message?: string,
  options?: OpenLinkOptions
): Promise<boolean> {
  const formattedNumber = formatPhoneNumber(phoneNumber);
  
  // Adiciona código do Brasil se não tiver
  const fullNumber = formattedNumber.startsWith("55") 
    ? formattedNumber 
    : `55${formattedNumber}`;
  
  const encodedMessage = message ? encodeURIComponent(message) : "";
  const url = `whatsapp://send?phone=${fullNumber}${encodedMessage ? `&text=${encodedMessage}` : ""}`;
  
  // URL alternativa para web (fallback)
  const webUrl = `https://wa.me/${fullNumber}${encodedMessage ? `?text=${encodedMessage}` : ""}`;

  try {
    // Tenta abrir diretamente o app do WhatsApp
    const opened = await tryOpenURL(url);
    
    if (opened) {
      return true;
    }
    
    // Fallback: tenta abrir via web
    const webOpened = await tryOpenURL(webUrl);
    
    if (webOpened) {
      return true;
    }
    
    const fallbackMessage = options?.fallbackMessage || 
      "WhatsApp não está instalado neste dispositivo.";
    
    Alert.alert("Atenção", fallbackMessage, [
      { text: "OK", style: "default" }
    ]);
    return false;
  } catch (error) {
    console.error("[Linking] Erro ao abrir WhatsApp:", error);
    options?.onError?.(error as Error);
    
    Alert.alert(
      "Erro",
      "Não foi possível abrir o WhatsApp.",
      [{ text: "OK", style: "default" }]
    );
    return false;
  }
}

/**
 * Abre o cliente de email padrão com o destinatário, assunto e corpo pré-preenchidos
 * Compatível com iOS e Android
 */
export async function openEmail(
  email: string,
  subject?: string,
  body?: string,
  options?: OpenLinkOptions
): Promise<boolean> {
  const params: string[] = [];
  
  if (subject) {
    params.push(`subject=${encodeURIComponent(subject)}`);
  }
  
  if (body) {
    params.push(`body=${encodeURIComponent(body)}`);
  }
  
  const queryString = params.length > 0 ? `?${params.join("&")}` : "";
  const url = `mailto:${email}${queryString}`;

  try {
    // Tenta abrir diretamente (mais confiável no Android 11+)
    const opened = await tryOpenURL(url);
    
    if (opened) {
      return true;
    }
    
    // Fallback: verifica se pode abrir
    const canOpen = await Linking.canOpenURL(url);
    
    if (canOpen) {
      await Linking.openURL(url);
      return true;
    }
    
    const message = options?.fallbackMessage || 
      `Não foi possível abrir o email. Endereço: ${email}`;
    
    Alert.alert("Atenção", message, [
      { text: "OK", style: "default" }
    ]);
    return false;
  } catch (error) {
    console.error("[Linking] Erro ao abrir email:", error);
    options?.onError?.(error as Error);
    
    Alert.alert(
      "Erro",
      `Não foi possível abrir o email. Endereço: ${email}`,
      [{ text: "OK", style: "default" }]
    );
    return false;
  }
}

/**
 * Abre uma URL externa no navegador padrão
 * Compatível com iOS e Android
 */
export async function openURL(
  url: string,
  options?: OpenLinkOptions
): Promise<boolean> {
  try {
    // Garante que a URL tem protocolo
    const fullUrl = url.startsWith("http") ? url : `https://${url}`;
    
    // Tenta abrir diretamente
    const opened = await tryOpenURL(fullUrl);
    
    if (opened) {
      return true;
    }
    
    const message = options?.fallbackMessage || 
      "Não foi possível abrir o link.";
    
    Alert.alert("Atenção", message, [
      { text: "OK", style: "default" }
    ]);
    return false;
  } catch (error) {
    console.error("[Linking] Erro ao abrir URL:", error);
    options?.onError?.(error as Error);
    
    Alert.alert(
      "Erro",
      "Não foi possível abrir o link.",
      [{ text: "OK", style: "default" }]
    );
    return false;
  }
}

/**
 * Abre as configurações do app (útil para permissões)
 */
export async function openAppSettings(): Promise<boolean> {
  try {
    if (Platform.OS === "ios") {
      await Linking.openURL("app-settings:");
    } else {
      await Linking.openSettings();
    }
    return true;
  } catch (error) {
    console.error("[Linking] Erro ao abrir configurações:", error);
    return false;
  }
}

/**
 * Objeto com todas as funções de linking para facilitar importação
 */
export const linking = {
  openPhone,
  openEmail,
  openWhatsApp,
  openURL,
  openAppSettings,
};
