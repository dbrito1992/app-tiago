import { ActivityIndicator, TouchableOpacity, View } from "react-native";

import { CartItemStructureResponse } from "../../../../src/client";
import { Font, formatter, Image, useCart, useZeti } from "../../../../src/lib";

import Ionicons from "react-native-vector-icons/Ionicons";

export function CartItem({
  genericNode,
  guid,
  index,
  price,
  quantity,
  priceOffer,
}: CartItemStructureResponse & { index: number }) {
  const { theme } = useZeti();
  const { loading, removeFromCart } = useCart();

  const primaryColor = theme?.primaryColor;

  return (
    <View
      key={guid || index}
      style={{
        flexDirection: "row",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
      }}
    >
      <View
        style={{
          width: 80,
          height: 80,
          borderRadius: 8,
          overflow: "hidden",
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          padding: 4,
        }}
      >
        {genericNode?.thumbnail ? (
          <Image
            source={{ uri: genericNode.thumbnail }}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 4,
            }}
            resizeMode="contain"
          />
        ) : (
          <View
            style={{
              width: "100%",
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="image-outline" size={24} color="#666" />
          </View>
        )}
      </View>

      <View
        style={{
          flex: 1,
          marginLeft: 12,
          justifyContent: "center",
        }}
      >
        <Font fontSize={14} weight="SemiBold" color="#fff" numberOfLines={2}>
          {genericNode?.nome || "Produto"}
        </Font>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginTop: 6,
          }}
        >
          {priceOffer && priceOffer > 0 ? (
            <>
              <Font
                fontSize={12}
                color="#888"
                style={{
                  textDecorationLine: "line-through",
                }}
              >
                {formatter.number.formatNumberToCurrency(price)}
              </Font>
              <Font fontSize={16} weight="Bold" color={primaryColor}>
                {formatter.number.formatNumberToCurrency(priceOffer)}
              </Font>
            </>
          ) : (
            <Font fontSize={16} weight="Bold" color={primaryColor}>
              {formatter.number.formatNumberToCurrency(price)}
            </Font>
          )}
        </View>

        <View style={{
                marginTop: 4,
        }}>
          <Font fontSize={12} color="#888">
            Qtd: {quantity || 1}
          </Font>
        </View>
      </View>

      <TouchableOpacity
        style={{
          width: 36,
          height: 36,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          borderRadius: 8,
          alignSelf: "center",
        }}
        onPress={async () => {
          if (genericNode?.guid) {
            await removeFromCart({
              productGuid: genericNode?.guid,
              qty: 1,
            });
          }
        }}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#999" />
        ) : (
          <Ionicons name="trash-outline" size={18} color="#888" />
        )}
      </TouchableOpacity>
    </View>
  );
}
