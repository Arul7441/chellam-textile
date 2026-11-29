import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, size: string, color: string, quantity?: number) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getItem: (productId: string, size: string, color: string) => CartItem | undefined;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, size, color, quantity = 1) => {
        const existingItem = get().getItem(product.id, size, color);
        if (existingItem) {
          get().updateQuantity(product.id, size, color, existingItem.quantity + quantity);
        } else {
          const newItem: CartItem = {
            productId: product.id,
            product,
            selectedSize: size,
            selectedColor: color,
            quantity,
          };
          set((state) => ({ items: [...state.items, newItem] }));
        }
        set({ isOpen: true });
      },

      removeItem: (productId, size, color) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.selectedSize === size && item.selectedColor === color)
          ),
        }));
      },

      updateQuantity: (productId, size, color, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, size, color);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.selectedSize === size && item.selectedColor === color
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      getTotalItems: () => {
      const items = get().items;
      return items.reduce((sum, item) => sum + item.quantity, 0);
    },

      getSubtotal: () =>
        get().items.reduce((sum, item) => {
          const price = item.product.salePrice || item.product.price;
          return sum + price * item.quantity;
        }, 0),

      getItem: (productId, size, color) =>
        get().items.find(
          (item) => item.productId === productId && item.selectedSize === size && item.selectedColor === color
        ),
    }),
    {
      name: "chellam-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);