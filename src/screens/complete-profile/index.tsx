import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  ActivityIndicator,
} from "react-native";
import { Layout } from "../../../src/components";
import Ionicons from "react-native-vector-icons/Ionicons";

import { useRouter, useZeti, Font, Container } from "../../../src/lib";
import { client } from "../../../src/client";

export function CompleteProfileScreen() {
  const zeti = useZeti();
  const router = useRouter();
  const { height, width } = useWindowDimensions();

  const backgroundColor = "#171717";
  const fromLogin = (router.params as any)?.fromLogin || false;

  const primaryColor = zeti?.theme?.primaryColor;

  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    (async () => {
      const response = await client({ url: "/Account/user/check-data-completeness", method: "get", })
      console.log(router.params, "@?")
      if(response) {
        router.replace("payment", router.params);
      }else {
        setIsChecking(false);
      }
    })();
  }, []);

  if (isChecking) {
    return (
      <Container style={styles.container}>
        <View
          style={[styles.backgroundImage, { backgroundColor, height, width }]}
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={primaryColor} />
          <Font fontSize={14} color="#888" style={styles.loadingText}>
            Verificando seus dados...
          </Font>
        </View>
      </Container>
    );
  }

  return (
      <Layout back={true} title="Complete seus dados" refreshable headerRight={<></>}>

      <ScrollView
        style={[styles.scrollView, { backgroundColor: backgroundColor, zIndex: 2 }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="information-circle"
              size={64}
              color={primaryColor}
            />
          </View>

          <Font fontSize={20} weight="Bold" color="#fff" style={styles.title}>
            Dados Incompletos
          </Font>

          <Font fontSize={14} color="#888" style={styles.description}>
            Para finalizar sua compra, precisamos que você complete algumas
            informações do seu cadastro.
          </Font>

          <TouchableOpacity
            style={[styles.completeButton, { backgroundColor: primaryColor }]}
            onPress={() => {
              router.push("account-details", { fromPayment: true });
            }}
          >
            <Ionicons name="create-outline" size={20} color="#000" />
            <Font fontSize={16} weight="Bold" color="#000">
              Completar Cadastro
            </Font>
          </TouchableOpacity>

          {!fromLogin && (
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => router.back()}
            >
              <Font fontSize={14} color="#888">
                Voltar ao Carrinho
              </Font>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
  },
  header: {
    zIndex: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  content: {
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  missingFieldsContainer: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 20,
    marginBottom: 32,
  },
  missingTitle: {
    marginBottom: 16,
  },
  missingField: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  missingFieldText: {
    flex: 1,
  },
  completeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    gap: 8,
    width: "100%",
    marginBottom: 16,
  },
  cancelButton: {
    paddingVertical: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  loadingText: {
    marginTop: 16,
  },
});
