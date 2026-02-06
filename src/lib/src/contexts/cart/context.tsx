import React, { useState, useContext, useCallback, createContext } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { api } from "../../utils";

import type {
  CartContextProps,
  AddToCartParams,
  RemoveFromCartParams,
} from "./types";
import { client } from "../../../../../src/client";
import { useLoadCart } from "./use-load-cart";

const CartContext = createContext<CartContextProps>({
  cart: {},
  cartGuid: null,
  isAddingToCart: false,
  addToCart: async () => {},
  removeFromCart: async () => {},
  clearCart: async () => {},
  resetCart: async () => {},
  refetchCart: async () => {},
});

interface CartProviderProps {
  children: React.ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [loading, setLoading] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const {
    cart,
    refetch,
    cartGuid,
    isFetching,
    setCartGuid,
    STORAGE_CART_GUID_KEY,
  } = useLoadCart();

  const saveCartGuid = useCallback(async (guid: string) => {
    await AsyncStorage.setItem(STORAGE_CART_GUID_KEY, guid);
    setCartGuid(guid);
  }, []);

  const addToCart = useCallback(
    async ({ productGuid, qty = 1 }: AddToCartParams) => {
      try {
        setIsAddingToCart(true);

        const response = await client({
          url: "/cart/add",
          method: "post",
          body: {
            requestBody: {
              cartGuid: (cartGuid || "") as string,
              productGuid,
              qty,
            },
          },
        });

        const responseItem = response?.item;

        if (!cartGuid && responseItem?.cartGuid) {
          await saveCartGuid(responseItem.cartGuid);
        }

        await refetch();

        setIsAddingToCart(false);
      } catch(err) {
        throw err
      } finally {
        setIsAddingToCart(false);
      }
    },
    [cartGuid, saveCartGuid, refetch],
  );

  const removeFromCart = useCallback(
    async ({ productGuid, qty = 1 }: RemoveFromCartParams) => {
      setLoading(true);

      await client({
        url: "/cart/remove",
        method: "post",
        body: {
          requestBody: {
            cartGuid: cartGuid as string,
            productGuid,
            qty,
          },
        },
      });

      await refetch();

      setLoading(false);
    },
    [cartGuid, refetch],
  );

  const clearCart = useCallback(async () => {
    if (!cartGuid) return;

    await api({
      url: `/cart/clear?guid=${cartGuid}`,
      method: "put",
    });

    await refetch();
  }, [cartGuid, refetch]);

  const resetCart = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_CART_GUID_KEY);
    setCartGuid(null);
  }, [STORAGE_CART_GUID_KEY, setCartGuid]);

  const refetchCart = useCallback(async () => {
    if (cartGuid) {
      await refetch();
    }
  }, [cartGuid, refetch]);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartGuid,
        loading: loading || isFetching,
        isAddingToCart,
        addToCart,
        removeFromCart,
        clearCart,
        resetCart,
        refetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error("useCart() must be used within a CartProvider");
  }

  return context;
}
