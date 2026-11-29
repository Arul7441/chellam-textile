"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/ProductCard";
import { useCartStore } from "@/stores/cartStore";
import { cn, formatCurrency } from "@/lib/utils";
import {
  Star,
  Check,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import type { ProductCategory, Size, Color, Product } from "@/types";

export interface ProductDetail extends Product {
  id: string;
  name: string;
  description: string;
  shortDescription?: string;
  category: ProductCategory;
  subCategory?: string;
  price: number;
  salePrice?: number;
  images: string[];
  sizes: Size[];
  colors: Color[];
  pattern?: string;
  material: string;
  stock: number;
  sku: string;
  tags: string[];
  featured: boolean;
  rating?: number;
  reviewCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface ProductDetailClientProps {
  product: ProductDetail;
  relatedProducts?: ProductDetail[];
}

export default function ProductDetailClient({ product, relatedProducts = [] }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "details" | "reviews">("description");
  const { addItem } = useCartStore();
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();

  const currentPrice = product.salePrice || product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount ? Math.round(((product.price - product.salePrice!) / product.price) * 100) : 0;
  const inStock = product.stock > 0;
  const selectedColorObj = product.colors[selectedColor];
  const selectedSizeObj = product.sizes[selectedSize];
  const maxQuantity = selectedSizeObj?.stockCount || product.stock;

  const handleAddToCart = () => {
    if (!inStock || !selectedSizeObj.inStock) return;

    addItem(product, selectedSizeObj.label, selectedColorObj.name, quantity);

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const handleBuyNow = () => {
    if (!inStock || !selectedSizeObj.inStock) return;
    addItem(product, selectedSizeObj.label, selectedColorObj.name, quantity);
    router.push("/checkout");
  };

  return (
    <main className="min-h-screen">
      <Header />

      {/* Breadcrumb */}
      <nav className="bg-white border-b border-[#e2e8f0] py-4" aria-label="Breadcrumb">
        <div className="container mx-auto px-6">
          <ol className="flex items-center gap-2 text-sm text-[#666]">
            <li><a href="/" className="hover:text-[#9b2c2c]">Home</a></li>
            <li aria-hidden="true" className="text-[#ddd]">/</li>
            <li><a href="/collections" className="hover:text-[#9b2c2c]">Collections</a></li>
            <li aria-hidden="true" className="text-[#ddd]">/</li>
            <li><a href={`/collections/${product.category}`} className="hover:text-[#9b2c2c]">{product.category.charAt(0).toUpperCase() + product.category.slice(1)}</a></li>
            <li aria-hidden="true" className="text-[#ddd]">/</li>
            <li className="text-[#333] font-medium truncate max-w-[200px]" aria-current="page">{product.name}</li>
          </ol>
        </div>
      </nav>

      {/* Product Content */}
      <section className="py-12 bg-[#fdf6e3]" aria-labelledby="product-name">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-white shadow-lg" role="region" aria-label="Product image gallery">
                <button
                  onClick={() => setShowLightbox(true)}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10"
                  aria-label="View fullscreen"
                >
                  <Eye className="w-5 h-5 text-[#333]" />
                </button>
                <img
                  src={product.images[selectedImage]}
                  alt={`${product.name} - ${product.colors[selectedColor].name}`}
                  className="w-full h-full object-cover transition-opacity duration-300"
                  loading="eager"
                />
                {hasDiscount && (
                  <Badge variant="danger" className="absolute top-4 left-4 z-10">
                    {discountPercent}% OFF
                  </Badge>
                )}
                {!inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                    <Badge variant="danger" className="text-lg px-6 py-3">Out of Stock</Badge>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-4" role="list" aria-label="Product thumbnails">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${selectedImage === index ? "border-[#9b2c2c]" : "border-transparent hover:border-[#d4af37]"}`}
                    aria-label={`View image ${index + 1}`}
                    aria-current={selectedImage === index ? "true" : "false"}
                    role="listitem"
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Color Swatches */}
              {product.colors.length > 1 && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#333]">Color</label>
                  <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Select color">
                    {product.colors.map((color, index) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(index)}
                        className={`relative w-10 h-10 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${selectedColor === index ? "border-[#9b2c2c] scale-110" : "border-transparent hover:border-[#ddd]"}`}
                        aria-label={color.name}
                        aria-pressed={selectedColor === index}
                        role="radio"
                      >
                        <span className="w-7 h-7 rounded-full border border-[#ddd]" style={{ backgroundColor: color.hex }} />
                        {selectedColor === index && (
                          <svg className="absolute w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                  <p className="text-sm text-[#666]">{product.colors[selectedColor].name}</p>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes.length > 1 && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#333]">Size</label>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
                    {product.sizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => size.inStock && setSelectedSize(product.sizes.indexOf(size))}
                        disabled={!size.inStock}
                        className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all duration-200 min-w-[60px] ${selectedSize === product.sizes.indexOf(size) ? "border-[#9b2c2c] bg-[#9b2c2c] text-white" : "border-[#ddd] text-[#333] hover:border-[#d4af37]"} ${!size.inStock && "opacity-50 cursor-not-allowed border-[#ddd] text-[#999]"}`}
                        aria-label={`${size.label} ${size.inStock ? `(${size.stockCount} left)` : "Out of stock"}`}
                        aria-pressed={selectedSize === product.sizes.indexOf(size)}
                        role="radio"
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                  {selectedSizeObj && !selectedSizeObj.inStock && (
                    <p className="text-sm text-[#ef4444]">This size is currently out of stock</p>
                  )}
                </div>
              )}

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 pt-4 border-t border-[#e2e8f0]">
                <div className="flex items-center gap-2 text-sm text-[#666]">
                  <Truck className="w-5 h-5 text-[#9b2c2c]" />
                  <span>Free shipping on orders ₹5000+</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#666]">
                  <Shield className="w-5 h-5 text-[#9b2c2c]" />
                  <span>100% Authentic Guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#666]">
                  <RotateCcw className="w-5 h-5 text-[#9b2c2c]" />
                  <span>Easy 15-day returns</span>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category & Name */}
              <div>
                <a href={`/collections/${product.category}`} className="text-sm text-[#9b2c2c] hover:underline mb-2 inline-block">
                  {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </a>
                <h1 id="product-name" className="text-3xl md:text-4xl font-bold text-[#333] font-semibold leading-tight">
                  {product.name}
                </h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-[#ddd]"}`}
                    />
                  ))}
                </div>
                <span className="text-lg font-bold text-[#333]">{(product.rating || 0).toFixed(1)}</span>
                <span className="text-[#666]">({product.reviewCount || 0} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 flex-wrap">
                <span className="text-3xl font-bold text-[#9b2c2c]">
                  {formatCurrency(currentPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-2xl text-[#999] line-through">
                    {formatCurrency(product.price)}
                  </span>
                )}
                {hasDiscount && (
                  <Badge variant="danger">{discountPercent}% OFF</Badge>
                )}
              </div>

              {/* Description */}
              <p className="text-[#666] leading-relaxed text-lg border-t border-[#e2e8f0] pt-6">
                {product.description}
              </p>

              {/* Quantity Selector */}
              <div className="border-t border-[#e2e8f0] pt-6">
                <label htmlFor="quantity" className="block text-sm font-medium text-[#333] mb-3">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-[#ddd] rounded-lg overflow-hidden" role="group" aria-label="Quantity">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="px-4 py-3 hover:bg-[#f1f5f9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-5 h-5 text-[#333]" />
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        if (!isNaN(val)) {
                          setQuantity(Math.min(Math.max(1, val), maxQuantity));
                        } else if (e.target.value === "") {
                          setQuantity(1);
                        }
                      }}
                      className="w-16 text-center border-x border-[#ddd] focus:outline-none"
                      min="1"
                      max={maxQuantity}
                      aria-label="Quantity"
                    />
                    <button
                      onClick={() => setQuantity(q => Math.min(maxQuantity, q + 1))}
                      disabled={quantity >= maxQuantity}
                      className="px-4 py-3 hover:bg-[#f1f5f9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-5 h-5 text-[#333]" />
                    </button>
                  </div>
                  <span className="text-sm text-[#666]">
                    {inStock ? `Only ${maxQuantity} left in stock` : "Out of stock"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[#e2e8f0]">
                <Button
                  onClick={handleAddToCart}
                  disabled={!inStock || !selectedSizeObj?.inStock}
                  className="flex-1 py-4 text-lg"
                  size="lg"
                >
                  {addedToCart ? (
                    <span className="flex items-center justify-center gap-2">
                      <Check className="w-5 h-5" />
                      Added to Cart
                    </span>
                  ) : (
                    "Add to Cart"
                  )}
                </Button>
                <Button
                  onClick={handleBuyNow}
                  variant="outline"
                  disabled={!inStock || !selectedSizeObj?.inStock}
                  className="flex-1 py-4 text-lg border-2"
                  size="lg"
                >
                  Buy Now
                </Button>
              </div>

              {/* Wishlist & Share */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#e2e8f0]">
                <button
                  className="p-3 border border-[#ddd] rounded-lg hover:bg-[#f1f5f9] hover:border-[#d4af37] transition-colors"
                  aria-label="Add to wishlist"
                >
                  <Heart className="w-6 h-6 text-[#666] hover:text-[#ef4444]" />
                </button>
                <button
                  className="p-3 border border-[#ddd] rounded-lg hover:bg-[#f1f5f9] hover:border-[#d4af37] transition-colors"
                  aria-label="Share product"
                >
                  <Share2 className="w-6 h-6 text-[#666]" />
                </button>
              </div>

              {/* Product Details Tabs */}
              <div className="border-t border-[#e2e8f0] pt-6">
                <div className="flex border-b border-[#e2e8f0] mb-6" role="tablist" aria-label="Product details">
                  {["description", "details", "reviews"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as typeof activeTab)}
                      role="tab"
                      aria-selected={activeTab === tab}
                      aria-controls={`${tab}-panel`}
                      id={`${tab}-tab`}
                      className={`px-6 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${activeTab === tab ? "border-[#9b2c2c] text-[#9b2c2c]" : "border-transparent text-[#666] hover:text-[#333]"}`}
                    >
                      {tab === "description" ? "Description" : tab === "details" ? "Details & Care" : `Reviews (${product.reviewCount})`}
                    </button>
                  ))}
                </div>

                <div id="description-panel" role="tabpanel" aria-labelledby="description-tab" hidden={activeTab !== "description"}>
                  <div className="prose prose-[#333] max-w-none">
                    <p className="leading-relaxed">{product.description}</p>
                    <h4 className="font-bold text-[#333] mt-6 mb-3">Key Features</h4>
                    <ul className="list-disc list-inside space-y-2 text-[#666]">
                      <li>Handcrafted by master artisans</li>
                      <li>Authentic traditional techniques</li>
                      <li>Premium quality materials</li>
                      <li>Perfect for special occasions</li>
                    </ul>
                  </div>
                </div>

                <div id="details-panel" role="tabpanel" aria-labelledby="details-tab" hidden={activeTab !== "details"}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <h4 className="font-bold text-[#333]">Product Details</h4>
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-[#666]">SKU</dt>
                          <dd className="font-medium text-[#333] font-mono">{product.sku}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#666]">Material</dt>
                          <dd className="font-medium text-[#333]">{product.material}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#666]">Pattern</dt>
                          <dd className="font-medium text-[#333]">{product.pattern}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#666]">Category</dt>
                          <dd className="font-medium text-[#333] capitalize">{product.category}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#666]">Colors Available</dt>
                          <dd className="font-medium text-[#333]">{product.colors.length}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#666]">Sizes Available</dt>
                          <dd className="font-medium text-[#333]">{product.sizes.length}</dd>
                        </div>
                      </dl>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-bold text-[#333]">Care Instructions</h4>
                      <ul className="list-disc list-inside space-y-2 text-sm text-[#666]">
                        <li>Dry clean only for silk products</li>
                        <li>Hand wash cold for cotton items</li>
                        <li>Do not bleach</li>
                        <li>Iron on low heat</li>
                        <li>Store in a cool, dry place</li>
                        <li>Avoid direct sunlight</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div id="reviews-panel" role="tabpanel" aria-labelledby="reviews-tab" hidden={activeTab !== "reviews"}>
                  <div className="space-y-6">
                    {[
                      {
                        id: "1",
                        author: "Priya M.",
                        location: "Chennai",
                        rating: 5,
                        title: "Absolutely stunning!",
                        comment: "The quality and craftsmanship exceeded my expectations. The silk saree I purchased for my wedding was absolutely breathtaking - every detail was perfect. The gold zari work is intricate and the color is exactly as shown.",
                        date: "2024-01-10",
                        verified: true,
                      },
                      {
                        id: "2",
                        author: "Rajesh K.",
                        location: "Bangalore",
                        rating: 5,
                        title: "Best quality traditional wear",
                        comment: "I've been a loyal customer for years. The attention to detail, the authenticity of the fabrics, and the exceptional customer service make Chellam Textile my go-to for all special occasions.",
                        date: "2024-01-08",
                        verified: true,
                      },
                      {
                        id: "3",
                        author: "Anita R.",
                        location: "Mumbai",
                        rating: 4,
                        title: "Beautiful but delivery took time",
                        comment: "As someone who appreciates traditional textiles, I was impressed by the variety and quality. The customer service team helped me find the perfect piece for my mother's anniversary gift. Only downside was delivery took a few extra days.",
                        date: "2024-01-05",
                        verified: true,
                      },
                    ].map((review) => (
                      <article key={review.id} className="bg-white p-6 rounded-xl shadow-sm border border-[#e2e8f0]">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#fdf6e3] rounded-full flex items-center justify-center text-[#9b2c2c] font-bold">
                              {review.author.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-[#333]">{review.author}</p>
                              <p className="text-sm text-[#9b2c2c]">{review.location}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#333]">{review.rating}/5</span>
                            <div className="flex gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-[#ddd]"}`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <h4 className="font-semibold text-[#333] mb-2">{review.title}</h4>
                        <p className="text-[#666] leading-relaxed">{review.comment}</p>
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#e2e8f0] text-sm text-[#999]">
                          <time dateTime={review.date}>{new Date(review.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</time>
                          {review.verified && (
                            <span className="flex items-center gap-1 text-[#10b981]">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Verified Purchase
                            </span>
                          )}
                        </div>
                      </article>
                    ))}
                    <div className="text-center pt-6">
                      <Button variant="outline" className="w-full sm:w-auto">
                        View All Reviews
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20" aria-labelledby="related-title">
              <h2 id="related-title" className="text-3xl font-bold text-[#9b2c2c] font-semibold mb-8 relative inline-block">
                You May Also Like
                <span className="absolute bottom-0 left-0 w-20 h-1 bg-[#d4af37] -mb-2" />
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts
                  .filter(p => p.id !== product.id)
                  .slice(0, 4)
                  .map((related) => (
                    <ProductCard key={related.id} product={related} variant="default" />
                  ))}
              </div>
            </section>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Image zoom">
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-6 right-6 p-2 text-white hover:text-[#d4af37] transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={() => setSelectedImage(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
            className="absolute left-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <div className="relative max-w-5xl max-h-[90vh]">
            <img
              src={product.images[selectedImage]}
              alt={`${product.name} - Zoomed view`}
              className="max-w-full max-h-[90vh] object-contain"
            />
          </div>
          <button
            onClick={() => setSelectedImage(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
            className="absolute right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-3 h-3 rounded-full transition-all ${selectedImage === index ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"}`}
                aria-label={`Go to image ${index + 1}`}
                aria-current={selectedImage === index ? "true" : "false"}
              />
            ))}
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}