import { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import type { ProductCategory } from "@/types";
import type { ProductDetail } from "@/app/components/product-page/ProductDetailClient";

export const metadata: Metadata = {
  title: "All Collections",
  description: "Explore our complete range of traditional Indian textiles including bridal wear, casual cotton, festive collections, and contemporary designs.",
};

const collections = [
  {
    id: "bridal",
    name: "Bridal Elegance",
    description: "Exquisite silk sarees with intricate zari work for your special day",
    image: "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=800&q=80",
    productCount: 45,
    href: "/collections/bridal",
  },
  {
    id: "casual",
    name: "Everyday Grace",
    description: "Comfortable cotton weaves and handlooms for daily elegance",
    image: "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=800&q=80",
    productCount: 62,
    href: "/collections/casual",
  },
  {
    id: "festive",
    name: "Festive Radiance",
    description: "Vibrant colors and patterns perfect for celebrations",
    image: "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=800&q=80",
    productCount: 38,
    href: "/collections/festive",
  },
  {
    id: "contemporary",
    name: "Contemporary Classics",
    description: "Modern interpretations of traditional designs",
    image: "https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=800&q=80",
    productCount: 27,
    href: "/collections/contemporary",
  },
  {
    id: "menswear",
    name: "Regal Menswear",
    description: "Sherwanis, kurtas, and traditional menswear",
    image: "https://images.unsplash.com/photo-1617142014418-52531a6a459e?w=800&q=80",
    productCount: 31,
    href: "/collections/menswear",
  },
  {
    id: "accessories",
    name: "Heritage Accessories",
    description: "Jewelry, dupattas, and complementary pieces",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80",
    productCount: 19,
    href: "/collections/accessories",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center" aria-labelledby="page-title">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583394838336-acd977736f90')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#9b2c2c]/90 via-[#9b2c2c]/70 to-transparent" />
        <div className="relative container mx-auto px-6 text-center text-white">
          <h1 id="page-title" className="text-5xl md:text-7xl font-bold mb-6 font-serif leading-tight">
            Our Collections
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-light leading-relaxed">
            Curated collections for every occasion, crafted with heritage and heart
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 md:py-28 bg-[#fdf6e3]" aria-labelledby="collections-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 id="collections-title" className="text-4xl md:text-5xl font-bold text-[#9b2c2c] font-serif mb-4 relative inline-block">
              Shop by Category
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#d4af37] -mb-2" />
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">Each collection tells a story of tradition, craftsmanship, and timeless beauty</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <article key={collection.id} className="group relative rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-500">
                <a href={collection.href} className="block" aria-label={`View ${collection.name} collection - ${collection.productCount} products`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#9b2c2c]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-2xl font-bold font-serif">{collection.name}</h3>
                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                          {collection.productCount} Products
                        </span>
                      </div>
                      <p className="text-white/90 mb-4 line-clamp-2">{collection.description}</p>
                      <span className="inline-flex items-center gap-2 font-medium">
                        Explore Collection
                        <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Teaser */}
      <section className="py-20 md:py-28 bg-white" aria-labelledby="featured-teaser-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 id="featured-teaser-title" className="text-4xl md:text-5xl font-bold text-[#9b2c2c] font-serif mb-4 relative inline-block">
              Popular Picks
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#d4af37] -mb-2" />
            </h2>
            <p className="text-[#666] text-lg">Our bestsellers loved by customers across India</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: "1",
                name: "Kanchipuram Silk Saree",
                description: "Traditional Kanchipuram silk with gold zari border",
                category: "bridal" as ProductCategory,
                price: 25000,
                salePrice: 22000,
                images: ["https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=600&q=80"],
                sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 10 }],
                colors: [{ id: "1", name: "Maroon Gold", hex: "#800000" }],
                pattern: "Traditional Temple Border",
                material: "Pure Silk",
                stock: 10,
                sku: "BRD-KAN-001",
                tags: ["wedding", "traditional", "silk"],
                featured: true,
                rating: 4.8,
                reviewCount: 124,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
              {
                id: "2",
                name: "Cotton Handloom Saree",
                description: "Lightweight cotton handloom perfect for daily wear",
                category: "casual" as ProductCategory,
                price: 3500,
                images: ["https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=600&q=80"],
                sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 25 }],
                colors: [{ id: "1", name: "Indigo Blue", hex: "#3F51B5" }],
                pattern: "Block Print",
                material: "Cotton",
                stock: 25,
                sku: "CAS-COT-001",
                tags: ["daily", "handloom", "cotton"],
                featured: true,
                rating: 4.6,
                reviewCount: 89,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
              {
                id: "3",
                name: "Banarasi Festive Saree",
                description: "Rich Banarasi weave with intricate motifs",
                category: "festive" as ProductCategory,
                price: 18000,
                salePrice: 15500,
                images: ["https://images.unsplash.com/photo-1596496917758-0134600b2316?w=600&q=80"],
                sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 8 }],
                colors: [{ id: "1", name: "Royal Red", hex: "#C41E3A" }],
                pattern: "Floral Jaal",
                material: "Silk Blend",
                stock: 8,
                sku: "FES-BAN-001",
                tags: ["festival", "banarasi", "silk"],
                featured: true,
                rating: 4.9,
                reviewCount: 67,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
              {
                id: "4",
                name: "Designer Kurta Set",
                description: "Contemporary kurta with modern silhouette",
                category: "contemporary" as ProductCategory,
                price: 7500,
                images: ["https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=600&q=80"],
                sizes: [
                  { id: "1", label: "S", inStock: true, stockCount: 12 },
                  { id: "2", label: "M", inStock: true, stockCount: 15 },
                  { id: "3", label: "L", inStock: true, stockCount: 10 },
                ],
                colors: [
                  { id: "1", name: "Sage Green", hex: "#8FBC8F" },
                  { id: "2", name: "Dusty Rose", hex: "#D8A7A7" },
                ],
                pattern: "Minimal Embroidery",
                material: "Cotton Silk",
                stock: 37,
                sku: "CON-KUR-001",
                tags: ["modern", "kurta", "designer"],
                featured: true,
                rating: 4.5,
                reviewCount: 45,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
            ].map((product) => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/collections/bridal" className="inline-flex items-center gap-2 text-[#9b2c2c] font-semibold hover:text-[#7a2323] transition-colors">
              View All Products
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}