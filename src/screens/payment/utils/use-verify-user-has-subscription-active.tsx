import { useEffect, useState } from "react";
import { toast, useAuth, useRouter } from "../../../../src/lib";

export function useVerifyUserHasSubscriptionActive({
  enabled,
}: {
  enabled?: boolean;
}) {
  const [loading, setLoading] = useState(enabled ? true : false);

  const router = useRouter();
  const { loadUser } = useAuth();

  useEffect(() => {
    (async () => {
      if (enabled) {
        try {
          setLoading(true);

          const tryVerifyPlanUser = await loadUser();

          if (!tryVerifyPlanUser?.subscriptionPlanOrder?.isActive) {
            toast.error(
              "Você precisa ter uma assinatura ativa para alterar o cartão.",
            );
            router.back();
          }
        } catch {
          router.back();
          toast.error(
            "Ocorreu um erro ao verificar sua assinatura entre em contato com nosso suporte",
          );
        } finally {
          setLoading(false);
        }
      }
    })();
  }, []);

  return {
    loading,
  };
}
