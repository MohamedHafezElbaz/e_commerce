import { createContext } from "react";

export interface CartItem {
  id: number;
  quantity: number;
}

interface CartContextValue {
  AddToCard: (item: Pick<CartItem, "id">) => void;
  RemoveFromCart: (id: number) => void;
  UpdateCartQuantity: (id: number, quantity: number) => void;
  cartitems: CartItem[];
  AddToFavorite: (item: Pick<CartItem, "id">) => void;
  RemoveFromFavorite: (id: number) => void;
  favoriteItems: number[];
}

// ملف مستقل عن CartProvider لتوافق قاعدة Fast Refresh.
export const CartContext = createContext<CartContextValue>({
  AddToCard: () => {},
  RemoveFromCart: () => {},
  UpdateCartQuantity: () => {},
  cartitems: [],
  AddToFavorite: () => {},
  RemoveFromFavorite: () => {},
  favoriteItems: [],
});
