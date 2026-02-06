import { useEffect, useCallback, useMemo } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import {
  Font,
  useCart,
  useFieldSetter,
  useBottomSheet,
  BottomSheet,
  useZeti,
} from "../../../../../src/lib";
import { usePaymentResume } from "../../hooks";

export function CouponConflictModal() {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const { cart, removeFromCart, loading: cartLoading } = useCart();
  const { data, isFetching } = usePaymentResume();
  const setCouponCode = useFieldSetter("couponCode");

  const { visible, open, close } = useBottomSheet(false);

  const coupon = data?.coupon;
  const conflicts = coupon?.productsMessagesTarget || [];
  const hasConflicts = conflicts.length > 0;

  const cartProductsMap = useMemo(() => {
    const map = new Map<string, { name: string; guid: string }>();
    cart?.cartItems?.forEach((item) => {
      if (item?.genericNode?.guid) {
        map.set(item.genericNode.guid, {
          name: item.genericNode?.nome || "Produto",
          guid: item.genericNode.guid,
        });
      }
    });
    return map;
  }, [cart?.cartItems]);

  useEffect(() => {
    if (hasConflicts && !visible) {
      open();
    }
  }, [hasConflicts]);

  const handleRemoveProduct = useCallback(
    async (productGuid: string) => {
      await removeFromCart({ productGuid });
    },
    [removeFromCart]
  );

  const handleRemoveCoupon = useCallback(() => {
    setCouponCode(undefined);
    close();
  }, [close]);

  if (!hasConflicts) return null;

  return (
    <BottomSheet
      visible={visible}
      onClose={close}
      title="Atenção: Cupom com Restrições"
      snapPoint={0.65}
    >
      <View style={styles.container}>
        <View style={styles.warningBanner}>
          <Ionicons name="warning" size={24} color="#FFA726" />
          <Font fontSize={13} color="#FFA726" style={styles.warningText}>
            O cupom aplicado não é válido para alguns produtos do seu carrinho
          </Font>
        </View>

        <ScrollView
          style={styles.productsList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productsListContent}
        >
          {conflicts.map((conflict, index) => {
            const product = cartProductsMap.get(conflict.productGuid || "");
            const productName = product?.name || "Produto";

            return (
              <View key={conflict.productGuid || index} style={styles.productCard}>
                <View style={styles.productInfo}>
                  <View style={styles.productIconWrapper}>
                    <Ionicons name="cube-outline" size={20} color="#888" />
                  </View>
                  <View style={styles.productDetails}>
                    <Font
                      fontSize={14}
                      weight="SemiBold"
                      color="#fff"
                      numberOfLines={1}
                    >
                      {productName}
                    </Font>
                    <Font fontSize={12} color="#ff6b6b" numberOfLines={2}>
                      {conflict.message || "Cupom não aplicável"}
                    </Font>
                  </View>
                </View>

                {cart.cartItems && cart.cartItems?.length > 1 && <TouchableOpacity
                  style={styles.removeProductButton}
                  onPress={() =>
                    conflict.productGuid &&
                    handleRemoveProduct(conflict.productGuid)
                  }
                  disabled={cartLoading || isFetching}
                  activeOpacity={0.7}
                >
                  {cartLoading ? (
                    <ActivityIndicator size="small" color="#ff6b6b" />
                  ) : (
                    <Ionicons name="trash-outline" size={20} color="#ff6b6b" />
                  )}
                </TouchableOpacity>}
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.actionsContainer}>
          <Font fontSize={12} color="#888" style={styles.actionsHint}>
            Remova os produtos ou o cupom para continuar
          </Font>

          <View style={styles.buttonsRow}>
            <TouchableOpacity
              style={styles.removeCouponButton}
              onPress={handleRemoveCoupon}
              activeOpacity={0.7}
            >
              <Ionicons name="pricetag-outline" size={18} color="#ff6b6b" />
              <Font fontSize={14} weight="SemiBold" color="#ff6b6b">
                Remover Cupom
              </Font>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.keepButton, { backgroundColor: primaryColor }]}
              onPress={close}
              activeOpacity={0.7}
            >
              <Font fontSize={14} weight="Bold" color="#000">
                Manter Assim
              </Font>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  warningBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    backgroundColor: "rgba(255, 167, 38, 0.1)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 167, 38, 0.2)",
    marginBottom: 16,
  },
  warningText: {
    flex: 1,
    lineHeight: 18,
  },
  productsList: {
    flex: 1,
  },
  productsListContent: {
    gap: 12,
    paddingBottom: 16,
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 107, 107, 0.2)",
  },
  productInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  productIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  productDetails: {
    flex: 1,
    gap: 4,
  },
  removeProductButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "rgba(255, 107, 107, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  actionsContainer: {
    paddingTop: 16,
    borderTopWidth: 1,
    paddingBottom: 30,
    borderTopColor: "rgba(255, 255, 255, 0.06)",
    gap: 16,
  },
  actionsHint: {
    textAlign: "center",
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 12,
  },
  removeCouponButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 107, 107, 0.3)",
    backgroundColor: "rgba(255, 107, 107, 0.08)",
  },
  keepButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
  },
});
