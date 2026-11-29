"use client";

import Image from "next/image";
import { useEffect } from "react";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/stores/cartStore";
import type { CartItem } from "@/types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const shipping = subtotal > 5000 ? 0 : 100;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative w-full max-w-md md:max-w-lg bg-white shadow-2xl h-full md:h-[90vh] flex flex-col animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b border-[#e2e8f0] sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-[#333]">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#f9f5eb] transition-colors"
            aria-label="Close cart"
          >
            <svg className="w-6 h-6 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <svg className="w-16 h-16 text-[#ddd] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-[#666] mb-2">Your cart is empty</p>
              <p className="text-sm text-[#999]">Add some beautiful textiles to get started</p>
            </div>
          ) : (
            <ul className="space-y-4" role="list" aria-label="Cart items">
              {items.map((item) => (
                <CartItemComponent key={`${item.productId}-${item.selectedSize}-${item.selectedColor}`} item={item} />
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#e2e8f0] p-4 sticky bottom-0 bg-white">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-[#666]">Subtotal</span>
                <span className="font-medium text-[#333]">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#666]">Shipping</span>
                <span className="font-medium text-[#333]">
                  {shipping === 0 ? "Free" : formatCurrency(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#666]">Tax (18%)</span>
                <span className="font-medium text-[#333]">{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#9b2c2c] pt-2 border-t border-[#e2e8f0]">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <Button variant="primary" className="w-full mb-2" size="lg" onClick={() => {
              onClose();
              window.location.href = "/checkout";
            }}>
              Proceed to Checkout
            </Button>

            <Button variant="ghost" className="w-full" onClick={clearCart}>
              Clear Cart
            </Button>

            <p className="text-center text-xs text-[#999] mt-3">
              Secure checkout · Free shipping on orders above ₹5,000
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

function CartItemComponent({ item }: { item: CartItem }) {
  const { removeItem, updateQuantity } = useCartStore();
  const price = item.product.salePrice || item.product.price;

  return (
    <li className="flex gap-3 p-3 bg-[#fdf6e3] rounded-lg">
      <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
        <Image
          src={item.product.images[0] || "/placeholder.jpg"}
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-[#333] truncate">{item.product.name}</h4>
        <p className="text-sm text-[#666]">Size: {item.selectedSize} · Color: {item.selectedColor}</p>
        <p className="text-[#9b2c2c] font-semibold mt-1">{formatCurrency(price)}</p>

        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(item.productId, item.selectedSize, item.selectedColor, item.quantity - 1)}
            className="w-8 h-8 rounded-lg border border-[#ddd] flex items-center justify-center hover:bg-white transition-colors"
            aria-label="Decrease quantity"
          >
            <svg className="w-4 h-4 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <span className="w-10 text-center font-medium">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.productId, item.selectedSize, item.selectedColor, item.quantity + 1)}
            className="w-8 h-8 rounded-lg border border-[#ddd] flex items-center justify-center hover:bg-white transition-colors"
            aria-label="Increase quantity"
          >
            <svg className="w-4 h-4 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <button
            onClick={() => removeItem(item.productId, item.selectedSize, item.selectedColor)}
            className="ml-auto text-[#ef4444] hover:text-[#dc2626] text-sm font-medium"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}