import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/ProductCard";
import { slugify } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";
import type { Metadata } from "next";
import ProductDetailClient, { ProductDetail } from "@/app/components/product-page/ProductDetailClient";

const allProducts: ProductDetail[] = [
  {
    id: "1",
    name: "Kanchipuram Silk Saree",
    description: "Traditional Kanchipuram silk with gold zari border. This exquisite saree features intricate temple border designs woven with pure gold zari threads. The rich maroon body is complemented by a contrasting gold border and pallu, making it perfect for weddings and special occasions.",
    category: "bridal" as ProductCategory,
    shortDescription: "Traditional Kanchipuram silk with gold zari border",
    price: 25000,
    salePrice: 22000,
    images: [
      "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
      "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=800&q=80",
      "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=800&q=80",
    ],
    sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 10 }],
    colors: [
      { id: "1", name: "Maroon Gold", hex: "#800000" },
      { id: "2", name: "Royal Blue Gold", hex: "#4169E1" },
      { id: "3", name: "Emerald Green Gold", hex: "#2E8B57" },
    ],
    pattern: "Traditional Temple Border",
    material: "Pure Silk",
    stock: 10,
    sku: "BRD-KAN-001",
    tags: ["wedding", "traditional", "silk"],
    featured: true,
    rating: 4.8,
    reviewCount: 124,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Cotton Handloom Saree",
    description: "Lightweight cotton handloom perfect for daily wear. Handwoven by skilled artisans using traditional techniques, this saree offers exceptional comfort and breathability. The indigo blue color with subtle block prints adds a touch of elegance to your everyday wardrobe.",
    category: "casual" as ProductCategory,
    shortDescription: "Lightweight cotton handloom perfect for daily wear",
    price: 3500,
    images: [
      "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    ],
    sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 25 }],
    colors: [
      { id: "1", name: "Indigo Blue", hex: "#3F51B5" },
      { id: "2", name: "Maroon", hex: "#800000" },
      { id: "3", name: "Mustard Yellow", hex: "#FFDB58" },
    ],
    pattern: "Block Print",
    material: "Cotton",
    stock: 25,
    sku: "CAS-COT-001",
    tags: ["daily", "handloom", "cotton"],
    featured: true,
    rating: 4.6,
    reviewCount: 89,
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    name: "Banarasi Festive Saree",
    description: "Rich Banarasi weave with intricate floral motifs. This luxurious silk blend saree features traditional jaal patterns with gold and silver zari work. Perfect for festivals, weddings, and special celebrations.",
    category: "festive" as ProductCategory,
    shortDescription: "Rich Banarasi weave with intricate motifs",
    price: 18000,
    salePrice: 15500,
    images: [
      "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    ],
    sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 8 }],
    colors: [
      { id: "1", name: "Royal Red", hex: "#C41E3A" },
      { id: "2", name: "Deep Purple", hex: "#4B0082" },
      { id: "3", name: "Gold Beige", hex: "#F5F5DC" },
    ],
    pattern: "Floral Jaal",
    material: "Silk Blend",
    stock: 8,
    sku: "FES-BAN-001",
    tags: ["festival", "banarasi", "silk"],
    featured: true,
    rating: 4.9,
    reviewCount: 67,
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-12"),
  },
  {
    id: "4",
    name: "Designer Kurta Set",
    description: "Contemporary kurta with modern silhouette. This designer set includes a kurta with minimal embroidery, matching bottoms, and a coordinating dupatta. Perfect for festive occasions and casual gatherings.",
    category: "contemporary" as ProductCategory,
    shortDescription: "Contemporary kurta with modern silhouette",
    price: 7500,
    images: [
      "https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    ],
    sizes: [
      { id: "1", label: "S", inStock: true, stockCount: 12 },
      { id: "2", label: "M", inStock: true, stockCount: 15 },
      { id: "3", label: "L", inStock: true, stockCount: 10 },
      { id: "4", label: "XL", inStock: true, stockCount: 5 },
    ],
    colors: [
      { id: "1", name: "Sage Green", hex: "#8FBC8F" },
      { id: "2", name: "Dusty Rose", hex: "#D8A7A7" },
      { id: "3", name: "Navy Blue", hex: "#000080" },
    ],
    pattern: "Minimal Embroidery",
    material: "Cotton Silk",
    stock: 37,
    sku: "CON-KUR-001",
    tags: ["modern", "kurta", "designer"],
    featured: true,
    rating: 4.5,
    reviewCount: 45,
    createdAt: new Date("2024-01-08"),
    updatedAt: new Date("2024-01-08"),
  },
];

function getRelatedProducts(product: ProductDetail): ProductDetail[] {
  // Same category first, then other products to fill up to 4
  const sameCategory = allProducts.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = allProducts.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, 4) as ProductDetail[];
}

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = allProducts.find(p => slugify(p.name) === resolvedParams.slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription || product.description,
    openGraph: {
      title: `${product.name} | Chellam Textile`,
      description: product.shortDescription || product.description,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
      type: "website",
    },
    other: {
      "product:price:amount": product.salePrice || product.price,
      "product:price:currency": "INR",
      "product:availability": product.stock > 0 ? "in stock" : "out of stock",
    },
  };
}

async function getProductBySlug(slug: string): Promise<ProductDetail | undefined> {
  return allProducts.find(p => slugify(p.name) === slug) as ProductDetail | undefined;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold text-[#9b2c2c] mb-4">Product Not Found</h1>
          <p className="text-[#666] mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <a href="/collections" className="inline-flex items-center gap-2 bg-[#9b2c2c] text-white px-6 py-3 rounded-lg hover:bg-[#7a2323] transition-colors">
            Browse Collections
          </a>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={getRelatedProducts(product)}
    />
  );
}