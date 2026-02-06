import { useRouter } from "../../../src/lib";

export const getScreenConfig = ({
  isCreditCardUpdate,
  isPlanPayment,
}: {
  isPlanPayment?: boolean;
  isCreditCardUpdate?: boolean;
}) => {
  const router = useRouter<any>();

  const isFromCart = router.params?.from === "cart"

  if (isCreditCardUpdate) {
    return {
      backRoute: "subscription-history",
      title: "Alterar Cartão",
      buttonText: "Atualizar Cartão",
    };
  }
  if (isPlanPayment) {
    return {
      backRoute: "subscription-plans",
      title: "Assinar Plano",
      buttonText: "Confirmar Assinatura",
    };
  }

    return {
      backRoute: isFromCart ? true : "cart",
      title: "Pagamento",
      buttonText: "Confirmar Pagamento",
    };
};
