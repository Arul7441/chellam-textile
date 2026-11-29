"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  Package,
  MoreVertical,
  Loader2,
  Download,
  ArrowDown as LucideArrowDown,
  ArrowUp as LucideArrowUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  items: Array<{
    name: string;
    sku: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod: string;
  shippingAddress: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
  notes?: string;
}

const statusConfig = {
  pending: { label: "Pending", color: "outline" as const, icon: Clock },
  confirmed: { label: "Confirmed", color: "default" as const, icon: CheckCircle },
  processing: { label: "Processing", color: "warning" as const, icon: Package },
  shipped: { label: "Shipped", color: "info" as const, icon: Truck },
  delivered: { label: "Delivered", color: "success" as const, icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "danger" as const, icon: XCircle },
  returned: { label: "Returned", color: "default" as const, icon: LucideArrowDown },
};

const paymentStatusConfig = {
  pending: { label: "Pending", color: "outline" as const },
  paid: { label: "Paid", color: "success" as const },
  failed: { label: "Failed", color: "danger" as const },
  refunded: { label: "Refunded", color: "warning" as const },
};

const mockOrders: Order[] = Array.from({ length: 50 }, (_, i) => {
  const statuses = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "returned"] as const;
  const paymentStatuses = ["pending", "paid", "failed", "refunded"] as const;
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  const paymentStatus = paymentStatuses[Math.floor(Math.random() * paymentStatuses.length)];
  const itemCount = Math.floor(Math.random() * 5) + 1;
  const items = Array.from({ length: itemCount }, (_, j) => ({
    name: ["Kanchipuram Silk Saree", "Cotton Handloom Saree", "Banarasi Festive Saree", "Designer Kurta Set", "Bridal Lehenga"][j % 5],
    sku: `SKU-${String(j + 1).padStart(4, "0")}`,
    quantity: Math.floor(Math.random() * 3) + 1,
    price: [25000, 3500, 18000, 7500, 45000][j % 5],
  }));
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 5000 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;
  const createdAt = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);

  return {
    id: `ORD-${String(Date.now() + i).slice(-8)}`,
    customer: {
      name: ["Priya Sharma", "Rajesh Kumar", "Anita Reddy", "Vikram Singh", "Meera Patel", "Arjun Gupta", "Kavya Iyer", "Rohan Desai"][i % 8],
      email: `customer${i + 1}@example.com`,
      phone: `+91 9${String(Math.floor(Math.random() * 1000000000)).padStart(9, "0")}`,
    },
    items,
    subtotal,
    shipping,
    tax,
    total,
    status,
    paymentStatus,
    paymentMethod: ["UPI", "Credit Card", "Debit Card", "Cash on Delivery"][Math.floor(Math.random() * 4)],
    shippingAddress: {
      addressLine1: `${Math.floor(Math.random() * 999) + 1} Main Street`,
      addressLine2: "Apt 4B",
      city: ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Pune", "Ahmedabad"][i % 8],
      state: ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Telangana", "West Bengal", "Maharashtra", "Gujarat"][i % 8],
      pincode: String(Math.floor(Math.random() * 900000) + 100000),
      country: "India",
    },
    createdAt: createdAt.toISOString(),
    updatedAt: new Date(createdAt.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    trackingNumber: status === "shipped" || status === "delivered" ? `TRK${String(Math.floor(Math.random() * 1000000000)).padStart(9, "0")}` : undefined,
    notes: i % 5 === 0 ? "Customer requested gift wrapping" : undefined,
  };
});

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({ key: "createdAt", direction: "desc" });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showStatusModal, setShowStatusModal] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<Order["status"]>("confirmed");

  const filteredOrders = orders
    .filter((o) => {
      const matchesSearch =
        o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || o.status === statusFilter;
      const matchesPaymentStatus = paymentStatusFilter === "all" || o.paymentStatus === paymentStatusFilter;
      return matchesSearch && matchesStatus && matchesPaymentStatus;
    })
    .sort((a, b) => {
      const aVal = a[sortConfig.key as keyof Order];
      const bVal = b[sortConfig.key as keyof Order];
      if (aVal === undefined || bVal === undefined) return 0;
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

  const totalPages = Math.ceil(filteredOrders.length / pageSize);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleStatusChange = async (orderId: string, status: Order["status"]) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
      )
    );
    setShowStatusModal(null);
    setIsLoading(false);
  };

  const handleExport = () => {
    const csvContent = [
      ["Order ID", "Customer", "Email", "Status", "Payment Status", "Total", "Date", "Items"].join(","),
      ...filteredOrders.map((o) => [
        o.id,
        o.customer.name,
        o.customer.email,
        o.status,
        o.paymentStatus,
        o.total,
        formatDate(o.createdAt),
        o.items.length,
      ].join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `orders-${formatDate(new Date().toISOString()).replace(/\//g, "-")}.csv`;
    link.click();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#9b2c2c]">Orders</h1>
            <p className="text-[#666] mt-1">Manage and track customer orders</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-5 h-5 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Orders", value: orders.length, color: "text-[#9b2c2c] bg-[#fdf6e3]", icon: Package },
            { label: "Pending", value: orders.filter(o => o.status === "pending").length, color: "text-[#f59e0b] bg-[#fffbeb]", icon: Clock },
            { label: "Processing", value: orders.filter(o => o.status === "processing").length, color: "text-[#3b82f6] bg-[#eff6ff]", icon: Package },
            { label: "Revenue", value: formatCurrency(orders.reduce((sum, o) => sum + o.total, 0)), color: "text-[#10b981] bg-[#ecfdf5]", icon: ArrowUp },
          ].map((stat, i) => (
            <Card key={i} className="relative overflow-hidden">
              <CardContent className="p-4 relative">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#666] mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-[#333]">{stat.value}</p>
                  </div>
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search & Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999]" />
                <input
                  type="text"
                  placeholder="Search orders..."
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
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[160px]"
                >
                  <option value="all">All Statuses</option>
                  {Object.entries(statusConfig).map(([key, config]) => (
                    <option key={key} value={key}>{config.label}</option>
                  ))}
                </select>

                <select
                  value={paymentStatusFilter}
                  onChange={(e) => {
                    setPaymentStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[160px]"
                >
                  <option value="all">All Payment Statuses</option>
                  {Object.entries(paymentStatusConfig).map(([key, config]) => (
                    <option key={key} value={key}>{config.label}</option>
                  ))}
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

        {/* Orders Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-[#e2e8f0] bg-[#fafafa]">
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("id")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Order ID
                        {sortConfig.key === "id" && (
                          sortConfig.direction === "asc" ? <LucideArrowUp className="w-4 h-4" /> : <LucideArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("customer.name")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Customer
                        {sortConfig.key === "customer.name" && (
                          sortConfig.direction === "asc" ? <LucideArrowUp className="w-4 h-4" /> : <LucideArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("total")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Total
                        {sortConfig.key === "total" && (
                          sortConfig.direction === "asc" ? <LucideArrowUp className="w-4 h-4" /> : <LucideArrowDown className="w-4 h-4" />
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
                          sortConfig.direction === "asc" ? <LucideArrowUp className="w-4 h-4" /> : <LucideArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("paymentStatus")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Payment
                        {sortConfig.key === "paymentStatus" && (
                          sortConfig.direction === "asc" ? <LucideArrowUp className="w-4 h-4" /> : <LucideArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("createdAt")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Date
                        {sortConfig.key === "createdAt" && (
                          sortConfig.direction === "asc" ? <LucideArrowUp className="w-4 h-4" /> : <LucideArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {paginatedOrders.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-[#666]">
                        <Package className="w-12 h-12 mx-auto mb-4 text-[#ddd]" />
                        <p className="text-lg font-medium text-[#333] mb-1">No orders found</p>
                        <p className="text-sm">Try adjusting your search or filters</p>
                      </td>
                    </tr>
                  ) : (
                    paginatedOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="hover:bg-[#fafafa] transition-colors cursor-pointer"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <td className="px-6 py-4">
                          <code className="font-mono text-sm text-[#333] bg-[#f5f5f5] px-2 py-1 rounded">
                            {order.id}
                          </code>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-[#333]">{order.customer.name}</p>
                            <p className="text-xs text-[#666]">{order.customer.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-medium text-[#9b2c2c]">{formatCurrency(order.total)}</span>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={statusConfig[order.status].color}>
                            {statusConfig[order.status].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={paymentStatusConfig[order.paymentStatus].color}>
                            {paymentStatusConfig[order.paymentStatus].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-[#666]">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); setSelectedOrder(order); }} aria-label="View order details">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); setShowStatusModal(order.id); setNewStatus(order.status); }} aria-label="Change status">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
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
                  Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredOrders.length)} of {filteredOrders.length} orders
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

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#e2e8f0] flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-lg font-semibold text-[#333]">Order Details - {selectedOrder.id}</h3>
              <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(null)} aria-label="Close">
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Customer Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-xs text-[#666] uppercase tracking-wider">Name</p>
                      <p className="font-medium text-[#333]">{selectedOrder.customer.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#666] uppercase tracking-wider">Email</p>
                      <p className="text-[#333]">{selectedOrder.customer.email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#666] uppercase tracking-wider">Phone</p>
                      <p className="text-[#333]">{selectedOrder.customer.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#666] uppercase tracking-wider">Payment Method</p>
                      <p className="text-[#333]">{selectedOrder.paymentMethod}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Shipping Address</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <address className="not-italic text-[#333] leading-relaxed">
                      <p>{selectedOrder.shippingAddress.addressLine1}</p>
                      {selectedOrder.shippingAddress.addressLine2 && <p>{selectedOrder.shippingAddress.addressLine2}</p>}
                      <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.pincode}</p>
                      <p>{selectedOrder.shippingAddress.country}</p>
                    </address>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#666]">Subtotal ({selectedOrder.items.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
                      <span>{formatCurrency(selectedOrder.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#666]">Shipping</span>
                      <span>{selectedOrder.shipping === 0 ? "FREE" : formatCurrency(selectedOrder.shipping)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#666]">Tax (18% GST)</span>
                      <span>{formatCurrency(selectedOrder.tax)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-[#9b2c2c] border-t border-[#e2e8f0] pt-2">
                      <span>Total</span>
                      <span>{formatCurrency(selectedOrder.total)}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex gap-4 p-4 bg-[#fafafa] rounded-lg">
                        <div className="w-16 h-16 bg-[#eee] rounded-lg flex items-center justify-center">
                          <Package className="w-8 h-8 text-[#999]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-[#333]">{item.name}</p>
                          <p className="text-sm text-[#666]">SKU: {item.sku}</p>
                          <p className="text-sm text-[#9b2c2c] font-medium">{formatCurrency(item.price)} × {item.quantity}</p>
                        </div>
                        <p className="font-medium text-[#333]">{formatCurrency(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Status & Tracking</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Badge variant={statusConfig[selectedOrder.status].color} className="text-base px-4 py-2">
                      {statusConfig[selectedOrder.status].label}
                    </Badge>
                    <Badge variant={paymentStatusConfig[selectedOrder.paymentStatus].color} className="text-base px-4 py-2">
                      {paymentStatusConfig[selectedOrder.paymentStatus].label}
                    </Badge>
                  </div>
                  {selectedOrder.trackingNumber && (
                    <div className="p-4 bg-[#f0fdf4] border border-[#86efac] rounded-lg">
                      <p className="text-sm font-medium text-[#166534] mb-1">Tracking Number</p>
                      <p className="font-mono text-[#166534]">{selectedOrder.trackingNumber}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[#666]">Order Placed</p>
                      <p className="font-medium">{formatDate(selectedOrder.createdAt)}</p>
                    </div>
                    <div>
                      <p className="text-[#666]">Last Updated</p>
                      <p className="font-medium">{formatDate(selectedOrder.updatedAt)}</p>
                    </div>
                  </div>
                  {selectedOrder.notes && (
                    <div className="p-4 bg-[#fef3c7] border border-[#fde68a] rounded-lg">
                      <p className="text-sm font-medium text-[#92400e] mb-1">Notes</p>
                      <p className="text-[#92400e]">{selectedOrder.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#e2e8f0]">
                <Button variant="outline" onClick={() => setShowStatusModal(selectedOrder.id)}>Change Status</Button>
                <Button onClick={() => setSelectedOrder(null)}>Close</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Status Change Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowStatusModal(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-[#333] mb-4">Update Order Status</h3>
            <div className="space-y-3 mb-6">
              {Object.entries(statusConfig).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => setNewStatus(key as Order["status"])}
                  className={cn(
                    "w-full p-3 rounded-lg border-2 text-left transition-all",
                    newStatus === key
                      ? "border-[#9b2c2c] bg-[#fdf6e3]"
                      : "border-[#ddd] hover:border-[#d4af37]"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <config.icon className={cn("w-5 h-5", newStatus === key ? "text-[#9b2c2c]" : "text-[#999]")} />
                    <span className={cn("font-medium", newStatus === key ? "text-[#9b2c2c]" : "text-[#333]")}>
                      {config.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowStatusModal(null)}>Cancel</Button>
              <Button onClick={() => handleStatusChange(showStatusModal, newStatus)} disabled={isLoading}>
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Status"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function X({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
}
function ArrowUp({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>;
}
function ArrowDown({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
}