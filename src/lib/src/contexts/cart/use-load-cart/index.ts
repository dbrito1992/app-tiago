import { useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { client } from "../../../../../../src/client";
import { Cart, useAuth } from "../..";
import { useAuthQuery } from "../../../hooks/use-auth-query";

const STORAGE_CART_GUID_KEY = "@cart_guid";

export function useLoadCart() {
  const [cartGuid, setCartGuid] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        const storedCartGuid = await AsyncStorage.getItem(
          STORAGE_CART_GUID_KEY,
        );
        if (storedCartGuid) {
          setCartGuid(storedCartGuid);
        }
      } catch (error) {
        console.error("[Cart] Error loading cartGuid from storage:", error);
      } finally {
        setIsInitialized(true);
      }
    })();
  }, []);

  const {
    data: cartData,
    isFetching,
    refetch,
  } = useAuthQuery({
    queryKey: ["cart", cartGuid],
    queryFn: async () => {
      if (!cartGuid) return null;

      const response = await client({
        url: "/cart/{guid}",
        method: "get",
        body: {
          params: {
            guid: cartGuid,
          },
        },
      });

      return response?.item;
    },
    enabled: !!user && !!cartGuid && isInitialized,
  });

  const cart: Cart | null = cartData || {};

  const cartItems = cart?.cartItems || [];

  const hasItems = cartItems.length > 0;
  const subtotal = cart?.total || 0;
  const discountFixed = cart?.discount?.fixed || 0;
  const discountPercentage = cart?.discount?.percentage || 0;
  const totalDiscount = discountFixed + (subtotal * discountPercentage) / 100;
  const total = subtotal - totalDiscount;

  return {
    cart: {
      ...cart,
      hasItems,
      subtotal,
      discountFixed,
      discountPercentage,
      totalDiscount,
      total,
    },
    isFetching,
    refetch,
    setCartGuid,
    cartGuid,
    STORAGE_CART_GUID_KEY,
  };
}
