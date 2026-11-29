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
  User,
  Mail,
  Phone,
  Shield,
  Calendar,
  MapPin,
  CreditCard,
  Download,
  Upload,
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

const mockUsers: User[] = [
  {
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
    addresses: [
      { type: "shipping", name: "Priya Sharma", street: "123 MG Road", city: "Bangalore", state: "Karnataka", pincode: "560001", country: "India", isDefault: true },
      { type: "billing", name: "Priya Sharma", street: "123 MG Road", city: "Bangalore", state: "Karnataka", pincode: "560001", country: "India", isDefault: true },
    ],
  },
  {
    id: "usr-002",
    name: "Anjali Patel",
    email: "anjali.patel@email.com",
    phone: "+91 87654 32109",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    role: "customer",
    status: "active",
    emailVerified: true,
    phoneVerified: false,
    totalOrders: 8,
    totalSpent: 95000,
    lastLogin: "2024-11-24T14:15:00Z",
    createdAt: "2023-08-22T11:20:00Z",
    addresses: [
      { type: "shipping", name: "Anjali Patel", street: "456 Satellite Road", city: "Ahmedabad", state: "Gujarat", pincode: "380015", country: "India", isDefault: true },
    ],
  },
  {
    id: "usr-003",
    name: "Rekha Singh",
    email: "rekha.singh@email.com",
    phone: "+91 76543 21098",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    role: "customer",
    status: "active",
    emailVerified: true,
    phoneVerified: true,
    totalOrders: 15,
    totalSpent: 220000,
    lastLogin: "2024-11-23T16:45:00Z",
    createdAt: "2023-04-10T08:30:00Z",
    addresses: [
      { type: "shipping", name: "Rekha Singh", street: "789 Park Street", city: "Kolkata", state: "West Bengal", pincode: "700016", country: "India", isDefault: true },
      { type: "billing", name: "Rekha Singh", street: "789 Park Street", city: "Kolkata", state: "West Bengal", pincode: "700016", country: "India", isDefault: true },
    ],
  },
  {
    id: "usr-004",
    name: "Meera Reddy",
    email: "meera.reddy@email.com",
    phone: "+91 65432 10987",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    role: "customer",
    status: "inactive",
    emailVerified: true,
    phoneVerified: false,
    totalOrders: 3,
    totalSpent: 28000,
    lastLogin: "2024-09-15T10:00:00Z",
    createdAt: "2024-02-18T12:00:00Z",
    addresses: [
      { type: "shipping", name: "Meera Reddy", street: "321 Banjara Hills", city: "Hyderabad", state: "Telangana", pincode: "500034", country: "India", isDefault: true },
    ],
  },
  {
    id: "usr-005",
    name: "Kavya Nair",
    email: "kavya.nair@email.com",
    phone: "+91 54321 09876",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    role: "customer",
    status: "active",
    emailVerified: true,
    phoneVerified: true,
    totalOrders: 22,
    totalSpent: 340000,
    lastLogin: "2024-11-26T09:30:00Z",
    createdAt: "2022-11-05T10:00:00Z",
    addresses: [
      { type: "shipping", name: "Kavya Nair", street: "555 Marine Drive", city: "Mumbai", state: "Maharashtra", pincode: "400020", country: "India", isDefault: true },
      { type: "billing", name: "Kavya Nair", street: "555 Marine Drive", city: "Mumbai", state: "Maharashtra", pincode: "400020", country: "India", isDefault: true },
    ],
  },
  {
    id: "usr-006",
    name: "Admin User",
    email: "admin@chellamtextile.com",
    phone: "+91 99999 99999",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    role: "admin",
    status: "active",
    emailVerified: true,
    phoneVerified: true,
    totalOrders: 0,
    totalSpent: 0,
    lastLogin: "2024-11-27T08:00:00Z",
    createdAt: "2023-01-01T00:00:00Z",
    addresses: [],
  },
  {
    id: "usr-007",
    name: "Store Manager",
    email: "manager@chellamtextile.com",
    phone: "+91 88888 88888",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    role: "manager",
    status: "active",
    emailVerified: true,
    phoneVerified: true,
    totalOrders: 0,
    totalSpent: 0,
    lastLogin: "2024-11-27T07:30:00Z",
    createdAt: "2023-01-15T00:00:00Z",
    addresses: [],
  },
];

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

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortConfig, setSortConfig] = useState<{ key: keyof User; direction: "asc" | "desc" }>({ key: "createdAt", direction: "desc" });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showDetailModal, setShowDetailModal] = useState<User | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  const filteredUsers = users
    .filter((u) => {
      const matchesSearch =
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.phone.includes(searchQuery);
      const matchesRole = roleFilter === "all" || u.role === roleFilter;
      const matchesStatus = statusFilter === "all" || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    })
    .sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (key: keyof User) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleDelete = async (id: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setShowDeleteModal(null);
    setIsLoading(false);
  };

  const handleBulkAction = async (action: "activate" | "block" | "delete") => {
    if (selectedUsers.length === 0) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (action === "delete") {
      setUsers((prev) => prev.filter((u) => !selectedUsers.includes(u.id)));
    } else {
      setUsers((prev) =>
        prev.map((u) =>
          selectedUsers.includes(u.id)
            ? { ...u, status: action === "activate" ? "active" : "blocked" }
            : u
        )
      );
    }
    setSelectedUsers([]);
    setIsLoading(false);
  };

  const toggleSelect = (id: string) => {
    setSelectedUsers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedUsers.length === paginatedUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(paginatedUsers.map((u) => u.id));
    }
  };

  const exportUsers = () => {
    const csvContent = [
      ["ID", "Name", "Email", "Phone", "Role", "Status", "Email Verified", "Phone Verified", "Total Orders", "Total Spent", "Last Login", "Created At"],
      ...filteredUsers.map(u => [
        u.id, u.name, u.email, u.phone, u.role, u.status,
        u.emailVerified ? "Yes" : "No", u.phoneVerified ? "Yes" : "No",
        u.totalOrders.toString(), u.totalSpent.toString(),
        new Date(u.lastLogin).toLocaleString(), new Date(u.createdAt).toLocaleString()
      ])
    ].map(row => row.map(cell => `"${cell}"`).join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `users-export-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#9b2c2c]">Users</h1>
            <p className="text-[#666] mt-1">Manage customer accounts and staff</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={exportUsers} className="gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
            <Button variant="ghost" className="gap-2">
              <Upload className="w-4 h-4" />
              Import
            </Button>
            <Button variant="ghost" onClick={() => router.push("/admin/users/new")} className="gap-2">
              <Plus className="w-4 h-4" />
              Add User
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#eff6ff] rounded-lg">
                  <User className="w-5 h-5 text-[#3b82f6]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Total Users</p>
                  <p className="text-2xl font-bold text-[#333]">{users.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#ecfdf5] rounded-lg">
                  <CheckCircle className="w-5 h-5 text-[#10b981]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Active Users</p>
                  <p className="text-2xl font-bold text-[#333]">
                    {users.filter(u => u.status === "active").length}
                  </p>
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
                  <p className="text-sm text-[#666]">Total Revenue</p>
                  <p className="text-2xl font-bold text-[#333]">
                    {formatCurrency(users.reduce((sum, u) => sum + u.totalSpent, 0))}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#f5f3ff] rounded-lg">
                  <Package className="w-5 h-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Total Orders</p>
                  <p className="text-2xl font-bold text-[#333]">
                    {users.reduce((sum, u) => sum + u.totalOrders, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999]" />
                <input
                  type="text"
                  placeholder="Search users by name, email, phone..."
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
                  value={roleFilter}
                  onChange={(e) => {
                    setRoleFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[160px]"
                >
                  <option value="all">All Roles</option>
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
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
                  <option value="inactive">Inactive</option>
                  <option value="blocked">Blocked</option>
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

        {/* Users Table */}
        <Card>
          <CardContent className="p-0">
            {selectedUsers.length > 0 && (
              <div className="px-6 py-3 bg-[#fef3c7] border-b border-[#fde68a] flex items-center justify-between">
                <span className="text-sm text-[#92400e] font-medium">
                  {selectedUsers.length} user{selectedUsers.length > 1 ? "s" : ""} selected
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleBulkAction("activate")}>
                    Activate
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleBulkAction("block")}>
                    Block
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleBulkAction("delete")}>
                    Delete
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedUsers([])}>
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
                        checked={selectedUsers.length === paginatedUsers.length && paginatedUsers.length > 0}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                        aria-label="Select all users"
                      />
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("name")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        User
                        {sortConfig.key === "name" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("email")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Email
                        {sortConfig.key === "email" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("role")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Role
                        {sortConfig.key === "role" && (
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
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("totalOrders")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Orders
                        {sortConfig.key === "totalOrders" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("totalSpent")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Total Spent
                        {sortConfig.key === "totalSpent" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("lastLogin")}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666] uppercase tracking-wider hover:text-[#333]"
                      >
                        Last Login
                        {sortConfig.key === "lastLogin" && (
                          sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {paginatedUsers.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="px-6 py-12 text-center text-[#666]">
                        <Package className="w-12 h-12 mx-auto mb-4 text-[#ddd]" />
                        <p className="text-lg font-medium text-[#333] mb-1">No users found</p>
                        <p className="text-sm">Try adjusting your search or filters</p>
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-[#fafafa] transition-colors cursor-pointer"
                        onClick={() => setShowDetailModal(user)}
                      >
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user.id)}
                            onChange={(e) => { e.stopPropagation(); toggleSelect(user.id); }}
                            className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                            aria-label={`Select ${user.name}`}
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-medium text-[#333]">{user.name}</p>
                              <p className="text-xs text-[#666]">ID: {user.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm text-[#333]">{user.email}</p>
                            <p className="text-xs text-[#666]">{user.phone}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="outline" className={cn(
                            "gap-1",
                            roleConfig[user.role].bgColor.replace("bg-", "bg-"),
                            roleConfig[user.role].color.replace("text-", "text-")
                          )}>
                            {roleConfig[user.role].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={statusConfig[user.status].color}>
                            {statusConfig[user.status].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-[#333]">{user.totalOrders}</td>
                        <td className="px-6 py-4 text-sm font-medium text-[#333]">{formatCurrency(user.totalSpent)}</td>
                        <td className="px-6 py-4 text-sm text-[#666]">
                          {new Date(user.lastLogin).toLocaleDateString()}
                          <span className="text-xs text-[#999] ml-1">
                            {new Date(user.lastLogin).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); setShowDetailModal(user); }} aria-label="View user">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); router.push(`/admin/users/${user.id}/edit`); }} aria-label="Edit user">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); setShowDeleteModal(user.id); }} aria-label="Delete user">
                              <Trash2 className="w-4 h-4 text-[#ef4444]" />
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
                  Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredUsers.length)} of {filteredUsers.length} users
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

        {/* User Detail Modal */}
        {showDetailModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" onClick={() => setShowDetailModal(null)}>
            <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 border-b border-[#eee] flex items-center justify-between sticky top-0 bg-white z-10">
                <h3 className="text-lg font-semibold text-[#333]">{showDetailModal.name}</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowDetailModal(null)} aria-label="Close modal">
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <img src={showDetailModal.avatar} alt={showDetailModal.name} className="w-20 h-20 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <Badge variant="outline" className={cn(
                        "gap-1",
                        roleConfig[showDetailModal.role].bgColor.replace("bg-", "bg-"),
                        roleConfig[showDetailModal.role].color.replace("text-", "text-")
                      )}>
                        {roleConfig[showDetailModal.role].label}
                      </Badge>
                      <Badge variant={statusConfig[showDetailModal.status].color}>
                        {statusConfig[showDetailModal.status].label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-[#666] flex-wrap">
                      <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {showDetailModal.email}</span>
                      <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {showDetailModal.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-[#fafafa] rounded-lg">
                    <p className="text-sm text-[#666]">Total Orders</p>
                    <p className="text-2xl font-bold text-[#333]">{showDetailModal.totalOrders}</p>
                  </div>
                  <div className="p-4 bg-[#fafafa] rounded-lg">
                    <p className="text-sm text-[#666]">Total Spent</p>
                    <p className="text-2xl font-bold text-[#333]">{formatCurrency(showDetailModal.totalSpent)}</p>
                  </div>
                  <div className="p-4 bg-[#fafafa] rounded-lg">
                    <p className="text-sm text-[#666]">Avg Order Value</p>
                    <p className="text-2xl font-bold text-[#333]">
                      {showDetailModal.totalOrders > 0
                        ? formatCurrency(showDetailModal.totalSpent / showDetailModal.totalOrders)
                        : "₹0"}
                    </p>
                  </div>
                  <div className="p-4 bg-[#fafafa] rounded-lg">
                    <p className="text-sm text-[#666]">Member Since</p>
                    <p className="text-lg font-bold text-[#333]">{new Date(showDetailModal.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-[#333] mb-3 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#9b2c2c]" />
                      Verification Status
                    </h4>
                    <div className="space-y-2">
                      <label className="flex items-center justify-between p-3 bg-[#fafafa] rounded-lg">
                        <span className="text-sm text-[#666]">Email Verified</span>
                        <Badge variant={showDetailModal.emailVerified ? "success" : "warning"} size="sm">
                          {showDetailModal.emailVerified ? "Verified" : "Pending"}
                        </Badge>
                      </label>
                      <label className="flex items-center justify-between p-3 bg-[#fafafa] rounded-lg">
                        <span className="text-sm text-[#666]">Phone Verified</span>
                        <Badge variant={showDetailModal.phoneVerified ? "success" : "warning"} size="sm">
                          {showDetailModal.phoneVerified ? "Verified" : "Pending"}
                        </Badge>
                      </label>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-[#333] mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#9b2c2c]" />
                      Account Activity
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between p-3 bg-[#fafafa] rounded-lg">
                        <span className="text-sm text-[#666]">Last Login</span>
                        <span className="font-medium text-[#333]">{new Date(showDetailModal.lastLogin).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-[#fafafa] rounded-lg">
                        <span className="text-sm text-[#666]">Account Created</span>
                        <span className="font-medium text-[#333]">{new Date(showDetailModal.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {showDetailModal.addresses.length > 0 && (
                  <div>
                    <h4 className="font-medium text-[#333] mb-3 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#9b2c2c]" />
                      Addresses
                    </h4>
                    <div className="space-y-3">
                      {showDetailModal.addresses.map((addr, index) => (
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
                  </div>
                )}

                <div className="flex justify-end gap-3 pt-4 border-t border-[#eee]">
                  <Button variant="outline" onClick={() => setShowDetailModal(null)}>Close</Button>
                  <Button onClick={() => { router.push(`/admin/users/${showDetailModal.id}/edit`); setShowDetailModal(null); }}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit User
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" onClick={() => setShowDeleteModal(null)}>
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-slide-up" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold text-[#333] mb-2">Delete User</h3>
              <p className="text-[#666] mb-6">
                Are you sure you want to delete this user? This action cannot be undone.
                All user data, order history, and addresses will be permanently removed.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowDeleteModal(null)}>Cancel</Button>
                <Button variant="danger" onClick={() => handleDelete(showDeleteModal!)} disabled={isLoading}>
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Delete"}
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

function X({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
}

function ChevronUp({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>;
}
function ChevronDown({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
}