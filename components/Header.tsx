"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/stores/cartStore";
import { CartDrawer } from "./CartDrawer";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Use a stable subscription to track cart count changes
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    // Get initial cart count
    setCartCount(0); // Start with 0 to match server render

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Subscribe to cart store changes after hydration
  useEffect(() => {
    // Get initial state
    setCartCount(useCartStore.getState().items.reduce((sum, item) => sum + item.quantity, 0));

    // Subscribe to changes (zustand v5: subscribe takes a single selector function)
    const unsubscribe = useCartStore.subscribe(
      (state) => state.items.reduce((sum, item) => sum + item.quantity, 0)
    );

    return unsubscribe;
  }, []);

  const { isOpen, toggleCart } = useCartStore();

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-md border-b border-[#e2e8f0]"
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2" aria-label="Chellam Textile Home">
              <span className="text-2xl md:text-3xl font-bold text-[#9b2c2c]">Chellam</span>
              <span className="text-2xl md:text-3xl font-bold text-[#d4af37]">Textile</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8" role="navigation" aria-label="Main navigation">
              <Link href="#collections" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors">
                Collections
              </Link>
              <Link href="#lookbook" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors">
                Lookbook
              </Link>
              <Link href="#about" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors">
                About Us
              </Link>
              <Link href="/admin" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors">
                Admin
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <button
                className="hidden md:flex items-center gap-1 p-2 rounded-lg hover:bg-[#f9f5eb] transition-colors"
                aria-label="Search"
              >
                <svg className="w-5 h-5 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button
                className="relative p-2 rounded-lg hover:bg-[#f9f5eb] transition-colors"
                onClick={toggleCart}
                aria-label={`Shopping cart, ${cartCount} items`}
              >
                <svg className="w-6 h-6 text-[#333]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#9b2c2c] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              <button
                className="md:hidden p-2 rounded-lg hover:bg-[#f9f5eb] transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                <svg className="w-6 h-6 text-[#333]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-[#e2e8f0] animate-slide-down">
              <nav className="flex flex-col gap-4" role="navigation" aria-label="Mobile navigation">
                <Link href="#collections" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors py-2">
                  Collections
                </Link>
                <Link href="#lookbook" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors py-2">
                  Lookbook
                </Link>
                <Link href="#about" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors py-2">
                  About Us
                </Link>
                <Link href="/admin" className="font-medium text-[#333] hover:text-[#9b2c2c] transition-colors py-2">
                  Admin Dashboard
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartDrawer isOpen={isOpen} onClose={toggleCart} />
    </>
  );
}