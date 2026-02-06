import type {
  CartStructurResponse,
  CartItemStructureResponse,
} from "../../../../client/swagger_client";

export type CartItem = CartItemStructureResponse;

export type Cart = CartStructurResponse;

export interface AddToCartParams {
  productGuid: string;
  qty?: number;
}

export interface RemoveFromCartParams {
  productGuid: string;
  qty?: number;
}

type CartInfos = {
  hasItems?: boolean;
  subtotal?: number;
  discountFixed?: number;
  discountPercentage?: number;
  totalDiscount?: number;
  total?: number;
};

export interface CartContextProps {
  cart: Cart & CartInfos;
  loading?: boolean;
  cartGuid: string | null;
  isAddingToCart: boolean;
  addToCart: (params: AddToCartParams) => Promise<void>;
  removeFromCart: (params: RemoveFromCartParams) => Promise<void>;
  /** Limpa apenas os ITENS do carrinho, mantendo o cartGuid */
  clearCart: () => Promise<void>;
  /** Limpa o cartGuid completamente (usado após finalizar pagamento) */
  resetCart: () => Promise<void>;
  refetchCart: () => Promise<void>;
}
