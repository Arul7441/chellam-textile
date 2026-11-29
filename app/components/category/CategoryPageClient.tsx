"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/Input";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Filter,
  Grid,
  List,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useMemo } from "react";
import type { Product } from "@/types";

interface CategoryPageClientProps {
  category: string;
  categoryInfo: { name: string; description: string; image: string };
  products: Product[];
}

const sortOptions = [
  { value: "featured", label: "Featured First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest Arrivals" },
  { value: "name-asc", label: "Name: A to Z" },
];

const priceRanges = [
  { min: 0, max: 5000, label: "Under ₹5,000" },
  { min: 5000, max: 15000, label: "₹5,000 - ₹15,000" },
  { min: 15000, max: 30000, label: "₹15,000 - ₹30,000" },
  { min: 30000, max: 50000, label: "₹30,000 - ₹50,000" },
  { min: 50000, max: Infinity, label: "Above ₹50,000" },
];

export default function CategoryPageClient({
  category,
  categoryInfo,
  products,
}: CategoryPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get values from URL params
  const sortBy = searchParams?.get("sort") || "featured";
  const priceRange = searchParams?.get("price") || "";
  const search = searchParams?.get("search") || "";
  const page = parseInt(searchParams?.get("page") || "1");
  const perPage = 12;
  const viewMode = searchParams?.get("view") || "grid";

  const updateUrl = (newParams: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    router.push(`/collections/${category}?${params.toString()}`);
  };

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    const filteredProducts = products.filter((product) => {
      if (
        search &&
        !product.name.toLowerCase().includes(search.toLowerCase()) &&
        !product.description.toLowerCase().includes(search.toLowerCase()) &&
        !product.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
      ) {
        return false;
      }
      if (priceRange) {
        const [min, max] = priceRange.split("-").map(Number);
        const price = product.salePrice || product.price;
        if (price < min || (max !== Infinity && price > max)) return false;
      }
      return true;
    });

    filteredProducts.sort((a, b) => {
      const priceA = a.salePrice || a.price;
      const priceB = b.salePrice || b.price;
      switch (sortBy) {
        case "price-asc":
          return priceA - priceB;
        case "price-desc":
          return priceB - priceA;
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "name-asc":
          return a.name.localeCompare(b.name);
        default:
          return b.featured === a.featured ? 0 : b.featured ? 1 : -1;
      }
    });

    return filteredProducts;
  }, [products, search, priceRange, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / perPage);
  const safePage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));
  const paginatedProducts = filteredAndSortedProducts.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  return (
    <main className="min-h-screen">
      <Header />

      {/* Category Hero */}
      <section
        className="relative h-[40vh] min-h-[300px] flex items-center justify-center"
        aria-labelledby="category-title"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583394838336-acd977736f90')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#9b2c2c]/90 via-[#9b2c2c]/70 to-transparent" />
        <div className="relative container mx-auto px-6 text-center text-white">
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/80">
              <li>
                <a href="/" className="hover:text-white">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/collections" className="hover:text-white">
                  Collections
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium" aria-current="page">
                {categoryInfo.name}
              </li>
            </ol>
          </nav>
          <h1
            id="category-title"
            className="text-4xl md:text-6xl font-bold mb-4 font-semibold leading-tight"
          >
            {categoryInfo.name}
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
            {categoryInfo.description}
          </p>
          <p className="mt-4 text-white/80">
            {products.length} products in this collection
          </p>
        </div>
      </section>

      {/* Product Listing */}
      <section
        className="py-16 bg-[#fdf6e3]"
        aria-labelledby="products-title"
      >
        <div className="container mx-auto px-6">
          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8 p-4 bg-white rounded-xl shadow-sm border border-[#e2e8f0]">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Filter
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999] pointer-events-none"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  className="pl-10"
                  onChange={(e) =>
                    updateUrl({ search: e.target.value, page: "1" })
                  }
                  aria-label="Search products"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) =>
                  updateUrl({ sort: e.target.value, page: "1" })
                }
                className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[180px]"
                aria-label="Sort products"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <select
                value={priceRange || ""}
                onChange={(e) =>
                  updateUrl({ price: e.target.value || undefined, page: "1" })
                }
                className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[180px]"
                aria-label="Filter by price"
              >
                <option value="">All Prices</option>
                {priceRanges.map((range) => (
                  <option
                    key={`${range.min}-${range.max}`}
                    value={`${range.min}-${range.max}`}
                  >
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#666] hidden sm:block">
                Showing{" "}
                {filteredAndSortedProducts.length === 0
                  ? 0
                  : (safePage - 1) * perPage + 1}
                –
                {Math.min(
                  safePage * perPage,
                  filteredAndSortedProducts.length
                )}{" "}
                of {filteredAndSortedProducts.length}
              </span>
              <div
                className="flex border border-[#ddd] rounded-lg overflow-hidden"
                role="group"
                aria-label="View mode"
              >
                <button
                  onClick={() => updateUrl({ view: "grid" })}
                  className={cn(
                    "p-2 transition-colors",
                    viewMode === "grid"
                      ? "bg-[#9b2c2c] text-white"
                      : "text-[#666] hover:bg-[#f1f5f9]"
                  )}
                  aria-pressed={viewMode === "grid"}
                  aria-label="Grid view"
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => updateUrl({ view: "list" })}
                  className={cn(
                    "p-2 transition-colors",
                    viewMode === "list"
                      ? "bg-[#9b2c2c] text-white"
                      : "text-[#666] hover:bg-[#f1f5f9]"
                  )}
                  aria-pressed={viewMode === "list"}
                  aria-label="List view"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(search || priceRange) && (
            <div
              className="flex flex-wrap gap-2 mb-6"
              aria-label="Active filters"
            >
              {search && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#9b2c2c] text-white text-sm rounded-full">
                  Search: &quot;{search}&quot;
                  <button
                    onClick={() => updateUrl({ search: undefined, page: "1" })}
                    className="ml-1 hover:text-white/80"
                    aria-label="Remove search filter"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </span>
              )}
              {priceRange && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#9b2c2c] text-white text-sm rounded-full">
                  Price:{" "}
                  {priceRanges.find(
                    (r) => `${r.min}-${r.max}` === priceRange
                  )?.label}
                  <button
                    onClick={() => updateUrl({ price: undefined, page: "1" })}
                    className="ml-1 hover:text-white/80"
                    aria-label="Remove price filter"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </span>
              )}
              <button
                onClick={() => updateUrl({})}
                className="px-3 py-1 text-sm text-[#666] hover:text-[#9b2c2c] transition-colors"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Products Grid */}
          {paginatedProducts.length > 0 ? (
            <>
              <div
                className={cn(
                  "gap-6",
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    : "space-y-4"
                )}
                role="list"
                aria-label="Products"
              >
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant={viewMode === "list" ? "compact" : "default"}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  className="mt-12 flex items-center justify-center gap-2"
                  aria-label="Pagination"
                >
                  <button
                    onClick={() =>
                      safePage > 1 && updateUrl({ page: String(safePage - 1) })
                    }
                    disabled={safePage === 1}
                    className="px-4 py-2 border border-[#ddd] rounded-lg text-[#333] hover:bg-[#f1f5f9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <button
                        key={p}
                        onClick={() => updateUrl({ page: String(p) })}
                        className={cn(
                          "w-10 h-10 rounded-lg font-medium transition-colors",
                          p === safePage
                            ? "bg-[#9b2c2c] text-white"
                            : "text-[#333] hover:bg-[#f1f5f9]"
                        )}
                        aria-label={`Page ${p}`}
                        aria-current={p === safePage ? "page" : undefined}
                      >
                        {p}
                      </button>
                    )
                  )}
                  <button
                    onClick={() =>
                      safePage < totalPages &&
                      updateUrl({ page: String(safePage + 1) })
                    }
                    disabled={safePage === totalPages}
                    className="px-4 py-2 border border-[#ddd] rounded-lg text-[#333] hover:bg-[#f1f5f9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 bg-[#f1f5f9] rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-[#999]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[#333] mb-2">
                No Products Found
              </h2>
              <p className="text-[#666] mb-6">
                Try adjusting your filters or search terms
              </p>
              <button
                onClick={() => updateUrl({})}
                className="px-4 py-2 bg-[#9b2c2c] text-white rounded-lg hover:bg-[#7a2323] transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
