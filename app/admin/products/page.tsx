"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  Loader2,
  Package,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  salePrice?: number;
  stock: number;
  status: "active" | "draft" | "archived";
  images: string[];
  createdAt: string;
}

const categories = [
  "bridal",
  "casual",
  "festive",
  "contemporary",
  "menswear",
  "accessories",
  "kids",
];

const statusConfig = {
  active: { label: "Active", color: "success" as const },
  draft: { label: "Draft", color: "warning" as const },
  archived: { label: "Archived", color: "default" as const },
};

const mockProducts: Product[] = Array.from({ length: 25 }, (_, i) => ({
  id: `prod-${i + 1}`,
  name: [
    "Kanchipuram Silk Saree",
    "Banarasi Brocade Saree",
    "Cotton Handloom Saree",
    "Designer Kurta Set",
    "Bridal Lehenga Choli",
    "Festive Anarkali Suit",
    "Men's Sherwani",
    "Silk Dupatta",
    "Handloom Cotton Kurta",
    "Embroidered Blouse Piece",
  ][i % 10] + ` ${i + 1}`,
  sku: `SKU-${String(i + 1).padStart(4, "0")}`,
  category: categories[i % categories.length],
  price: [25000, 18000, 3500, 7500, 45000, 12000, 15000, 4500, 2800, 3200][i % 10],
  salePrice: i % 3 === 0 ? [22000, 15500, 3000, 6500, 40000, 10000, 13000, 3800, 2400, 2800][i % 10] : undefined,
  stock: Math.floor(Math.random() * 50),
  status: ["active", "active", "active", "draft", "archived"][i % 5] as Product["status"],
  images: [
    "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=400&q=80",
  ],
  createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
}));

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortConfig, setSortConfig] = useState<{ key: keyof Product; direction: "asc" | "desc" }>({ key: "createdAt", direction: "desc" });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  const filteredProducts = products
    .filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "all" || p.category === categoryFilter;
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      const aVal = a[sortConfig.key] as string | number;
      const bVal = b[sortConfig.key] as string | number;
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (key: keyof Product) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleDelete = async (id: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setShowDeleteModal(null);
    setIsLoading(false);
  };

  const handleBulkAction = async (action: "activate" | "deactivate" | "delete") => {
    if (selectedProducts.length === 0) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (action === "delete") {
      setProducts((prev) => prev.filter((p) => !selectedProducts.includes(p.id)));
    } else {
      setProducts((prev) =>
        prev.map((p) =>
          selectedProducts.includes(p.id)
            ? { ...p, status: action === "activate" ? "active" : "archived" }
            : p
        )
      );
    }
    setSelectedProducts([]);
    setIsLoading(false);
  };

  const toggleSelect = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProducts.length === paginatedProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(paginatedProducts.map((p) => p.id));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#9b2c2c]">Products</h1>
            <p className="text-[#666] mt-1">Manage your product catalog</p>
          </div>
          <Button onClick={() => router.push("/admin/products/new")}>
            <Plus className="w-5 h-5 mr-2" />
            Add Product
          </Button>
        </div>

        {/* Search & Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999]" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-[#ddd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] text-[#333] placeholder:text-[#999]"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <select
                  value={categoryFilter}
                  onChange={(e) => {
                    setCategoryFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[180px]"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[160px]"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>

                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] w-[140px]"
                >
                  <option value="10">10 per page</option>
                  <option value="25">25 per page</option>
                  <option value="50">50 per page</option>
                  <option value="100">100 per page</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card>
          <CardContent className="p-0">
            {selectedProducts.length > 0 && (
              <div className="px-6 py-3 bg-[#fef3c7] border-b border-[#fde68a] flex items-center justify-between">
                <span className="text-sm text-[#92400e] font-medium">
                  {selectedProducts.length} product{selectedProducts.length > 1 ? "s" : ""} selected
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleBulkAction("activate")}>
                    Activate
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleBulkAction("deactivate")}>
                    Archive
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleBulkAction("delete")}>
                    Delete
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedProducts([])}>
                    Clear
                  </Button>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-[#e2e8f0] bg-[#fafafa]">
                    <th className="px-6 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedProducts.length === paginatedProducts.length && paginatedProducts.length > 0}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                        aria-label="Select all products"
                      />
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("name")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Product
                        {sortConfig.key === "name" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("sku")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        SKU
                        {sortConfig.key === "sku" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("category")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Category
                        {sortConfig.key === "category" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("price")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Price
                        {sortConfig.key === "price" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("stock")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Stock
                        {sortConfig.key === "stock" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("status")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Status
                        {sortConfig.key === "status" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0}">
                  {paginatedProducts.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-6 py-12 text-center text-[#666]">
                        <Package className="w-12 h-12 mx-auto mb-4 text-[#ddd]" />
                        <p className="text-lg font-medium text-[#333] mb-1">No products found</p>
                        <p className="text-sm">Try adjusting your search or filters</p>
                      </td>
                    </tr>
                  ) : (
                    paginatedProducts.map((product) => (
                      <tr
                        key={product.id}
                        className={cn(
                          "hover:bg-[#fafafa] transition-colors",
                          product.stock <= 5 && product.stock > 0 && "bg-[#fffbeb]",
                          product.stock === 0 && "bg-[#fef2f2]"
                        )}
                      >
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.id)}
                            onChange={() => toggleSelect(product.id)}
                            className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                            aria-label={`Select ${product.name}`}
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div>
                              <p className="font-medium text-[#333] truncate max-w-xs">{product.name}</p>
                              <p className="text-xs text-[#666]">ID: {product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <code className="text-sm font-mono text-[#666] bg-[#f5f5f5] px-2 py-1 rounded">
                            {product.sku}
                          </code>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="outline" className="text-capitalize">
                            {product.category}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          {product.salePrice ? (
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-[#9b2c2c]">{formatCurrency(product.salePrice)}</span>
                              <span className="text-sm text-[#999] line-through">{formatCurrency(product.price)}</span>
                              <Badge variant="info" size="sm">Sale</Badge>
                            </div>
                          ) : (
                            <span className="font-medium text-[#333]">{formatCurrency(product.price)}</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "font-medium",
                                product.stock === 0 ? "text-[#ef4444]" : product.stock <= 5 ? "text-[#f59e0b]" : "text-[#333]"
                              )}
                            >
                              {product.stock}
                            </span>
                            {product.stock === 0 && (
                              <Badge variant="danger" size="sm">Out of Stock</Badge>
                            )}
                            {product.stock > 0 && product.stock <= 5 && (
                              <Badge variant="warning" size="sm">Low Stock</Badge>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={statusConfig[product.status].color}>
                            {statusConfig[product.status].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" onClick={() => window.open(`/products/${product.sku.toLowerCase()}`, "_blank")} aria-label="View product">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => router.push(`/admin/products/${product.id}/edit`)} aria-label="Edit product">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <div className="relative">
                              <Button variant="ghost" size="icon" onClick={() => setShowDeleteModal(product.id)} aria-label="Delete product">
                                <Trash2 className="w-4 h-4 text-[#ef4444]" />
                              </Button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-[#e2e8f0] flex items-center justify-between">
                <p className="text-sm text-[#666]">
                  Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredProducts.length)} of {filteredProducts.length} products
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) pageNum = i + 1;
                      else if (currentPage <= 3) pageNum = i + 1;
                      else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                      else pageNum = currentPage - 2 + i;
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "primary" : "outline"}
                          size="sm"
                          className="w-8 h-8 px-0"
                          onClick={() => setCurrentPage(pageNum)}
                          aria-label={`Page ${pageNum}`}
                          aria-current={currentPage === pageNum ? "page" : undefined}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowDeleteModal(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-[#333] mb-2">Delete Product</h3>
            <p className="text-[#666] mb-6">
              Are you sure you want to delete this product? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowDeleteModal(null)}>Cancel</Button>
              <Button variant="danger" onClick={() => handleDelete(showDeleteModal)} disabled={isLoading}>
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function ChevronUp({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>;
}
function ChevronDown({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
}