import React, { useState } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Linking,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { client } from "../../../../../../src/client";
import { Font, toast, useAuth, useZeti } from "../../../../../../src/lib";

interface CertificateButtonProps {
  userCourseId: number;
  userCourseGuid: string;
}

export function CertificateButton({
  userCourseId,
}: CertificateButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  async function handleDownloadCertificate() {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const tokenResponse = await client({
        url: "/education/course/save-user-course-token",
        method: "post",
        body: {
          params: {
            userCourseId,
          },
        },
      });

      if (!tokenResponse?.success || !tokenResponse?.item) {
        throw new Error("Não foi possível gerar o token do certificado");
      }

      const token = tokenResponse.item;

      const url = `https://certificados.codiehost.com.br/download?token=${token}&courseId=${userCourseId}&tenant=${"axial"}`;

      const canOpen = await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
        toast.success("Certificado aberto com sucesso!");
      } else {
        return toast.success("Não foi possível abrir o certificado");
      }
    } catch (error) {
      console.error("[Certificate] Error downloading certificate:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Erro ao baixar certificado. Tente novamente.",
      );
    } finally {
      setIsLoading(false);
    }
  }
  //certificados.codiehost.com.br/download?url=https://blog.even3.com.br/wp-content/uploads/2024/04/certificado-17.png&name=Tiago%20Dias%20undefined&posX=50&posY=50&fontSize=32
  https: return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: primaryColor }]}
      onPress={handleDownloadCertificate}
      disabled={isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color="#000" />
      ) : (
        <Ionicons name="ribbon" size={18} color="#000" />
      )}
      <Font fontSize={14} weight="SemiBold" color="#000">
        {isLoading ? "Gerando..." : "Baixar Certificado"}
      </Font>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 12,
    marginTop: 12,
  },
});
