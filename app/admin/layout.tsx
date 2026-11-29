"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Store,
  Truck,
  CreditCard,
  FileText,
  Bell,
  HelpCircle,
  UserCog,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Users", href: "/admin/users", icon: UserCog },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Inventory", href: "/admin/inventory", icon: Truck },
  { name: "Payments", href: "/admin/payments", icon: CreditCard },
  { name: "Reports", href: "/admin/reports", icon: FileText },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-full bg-white border-r border-[#e2e8f0] transition-all duration-300 flex flex-col",
          sidebarOpen ? "w-64" : "w-20",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        aria-label="Admin navigation"
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-[#e2e8f0]">
          <Link href="/admin" className="flex items-center gap-2" aria-label="Admin Dashboard Home">
            <span className="text-xl font-bold text-[#9b2c2c]">Chellam</span>
            <span className={cn("text-xl font-bold text-[#d4af37] transition-opacity", sidebarOpen ? "opacity-100" : "opacity-0 w-0 overflow-hidden")}>
              Textile
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-[#f1f5f9] transition-colors lg:hidden"
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? (
              <ChevronLeft className="w-5 h-5 text-[#666]" />
            ) : (
              <ChevronRight className="w-5 h-5 text-[#666]" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" role="navigation" aria-label="Main admin navigation">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#9b2c2c] text-white"
                    : "text-[#666] hover:bg-[#f1f5f9] hover:text-[#9b2c2c]",
                  !sidebarOpen && "justify-center"
                )}
                aria-current={isActive ? "page" : undefined}
                title={sidebarOpen ? undefined : item.name}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                {sidebarOpen && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="p-3 border-t border-[#e2e8f0] space-y-1">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#666] hover:bg-[#f1f5f9] hover:text-[#9b2c2c] transition-all duration-200",
              !sidebarOpen && "justify-center"
            )}
            title={sidebarOpen ? undefined : "View Store"}
          >
            <Store className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            {sidebarOpen && <span className="truncate">View Store</span>}
          </Link>
          <Link
            href="/admin/settings"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#666] hover:bg-[#f1f5f9] hover:text-[#9b2c2c] transition-all duration-200",
              !sidebarOpen && "justify-center"
            )}
            title={sidebarOpen ? undefined : "Settings"}
          >
            <Settings className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            {sidebarOpen && <span className="truncate">Settings</span>}
          </Link>
          <button
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#666] hover:bg-[#f1f5f9] hover:text-[#ef4444] transition-all duration-200 w-full",
              !sidebarOpen && "justify-center"
            )}
            title={sidebarOpen ? undefined : "Logout"}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            {sidebarOpen && <span className="truncate">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main content */}
      <div className={cn("flex-1 flex flex-col min-w-0 transition-all duration-300", sidebarOpen ? "lg:ml-64" : "lg:ml-20")}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#e2e8f0] shadow-sm">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-[#f1f5f9] transition-colors"
                aria-label="Open menu"
              >
                <svg className="w-6 h-6 text-[#333]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-xl font-bold text-[#9b2c2c] hidden sm:block">
                {(() => {
                  const segments = pathname?.split("/") || [];
                  const segment = segments.pop();
                  return segment ? segment.charAt(0).toUpperCase() + segment.slice(1) : "Dashboard";
                })()}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-lg hover:bg-[#f1f5f9] transition-colors" aria-label="Notifications">
                <Bell className="w-5 h-5 text-[#666]" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#ef4444] rounded-full" />
              </button>
              <button className="p-2 rounded-lg hover:bg-[#f1f5f9] transition-colors" aria-label="Help">
                <HelpCircle className="w-5 h-5 text-[#666]" />
              </button>
              <div className="w-8 h-8 bg-[#9b2c2c] rounded-full flex items-center justify-center text-white font-semibold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}