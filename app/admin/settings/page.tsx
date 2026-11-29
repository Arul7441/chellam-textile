"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Switch } from "@/components/ui/Switch";
import { formatCurrency } from "@/lib/utils";
import {
  Save,
  Bell,
  Shield,
  Truck,
  CreditCard,
  Globe,
  Mail,
  Phone,
  Image,
  Key,
  Database,
  Users,
  Settings,
  Loader2,
  Check,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SettingsState {
  general: {
    storeName: string;
    storeDescription: string;
    storeEmail: string;
    storePhone: string;
    storeAddress: string;
    currency: string;
    timezone: string;
    language: string;
  };
  notifications: {
    emailNewOrder: boolean;
    emailOrderStatus: boolean;
    emailLowStock: boolean;
    emailWeeklyReport: boolean;
    pushNewOrder: boolean;
    pushOrderStatus: boolean;
    pushLowStock: boolean;
    smsNewOrder: boolean;
  };
  shipping: {
    freeShippingThreshold: number;
    standardShippingRate: number;
    expressShippingRate: number;
    internationalShipping: boolean;
    shippingZones: string[];
  };
  payments: {
    upiEnabled: boolean;
    cardEnabled: boolean;
    codEnabled: boolean;
    codFee: number;
    razorpayKeyId: string;
    razorpayKeySecret: string;
    stripePublishableKey: string;
    stripeSecretKey: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    ogImage: string;
    twitterHandle: string;
    googleAnalyticsId: string;
    facebookPixelId: string;
  };
  appearance: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    logoLight: string;
    logoDark: string;
    favicon: string;
    maintenanceMode: boolean;
  };
  security: {
    twoFactorEnabled: boolean;
    sessionTimeout: number;
    passwordMinLength: number;
    loginAttempts: number;
    ipWhitelist: string;
  };
}

const initialSettings: SettingsState = {
  general: {
    storeName: "Chellam Textile",
    storeDescription: "Premium traditional Indian textiles and ethnic wear",
    storeEmail: "hello@chellamtextile.com",
    storePhone: "+91 98765 43210",
    storeAddress: "123 Textile Street, T. Nagar, Chennai - 600017, Tamil Nadu, India",
    currency: "INR",
    timezone: "Asia/Kolkata",
    language: "en",
  },
  notifications: {
    emailNewOrder: true,
    emailOrderStatus: true,
    emailLowStock: true,
    emailWeeklyReport: true,
    pushNewOrder: true,
    pushOrderStatus: true,
    pushLowStock: false,
    smsNewOrder: false,
  },
  shipping: {
    freeShippingThreshold: 5000,
    standardShippingRate: 99,
    expressShippingRate: 199,
    internationalShipping: false,
    shippingZones: ["India"],
  },
  payments: {
    upiEnabled: true,
    cardEnabled: true,
    codEnabled: true,
    codFee: 50,
    razorpayKeyId: "",
    razorpayKeySecret: "",
    stripePublishableKey: "",
    stripeSecretKey: "",
  },
  seo: {
    metaTitle: "Chellam Textile - Premium Traditional Indian Textiles",
    metaDescription: "Discover exquisite silk sarees, cotton handlooms, bridal wear, and ethnic wear. Shop authentic Indian textiles with free shipping on orders above ₹5000.",
    metaKeywords: "silk sarees, cotton sarees, bridal wear, ethnic wear, Indian textiles, handloom, kanchipuram, banarasi",
    ogImage: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&q=80",
    twitterHandle: "@chellamtextile",
    googleAnalyticsId: "G-XXXXXXXXXX",
    facebookPixelId: "",
  },
  appearance: {
    primaryColor: "#9b2c2c",
    secondaryColor: "#d4af37",
    fontFamily: "Inter",
    logoLight: "",
    logoDark: "",
    favicon: "",
    maintenanceMode: false,
  },
  security: {
    twoFactorEnabled: false,
    sessionTimeout: 30,
    passwordMinLength: 8,
    loginAttempts: 5,
    ipWhitelist: "",
  },
};

const tabs = [
  { id: "general", label: "General", icon: Settings },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "seo", label: "SEO & Marketing", icon: Globe },
  { id: "appearance", label: "Appearance", icon: Image },
  { id: "security", label: "Security", icon: Shield },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState<SettingsState>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [saveMessage, setSaveMessage] = useState("");

  const handleChange = (section: keyof SettingsState, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
    setSaveStatus("idle");
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("idle");
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In real app, save to Firebase/Supabase
      console.log("Saving settings:", settings);
      setSaveStatus("success");
      setSaveMessage("Settings saved successfully!");
    } catch {
      setSaveStatus("error");
      setSaveMessage("Failed to save settings. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const renderGeneral = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#9b2c2c]" />
              Store Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Store Name"
              value={settings.general.storeName}
              onChange={(e) => handleChange("general", "storeName", e.target.value)}
              placeholder="Enter store name"
            />
            <Input
              label="Store Email"
              type="email"
              value={settings.general.storeEmail}
              onChange={(e) => handleChange("general", "storeEmail", e.target.value)}
              placeholder="hello@store.com"
            />
            <Input
              label="Store Phone"
              type="tel"
              value={settings.general.storePhone}
              onChange={(e) => handleChange("general", "storePhone", e.target.value)}
              placeholder="+91 98765 43210"
            />
            <Input
              label="Store Address"
              value={settings.general.storeAddress}
              onChange={(e) => handleChange("general", "storeAddress", e.target.value)}
              placeholder="Enter full address"
              as="textarea"
              rows={3}
            />
            <Input
              label="Store Description"
              value={settings.general.storeDescription}
              onChange={(e) => handleChange("general", "storeDescription", e.target.value)}
              placeholder="Brief description of your store"
              as="textarea"
              rows={2}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-[#9b2c2c]" />
              Localization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Currency</label>
              <select
                value={settings.general.currency}
                onChange={(e) => handleChange("general", "currency", e.target.value)}
                className="w-full px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
              >
                <option value="INR">INR - Indian Rupee (₹)</option>
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
                <option value="GBP">GBP - British Pound (£)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Timezone</label>
              <select
                value={settings.general.timezone}
                onChange={(e) => handleChange("general", "timezone", e.target.value)}
                className="w-full px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
              >
                <option value="Asia/Kolkata">Asia/Kolkata (GMT+5:30)</option>
                <option value="UTC">UTC (GMT+0:00)</option>
                <option value="America/New_York">America/New_York (GMT-5:00)</option>
                <option value="America/Los_Angeles">America/Los_Angeles (GMT-8:00)</option>
                <option value="Europe/London">Europe/London (GMT+0:00/+1:00)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Default Language</label>
              <select
                value={settings.general.language}
                onChange={(e) => handleChange("general", "language", e.target.value)}
                className="w-full px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="ta">Tamil</option>
                <option value="te">Telugu</option>
                <option value="bn">Bengali</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#9b2c2c]" />
            Email Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "emailNewOrder", label: "New Order Alerts", description: "Receive email when a new order is placed" },
            { key: "emailOrderStatus", label: "Order Status Updates", description: "Notify customers when order status changes" },
            { key: "emailLowStock", label: "Low Stock Alerts", description: "Get notified when product stock falls below threshold" },
            { key: "emailWeeklyReport", label: "Weekly Sales Report", description: "Receive weekly performance summary via email" },
          ].map(({ key, label, description }) => (
            <div key={key} className="flex items-center justify-between p-4 bg-[#fafafa] rounded-lg">
              <div>
                <p className="font-medium text-[#333]">{label}</p>
                <p className="text-sm text-[#666]">{description}</p>
              </div>
              <Switch
                checked={settings.notifications[key as keyof typeof settings.notifications]}
                onChange={(checked) => handleChange("notifications", key, checked)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#9b2c2c]" />
            Push Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "pushNewOrder", label: "New Order Alerts", description: "Push notification for new orders" },
            { key: "pushOrderStatus", label: "Order Status Updates", description: "Push notification for status changes" },
            { key: "pushLowStock", label: "Low Stock Alerts", description: "Push notification for low inventory" },
          ].map(({ key, label, description }) => (
            <div key={key} className="flex items-center justify-between p-4 bg-[#fafafa] rounded-lg">
              <div>
                <p className="font-medium text-[#333]">{label}</p>
                <p className="text-sm text-[#666]">{description}</p>
              </div>
              <Switch
                checked={settings.notifications[key as keyof typeof settings.notifications]}
                onChange={(checked) => handleChange("notifications", key, checked)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-[#9b2c2c]" />
            SMS Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#fafafa] rounded-lg">
            <div>
              <p className="font-medium text-[#333]">New Order SMS</p>
              <p className="text-sm text-[#666]">Send SMS for new orders (requires SMS provider)</p>
            </div>
            <Switch
              checked={settings.notifications.smsNewOrder}
              onChange={(checked) => handleChange("notifications", "smsNewOrder", checked)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderShipping = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#9b2c2c]" />
            Shipping Rates
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Free Shipping Threshold (₹)"
              type="number"
              value={settings.shipping.freeShippingThreshold}
              onChange={(e) => handleChange("shipping", "freeShippingThreshold", Number(e.target.value))}
              placeholder="5000"
            />
            <Input
              label="Standard Shipping Rate (₹)"
              type="number"
              value={settings.shipping.standardShippingRate}
              onChange={(e) => handleChange("shipping", "standardShippingRate", Number(e.target.value))}
              placeholder="99"
            />
            <Input
              label="Express Shipping Rate (₹)"
              type="number"
              value={settings.shipping.expressShippingRate}
              onChange={(e) => handleChange("shipping", "expressShippingRate", Number(e.target.value))}
              placeholder="199"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#9b2c2c]" />
            Shipping Zones
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#fafafa] rounded-lg">
            <div>
              <p className="font-medium text-[#333]">International Shipping</p>
              <p className="text-sm text-[#666]">Enable shipping to international destinations</p>
            </div>
            <Switch
              checked={settings.shipping.internationalShipping}
              onChange={(checked) => handleChange("shipping", "internationalShipping", checked)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#333] mb-2">Active Shipping Zones</label>
            <div className="flex flex-wrap gap-2">
              {["India", "USA", "UK", "Canada", "Australia", "UAE", "Singapore"].map((zone) => (
                <Badge
                  key={zone}
                  variant={settings.shipping.shippingZones.includes(zone) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => handleChange(
                    "shipping",
                    "shippingZones",
                    settings.shipping.shippingZones.includes(zone)
                      ? settings.shipping.shippingZones.filter(z => z !== zone)
                      : [...settings.shipping.shippingZones, zone]
                  )}
                >
                  {zone}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPayments = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#9b2c2c]" />
            Payment Methods
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "upiEnabled", label: "UPI Payments", description: "Accept payments via UPI (GPay, PhonePe, Paytm, etc.)" },
            { key: "cardEnabled", label: "Credit/Debit Cards", description: "Accept card payments via Razorpay/Stripe" },
            { key: "codEnabled", label: "Cash on Delivery", description: "Allow customers to pay on delivery" },
          ].map(({ key, label, description }) => (
            <div key={key} className="flex items-center justify-between p-4 bg-[#fafafa] rounded-lg">
              <div>
                <p className="font-medium text-[#333]">{label}</p>
                <p className="text-sm text-[#666]">{description}</p>
              </div>
              <Switch
                checked={Boolean(settings.payments[key as keyof typeof settings.payments])}
                onChange={(checked) => handleChange("payments", key, checked)}
              />
            </div>
          ))}
          {settings.payments.codEnabled && (
            <Input
              label="COD Fee (₹)"
              type="number"
              value={settings.payments.codFee}
              onChange={(e) => handleChange("payments", "codFee", Number(e.target.value))}
              placeholder="50"
            />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5 text-[#9b2c2c]" />
            Payment Gateway Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Razorpay Key ID"
              type="password"
              value={settings.payments.razorpayKeyId}
              onChange={(e) => handleChange("payments", "razorpayKeyId", e.target.value)}
              placeholder="rzp_live_XXXXXXXXXXXX"
              helperText="Get from Razorpay Dashboard > Settings > API Keys"
            />
            <Input
              label="Razorpay Key Secret"
              type="password"
              value={settings.payments.razorpayKeySecret}
              onChange={(e) => handleChange("payments", "razorpayKeySecret", e.target.value)}
              placeholder="XXXXXXXXXXXXXXXXXXXX"
            />
            <Input
              label="Stripe Publishable Key"
              type="password"
              value={settings.payments.stripePublishableKey}
              onChange={(e) => handleChange("payments", "stripePublishableKey", e.target.value)}
              placeholder="pk_live_XXXXXXXXXXXX"
            />
            <Input
              label="Stripe Secret Key"
              type="password"
              value={settings.payments.stripeSecretKey}
              onChange={(e) => handleChange("payments", "stripeSecretKey", e.target.value)}
              placeholder="sk_live_XXXXXXXXXXXX"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSEO = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#9b2c2c]" />
            Meta Tags
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Meta Title"
            value={settings.seo.metaTitle}
            onChange={(e) => handleChange("seo", "metaTitle", e.target.value)}
            placeholder="Store name - Tagline"
            helperText="Max 60 characters for optimal SEO"
          />
          <Input
            label="Meta Description"
            value={settings.seo.metaDescription}
            onChange={(e) => handleChange("seo", "metaDescription", e.target.value)}
            placeholder="Brief description of your store"
            as="textarea"
            rows={3}
            helperText="Max 160 characters for optimal SEO"
          />
          <Input
            label="Meta Keywords"
            value={settings.seo.metaKeywords}
            onChange={(e) => handleChange("seo", "metaKeywords", e.target.value)}
            placeholder="keyword1, keyword2, keyword3"
            helperText="Comma-separated keywords"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="w-5 h-5 text-[#9b2c2c]" />
            Social Media
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Open Graph Image URL"
            value={settings.seo.ogImage}
            onChange={(e) => handleChange("seo", "ogImage", e.target.value)}
            placeholder="https://example.com/og-image.jpg"
            helperText="Recommended: 1200x630px"
          />
          <Input
            label="Twitter Handle"
            value={settings.seo.twitterHandle}
            onChange={(e) => handleChange("seo", "twitterHandle", e.target.value)}
            placeholder="@yourhandle"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#9b2c2c]" />
            Analytics & Tracking
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Google Analytics ID"
            value={settings.seo.googleAnalyticsId}
            onChange={(e) => handleChange("seo", "googleAnalyticsId", e.target.value)}
            placeholder="G-XXXXXXXXXX"
            helperText="GA4 Measurement ID"
          />
          <Input
            label="Facebook Pixel ID"
            value={settings.seo.facebookPixelId}
            onChange={(e) => handleChange("seo", "facebookPixelId", e.target.value)}
            placeholder="1234567890"
          />
        </CardContent>
      </Card>
    </div>
  );

  const renderAppearance = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="w-5 h-5 text-[#9b2c2c]" />
            Brand Colors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Primary Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.appearance.primaryColor}
                  onChange={(e) => handleChange("appearance", "primaryColor", e.target.value)}
                  className="w-12 h-12 rounded-lg border border-[#ddd] cursor-pointer"
                />
                <Input
                  value={settings.appearance.primaryColor}
                  onChange={(e) => handleChange("appearance", "primaryColor", e.target.value)}
                  placeholder="#9b2c2c"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Secondary Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.appearance.secondaryColor}
                  onChange={(e) => handleChange("appearance", "secondaryColor", e.target.value)}
                  className="w-12 h-12 rounded-lg border border-[#ddd] cursor-pointer"
                />
                <Input
                  value={settings.appearance.secondaryColor}
                  onChange={(e) => handleChange("appearance", "secondaryColor", e.target.value)}
                  placeholder="#d4af37"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="w-5 h-5 text-[#9b2c2c]" />
            Logo & Favicon
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Light Mode Logo</label>
              <Input
                value={settings.appearance.logoLight}
                onChange={(e) => handleChange("appearance", "logoLight", e.target.value)}
                placeholder="URL to light logo"
                helperText="Recommended: 200x60px, transparent background"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Dark Mode Logo</label>
              <Input
                value={settings.appearance.logoDark}
                onChange={(e) => handleChange("appearance", "logoDark", e.target.value)}
                placeholder="URL to dark logo"
                helperText="Recommended: 200x60px, transparent background"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Favicon</label>
              <Input
                value={settings.appearance.favicon}
                onChange={(e) => handleChange("appearance", "favicon", e.target.value)}
                placeholder="URL to favicon"
                helperText="Recommended: 32x32px .ico or .png"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#9b2c2c]" />
            Store Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#fafafa] rounded-lg">
            <div>
              <p className="font-medium text-[#333]">Maintenance Mode</p>
              <p className="text-sm text-[#666]">Disable storefront access for customers (admins can still access)</p>
            </div>
            <Switch
              checked={settings.appearance.maintenanceMode}
              onChange={(checked) => handleChange("appearance", "maintenanceMode", checked)}
            />
          </div>
          {settings.appearance.maintenanceMode && (
            <div className="p-4 bg-[#fef3c7] border border-[#fde68a] rounded-lg">
              <p className="text-sm text-[#92400e]">
                <AlertTriangle className="w-4 h-4 inline mr-1" />
                Maintenance mode is active. Customers will see a maintenance page.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#9b2c2c]" />
            Authentication
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#fafafa] rounded-lg">
            <div>
              <p className="font-medium text-[#333]">Two-Factor Authentication</p>
              <p className="text-sm text-[#666]">Require 2FA for admin login</p>
            </div>
            <Switch
              checked={settings.security.twoFactorEnabled}
              onChange={(checked) => handleChange("security", "twoFactorEnabled", checked)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Session Timeout (minutes)"
              type="number"
              value={settings.security.sessionTimeout}
              onChange={(e) => handleChange("security", "sessionTimeout", Number(e.target.value))}
              placeholder="30"
              min={5}
              max={480}
            />
            <Input
              label="Max Login Attempts"
              type="number"
              value={settings.security.loginAttempts}
              onChange={(e) => handleChange("security", "loginAttempts", Number(e.target.value))}
              placeholder="5"
              min={3}
              max={10}
            />
            <Input
              label="Minimum Password Length"
              type="number"
              value={settings.security.passwordMinLength}
              onChange={(e) => handleChange("security", "passwordMinLength", Number(e.target.value))}
              placeholder="8"
              min={6}
              max={32}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#9b2c2c]" />
            IP Access Control
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="IP Whitelist"
            value={settings.security.ipWhitelist}
            onChange={(e) => handleChange("security", "ipWhitelist", e.target.value)}
            placeholder="192.168.1.1, 10.0.0.0/8 (comma-separated)"
            as="textarea"
            rows={3}
            helperText="Leave empty to allow all IPs. Supports CIDR notation."
          />
        </CardContent>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "general": return renderGeneral();
      case "notifications": return renderNotifications();
      case "shipping": return renderShipping();
      case "payments": return renderPayments();
      case "seo": return renderSEO();
      case "appearance": return renderAppearance();
      case "security": return renderSecurity();
      default: return null;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#9b2c2c]">Settings</h1>
            <p className="text-[#666] mt-1">Configure your store preferences</p>
          </div>
          <Button onClick={handleSave} disabled={isSaving} className="gap-2">
            {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {isSaving ? "Saving..." : "Save All Settings"}
          </Button>
        </div>

        {/* Save Status Toast */}
        {(saveStatus === "success" || saveStatus === "error") && (
          <div className={cn(
            "fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-lg flex items-center gap-3 animate-slide-up",
            saveStatus === "success" ? "bg-[#10b981] text-white" : "bg-[#ef4444] text-white"
          )}>
            {saveStatus === "success" ? <Check className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
            <span>{saveMessage}</span>
          </div>
        )}

        {/* Settings Tabs */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <Card>
              <CardContent className="p-2">
                <nav className="space-y-1" role="tablist" aria-label="Settings sections">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                        activeTab === tab.id
                          ? "bg-[#9b2c2c] text-white"
                          : "text-[#666] hover:bg-[#f5f5f5] hover:text-[#333]"
                      )}
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      aria-controls={`${tab.id}-panel`}
                    >
                      <tab.icon className="w-5 h-5 flex-shrink-0" />
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Tab Content */}
          <div className="flex-1 min-w-0">
            <div id={`${activeTab}-panel`} role="tabpanel" className="animate-fade-in">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}