"use client";

import Image from "next/image";
import { useState } from "react";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Product } from "@/types";
import { useCartStore } from "@/stores/cartStore";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "featured";
  showQuickAdd?: boolean;
}

export function ProductCard({ product, variant = "default", showQuickAdd = true }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCartStore();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.sizes.length > 0 && product.colors.length > 0) {
      addItem(product, product.sizes[0].label, product.colors[0].name);
    }
  };

  const salePrice = product.salePrice || product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discount = hasDiscount ? Math.round(((product.price - salePrice) / product.price) * 100) : 0;

  if (variant === "compact") {
    return (
      <div className="flex gap-4 p-3 bg-white rounded-lg shadow-sm border border-[#e2e8f0] hover:shadow-md transition-shadow">
        <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={product.images[0] || "/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-[#333] truncate">{product.name}</h4>
          <p className="text-sm text-[#9b2c2c] font-semibold">{formatCurrency(salePrice)}</p>
        </div>
      </div>
    );
  }

  return (
    <article
      className={cn(
        "group relative bg-white rounded-xl overflow-hidden shadow-sm border border-[#e2e8f0]",
        "hover:shadow-xl hover:border-[#d4af37] transition-all duration-300",
        variant === "featured" ? "h-full flex flex-col" : ""
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f9f5eb]">
        {product.images.length > 0 && (
          <>
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {product.images.length > 1 && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      idx === selectedImage ? "bg-white" : "bg-white/50 hover:bg-white"
                    )}
                    aria-label={`View image ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {hasDiscount && (
          <Badge variant="danger" className="absolute top-3 left-3">
            -{discount}%
          </Badge>
        )}

        {product.featured && (
          <Badge variant="info" className="absolute top-3 right-3">
            Featured
          </Badge>
        )}

        {product.stock <= 5 && product.stock > 0 && (
          <Badge variant="warning" className="absolute bottom-3 left-3">
            Only {product.stock} left
          </Badge>
        )}

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="danger" size="lg">
              Out of Stock
            </Badge>
          </div>
        )}

        {hovered && showQuickAdd && product.stock > 0 && (
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="primary"
              size="sm"
              onClick={handleQuickAdd}
              className="gap-1"
              aria-label={`Quick add ${product.name} to cart`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Quick Add
            </Button>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-[#666] uppercase tracking-wide">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>
          {product.subCategory && (
            <span className="text-xs text-[#999]">· {product.subCategory}</span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-[#333] mb-2 line-clamp-2 group-hover:text-[#9b2c2c] transition-colors">
          {product.name}
        </h3>

        {product.pattern && (
          <p className="text-sm text-[#666] mb-2">{product.pattern}</p>
        )}

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-[#9b2c2c]">{formatCurrency(salePrice)}</span>
          {hasDiscount && (
            <span className="text-sm text-[#999] line-through">{formatCurrency(product.price)}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3" aria-label="Available colors">
          {product.colors.slice(0, 5).map((color) => (
            <button
              key={color.id}
              className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110"
              style={{ backgroundColor: color.hex, borderColor: color.hex }}
              aria-label={`Color: ${color.name}`}
              title={color.name}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="w-6 h-6 rounded-full border border-[#ddd] flex items-center justify-center text-xs text-[#666]">
              +{product.colors.length - 5}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-4" aria-label="Available sizes">
          {product.sizes.slice(0, 6).map((size) => (
            <span
              key={size.id}
              className={cn(
                "px-2 py-0.5 text-xs rounded border transition-colors",
                size.inStock
                  ? "border-[#d4af37] text-[#9b2c2c] bg-[#fdf6e3]"
                  : "border-[#ddd] text-[#ccc] line-through"
              )}
            >
              {size.label}
            </span>
          ))}
        </div>

        {showQuickAdd && product.stock > 0 && (
          <Button
            variant="outline"
            className="w-full"
            onClick={handleQuickAdd}
            disabled={product.stock === 0}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Add to Cart
          </Button>
        )}
      </div>
    </article>
  );
}