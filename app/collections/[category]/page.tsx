import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import CategoryPageClient from "@/app/components/category/CategoryPageClient";
import type { Product, ProductCategory } from "@/types";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

const categoryData: Record<
  string,
  { name: string; description: string; image: string }
> = {
  bridal: {
    name: "Bridal Elegance",
    description:
      "Exquisite silk sarees with intricate zari work for your special day",
    image:
      "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=800&q=80",
  },
  casual: {
    name: "Everyday Grace",
    description: "Comfortable cotton weaves and handlooms for daily elegance",
    image:
      "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=800&q=80",
  },
  festive: {
    name: "Festive Radiance",
    description: "Vibrant colors and patterns perfect for celebrations",
    image:
      "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=800&q=80",
  },
  contemporary: {
    name: "Contemporary Classics",
    description: "Modern interpretations of traditional designs",
    image:
      "https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=800&q=80",
  },
  menswear: {
    name: "Regal Menswear",
    description: "Sherwanis, kurtas, and traditional menswear",
    image:
      "https://images.unsplash.com/photo-1617142014418-52531a6a459e?w=800&q=80",
  },
  accessories: {
    name: "Heritage Accessories",
    description: "Jewelry, dupattas, and complementary pieces",
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80",
  },
};

const mockProductsByCategory: Record<string, Product[]> = {
  bridal: [
    {
      id: "1",
      name: "Kanchipuram Silk Saree",
      description: "Traditional Kanchipuram silk with gold zari border",
      category: "bridal",
      price: 25000,
      salePrice: 22000,
      images: [
        "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 10 }],
      colors: [{ id: "1", name: "Maroon Gold", hex: "#800000" }],
      pattern: "Traditional Temple Border",
      material: "Pure Silk",
      stock: 10,
      sku: "BRD-KAN-001",
      tags: ["wedding", "traditional", "silk"],
      featured: true,
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date("2024-01-15"),
    },
    {
      id: "5",
      name: "Banarasi Bridal Saree",
      description: "Heavy Banarasi weave with intricate meenakari work",
      category: "bridal",
      price: 45000,
      salePrice: 39500,
      images: [
        "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 5 }],
      colors: [{ id: "1", name: "Crimson Gold", hex: "#DC143C" }],
      pattern: "Floral Jaal with Meenakari",
      material: "Pure Silk",
      stock: 5,
      sku: "BRD-BAN-002",
      tags: ["wedding", "banarasi", "bridal"],
      featured: true,
      createdAt: new Date("2024-01-14"),
      updatedAt: new Date("2024-01-14"),
    },
    {
      id: "6",
      name: "Patola Silk Saree",
      description: "Double ikat Patola from Gujarat with geometric patterns",
      category: "bridal",
      price: 38000,
      images: [
        "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 3 }],
      colors: [{ id: "1", name: "Red White", hex: "#FF0000" }],
      pattern: "Geometric Double Ikat",
      material: "Pure Silk",
      stock: 3,
      sku: "BRD-PAT-001",
      tags: ["wedding", "patola", "gujarat"],
      featured: false,
      createdAt: new Date("2024-01-13"),
      updatedAt: new Date("2024-01-13"),
    },
    {
      id: "7",
      name: "Mysore Silk Saree",
      description: "Luxurious Mysore silk with rich gold zari",
      category: "bridal",
      price: 22000,
      salePrice: 19500,
      images: [
        "https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 8 }],
      colors: [{ id: "1", name: "Royal Blue Gold", hex: "#4169E1" }],
      pattern: "Traditional Paisley",
      material: "Pure Silk",
      stock: 8,
      sku: "BRD-MYS-001",
      tags: ["wedding", "mysore", "silk"],
      featured: false,
      createdAt: new Date("2024-01-12"),
      updatedAt: new Date("2024-01-12"),
    },
  ],
  casual: [
    {
      id: "2",
      name: "Cotton Handloom Saree",
      description: "Lightweight cotton handloom perfect for daily wear",
      category: "casual",
      price: 3500,
      images: [
        "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 25 }],
      colors: [{ id: "1", name: "Indigo Blue", hex: "#3F51B5" }],
      pattern: "Block Print",
      material: "Cotton",
      stock: 25,
      sku: "CAS-COT-001",
      tags: ["daily", "handloom", "cotton"],
      featured: true,
      createdAt: new Date("2024-01-10"),
      updatedAt: new Date("2024-01-10"),
    },
    {
      id: "8",
      name: "Linen Cotton Saree",
      description: "Breathable linen-cotton blend for summer comfort",
      category: "casual",
      price: 4200,
      salePrice: 3800,
      images: [
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 18 }],
      colors: [{ id: "1", name: "Sage Green", hex: "#8FBC8F" }],
      pattern: "Minimal Stripes",
      material: "Linen Cotton",
      stock: 18,
      sku: "CAS-LIN-001",
      tags: ["summer", "linen", "daily"],
      featured: false,
      createdAt: new Date("2024-01-09"),
      updatedAt: new Date("2024-01-09"),
    },
    {
      id: "9",
      name: "Khadi Cotton Saree",
      description: "Authentic khadi with natural texture and comfort",
      category: "casual",
      price: 2800,
      images: [
        "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 30 }],
      colors: [{ id: "1", name: "Natural White", hex: "#F5F5DC" }],
      pattern: "Plain Weave",
      material: "Khadi Cotton",
      stock: 30,
      sku: "CAS-KHA-001",
      tags: ["khadi", "natural", "handloom"],
      featured: false,
      createdAt: new Date("2024-01-08"),
      updatedAt: new Date("2024-01-08"),
    },
  ],
  festive: [
    {
      id: "3",
      name: "Banarasi Festive Saree",
      description: "Rich Banarasi weave with intricate motifs",
      category: "festive",
      price: 18000,
      salePrice: 15500,
      images: [
        "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 8 }],
      colors: [{ id: "1", name: "Royal Red", hex: "#C41E3A" }],
      pattern: "Floral Jaal",
      material: "Silk Blend",
      stock: 8,
      sku: "FES-BAN-001",
      tags: ["festival", "banarasi", "silk"],
      featured: true,
      createdAt: new Date("2024-01-12"),
      updatedAt: new Date("2024-01-12"),
    },
    {
      id: "10",
      name: "Bandhani Festive Saree",
      description: "Traditional Bandhani tie-dye from Rajasthan",
      category: "festive",
      price: 12000,
      images: [
        "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 12 }],
      colors: [{ id: "1", name: "Yellow Red", hex: "#FFD700" }],
      pattern: "Bandhani Dots",
      material: "Silk Cotton",
      stock: 12,
      sku: "FES-BAN-002",
      tags: ["festival", "bandhani", "rajasthan"],
      featured: false,
      createdAt: new Date("2024-01-11"),
      updatedAt: new Date("2024-01-11"),
    },
  ],
  contemporary: [
    {
      id: "4",
      name: "Designer Kurta Set",
      description: "Contemporary kurta with modern silhouette",
      category: "contemporary",
      price: 7500,
      images: [
        "https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=600&q=80",
      ],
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
      createdAt: new Date("2024-01-08"),
      updatedAt: new Date("2024-01-08"),
    },
    {
      id: "11",
      name: "Fusion Saree Gown",
      description: "Modern saree gown with pre-draped elegance",
      category: "contemporary",
      price: 15000,
      salePrice: 13000,
      images: [
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
      ],
      sizes: [
        { id: "1", label: "S", inStock: true, stockCount: 5 },
        { id: "2", label: "M", inStock: true, stockCount: 8 },
        { id: "3", label: "L", inStock: true, stockCount: 4 },
      ],
      colors: [{ id: "1", name: "Midnight Blue", hex: "#191970" }],
      pattern: "Contemporary Cut",
      material: "Georgette Silk",
      stock: 17,
      sku: "CON-FUS-001",
      tags: ["fusion", "modern", "party"],
      featured: false,
      createdAt: new Date("2024-01-07"),
      updatedAt: new Date("2024-01-07"),
    },
  ],
  menswear: [
    {
      id: "12",
      name: "Silk Sherwani Set",
      description: "Regal sherwani with intricate embroidery",
      category: "menswear",
      price: 28000,
      salePrice: 25000,
      images: [
        "https://images.unsplash.com/photo-1617142014418-52531a6a459e?w=600&q=80",
      ],
      sizes: [
        { id: "1", label: "38", inStock: true, stockCount: 3 },
        { id: "2", label: "40", inStock: true, stockCount: 5 },
        { id: "3", label: "42", inStock: true, stockCount: 4 },
        { id: "4", label: "44", inStock: true, stockCount: 2 },
      ],
      colors: [{ id: "1", name: "Ivory Gold", hex: "#FFFFF0" }],
      pattern: "Zardozi Embroidery",
      material: "Raw Silk",
      stock: 14,
      sku: "MEN-SHE-001",
      tags: ["wedding", "sherwani", "menswear"],
      featured: true,
      createdAt: new Date("2024-01-06"),
      updatedAt: new Date("2024-01-06"),
    },
    {
      id: "13",
      name: "Designer Kurta Pajama",
      description: "Elegant kurta pajama for festive occasions",
      category: "menswear",
      price: 8500,
      images: [
        "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=600&q=80",
      ],
      sizes: [
        { id: "1", label: "38", inStock: true, stockCount: 10 },
        { id: "2", label: "40", inStock: true, stockCount: 12 },
        { id: "3", label: "42", inStock: true, stockCount: 8 },
      ],
      colors: [{ id: "1", name: "Navy Blue", hex: "#000080" }],
      pattern: "Subtle Embroidery",
      material: "Cotton Silk",
      stock: 30,
      sku: "MEN-KUR-001",
      tags: ["festive", "kurta", "menswear"],
      featured: false,
      createdAt: new Date("2024-01-05"),
      updatedAt: new Date("2024-01-05"),
    },
  ],
  accessories: [
    {
      id: "14",
      name: "Zari Border Dupatta",
      description: "Heavy zari border dupatta for bridal wear",
      category: "accessories",
      price: 5500,
      images: [
        "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "2.5m", inStock: true, stockCount: 15 }],
      colors: [{ id: "1", name: "Red Gold", hex: "#8B0000" }],
      pattern: "Zari Border",
      material: "Net Silk",
      stock: 15,
      sku: "ACC-DUP-001",
      tags: ["bridal", "dupatta", "zari"],
      featured: true,
      createdAt: new Date("2024-01-04"),
      updatedAt: new Date("2024-01-04"),
    },
    {
      id: "15",
      name: "Kundan Necklace Set",
      description: "Traditional kundan jewelry set with earrings",
      category: "accessories",
      price: 18000,
      salePrice: 15500,
      images: [
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
      ],
      sizes: [{ id: "1", label: "One Size", inStock: true, stockCount: 6 }],
      colors: [{ id: "1", name: "Gold Pearl", hex: "#FFD700" }],
      pattern: "Kundan Setting",
      material: "Gold Plated",
      stock: 6,
      sku: "ACC-JEW-001",
      tags: ["jewelry", "kundan", "bridal"],
      featured: false,
      createdAt: new Date("2024-01-03"),
      updatedAt: new Date("2024-01-03"),
    },
  ],
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryInfo = categoryData[category];

  if (!categoryInfo) {
    return { title: "Collection Not Found" };
  }

  return {
    title: `${categoryInfo.name} | Collections`,
    description: categoryInfo.description,
    openGraph: {
      title: `${categoryInfo.name} | Chellam Textile`,
      description: categoryInfo.description,
      images: [{ url: categoryInfo.image }],
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryInfo = categoryData[category];
  const products: Product[] = mockProductsByCategory[category] || [];

  if (!categoryInfo) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold text-[#9b2c2c] mb-4">
            Collection Not Found
          </h1>
          <p className="text-[#666] mb-8">
            The collection you&apos;re looking for doesn&apos;t exist or has
            been moved.
          </p>
          <a
            href="/collections"
            className="inline-flex items-center gap-2 bg-[#9b2c2c] text-white px-6 py-3 rounded-lg hover:bg-[#7a2323] transition-colors"
          >
            Browse All Collections
          </a>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fdf6e3]">
          <Header />
          <div className="container mx-auto px-6 py-16">
            <div className="h-[300px] -mx-6 -mt-16 mb-8 bg-gradient-to-r from-[#9b2c2c] to-[#9b2c2c]/60 animate-pulse" />
            <div className="h-16 bg-white rounded-xl shadow-sm mb-8 animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl h-80 animate-pulse"
                />
              ))}
            </div>
          </div>
        </main>
      }
    >
      <CategoryPageClient
        category={category}
        categoryInfo={categoryInfo}
        products={products}
      />
    </Suspense>
  );
}
