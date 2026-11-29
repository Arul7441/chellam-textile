"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  DollarSign,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const stats = [
  {
    name: "Total Products",
    value: "1,247",
    change: "+12%",
    icon: Package,
    color: "text-[#9b2c2c] bg-[#fdf6e3]",
    trend: "up",
  },
  {
    name: "Total Orders",
    value: "3,892",
    change: "+8%",
    icon: ShoppingCart,
    color: "text-[#d4af37] bg-[#fdf6e3]",
    trend: "up",
  },
  {
    name: "Active Customers",
    value: "2,156",
    change: "+15%",
    icon: Users,
    color: "text-[#10b981] bg-[#ecfdf5]",
    trend: "up",
  },
  {
    name: "Revenue (This Month)",
    value: formatCurrency(1245000),
    change: "+23%",
    icon: DollarSign,
    color: "text-[#3b82f6] bg-[#eff6ff]",
    trend: "up",
  },
];

const recentOrders = [
  { id: "ORD-2024-001", customer: "Priya Sharma", items: 3, total: 25000, status: "delivered", date: "2024-01-15" },
  { id: "ORD-2024-002", customer: "Rajesh Kumar", items: 1, total: 18000, status: "shipped", date: "2024-01-15" },
  { id: "ORD-2024-003", customer: "Anita Reddy", items: 5, total: 45000, status: "processing", date: "2024-01-14" },
  { id: "ORD-2024-004", customer: "Vikram Singh", items: 2, total: 12000, status: "confirmed", date: "2024-01-14" },
  { id: "ORD-2024-005", customer: "Meera Patel", items: 1, total: 35000, status: "pending", date: "2024-01-13" },
];

const lowStockProducts = [
  { name: "Kanchipuram Silk Saree - Maroon", sku: "BRD-KAN-001", stock: 3, threshold: 10 },
  { name: "Banarasi Festive Saree - Red", sku: "FES-BAN-001", stock: 2, threshold: 8 },
  { name: "Designer Kurta Set - Sage", sku: "CON-KUR-001", stock: 5, threshold: 15 },
  { name: "Cotton Handloom Saree - Indigo", sku: "CAS-COT-001", stock: 1, threshold: 10 },
  { name: "Bridal Lehenga - Gold", sku: "BRD-LEH-001", stock: 0, threshold: 5 },
];

const statusConfig: Record<string, { label: string; color: "danger" | "default" | "info" | "outline" | "success" | "warning"; icon: any }> = {
  delivered: { label: "Delivered", color: "success", icon: null },
  shipped: { label: "Shipped", color: "info", icon: null },
  processing: { label: "Processing", color: "warning", icon: null },
  confirmed: { label: "Confirmed", color: "default", icon: null },
  pending: { label: "Pending", color: "outline", icon: null },
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#9b2c2c]">Dashboard</h1>
          <p className="text-[#666] mt-1">Welcome back! Here's what's happening with your store.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Export Report</Button>
          <Button>Refresh Data</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-current/10 rounded-full -translate-y-1/2 translate-x-1/2" style={{ color: stat.color.split(" ")[0].replace("text-", "") }} />
            <CardContent className="p-6 relative">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-[#666] mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold text-[#333]">{stat.value}</p>
                </div>
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.color)}>
                  <stat.icon className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className={cn("flex items-center gap-1 text-sm font-medium", stat.trend === "up" ? "text-[#10b981]" : "text-[#ef4444]")}>
                  {stat.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change} vs last month
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => window.location.href = "/admin/orders"}>
              View All
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-[#e2e8f0] bg-[#fafafa]">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Items</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Total</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#fafafa] transition-colors">
                      <td className="px-6 py-4 font-mono text-sm text-[#333]">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-[#333]">{order.customer}</td>
                      <td className="px-6 py-4 text-sm text-[#666]">{order.items}</td>
                      <td className="px-6 py-4 text-sm font-medium text-[#9b2c2c]">{formatCurrency(order.total)}</td>
                      <td className="px-6 py-4">
                        <Badge variant={statusConfig[order.status as keyof typeof statusConfig].color}>
                          {statusConfig[order.status as keyof typeof statusConfig].label}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#666]">{new Date(order.date).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#9b2c2c]" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3" onClick={() => window.location.href = "/admin/products/new"}>
                  <Package className="w-5 h-5" />
                  Add New Product
                </Button>
              <Button variant="outline" className="w-full justify-start gap-3" onClick={() => window.location.href = "/admin/orders?status=pending"}>
                  <ShoppingCart className="w-5 h-5" />
                  Process Pending Orders
                </Button>
              <Button variant="outline" className="w-full justify-start gap-3" onClick={() => window.location.href = "/admin/inventory?low-stock=true"}>
                  <AlertTriangle className="w-5 h-5" />
                  Check Low Stock
                </Button>
              <Button variant="outline" className="w-full justify-start gap-3" onClick={() => window.location.href = "/admin/users/new"}>
                  <Users className="w-5 h-5" />
                  Add User
                </Button>
              <Button variant="outline" className="w-full justify-start gap-3" onClick={() => window.location.href = "/admin/reports/generate"}>
                  <TrendingUp className="w-5 h-5" />
                  Generate Report
                </Button>
            </CardContent>
          </Card>

          {/* Low Stock Alerts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#ef4444]" />
                Low Stock Alerts
              </CardTitle>
              <Badge variant="danger" size="sm">
                {lowStockProducts.filter(p => p.stock === 0).length} Out of Stock
              </Badge>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-[#e2e8f0]">
                {lowStockProducts.map((product) => (
                  <div key={product.sku} className="p-4 hover:bg-[#fafafa] flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#333] truncate">{product.name}</p>
                      <p className="text-sm text-[#666]">SKU: {product.sku}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-sm",
                        product.stock === 0 ? "bg-[#ef4444]" : product.stock <= product.threshold / 2 ? "bg-[#f59e0b]" : "bg-[#d4af37]"
                      )}>
                        {product.stock}
                      </div>
                      <Badge variant={product.stock === 0 ? "danger" : "warning"} size="sm">
                        {product.stock === 0 ? "Out of Stock" : "Low Stock"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Revenue Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Overview (Last 30 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-[#fafafa] rounded-lg flex items-center justify-center border border-[#e2e8f0] relative overflow-hidden">
            {/* Simple SVG Chart */}
            <svg viewBox="0 0 400 200" className="w-full h-full" role="img" aria-label="Revenue chart showing upward trend over 30 days">
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9b2c2c" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#9b2c2c" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M20,180 L60,150 L100,160 L140,120 L180,130 L220,90 L260,100 L300,70 L340,80 L380,50"
                stroke="#9b2c2c"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20,180 L60,150 L100,160 L140,120 L180,130 L220,90 L260,100 L300,70 L340,80 L380,50 L380,180 L20,180 Z"
                fill="url(#revenueGradient)"
              />
              {/* Points */}
              <circle cx="20" cy="180" r="4" fill="#9b2c2c" />
              <circle cx="60" cy="150" r="4" fill="#9b2c2c" />
              <circle cx="100" cy="160" r="4" fill="#9b2c2c" />
              <circle cx="140" cy="120" r="4" fill="#9b2c2c" />
              <circle cx="180" cy="130" r="4" fill="#9b2c2c" />
              <circle cx="220" cy="90" r="4" fill="#9b2c2c" />
              <circle cx="260" cy="100" r="4" fill="#9b2c2c" />
              <circle cx="300" cy="70" r="4" fill="#9b2c2c" />
              <circle cx="340" cy="80" r="4" fill="#9b2c2c" />
              <circle cx="380" cy="50" r="4" fill="#9b2c2c" />
            </svg>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-[#666]">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-[#10b981]">
                <ArrowUpRight className="w-4 h-4" />
                +23% vs last month
              </span>
              <span className="flex items-center gap-1 text-[#3b82f6]">
                <TrendingUp className="w-4 h-4" />
                Avg order: ₹12,450
              </span>
            </div>
            <Button variant="ghost" size="sm">View Detailed Analytics</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}