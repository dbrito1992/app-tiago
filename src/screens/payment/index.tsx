import { useMemo, useState } from "react";
import { View, StyleSheet } from "react-native";

import Icon from "react-native-vector-icons/Ionicons";

import { Font, Form, Button, Container, useFormByRef, Loader, useZeti } from "../../../src/lib";

import { Layout } from "../../../src/components";

import { usePaymentResume, usePaymentSubmit } from "./hooks";
import { getScreenConfig } from "./screen-config";
import { createPaymentSchema } from "./payment-schema";
import { useVerifyUserHasSubscriptionActive } from "./utils";
import {
  PayerInfo,
  PlanResume,
  PaymentResume,
  PaymentMethods,
  SelectPaymentType,
  CouponSection,
  CouponConflictModal,
} from "./components";

export function PaymentScreen() {
  const payerType = useFormByRef(
    "payment",
    (state) => state?.values?.payerType,
  );

  const {theme} = useZeti()
   const primaryColor = theme?.primaryColor;

  const paymenrResume = usePaymentResume()
  const { handleSubmit, isCreditCardUpdate, isPlanPayment, plan } = usePaymentSubmit();

  const isFree = paymenrResume?.data?.subTotal === undefined ? false : paymenrResume?.data?.subTotal === 0;

  const { loading } = useVerifyUserHasSubscriptionActive({
    enabled: isCreditCardUpdate,
  });

  const screenConfigs = getScreenConfig({
    isCreditCardUpdate,
    isPlanPayment: !!isPlanPayment,
  });

  const hidePix = !!isPlanPayment || isCreditCardUpdate;

  const paymentSchema = useMemo(
    () => createPaymentSchema(payerType, isFree),
    [payerType, isFree],
  );

  if (loading) {
    return <Loader text="Verificando assinatura..." />;
  }

  return (
    <Layout
      back={screenConfigs?.backRoute}
      minimal
      title={screenConfigs?.title}
    >
      <Container style={styles.container}>
        <Form
          formRef="payment"
          schema={paymentSchema}
          onSubmit={handleSubmit}
          initialData={{
            paymentMethod: "card",
            installmentCount: 1,
            payerType: "self",
          }}
          scrollOnError
        >
          <View style={styles.content}>
            {!isCreditCardUpdate && !isFree && (
              <View style={styles.section}>
                <Font
                  fontSize={14}
                  weight="SemiBold"
                  color="#888"
                  style={styles.sectionLabel}
                >
                  FORMA DE PAGAMENTO
                </Font>
                <SelectPaymentType hidePix={hidePix} />
              </View>
            )}

            {!isFree && <PaymentMethods />}

            <PayerInfo />

            {!isCreditCardUpdate && !isPlanPayment && <CouponSection />}

            {!isCreditCardUpdate &&
              (isPlanPayment && plan ? (
                <PlanResume plan={plan}  />
              ) : (
                <PaymentResume  />
              ))}

            <View style={styles.submitSection}>
              <Button
                type="submit"
                     styles={{ backgroundColor: primaryColor }}
                icon={<Icon name="lock-closed" size={18} color="#000" />}
              >
                {screenConfigs?.buttonText}
              </Button>

              <View style={styles.securityInfo}>
                <Icon name="shield-checkmark" size={14} color="#4CAF50" />
                <Font fontSize={11} color="#666">
                  Seus dados estão protegidos com criptografia SSL
                </Font>
              </View>
            </View>
          </View>

          <CouponConflictModal />
        </Form>
      </Container>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(18, 18, 18)",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 24,
  },
  section: {
    gap: 12,
  },
  sectionLabel: {
    letterSpacing: 1,
  },
  submitSection: {
    gap: 16,
    paddingBottom: 32,
  },
  securityInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
});
