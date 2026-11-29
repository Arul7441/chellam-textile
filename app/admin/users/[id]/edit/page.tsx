"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { useRouter, useParams } from "next/navigation";
import { Plus, X, Loader2, User, Mail, Phone, Shield, Eye, EyeOff, Trash2, Calendar, MapPin, Package, CreditCard, AlertTriangle, CheckCircle as LucideCheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";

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
};

interface FormData {
  name: string;
  email: string;
  phone: string;
  role: "customer" | "admin" | "manager";
  status: "active" | "inactive" | "blocked";
  emailVerified: boolean;
  phoneVerified: boolean;
}

export default function EditUserPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    role: "customer",
    status: "active",
    emailVerified: false,
    phoneVerified: false,
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 300));
      setUser(mockUser);
      setFormData({
        name: mockUser.name,
        email: mockUser.email,
        phone: mockUser.phone,
        role: mockUser.role,
        status: mockUser.status,
        emailVerified: mockUser.emailVerified,
        phoneVerified: mockUser.phoneVerified,
      });
      setIsLoading(false);
    };
    fetchUser();
  }, [userId]);

  const validateField = (name: keyof FormData, value: string) => {
    const newErrors = { ...errors };
    switch (name) {
      case "name":
        if (!value.trim()) newErrors.name = "Name is required";
        else if (value.trim().length < 2) newErrors.name = "Name must be at least 2 characters";
        else delete newErrors.name;
        break;
      case "email":
        if (!value.trim()) newErrors.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) newErrors.email = "Invalid email format";
        else delete newErrors.email;
        break;
      case "phone":
        if (!value.trim()) newErrors.phone = "Phone is required";
        else if (!/^\+91\s\d{5}\s\d{5}$/.test(value)) newErrors.phone = "Use format: +91 XXXXX XXXXX";
        else delete newErrors.phone;
        break;
    }
    setErrors(newErrors);
  };

  const handleChange = (name: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (typeof value === "string") validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<FormData> = {};
    Object.keys(formData).forEach((key) => {
      if (typeof formData[key as keyof FormData] === "string") {
        validateField(key as keyof FormData, formData[key as keyof FormData] as string);
      }
    });
    if (Object.keys(errors).length > 0) return;

    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
    router.push("/admin/users");
    router.refresh();
  };

  const handleDelete = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSaving(false);
    setShowDeleteModal(false);
    router.push("/admin/users");
    router.refresh();
  };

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

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-[#9b2c2c]">Edit User</h1>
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
              <p className="text-[#666] mt-1">ID: {user.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => router.back()} className="gap-2">
              <X className="w-4 h-4" />
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setShowDeleteModal(true)} className="gap-2">
              <Trash2 className="w-4 h-4" />
              Delete User
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#eff6ff] rounded-lg">
                  <Package className="w-5 h-5 text-[#3b82f6]" />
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
                  <CreditCard className="w-5 h-5 text-[#10b981]" />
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
                  <User className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Avg Order Value</p>
                  <p className="text-2xl font-bold text-[#333]">
                    {user.totalOrders > 0 ? formatCurrency(user.totalSpent / user.totalOrders) : "₹0"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#f5f3ff] rounded-lg">
                  <Calendar className="w-5 h-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Member Since</p>
                  <p className="text-lg font-bold text-[#333]">{new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#9b2c2c]" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#333] mb-1">
                    Full Name <span className="text-[#ef4444]">*</span>
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    error={errors.name}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && <p id="name-error" className="mt-1 text-sm text-[#ef4444]" role="alert">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#333] mb-1">
                    Email Address <span className="text-[#ef4444]">*</span>
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="user@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    error={errors.email}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && <p id="email-error" className="mt-1 text-sm text-[#ef4444]" role="alert">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#333] mb-1">
                    Phone Number <span className="text-[#ef4444]">*</span>
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    error={errors.phone}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && <p id="phone-error" className="mt-1 text-sm text-[#ef4444]" role="alert">{errors.phone}</p>}
                  <p className="mt-1 text-xs text-[#999]">Format: +91 XXXXX XXXXX</p>
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-[#333] mb-1">
                    Role <span className="text-[#ef4444]">*</span>
                  </label>
                  <select
                    id="role"
                    value={formData.role}
                    onChange={(e) => handleChange("role", e.target.value as "customer" | "admin" | "manager")}
                    className="w-full px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#9b2c2c]" />
                Account Status & Verification
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-[#fafafa] rounded-lg">
                  <input
                    type="checkbox"
                    id="emailVerified"
                    checked={formData.emailVerified}
                    onChange={(e) => handleChange("emailVerified", e.target.checked)}
                    className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                  />
                  <label htmlFor="emailVerified" className="flex flex-col cursor-pointer">
                    <span className="font-medium text-[#333]">Email Verified</span>
                    <span className="text-xs text-[#666]">User has verified their email address</span>
                  </label>
                </div>

                <div className="flex items-center gap-3 p-3 bg-[#fafafa] rounded-lg">
                  <input
                    type="checkbox"
                    id="phoneVerified"
                    checked={formData.phoneVerified}
                    onChange={(e) => handleChange("phoneVerified", e.target.checked)}
                    className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                  />
                  <label htmlFor="phoneVerified" className="flex flex-col cursor-pointer">
                    <span className="font-medium text-[#333]">Phone Verified</span>
                    <span className="text-xs text-[#666]">User has verified their phone number</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-[#fafafa] rounded-lg">
                <label htmlFor="status" className="font-medium text-[#333] min-w-[100px]">Status</label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => handleChange("status", e.target.value as "active" | "inactive" | "blocked")}
                  className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] w-full md:w-48"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="blocked">Blocked</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Addresses */}
          {user.addresses.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#9b2c2c]" />
                  Addresses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {user.addresses.map((addr, index) => (
                    <div key={index} className="p-4 bg-[#fafafa] rounded-lg border border-[#eee]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-[#333] capitalize">{addr.type} Address</span>
                        {addr.isDefault && <Badge variant="default" size="sm">Default</Badge>}
                      </div>
                      <p className="text-sm text-[#666]">{addr.name}</p>
                      <p className="text-sm text-[#666]">{addr.street}</p>
                      <p className="text-sm text-[#666]">{addr.city}, {addr.state} - {addr.pincode}, {addr.country}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Account Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#9b2c2c]" />
                Account Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>
            </CardContent>
          </Card>

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row sm:justify-end gap-3 sticky bottom-0 bg-white py-4 border-t border-[#eee]">
            <Button variant="outline" type="button" onClick={() => router.back()}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit" disabled={saving} className="gap-2">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" onClick={() => setShowDeleteModal(false)}>
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-slide-up" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold text-[#333] mb-2">Delete User</h3>
              <p className="text-[#666] mb-6">
                Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be undone.
                All user data, order history, and addresses will be permanently removed.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                <Button variant="danger" onClick={handleDelete} disabled={saving}>
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete User"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

function CheckCircle({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
}