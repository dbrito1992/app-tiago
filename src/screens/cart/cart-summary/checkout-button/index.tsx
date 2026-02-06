import { TouchableOpacity } from "react-native";
import { Font, useAuth, useRouter, useZeti } from "../../../../../src/lib";

import Ionicons from "react-native-vector-icons/Ionicons";

export function CheckoutButton() {
  const router = useRouter<any>();
  const { theme } = useZeti();
  const { user, setAuthCallback } = useAuth();
  const courseGuid = router.params?.courseGuid;

  function redirectToCompleteInfos() {
    router.resetWithHistory([
      { name: "home" },
      ...(courseGuid ? [{ name: "course", params: { guid: courseGuid } }] : []),
      { name: "cart" },
      {
        name: "complete-profile",
        params: { from: "cart" },
      },
    ]);
  }

  return (
    <TouchableOpacity
      style={[
        {
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 8,
          paddingVertical: 16,
          borderRadius: 8,
          marginTop: 12,
        },
        { backgroundColor: theme?.primaryColor },
      ]}
      onPress={() => {
        if (!user) {
          setAuthCallback(async () => {
            redirectToCompleteInfos();
          });

          router.push("signIn");
          return;
        }

        redirectToCompleteInfos();
      }}
    >
      <Ionicons name="lock-closed" size={18} color="#000" />
      <Font fontSize={16} weight="Bold" color="#000">
        Finalizar Compra
      </Font>
    </TouchableOpacity>
  );
}
