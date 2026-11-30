import { useEffect, useState, type ReactNode } from "react";
import { CartContext, type CartItem } from "./CartContextValue";

// استخدمنا مفتاحًا جديدًا حتى لا تُحمّل السلة القديمة التي كانت تحتوي على كل المنتجات.
const CART_STORAGE_KEY = "selected-cart-items-v2";
const FAVORITES_STORAGE_KEY = "favorite-product-ids-v1";

const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartitems, setCartitems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) return [];

    // أضف كمية افتراضية للعناصر المحفوظة قبل إضافة ميزة التحكم في الكمية.
    return (JSON.parse(savedCart) as Partial<CartItem>[]).map((item) => ({
      id: item.id ?? 0,
      quantity: item.quantity ?? 1,
    }));
  });
  const [favoriteItems, setFavoriteItems] = useState<number[]>(() => {
    const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!savedFavorites) return [];

    try {
      const ids = JSON.parse(savedFavorites) as unknown;
      return Array.isArray(ids)
        ? [...new Set(ids.filter((id): id is number => Number.isInteger(id) && id > 0))]
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartitems));
  }, [cartitems]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteItems));
  }, [favoriteItems]);

  const AddToCard = (item: Pick<CartItem, "id">) => {
    setCartitems((prevItems) =>
      prevItems.some((cartItem) => cartItem.id === item.id)
        ? prevItems
        : [...prevItems, { id: item.id, quantity: 1 }],
    );
  };

  const RemoveFromCart = (id: number) => {
    setCartitems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const UpdateCartQuantity = (id: number, quantity: number) => {
    setCartitems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    );
  };

  const AddToFavorite = (item: Pick<CartItem, "id">) => {
    setFavoriteItems((prevItems) =>
      prevItems.includes(item.id) ? prevItems : [...prevItems, item.id],
    );
  };

  const RemoveFromFavorite = (id: number) => {
    setFavoriteItems((prevItems) => prevItems.filter((itemId) => itemId !== id));
  };

  return (
    <CartContext.Provider
      value={{
        AddToCard,
        RemoveFromCart,
        UpdateCartQuantity,
        cartitems,
        AddToFavorite,
        RemoveFromFavorite,
        favoriteItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
