"use client";

import { useState, useEffect, useMemo } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  BarChart2,
  PieChart,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SalesData {
  date: string;
  revenue: number;
  orders: number;
  customers: number;
}

interface TopProduct {
  name: string;
  sku: string;
  quantity: number;
  revenue: number;
}

interface CategoryData {
  category: string;
  revenue: number;
  orders: number;
  percentage: number;
}

const generateMockSalesData = (days: number): SalesData[] => {
  const data: SalesData[] = [];
  const baseRevenue = 50000;
  const baseOrders = 20;
  const baseCustomers = 15;

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const variance = 0.3 + Math.random() * 0.4;
    const trend = 1 + (days - i) * 0.005;
    data.push({
      date: date.toISOString().split("T")[0],
      revenue: Math.round(baseRevenue * variance * trend),
      orders: Math.round(baseOrders * variance * trend),
      customers: Math.round(baseCustomers * variance * trend),
    });
  }
  return data;
};

const allSalesData = generateMockSalesData(90);

const topProducts: TopProduct[] = [
  { name: "Kanchipuram Silk Saree", sku: "BRD-KAN-001", quantity: 156, revenue: 3432000 },
  { name: "Banarasi Festive Saree", sku: "FES-BAN-001", quantity: 89, revenue: 1378500 },
  { name: "Designer Kurta Set", sku: "CON-KUR-001", quantity: 234, revenue: 1521000 },
  { name: "Cotton Handloom Saree", sku: "CAS-COT-001", quantity: 445, revenue: 1335000 },
  { name: "Bridal Lehenga Choli", sku: "BRD-LEH-001", quantity: 23, revenue: 920000 },
  { name: "Men's Sherwani", sku: "MEN-SHE-001", quantity: 67, revenue: 871000 },
  { name: "Silk Dupatta", sku: "ACC-DUP-001", quantity: 189, revenue: 718200 },
  { name: "Festive Anarkali Suit", sku: "FES-ANA-001", quantity: 56, revenue: 560000 },
];

const categoryData: CategoryData[] = [
  { category: "Bridal", revenue: 4500000, orders: 180, percentage: 32 },
  { category: "Casual", revenue: 2800000, orders: 450, percentage: 20 },
  { category: "Festive", revenue: 3200000, orders: 220, percentage: 23 },
  { category: "Contemporary", revenue: 1500000, orders: 180, percentage: 11 },
  { category: "Menswear", revenue: 1200000, orders: 95, percentage: 8 },
  { category: "Accessories", revenue: 800000, orders: 150, percentage: 6 },
];

const stats = [
  { name: "Total Revenue", value: "₹12.45L", change: "+23.5%", trend: "up" as const, icon: DollarSign, color: "text-[#9b2c2c] bg-[#fdf6e3]" },
  { name: "Total Orders", value: "1,247", change: "+18.2%", trend: "up" as const, icon: ShoppingCart, color: "text-[#d4af37] bg-[#fdf6e3]" },
  { name: "Avg Order Value", value: "₹9,980", change: "+4.5%", trend: "up" as const, icon: TrendingUp, color: "text-[#10b981] bg-[#ecfdf5]" },
  { name: "Conversion Rate", value: "3.24%", change: "+0.12%", trend: "up" as const, icon: Activity, color: "text-[#3b82f6] bg-[#eff6ff]" },
];

export default function AdminAnalyticsPage() {
  const [dateRange, setDateRange] = useState<"7d" | "30d" | "90d" | "custom">("30d");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "sales" | "products" | "categories" | "customers">("overview");

  const filteredData = useMemo(() => {
    let days = 30;
    if (dateRange === "7d") days = 7;
    else if (dateRange === "90d") days = 90;
    else if (dateRange === "custom" && customStart && customEnd) {
      const start = new Date(customStart);
      const end = new Date(customEnd);
      days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    }
    return allSalesData.slice(-days);
  }, [dateRange, customStart, customEnd]);

  const currentPeriod = filteredData;
  const previousPeriod = allSalesData.slice(-(filteredData.length * 2), -filteredData.length);

  const calculateChange = (current: number, previous: number) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return ((current - previous) / previous) * 100;
  };

  const currentRevenue = currentPeriod.reduce((sum, d) => sum + d.revenue, 0);
  const previousRevenue = previousPeriod.reduce((sum, d) => sum + d.revenue, 0);
  const revenueChange = calculateChange(currentRevenue, previousRevenue);

  const currentOrders = currentPeriod.reduce((sum, d) => sum + d.orders, 0);
  const previousOrders = previousPeriod.reduce((sum, d) => sum + d.orders, 0);
  const ordersChange = calculateChange(currentOrders, previousOrders);

  const currentCustomers = currentPeriod.reduce((sum, d) => sum + d.customers, 0);
  const previousCustomers = previousPeriod.reduce((sum, d) => sum + d.customers, 0);
  const customersChange = calculateChange(currentCustomers, previousCustomers);

  const avgOrderValue = currentOrders > 0 ? currentRevenue / currentOrders : 0;
  const previousAvgOrderValue = previousOrders > 0 ? previousRevenue / previousOrders : 0;
  const aovChange = calculateChange(avgOrderValue, previousAvgOrderValue);

  const maxRevenue = Math.max(...currentPeriod.map(d => d.revenue));
  const chartHeight = 200;
  const chartWidth = currentPeriod.length * 30;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#9b2c2c]">Analytics</h1>
            <p className="text-[#666] mt-1">Track your store performance and growth</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="w-5 h-5 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Date Range Selector */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#999]" />
                <span className="text-sm text-[#666]">Date Range:</span>
              </div>
              <div className="flex gap-2" role="radiogroup" aria-label="Select date range">
                {["7d", "30d", "90d", "custom"].map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      setDateRange(range as typeof dateRange);
                      if (range !== "custom") setActiveTab("overview");
                    }}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      dateRange === range
                        ? "bg-[#9b2c2c] text-white"
                        : "bg-white text-[#666] border border-[#ddd] hover:border-[#d4af37]"
                    )}
                    role="radio"
                    aria-checked={dateRange === range}
                  >
                    {range === "7d" ? "Last 7 Days" : range === "30d" ? "Last 30 Days" : range === "90d" ? "Last 90 Days" : "Custom"}
                  </button>
                ))}
              </div>
              {dateRange === "custom" && (
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={customStart}
                    onChange={(e) => setCustomStart(e.target.value)}
                    className="px-4 py-2 border border-[#ddd] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
                    max={customEnd || new Date().toISOString().split("T")[0]}
                  />
                  <span className="text-[#999]">to</span>
                  <input
                    type="date"
                    value={customEnd}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    className="px-4 py-2 border border-[#ddd] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
                    min={customStart}
                    max={new Date().toISOString().split("T")[0]}
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-[#e2e8f0]" role="tablist" aria-label="Analytics sections">
          {[
            { id: "overview", label: "Overview", icon: BarChart2 },
            { id: "sales", label: "Sales", icon: TrendingUp },
            { id: "products", label: "Products", icon: Package },
            { id: "categories", label: "Categories", icon: PieChart },
            { id: "customers", label: "Customers", icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-all",
                activeTab === tab.id
                  ? "border-[#9b2c2c] text-[#9b2c2c]"
                  : "border-transparent text-[#666] hover:text-[#333] hover:border-[#ddd]"
              )}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`${tab.id}-panel`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div id="overview-panel" role="tabpanel" className="space-y-6 animate-fade-in">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { ...stats[0], value: formatCurrency(currentRevenue), change: `${revenueChange >= 0 ? "+" : ""}${revenueChange.toFixed(1)}%` },
                { ...stats[1], value: currentOrders.toLocaleString(), change: `${ordersChange >= 0 ? "+" : ""}${ordersChange.toFixed(1)}%` },
                { ...stats[2], value: formatCurrency(Math.round(avgOrderValue)), change: `${aovChange >= 0 ? "+" : ""}${aovChange.toFixed(1)}%` },
                { ...stats[3], value: "3.24%", change: "+0.12%" },
              ].map((stat, i) => (
                <Card key={i} className="relative overflow-hidden">
                  <CardContent className="p-6 relative">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-[#666] mb-1">{stat.name}</p>
                        <p className="text-3xl font-bold text-[#333]">{stat.value}</p>
                      </div>
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.color)}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span className={cn("flex items-center gap-1 text-sm font-medium", stat.trend === "up" ? "text-[#10b981]" : "text-[#ef4444]")}>
                        {stat.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        {stat.change} vs previous period
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Revenue Chart */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Revenue Trend</CardTitle>
                <Badge variant="outline" className={cn("text-[#10b981]", revenueChange >= 0 ? "border-[#10b981]" : "border-[#ef4444]")}>
                  {revenueChange >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {revenueChange >= 0 ? "+" : ""}{revenueChange.toFixed(1)}%
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="h-64 relative" role="img" aria-label={`Revenue chart showing ${revenueChange >= 0 ? "upward" : "downward"} trend over ${dateRange === "7d" ? "7" : dateRange === "30d" ? "30" : "90"} days`}>
                  <svg viewBox="0 0 1000 200" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#9b2c2c" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#9b2c2c" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <g stroke="#e2e8f0" strokeWidth="0.5">
                      {[0, 50, 100, 150, 200].map((y) => (
                        <line key={y} x1="0" y1={y} x2="1000" y2={y} />
                      ))}
                    </g>
                    {/* Area */}
                    <path
                      d={currentPeriod.map((d, i) => {
                        const x = (i / (currentPeriod.length - 1)) * 1000;
                        const y = 200 - (d.revenue / maxRevenue) * 180 - 10;
                        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
                      }).join(" ") + " L 1000 200 L 0 200 Z"}
                      fill="url(#revenueGradient)"
                    />
                    {/* Line */}
                    <path
                      d={currentPeriod.map((d, i) => {
                        const x = (i / (currentPeriod.length - 1)) * 1000;
                        const y = 200 - (d.revenue / maxRevenue) * 180 - 10;
                        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
                      }).join(" ")}
                      stroke="#9b2c2c"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Points */}
                    {currentPeriod.filter((_, i) => i % Math.max(1, Math.floor(currentPeriod.length / 10)) === 0).map((d, idx) => {
                      const i = idx * Math.max(1, Math.floor(currentPeriod.length / 10));
                      const x = (i / (currentPeriod.length - 1)) * 1000;
                      const y = 200 - (d.revenue / maxRevenue) * 180 - 10;
                      return <circle key={i} cx={x} cy={y} r="4" fill="#9b2c2c" />;
                    })}
                  </svg>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-[#666]">
                    <span>{formatDate(currentPeriod[0]?.date)}</span>
                    <span>{formatDate(currentPeriod[Math.floor(currentPeriod.length / 2)]?.date)}</span>
                    <span>{formatDate(currentPeriod[currentPeriod.length - 1]?.date)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Orders & Customers Mini Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 relative" role="img" aria-label="Orders chart">
                    <svg viewBox="0 0 1000 150" className="w-full h-full" preserveAspectRatio="none">
                      <path
                        d={currentPeriod.map((d, i) => {
                          const x = (i / (currentPeriod.length - 1)) * 1000;
                          const maxOrders = Math.max(...currentPeriod.map(p => p.orders));
                          const y = 150 - (d.orders / maxOrders) * 130 - 10;
                          return `${i === 0 ? "M" : "L"} ${x} ${y}`;
                        }).join(" ")}
                        stroke="#d4af37"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="absolute bottom-2 left-4 right-4 flex justify-between text-xs text-[#666]">
                      <span>{currentPeriod[0]?.orders}</span>
                      <span>{Math.max(...currentPeriod.map(p => p.orders))}</span>
                      <span>{currentPeriod[currentPeriod.length - 1]?.orders}</span>
                    </div>
                  </div>
                  <p className="text-sm text-[#666] mt-2 text-center">Avg: {Math.round(currentOrders / currentPeriod.length)} orders/day</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>New Customers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 relative" role="img" aria-label="New customers chart">
                    <svg viewBox="0 0 1000 150" className="w-full h-full" preserveAspectRatio="none">
                      <path
                        d={currentPeriod.map((d, i) => {
                          const x = (i / (currentPeriod.length - 1)) * 1000;
                          const maxCustomers = Math.max(...currentPeriod.map(p => p.customers));
                          const y = 150 - (d.customers / maxCustomers) * 130 - 10;
                          return `${i === 0 ? "M" : "L"} ${x} ${y}`;
                        }).join(" ")}
                        stroke="#10b981"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="absolute bottom-2 left-4 right-4 flex justify-between text-xs text-[#666]">
                      <span>{currentPeriod[0]?.customers}</span>
                      <span>{Math.max(...currentPeriod.map(p => p.customers))}</span>
                      <span>{currentPeriod[currentPeriod.length - 1]?.customers}</span>
                    </div>
                  </div>
                  <p className="text-sm text-[#666] mt-2 text-center">Avg: {Math.round(currentCustomers / currentPeriod.length)} customers/day</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Sales Tab */}
        {activeTab === "sales" && (
          <div id="sales-panel" role="tabpanel" className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Daily Sales Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full" role="table">
                    <thead>
                      <tr className="border-b border-[#e2e8f0] bg-[#fafafa]">
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Revenue</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Orders</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Customers</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Avg Order Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e8f0]">
                      {currentPeriod.slice().reverse().map((day) => (
                        <tr key={day.date} className="hover:bg-[#fafafa]">
                          <td className="px-6 py-4 text-sm text-[#333]">{formatDate(day.date)}</td>
                          <td className="px-6 py-4 text-sm font-medium text-[#9b2c2c]">{formatCurrency(day.revenue)}</td>
                          <td className="px-6 py-4 text-sm text-[#333]">{day.orders}</td>
                          <td className="px-6 py-4 text-sm text-[#333]">{day.customers}</td>
                          <td className="px-6 py-4 text-sm text-[#666]">{formatCurrency(day.orders > 0 ? Math.round(day.revenue / day.orders) : 0)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <div id="products-panel" role="tabpanel" className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Top Selling Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full" role="table">
                    <thead>
                      <tr className="border-b border-[#e2e8f0] bg-[#fafafa]">
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Rank</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Product</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">SKU</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Units Sold</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Revenue</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Contribution</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e8f0]">
                      {topProducts.map((product, index) => (
                        <tr key={product.sku} className="hover:bg-[#fafafa]">
                          <td className="px-6 py-4">
                            <span className={cn("w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold", index < 3 ? "bg-[#fdf6e3] text-[#9b2c2c]" : "bg-[#f5f5f5] text-[#999]")}>
                              {index + 1}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-medium text-[#333]">{product.name}</p>
                          </td>
                          <td className="px-6 py-4">
                            <code className="text-sm font-mono text-[#666] bg-[#f5f5f5] px-2 py-1 rounded">{product.sku}</code>
                          </td>
                          <td className="px-6 py-4 text-sm text-[#333]">{product.quantity.toLocaleString()}</td>
                          <td className="px-6 py-4 text-sm font-medium text-[#9b2c2c]">{formatCurrency(product.revenue)}</td>
                          <td className="px-6 py-4">
                            <div className="w-32 h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#9b2c2c] rounded-full transition-all duration-500"
                                style={{ width: `${(product.revenue / topProducts[0].revenue) * 100}%` }}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Categories Tab */}
        {activeTab === "categories" && (
          <div id="categories-panel" role="tabpanel" className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {categoryData.map((cat) => (
                      <div key={cat.category}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full bg-[#9b2c2c]" />
                            <span className="font-medium text-[#333]">{cat.category}</span>
                          </div>
                          <span className="text-sm font-medium text-[#9b2c2c]">{formatCurrency(cat.revenue)}</span>
                        </div>
                        <div className="h-3 bg-[#e2e8f0] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#9b2c2c] rounded-full transition-all duration-500"
                            style={{ width: `${cat.percentage}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-[#666] mt-1">
                          <span>{cat.orders} orders</span>
                          <span>{cat.percentage}% of revenue</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80 flex items-center justify-center relative" role="img" aria-label="Category revenue distribution pie chart">
                    <svg viewBox="0 0 200 200" className="w-64 h-64">
                      {(() => {
                        let startAngle = -90;
                        return categoryData.map((cat, i) => {
                          const angle = (cat.percentage / 100) * 360;
                          const endAngle = startAngle + angle;
                          const startRad = (startAngle * Math.PI) / 180;
                          const endRad = (endAngle * Math.PI) / 180;
                          const x1 = 100 + 80 * Math.cos(startRad);
                          const y1 = 100 + 80 * Math.sin(startRad);
                          const x2 = 100 + 80 * Math.cos(endRad);
                          const y2 = 100 + 80 * Math.sin(endRad);
                          const largeArc = angle > 180 ? 1 : 0;
                          const path = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;
                          startAngle = endAngle;
                          const colors = ["#9b2c2c", "#d4af37", "#b8860b", "#8b0000", "#a0522d", "#6b4423"];
                          return (
                            <path
                              key={cat.category}
                              d={path}
                              fill={colors[i % colors.length]}
                              stroke="white"
                              strokeWidth="2"
                            />
                          );
                        });
                      })()}
                      <circle cx="100" cy="100" r="50" fill="white" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-[#333]">₹{Math.round(categoryData.reduce((s, c) => s + c.revenue, 0) / 100000) * 10}L</p>
                        <p className="text-sm text-[#666]">Total Revenue</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 mt-6">
                    {categoryData.map((cat, i) => (
                      <div key={cat.category} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ["#9b2c2c", "#d4af37", "#b8860b", "#8b0000", "#a0522d", "#6b4423"][i % 6] }} />
                        <span className="text-sm text-[#666]">{cat.category}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === "customers" && (
          <div id="customers-panel" role="tabpanel" className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Customers", value: "2,156", change: "+15.2%", trend: "up" as const, icon: Users, color: "text-[#9b2c2c] bg-[#fdf6e3]" },
                { label: "New Customers", value: "342", change: "+23.5%", trend: "up" as const, icon: UserPlus, color: "text-[#10b981] bg-[#ecfdf5]" },
                { label: "Returning Rate", value: "42.3%", change: "+2.1%", trend: "up" as const, icon: Repeat, color: "text-[#3b82f6] bg-[#eff6ff]" },
                { label: "Avg Lifetime Value", value: "₹18,450", change: "+8.7%", trend: "up" as const, icon: DollarSign, color: "text-[#d4af37] bg-[#fdf6e3]" },
              ].map((stat, i) => (
                <Card key={i} className="relative overflow-hidden">
                  <CardContent className="p-6 relative">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-[#666] mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-[#333]">{stat.value}</p>
                      </div>
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.color)}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span className={cn("flex items-center gap-1 text-sm font-medium", stat.trend === "up" ? "text-[#10b981]" : "text-[#ef4444]")}>
                        {stat.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        {stat.change}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Customers by Lifetime Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full" role="table">
                    <thead>
                      <tr className="border-b border-[#e2e8f0] bg-[#fafafa]">
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Orders</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Total Spent</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Last Order</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e8f0]">
                      {[
                        { name: "Priya Sharma", email: "priya.sharma@email.com", orders: 12, spent: 185000, lastOrder: "2024-01-10", status: "VIP" },
                        { name: "Rajesh Kumar", email: "rajesh.k@email.com", orders: 8, spent: 142000, lastOrder: "2024-01-05", status: "VIP" },
                        { name: "Anita Reddy", email: "anita.reddy@email.com", orders: 6, spent: 98000, lastOrder: "2024-01-12", status: "Active" },
                        { name: "Vikram Singh", email: "vikram.s@email.com", orders: 5, spent: 76000, lastOrder: "2024-01-08", status: "Active" },
                        { name: "Meera Patel", email: "meera.p@email.com", orders: 4, spent: 65000, lastOrder: "2024-01-03", status: "Active" },
                      ].map((customer, i) => (
                        <tr key={i} className="hover:bg-[#fafafa]">
                          <td className="px-6 py-4">
                            <p className="font-medium text-[#333]">{customer.name}</p>
                          </td>
                          <td className="px-6 py-4 text-sm text-[#666]">{customer.email}</td>
                          <td className="px-6 py-4 text-sm text-[#333]">{customer.orders}</td>
                          <td className="px-6 py-4 text-sm font-medium text-[#9b2c2c]">{formatCurrency(customer.spent)}</td>
                          <td className="px-6 py-4 text-sm text-[#666]">{formatDate(customer.lastOrder)}</td>
                          <td className="px-6 py-4">
                            <Badge variant={customer.status === "VIP" ? "info" : "success"} size="sm">
                              {customer.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

function UserPlus({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>;
}
function Repeat({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>;
}