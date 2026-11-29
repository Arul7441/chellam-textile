"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useRouter, useParams } from "next/navigation";
import { formatCurrency } from "@/lib/utils";
import {
  Loader2,
  User,
  Mail,
  Phone,
  Shield,
  Calendar,
  MapPin,
  Package,
  CreditCard,
  Edit,
  Trash2,
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Activity,
  DollarSign,
  ShoppingBag,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: "customer" | "admin" | "manager";
  status: "active" | "inactive" | "blocked";
  emailVerified: boolean;
  phoneVerified: boolean;
  totalOrders: number;
  totalSpent: number;
  lastLogin: string;
  createdAt: string;
  updatedAt: string;
  addresses: Array<{
    type: "shipping" | "billing";
    name: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    isDefault: boolean;
  }>;
  orders: Array<{
    id: string;
    date: string;
    status: string;
    paymentStatus: string;
    total: number;
    items: number;
  }>;
}

const roleConfig = {
  customer: { label: "Customer", color: "text-[#3b82f6]", bgColor: "bg-[#eff6ff]" },
  admin: { label: "Admin", color: "text-[#9b2c2c]", bgColor: "bg-[#fdf8f8]" },
  manager: { label: "Manager", color: "text-[#8b5cf6]", bgColor: "bg-[#f5f3ff]" },
};

const statusConfig = {
  active: { label: "Active", color: "success" as const },
  inactive: { label: "Inactive", color: "warning" as const },
  blocked: { label: "Blocked", color: "danger" as const },
};

const orderStatusConfig: Record<string, { label: string; color: "default" | "success" | "warning" | "danger" | "outline" }> = {
  pending: { label: "Pending", color: "warning" },
  confirmed: { label: "Confirmed", color: "default" },
  processing: { label: "Processing", color: "default" },
  shipped: { label: "Shipped", color: "default" },
  delivered: { label: "Delivered", color: "success" },
  cancelled: { label: "Cancelled", color: "danger" },
  returned: { label: "Returned", color: "outline" },
};

const mockUser: User = {
  id: "usr-001",
  name: "Priya Sharma",
  email: "priya.sharma@email.com",
  phone: "+91 98765 43210",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  role: "customer",
  status: "active",
  emailVerified: true,
  phoneVerified: true,
  totalOrders: 12,
  totalSpent: 185000,
  lastLogin: "2024-11-25T10:30:00Z",
  createdAt: "2023-06-15T09:00:00Z",
  updatedAt: "2024-11-20T14:30:00Z",
  addresses: [
    { type: "shipping", name: "Priya Sharma", street: "123 MG Road", city: "Bangalore", state: "Karnataka", pincode: "560001", country: "India", isDefault: true },
    { type: "billing", name: "Priya Sharma", street: "123 MG Road", city: "Bangalore", state: "Karnataka", pincode: "560001", country: "India", isDefault: true },
  ],
  orders: [
    { id: "ORD-2024-001234", date: "2024-11-20T14:30:00Z", status: "delivered", paymentStatus: "paid", total: 24500, items: 3 },
    { id: "ORD-2024-001156", date: "2024-10-15T10:20:00Z", status: "delivered", paymentStatus: "paid", total: 18900, items: 2 },
    { id: "ORD-2024-001089", date: "2024-09-28T16:45:00Z", status: "delivered", paymentStatus: "paid", total: 32100, items: 4 },
    { id: "ORD-2024-001002", date: "2024-08-12T11:15:00Z", status: "delivered", paymentStatus: "paid", total: 15600, items: 1 },
    { id: "ORD-2024-000945", date: "2024-07-20T09:30:00Z", status: "delivered", paymentStatus: "paid", total: 28700, items: 3 },
    { id: "ORD-2024-000876", date: "2024-06-10T13:20:00Z", status: "delivered", paymentStatus: "paid", total: 19800, items: 2 },
    { id: "ORD-2024-000723", date: "2024-05-05T15:00:00Z", status: "delivered", paymentStatus: "paid", total: 22400, items: 3 },
    { id: "ORD-2024-000654", date: "2024-04-18T12:45:00Z", status: "delivered", paymentStatus: "paid", total: 16500, items: 1 },
    { id: "ORD-2024-000589", date: "2024-03-22T10:10:00Z", status: "delivered", paymentStatus: "paid", total: 31200, items: 4 },
    { id: "ORD-2024-000445", date: "2024-02-14T14:30:00Z", status: "delivered", paymentStatus: "paid", total: 18900, items: 2 },
    { id: "ORD-2024-000312", date: "2024-01-20T16:20:00Z", status: "delivered", paymentStatus: "paid", total: 25600, items: 3 },
    { id: "ORD-2024-000198", date: "2023-12-10T11:00:00Z", status: "delivered", paymentStatus: "paid", total: 18700, items: 2 },
  ],
};

export default function ViewUserPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "analytics">("overview");

  useEffect(() => {
    const fetchUser = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 300));
      setUser(mockUser);
      setIsLoading(false);
    };
    fetchUser();
  }, [userId]);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-[#9b2c2c]" />
        </div>
      </AdminLayout>
    );
  }

  if (!user) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <AlertTriangle className="w-12 h-12 mx-auto text-[#f59e0b] mb-4" />
          <h2 className="text-xl font-semibold text-[#333] mb-2">User Not Found</h2>
          <p className="text-[#666] mb-4">The user you're looking for doesn't exist.</p>
          <Button onClick={() => router.push("/admin/users")}>Back to Users</Button>
        </div>
      </AdminLayout>
    );
  }

  const recentOrders = user.orders.slice(0, 5);
  const avgOrderValue = user.totalOrders > 0 ? user.totalSpent / user.totalOrders : 0;
  const firstOrderDate = user.orders.length > 0 ? new Date(user.orders[user.orders.length - 1].date) : null;
  const daysSinceFirstOrder = firstOrderDate ? Math.floor((Date.now() - firstOrderDate.getTime()) / (1000 * 60 * 60 * 24)) : 0;
  const orderFrequency = daysSinceFirstOrder > 0 ? (user.totalOrders / daysSinceFirstOrder) * 30 : 0;

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-[#9b2c2c]">{user.name}</h1>
                <Badge variant="outline" className={cn(
                  "gap-1",
                  roleConfig[user.role].bgColor.replace("bg-", "bg-"),
                  roleConfig[user.role].color.replace("text-", "text-")
                )}>
                  {roleConfig[user.role].label}
                </Badge>
                <Badge variant={statusConfig[user.status].color}>
                  {statusConfig[user.status].label}
                </Badge>
              </div>
              <p className="text-[#666] mt-1">ID: {user.id} • Member since {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => router.push(`/admin/users/${user.id}/edit`)} className="gap-2">
              <Edit className="w-4 h-4" />
              Edit
            </Button>
            <Button variant="danger" className="gap-2">
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#e2e8f0]">
          <nav className="flex gap-1" role="tablist" aria-label="User details tabs">
            {[
              { id: "overview", label: "Overview", icon: User },
              { id: "orders", label: "Orders", icon: ShoppingBag },
              { id: "analytics", label: "Analytics", icon: Activity },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`${tab.id}-panel`}
                id={`${tab.id}-tab`}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  "px-4 py-3 text-sm font-medium rounded-t-lg transition-all flex items-center gap-2",
                  activeTab === tab.id
                    ? "text-[#9b2c2c] border-b-2 border-[#9b2c2c] bg-[#fdf8f8]"
                    : "text-[#666] hover:text-[#333] hover:bg-[#fafafa]"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div id="overview-panel" role="tabpanel" aria-labelledby="overview-tab" className="space-y-6 animate-fade-in">
            {/* User Profile Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full object-cover md:shrink-0" />
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-2xl font-bold text-[#333]">{user.name}</span>
                      <Badge variant="outline" className={cn(
                        "gap-1",
                        roleConfig[user.role].bgColor.replace("bg-", "bg-"),
                        roleConfig[user.role].color.replace("text-", "text-")
                      )}>
                        {roleConfig[user.role].label}
                      </Badge>
                      <Badge variant={statusConfig[user.status].color} size="lg">
                        {statusConfig[user.status].label}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-6 text-sm text-[#666]">
                      <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> {user.email}</div>
                      <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> {user.phone}</div>
                    </div>
                    <div className="flex flex-wrap gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className={cn("w-4 h-4", user.emailVerified ? "text-[#10b981]" : "text-[#f59e0b]")} />
                        <span className={user.emailVerified ? "text-[#10b981]" : "text-[#f59e0b]"}>Email Verified</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className={cn("w-4 h-4", user.phoneVerified ? "text-[#10b981]" : "text-[#f59e0b]")} />
                        <span className={user.phoneVerified ? "text-[#10b981]" : "text-[#f59e0b]"}>Phone Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#eff6ff] rounded-lg">
                      <ShoppingBag className="w-5 h-5 text-[#3b82f6]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Total Orders</p>
                      <p className="text-2xl font-bold text-[#333]">{user.totalOrders}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#ecfdf5] rounded-lg">
                      <DollarSign className="w-5 h-5 text-[#10b981]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Total Spent</p>
                      <p className="text-2xl font-bold text-[#333]">{formatCurrency(user.totalSpent)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#fef3c7] rounded-lg">
                      <CreditCard className="w-5 h-5 text-[#d4af37]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Avg Order Value</p>
                      <p className="text-2xl font-bold text-[#333]">{formatCurrency(avgOrderValue)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#f5f3ff] rounded-lg">
                      <Activity className="w-5 h-5 text-[#8b5cf6]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Orders/Month</p>
                      <p className="text-2xl font-bold text-[#333]">{orderFrequency.toFixed(1)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Addresses & Account Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#9b2c2c]" />
                    Addresses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {user.addresses.length === 0 ? (
                    <p className="text-[#666] text-center py-8">No addresses saved</p>
                  ) : (
                    <div className="space-y-4">
                      {user.addresses.map((addr, index) => (
                        <div key={index} className="p-4 bg-[#fafafa] rounded-lg border border-[#eee]">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-[#333] capitalize">{addr.type} Address</span>
                            {addr.isDefault && <Badge variant="default" size="sm">Default</Badge>}
                          </div>
                          <address className="text-sm text-[#666] not-italic space-y-1">
                            <div>{addr.name}</div>
                            <div>{addr.street}</div>
                            <div>{addr.city}, {addr.state} - {addr.pincode}</div>
                            <div>{addr.country}</div>
                          </address>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[#9b2c2c]" />
                    Account Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-[#fafafa] rounded-lg">
                      <p className="text-sm text-[#666] mb-1">Last Login</p>
                      <p className="font-medium text-[#333]">{new Date(user.lastLogin).toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-[#fafafa] rounded-lg">
                      <p className="text-sm text-[#666] mb-1">Account Created</p>
                      <p className="font-medium text-[#333]">{new Date(user.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-[#fafafa] rounded-lg">
                      <p className="text-sm text-[#666] mb-1">Last Updated</p>
                      <p className="font-medium text-[#333]">{new Date(user.updatedAt).toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-[#fafafa] rounded-lg">
                      <p className="text-sm text-[#666] mb-1">Customer Lifetime Value</p>
                      <p className="text-2xl font-bold text-[#9b2c2c]">{formatCurrency(user.totalSpent)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div id="orders-panel" role="tabpanel" aria-labelledby="orders-tab" className="space-y-6 animate-fade-in">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full" role="table">
                    <thead>
                      <tr className="border-b border-[#e2e8f0] bg-[#fafafa]">
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Order ID</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Payment</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-[#666] uppercase tracking-wider">Items</th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-[#666] uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-[#666] uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e8f0]">
                      {user.orders.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-12 text-center text-[#666]">
                            <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-[#ddd]" />
                            <p className="text-lg font-medium text-[#333] mb-1">No orders yet</p>
                            <p className="text-sm">This customer hasn't placed any orders</p>
                          </td>
                        </tr>
                      ) : (
                        user.orders.map((order) => (
                          <tr key={order.id} className="hover:bg-[#fafafa] transition-colors cursor-pointer">
                            <td className="px-6 py-4 font-mono text-sm text-[#333]">{order.id}</td>
                            <td className="px-6 py-4 text-sm text-[#666]">{new Date(order.date).toLocaleDateString()}</td>
                            <td className="px-6 py-4">
                              <Badge variant={orderStatusConfig[order.status]?.color || "default"}>
                                {orderStatusConfig[order.status]?.label || order.status}
                              </Badge>
                            </td>
                            <td className="px-6 py-4">
                              <Badge variant={order.paymentStatus === "paid" ? "success" : "warning"}>
                                {order.paymentStatus === "paid" ? "Paid" : "Pending"}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 text-sm text-[#333]">{order.items}</td>
                            <td className="px-6 py-4 text-right font-medium text-[#333]">{formatCurrency(order.total)}</td>
                            <td className="px-6 py-4 text-right">
                              <Button variant="ghost" size="icon" aria-label={`View order ${order.id}`}>
                                <ArrowRight className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div id="analytics-panel" role="tabpanel" aria-labelledby="analytics-tab" className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#eff6ff] rounded-lg">
                      <ShoppingBag className="w-5 h-5 text-[#3b82f6]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Total Orders</p>
                      <p className="text-2xl font-bold text-[#333]">{user.totalOrders}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#ecfdf5] rounded-lg">
                      <DollarSign className="w-5 h-5 text-[#10b981]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Lifetime Value</p>
                      <p className="text-2xl font-bold text-[#333]">{formatCurrency(user.totalSpent)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#fef3c7] rounded-lg">
                      <CreditCard className="w-5 h-5 text-[#d4af37]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Avg Order Value</p>
                      <p className="text-2xl font-bold text-[#333]">{formatCurrency(avgOrderValue)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#f5f3ff] rounded-lg">
                      <Star className="w-5 h-5 text-[#8b5cf6]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#666]">Customer Since</p>
                      <p className="text-lg font-bold text-[#333]">{daysSinceFirstOrder} days ago</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order History Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {user.orders.slice(0, 10).map((order, index) => (
                      <div key={order.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={cn(
                              "w-3 h-3 rounded-full border-2 flex-shrink-0",
                              orderStatusConfig[order.status]?.color === "success"
                                ? "bg-[#10b981] border-[#10b981]"
                                : orderStatusConfig[order.status]?.color === "danger"
                                ? "bg-[#ef4444] border-[#ef4444]"
                                : "bg-[#d4af37] border-[#d4af37]"
                            )}
                          />
                          {index < user.orders.slice(0, 10).length - 1 && (
                            <div className="w-0.5 h-full bg-[#e2e8f0] mt-1" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-[#333] truncate">{order.id}</p>
                            <p className="text-sm text-[#9b2c2c] font-medium">{formatCurrency(order.total)}</p>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-[#666] mt-1">
                            <span>{new Date(order.date).toLocaleDateString()}</span>
                            <Badge variant={orderStatusConfig[order.status]?.color || "default"} size="sm">
                              {orderStatusConfig[order.status]?.label || order.status}
                            </Badge>
                            <span>{order.items} item{order.items > 1 ? "s" : ""}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Spending Pattern</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[#666]">Monthly Average</span>
                        <span className="font-medium text-[#333]">{formatCurrency(user.totalSpent / Math.max(1, daysSinceFirstOrder / 30))}</span>
                      </div>
                      <div className="h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#9b2c2c] rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, (user.totalSpent / 500000) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[#666]">Order Frequency</span>
                        <span className="font-medium text-[#333]">{orderFrequency.toFixed(1)} orders/month</span>
                      </div>
                      <div className="h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#3b82f6] rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, orderFrequency * 20)}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[#666]">Customer Loyalty</span>
                        <span className="font-medium text-[#333]">{user.totalOrders > 10 ? "High" : user.totalOrders > 5 ? "Medium" : "Low"}</span>
                      </div>
                      <div className="h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#8b5cf6] rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, (user.totalOrders / 20) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div className="p-4 bg-[#fafafa] rounded-lg">
                      <h4 className="font-medium text-[#333] mb-2">Insights</h4>
                      <ul className="text-sm text-[#666] space-y-1">
                        <li>• {user.totalOrders > 10 ? "High-value repeat customer" : "Growing customer base"}</li>
                        <li>• {avgOrderValue > 20000 ? "Premium segment buyer" : "Value-conscious shopper"}</li>
                        <li>• {user.emailVerified && user.phoneVerified ? "Fully verified account" : "Pending verification"}</li>
                        <li>• Last active: {new Date(user.lastLogin).toLocaleDateString()}</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
}