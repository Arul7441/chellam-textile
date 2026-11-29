"use client";

import { useState } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useRouter } from "next/navigation";
import { Plus, X, Loader2, User, Mail, Phone, Shield, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: "customer" | "admin" | "manager";
  status: "active" | "inactive" | "blocked";
  emailVerified: boolean;
  phoneVerified: boolean;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  role: "customer",
  status: "active",
  emailVerified: false,
  phoneVerified: false,
};

export default function NewUserPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
      case "password":
        if (!value) newErrors.password = "Password is required";
        else if (value.length < 8) newErrors.password = "Password must be at least 8 characters";
        else if (!/[A-Z]/.test(value)) newErrors.password = "Password must contain at least one uppercase letter";
        else if (!/[a-z]/.test(value)) newErrors.password = "Password must contain at least one lowercase letter";
        else if (!/[0-9]/.test(value)) newErrors.password = "Password must contain at least one number";
        else delete newErrors.password;
        break;
      case "confirmPassword":
        if (!value) newErrors.confirmPassword = "Please confirm password";
        else if (value !== formData.password) newErrors.confirmPassword = "Passwords do not match";
        else delete newErrors.confirmPassword;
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
    Object.keys(initialFormData).forEach((key) => {
      validateField(key as keyof FormData, formData[key as keyof FormData] as string);
    });
    if (Object.keys(errors).length > 0) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    router.push("/admin/users");
    router.refresh();
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#9b2c2c]">Add New User</h1>
            <p className="text-[#666] mt-1">Create a new user account</p>
          </div>
          <Button variant="outline" onClick={() => router.back()} className="gap-2">
            <X className="w-4 h-4" />
            Cancel
          </Button>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-[#333] mb-1">
                    Password <span className="text-[#ef4444]">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={(e) => handleChange("password", e.target.value)}
                      error={errors.password}
                      aria-invalid={!!errors.password}
                      aria-describedby={errors.password ? "password-error" : "password-hint"}
                      className="pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#333]"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && <p id="password-error" className="mt-1 text-sm text-[#ef4444]" role="alert">{errors.password}</p>}
                  <p id="password-hint" className="mt-1 text-xs text-[#999]">Min 8 chars, 1 uppercase, 1 lowercase, 1 number</p>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#333] mb-1">
                    Confirm Password <span className="text-[#ef4444]">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange("confirmPassword", e.target.value)}
                      error={errors.confirmPassword}
                      aria-invalid={!!errors.confirmPassword}
                      aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
                      className="pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#333]"
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p id="confirm-error" className="mt-1 text-sm text-[#ef4444]" role="alert">{errors.confirmPassword}</p>}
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

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row sm:justify-end gap-3 sticky bottom-0 bg-white py-4 border-t border-[#eee]">
            <Button variant="outline" type="button" onClick={() => router.back()}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="gap-2">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              {isLoading ? "Creating..." : "Create User"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}