import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Font,
  Form,
  toast,
  useAuth,
  useZeti,
  useRouter,
  formatter,
} from "../../../src/lib";
import { client } from "../../../src/client";

import { accountSchema } from "./schema";
import { FormContent } from "./form-content";

export function AccountDetailsScreen() {
  const router = useRouter();

  const zeti = useZeti();
  const insets = useSafeAreaInsets();
  const { user, loadUser } = useAuth();


  const fromLogin = (router.params as any)?.fromLogin || false;
  const fromPayment = (router.params as any)?.fromPayment || false;

  const handleSubmit = async (formData: any) => {
    const address = formData.address;

    const jsonContent = JSON.stringify({
      thumbnail: "",
      address,
    });

    const payload = {
      address,
      cpf: formData.cpf,
      nome: formData.nome,
      phone: formData.phone,
      genero: formData.genero,
      dataNascimento: formatter.string.formatDisplayToDate(
        formData.dataNascimento,
      ),
      jsonContent,
    };

    await toast.promise(
      client({
        url: "/Account/user/update/me",
        method: "put",
        body: { requestBody: payload },
      }),
      {
        loading: "Salvando suas alterações...",
        success: "Dados atualizados com sucesso!",
        error: "Não foi possível atualizar seus dados.",
      },
    );

    await loadUser();

    if (fromPayment || fromLogin) {
      if (fromLogin) {
        router.replace("payment" as any, { fromLogin: true } as any);
      } else {
        router.replace("payment" as any);
      }
    } else {
      router.back();
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if(fromPayment) {
              router.replace("complete-profile")
            }

            if (router.canGoBack()) {
              router.back();
            } else {
              router.navigate("my-account" as any);
            }
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Font fontSize={18} weight="Bold" color="#fff">
          Minha Conta
        </Font>
        <View style={styles.headerRight} />
      </View>

      <Form
        schema={accountSchema}
        initialData={user || {}}
        onSubmit={handleSubmit}
        scrollOnError
      >
        <FormContent
        />
      </Form>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(23, 23, 23)",
  },
  header: {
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
});
