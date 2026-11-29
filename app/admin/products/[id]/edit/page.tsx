"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import {
  Save,
  ArrowLeft,
  Image,
  Plus,
  Trash2,
  Eye,
  Loader2,
  AlertCircle,
  CheckCircle,
  Tag,
  Box,
  Scissors,
  Gem,
  Shirt,
  Sparkles,
  MoreVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter, useParams } from "next/navigation";

type ProductFormErrors = Partial<Record<keyof ProductFormData, string>>;

interface ProductFormData {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  subcategory: string;
  price: number;
  compareAtPrice: number;
  costPrice: number;
  sku: string;
  barcode: string;
  trackQuantity: boolean;
  quantity: number;
  lowStockThreshold: number;
  allowBackorder: boolean;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  images: string[];
  featuredImage: string;
  tags: string[];
  material: string;
  careInstructions: string;
  origin: string;
  isFeatured: boolean;
  isActive: boolean;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  createdAt: string;
  updatedAt: string;
}

const categories = [
  { value: "bridal", label: "Bridal Wear", icon: Gem },
  { value: "casual", label: "Casual Wear", icon: Shirt },
  { value: "festive", label: "Festive Wear", icon: Sparkles },
  { value: "contemporary", label: "Contemporary", icon: Box },
  { value: "menswear", label: "Menswear", icon: Shirt },
  { value: "accessories", label: "Accessories", icon: Tag },
  { value: "kids", label: "Kids Wear", icon: Sparkles },
];

const subcategories: Record<string, string[]> = {
  bridal: ["Silk Sarees", "Lehengas", "Sherwanis", "Bridal Dupattas", "Bridal Jewelry"],
  casual: ["Cotton Sarees", "Kurtas", "Palazzos", "Dupattas", "Tunics"],
  festive: ["Banarasi Sarees", "Kanchipuram Sarees", "Anarkalis", "Festive Kurtas", "Jackets"],
  contemporary: ["Designer Sarees", "Fusion Wear", "Indo-Western", "Co-ord Sets", "Jumpsuits"],
  menswear: ["Kurta Pajamas", "Sherwanis", "Nehru Jackets", "Dhotis", "Accessories"],
  accessories: ["Dupattas", "Stoles", "Scarves", "Jewelry", "Bags", "Footwear"],
  kids: ["Kids Kurtas", "Lehenga Cholis", "Sherwanis", "Ethnic Sets", "Accessories"],
};

const mockProduct: ProductFormData = {
  id: "prod-001",
  name: "Kanchipuram Silk Saree - Royal Red & Gold",
  slug: "kanchipuram-silk-saree-royal-red-gold",
  description: "Exquisite Kanchipuram silk saree handwoven with pure mulberry silk and genuine gold zari. This masterpiece features traditional korvai border technique with intricate temple motifs and peacock designs. The rich royal red body contrasts beautifully with the gold zari work, making it perfect for weddings and grand celebrations. Each saree takes 15-20 days to weave by master artisans in Kanchipuram, Tamil Nadu. Comes with a matching blouse piece (0.8 meters) and authentication certificate.",
  shortDescription: "Handwoven pure Kanchipuram silk saree with gold zari work, korvai border, and temple motifs. Includes matching blouse piece and authenticity certificate.",
  category: "bridal",
  subcategory: "Silk Sarees",
  price: 28500,
  compareAtPrice: 35000,
  costPrice: 18000,
  sku: "CT-BR-KS-001",
  barcode: "8901234567890",
  trackQuantity: true,
  quantity: 12,
  lowStockThreshold: 5,
  allowBackorder: true,
  weight: 0.85,
  dimensions: { length: 650, width: 120, height: 5 },
  images: [
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    "https://images.unsplash.com/photo-1595888873056-667807412119?w=800&q=80",
    "https://images.unsplash.com/photo-1605982574724-0a0e2e1c2e5b?w=800&q=80",
  ],
  featuredImage: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
  tags: ["wedding", "bridal", "silk", "kanchipuram", "gold-zari", "handwoven", "traditional"],
  material: "100% Pure Mulberry Silk with Gold Zari",
  careInstructions: "Dry clean only. Store in muslin cloth away from direct sunlight. Avoid contact with perfumes and chemicals. Refold periodically to prevent permanent creases.",
  origin: "Kanchipuram, Tamil Nadu, India",
  isFeatured: true,
  isActive: true,
  seoTitle: "Kanchipuram Silk Saree Royal Red Gold | Chellam Textile",
  seoDescription: "Buy authentic handwoven Kanchipuram silk saree in royal red with gold zari. Free shipping, COD available. Shop bridal wear online.",
  seoKeywords: "kanchipuram silk saree, bridal silk saree, gold zari saree, wedding saree, handwoven saree",
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-11-20T14:22:00Z",
};

const tabs = [
  { id: "basic", label: "Basic Info", icon: Tag },
  { id: "pricing", label: "Pricing & Inventory", icon: Box },
  { id: "media", label: "Images & Media", icon: Image },
  { id: "details", label: "Product Details", icon: Scissors },
  { id: "seo", label: "SEO", icon: Sparkles },
];

export default function AdminProductEditPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [formData, setFormData] = useState<ProductFormData | null>(null);
  const [errors, setErrors] = useState<ProductFormErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("basic");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    // In real app, fetch from Firebase Firestore
    const fetchProduct = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setFormData(mockProduct);
      setImagePreviews(mockProduct.images);
      setIsLoading(false);
    };
    fetchProduct();
  }, [productId]);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-[#9b2c2c] mx-auto mb-4" />
            <p className="text-[#666]">Loading product...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!formData) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-[#ef4444] mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-[#333] mb-2">Product Not Found</h2>
          <p className="text-[#666] mb-6">The product you're looking for doesn't exist.</p>
          <Button onClick={() => router.push("/admin/products")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>
        </div>
      </AdminLayout>
    );
  }

  const validateField = (name: string, value: any): string | undefined => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Product name is required";
        if (value.length < 3) return "Product name must be at least 3 characters";
        break;
      case "slug":
        if (!value.trim()) return "Slug is required";
        if (!/^[a-z0-9-]+$/.test(value)) return "Slug can only contain lowercase letters, numbers, and hyphens";
        break;
      case "category":
        if (!value) return "Category is required";
        break;
      case "price":
        if (value <= 0) return "Price must be greater than 0";
        break;
      case "sku":
        if (!value.trim()) return "SKU is required";
        break;
      case "quantity":
        if (formData?.trackQuantity && value < 0) return "Quantity cannot be negative";
        break;
    }
    return undefined;
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
    const error = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleNestedChange = (parent: string, field: string, value: any) => {
    setFormData(prev => {
      if (!prev) return null;
      const parentObj = prev[parent as keyof typeof prev] as Record<string, any> | undefined;
      return { ...prev, [parent]: { ...(parentObj || {}), [field]: value } } as ProductFormData;
    });
  };

  const handleImageUpload = async (files: FileList) => {
    const newPreviews: string[] = [];
    const newImages: string[] = [];

    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      if (file.size > 5 * 1024 * 1024) {
        alert(`Image ${file.name} is too large. Max size is 5MB.`);
        continue;
      }
      const preview = URL.createObjectURL(file);
      newPreviews.push(preview);
      newImages.push(preview);
    }

    setImagePreviews(prev => [...prev, ...newPreviews]);
    if (formData) {
      handleChange("images", [...formData.images, ...newImages]);
      if (!formData.featuredImage && newImages.length > 0) {
        handleChange("featuredImage", newImages[0]);
      }
    }
  };

  const removeImage = (index: number) => {
    if (!formData) return;
    const newImages = formData.images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    handleChange("images", newImages);
    setImagePreviews(newPreviews);
    if (formData.featuredImage === formData.images[index]) {
      handleChange("featuredImage", newImages[0] || "");
    }
  };

  const setFeaturedImage = (index: number) => {
    if (formData) handleChange("featuredImage", formData.images[index]);
  };

  const handleTagChange = (tag: string, action: "add" | "remove") => {
    if (!formData) return;
    if (action === "add" && tag.trim() && !formData.tags.includes(tag.trim())) {
      handleChange("tags", [...formData.tags, tag.trim()]);
    } else if (action === "remove") {
      handleChange("tags", formData.tags.filter(t => t !== tag));
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && e.currentTarget.value.trim()) {
      e.preventDefault();
      handleTagChange(e.currentTarget.value.trim(), "add");
      e.currentTarget.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    setIsSaving(true);
    setSaveStatus("idle");

    const newErrors: Partial<Record<keyof ProductFormData, string>> = {};
    (Object.keys(formData) as Array<keyof ProductFormData>).forEach(key => {
      // Skip nested objects (dimensions)
      const value = formData[key];
      if (typeof value === 'object' && value !== null) return;
      const error = validateField(key, value);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSaving(false);
      setSaveStatus("error");
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Updating product:", formData);
      setFormData(prev => prev ? { ...prev, updatedAt: new Date().toISOString() } : null);
      setSaveStatus("success");
      setTimeout(() => router.push("/admin/products"), 1500);
    } catch {
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log("Deleting product:", productId);
      setShowDeleteModal(false);
      router.push("/admin/products");
    } catch {
      alert("Failed to delete product");
    } finally {
      setIsSaving(false);
    }
  };

  const renderBasicTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Input
              label="Product Name *"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g., Kanchipuram Silk Saree - Red & Gold"
              error={errors.name}
              required
            />
            <Input
              label="Slug *"
              value={formData.slug}
              onChange={(e) => handleChange("slug", e.target.value)}
              placeholder="kanchipuram-silk-saree-red-gold"
              error={errors.slug}
              helperText="URL-friendly identifier"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#333] mb-1">Category *</label>
            <select
              value={formData.category}
              onChange={(e) => {
                handleChange("category", e.target.value);
                handleChange("subcategory", "");
              }}
              className="w-full px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
              required
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
            {errors.category && <p className="mt-1 text-sm text-[#ef4444]">{errors.category}</p>}
          </div>

          {formData.category && (
            <div>
              <label className="block text-sm font-medium text-[#333] mb-1">Subcategory</label>
              <select
                value={formData.subcategory}
                onChange={(e) => handleChange("subcategory", e.target.value)}
                className="w-full px-4 py-2 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
              >
                <option value="">Select a subcategory</option>
                {subcategories[formData.category]?.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>
          )}

          <Input
            label="Short Description"
            value={formData.shortDescription}
            onChange={(e) => handleChange("shortDescription", e.target.value)}
            placeholder="Brief description for product cards (max 200 chars)"
            as="textarea"
            rows={2}
            maxLength={200}
          />

          <Input
            label="Full Description"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Detailed product description with features, materials, etc."
            as="textarea"
            rows={6}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status & Visibility</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-center gap-2 p-4 bg-[#fafafa] rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => handleChange("isActive", e.target.checked)}
                className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
              />
              <span className="font-medium text-[#333]">Active</span>
              <span className="text-sm text-[#666] ml-auto">Visible on storefront</span>
            </label>
            <label className="flex items-center gap-2 p-4 bg-[#fafafa] rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => handleChange("isFeatured", e.target.checked)}
                className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
              />
              <span className="font-medium text-[#333]">Featured</span>
              <span className="text-sm text-[#666] ml-auto">Show in featured sections</span>
            </label>
            <label className="flex items-center gap-2 p-4 bg-[#fafafa] rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.trackQuantity}
                onChange={(e) => handleChange("trackQuantity", e.target.checked)}
                className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
              />
              <span className="font-medium text-[#333]">Track Quantity</span>
              <span className="text-sm text-[#666] ml-auto">Manage inventory levels</span>
            </label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Product Info
            <Badge variant="outline" className="text-xs">
              ID: {formData.id}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between text-[#666]">
            <span>Created</span>
            <span className="text-[#333] font-medium">{new Date(formData.createdAt).toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-[#666]">
            <span>Last Updated</span>
            <span className="text-[#333] font-medium">{new Date(formData.updatedAt).toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPricingTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label="Price (₹) *"
              type="number"
              step="0.01"
              min="0"
              value={formData?.price.toString() ?? "0"}
              onChange={(e) => handleChange("price", Number(e.target.value) || 0)}
              placeholder="0.00"
              error={errors.price}
              required
            />
            <Input
              label="Compare at Price (₹)"
              type="number"
              step="0.01"
              min="0"
              value={formData.compareAtPrice.toString()}
              onChange={(e) => handleChange("compareAtPrice", Number(e.target.value) || 0)}
              placeholder="0.00"
              helperText="Original price for discount display"
            />
            <Input
              label="Cost Price (₹)"
              type="number"
              step="0.01"
              min="0"
              value={formData.costPrice.toString()}
              onChange={(e) => handleChange("costPrice", Number(e.target.value) || 0)}
              placeholder="0.00"
              helperText="For profit margin calculation"
            />
          </div>

          {formData.compareAtPrice > formData.price && formData.price > 0 && (
            <div className="p-4 bg-[#ecfdf5] border border-[#10b981] rounded-lg">
              <p className="text-sm text-[#065f46]">
                <strong>Discount:</strong> {Math.round(((formData.compareAtPrice - formData.price) / formData.compareAtPrice) * 100)}% off
                <span className="ml-4">Margin: {formData.costPrice > 0 ? Math.round(((formData.price - formData.costPrice) / formData.price) * 100) : 0}%</span>
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Inventory</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label="SKU *"
              value={formData.sku}
              onChange={(e) => handleChange("sku", e.target.value.toUpperCase())}
              placeholder="CT-BR-001"
              error={errors.sku}
              required
            />
            <Input
              label="Barcode (ISBN/UPC/EAN)"
              value={formData.barcode}
              onChange={(e) => handleChange("barcode", e.target.value)}
              placeholder="Optional"
            />
            <Input
              label={formData.trackQuantity ? "Quantity *" : "Quantity"}
              type="number"
              min="0"
              value={formData.quantity.toString()}
              onChange={(e) => handleChange("quantity", Number(e.target.value) || 0)}
              placeholder="0"
              disabled={!formData.trackQuantity}
              error={errors.quantity}
            />
          </div>

          {formData.trackQuantity && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Low Stock Threshold"
                type="number"
                min="0"
                value={formData.lowStockThreshold.toString()}
                onChange={(e) => handleChange("lowStockThreshold", Number(e.target.value) || 0)}
                placeholder="10"
                helperText="Get alerts when stock falls below this level"
              />
              <label className="flex items-center gap-2 p-4 bg-[#fafafa] rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.allowBackorder}
                  onChange={(e) => handleChange("allowBackorder", e.target.checked)}
                  className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                />
                <span className="font-medium text-[#333]">Allow Backorders</span>
                <span className="text-sm text-[#666] ml-auto">Sell when out of stock</span>
              </label>
            </div>
          )}

          {formData.trackQuantity && formData.quantity <= formData.lowStockThreshold && formData.quantity > 0 && (
            <div className="p-4 bg-[#fef3c7] border border-[#fde68a] rounded-lg">
              <p className="text-sm text-[#92400e] flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <strong>Low Stock Alert:</strong> Only {formData.quantity} units remaining (threshold: {formData.lowStockThreshold})
              </p>
            </div>
          )}

          {formData.trackQuantity && formData.quantity === 0 && !formData.allowBackorder && (
            <div className="p-4 bg-[#fee2e2] border border-[#fecaca] rounded-lg">
              <p className="text-sm text-[#991b1b] flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <strong>Out of Stock:</strong> This product is not available for purchase
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Shipping Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Input
              label="Weight (kg)"
              type="number"
              step="0.01"
              min="0"
              value={formData.weight}
              onChange={(e) => handleNestedChange("dimensions", "weight", Number(e.target.value) || 0)}
              placeholder="0.5"
            />
            <Input
              label="Length (cm)"
              type="number"
              step="0.1"
              min="0"
              value={formData.dimensions.length}
              onChange={(e) => handleNestedChange("dimensions", "length", Number(e.target.value) || 0)}
              placeholder="0"
            />
            <Input
              label="Width (cm)"
              type="number"
              step="0.1"
              min="0"
              value={formData.dimensions.width}
              onChange={(e) => handleNestedChange("dimensions", "width", Number(e.target.value) || 0)}
              placeholder="0"
            />
            <Input
              label="Height (cm)"
              type="number"
              step="0.1"
              min="0"
              value={formData.dimensions.height}
              onChange={(e) => handleNestedChange("dimensions", "height", Number(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderMediaTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Product Images
            <span className="text-sm text-[#666] font-normal">
              {formData.images.length} image(s) - Max 10
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div
              className={cn(
                "border-2 border-dashed rounded-xl p-8 text-center transition-colors",
                formData.images.length >= 10 ? "border-[#ddd] bg-[#fafafa] cursor-not-allowed" : "border-[#ddd] hover:border-[#9b2c2c] hover:bg-[#fdf8f8] cursor-pointer"
              )}
              onClick={() => formData.images.length < 10 && document.getElementById("image-upload")?.click()}
              onDragOver={(e) => { e.preventDefault(); }}
              onDrop={(e) => { e.preventDefault(); if (formData.images.length < 10) handleImageUpload(e.dataTransfer.files); }}
            >
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
                className="hidden"
              />
              <Image className="w-12 h-12 mx-auto text-[#ddd] mb-4" />
              <p className="text-lg font-medium text-[#333] mb-1">
                {formData.images.length >= 10 ? "Maximum images reached" : "Drag & drop images here, or click to browse"}
              </p>
              <p className="text-sm text-[#666]">
                {formData.images.length >= 10 ? "" : "PNG, JPG, WebP up to 5MB each"}
              </p>
            </div>

            {formData.images.length > 0 && (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative group aspect-square">
                    <div className="relative aspect-square rounded-lg overflow-hidden border border-[#eee]">
                      <img
                        src={imagePreviews[index] || image}
                        alt={`${formData.name} - Image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {formData.featuredImage === image && (
                        <div className="absolute top-2 left-2">
                          <Badge variant="default" className="text-xs">
                            <Sparkles className="w-3 h-3 mr-1" /> Featured
                          </Badge>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                        <button
                          onClick={() => setFeaturedImage(index)}
                          className="p-2 bg-white rounded-full hover:bg-[#f5f5f5] transition-colors"
                          aria-label="Set as featured image"
                        >
                          <Sparkles className="w-4 h-4 text-[#9b2c2c]" />
                        </button>
                        <button
                          onClick={() => removeImage(index)}
                          className="p-2 bg-white rounded-full hover:bg-[#f5f5f5] transition-colors"
                          aria-label="Remove image"
                        >
                          <Trash2 className="w-4 h-4 text-[#ef4444]" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[#666] mt-1 text-center truncate">Image {index + 1}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
  );

  const renderDetailsTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Product Specifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Input
            label="Material / Fabric"
            value={formData.material}
            onChange={(e) => handleChange("material", e.target.value)}
            placeholder="e.g., 100% Pure Kanchipuram Silk, Zari Work"
          />
          <Input
            label="Care Instructions"
            value={formData.careInstructions}
            onChange={(e) => handleChange("careInstructions", e.target.value)}
            placeholder="e.g., Dry clean only, Store in muslin cloth"
            as="textarea"
            rows={3}
          />
          <Input
            label="Origin"
            value={formData.origin}
            onChange={(e) => handleChange("origin", e.target.value)}
            placeholder="e.g., Kanchipuram, Tamil Nadu, India"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tags</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="gap-1">
                {tag}
                <button
                  onClick={() => handleTagChange(tag, "remove")}
                  className="ml-1 hover:text-[#ef4444]"
                  aria-label={`Remove tag ${tag}`}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </Badge>
            ))}
            <input
              type="text"
              placeholder="Add tag + Enter"
              onKeyDown={handleTagKeyDown}
              className="px-3 py-1.5 border border-[#ddd] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] min-w-[150px]"
            />
          </div>
          <p className="text-sm text-[#666]">Press Enter to add tags. Tags help with filtering and search.</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderSEOTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Search Engine Optimization</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Input
            label="SEO Title"
            value={formData.seoTitle}
            onChange={(e) => handleChange("seoTitle", e.target.value)}
            placeholder="Default: Product Name - Store Name"
            helperText="Max 60 characters. Leave empty to auto-generate from product name."
            maxLength={60}
          />
          <Input
            label="SEO Description"
            value={formData.seoDescription}
            onChange={(e) => handleChange("seoDescription", e.target.value)}
            placeholder="Default: Short description"
            helperText="Max 160 characters. Leave empty to auto-generate from short description."
            as="textarea"
            rows={3}
            maxLength={160}
          />
          <Input
            label="SEO Keywords"
            value={formData.seoKeywords}
            onChange={(e) => handleChange("seoKeywords", e.target.value)}
            placeholder="keyword1, keyword2, keyword3"
            helperText="Comma-separated keywords for search engines"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-[#fafafa] border border-[#eee] rounded-lg font-mono text-sm">
            <div className="text-[#9b2c2c] mb-2">{formData.seoTitle || `${formData.name} - Chellam Textile`}</div>
            <div className="text-[#666] mb-2">chellamtextile.com/products/{formData.slug || "product-slug"}</div>
            <div className="text-[#333] line-clamp-2">{formData.seoDescription || formData.shortDescription || formData.description.slice(0, 160)}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "basic": return renderBasicTab();
      case "pricing": return renderPricingTab();
      case "media": return renderMediaTab();
      case "details": return renderDetailsTab();
      case "seo": return renderSEOTab();
      default: return null;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-[#9b2c2c]">Edit Product</h1>
              <p className="text-[#666] mt-1">{formData.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => router.push(`/admin/products/${formData.id}`)}>
              <Eye className="w-4 h-4 mr-2" />
              View Product
            </Button>
            <Button variant="ghost" onClick={() => router.push("/admin/products")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to List
            </Button>
            <Button onClick={handleSubmit} disabled={isSaving} className="gap-2">
              {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>

        {/* Save/Delete Status Toast */}
        {saveStatus !== "idle" && (
          <div className={cn(
            "fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-lg flex items-center gap-3 animate-slide-up",
            saveStatus === "success" ? "bg-[#10b981] text-white" : "bg-[#ef4444] text-white"
          )}>
            {saveStatus === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <span>{saveStatus === "success" ? "Product updated successfully!" : "Failed to update product. Please try again."}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <Card>
          <CardContent className="p-2">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Product form sections">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-[#9b2c2c] text-white"
                      : "text-[#666] hover:bg-[#f5f5f5] hover:text-[#333]"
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
          </CardContent>
        </Card>

        {/* Form Content */}
        <form onSubmit={handleSubmit}>
          <div id={`${activeTab}-panel`} role="tabpanel" className="animate-fade-in">
            {renderTabContent()}
          </div>

          {/* Sticky Save Bar */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#eee] p-4 sm:p-6 sm:flex sm:items-center sm:justify-end sm:gap-3 z-40 lg:static lg:bg-transparent lg:border-0 lg:p-0 lg:z-auto">
            <Button type="button" variant="ghost" onClick={() => router.push("/admin/products")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="button" variant="ghost" className="text-[#ef4444] hover:bg-[#fee2e2]" onClick={() => setShowDeleteModal(true)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Product
            </Button>
            <Button type="submit" disabled={isSaving} className="gap-2">
              {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-slide-up">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[#fee2e2] rounded-full">
                  <AlertCircle className="w-6 h-6 text-[#ef4444]" />
                </div>
                <h3 className="text-lg font-semibold text-[#333]">Delete Product</h3>
              </div>
              <p className="text-[#666] mb-6">
                Are you sure you want to delete <strong>"{formData.name}"</strong>? This action cannot be undone.
                All product data, images, and order history references will be permanently removed.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </Button>
                <Button variant="danger" onClick={handleDelete} disabled={isSaving} className="gap-2">
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                  {isSaving ? "Deleting..." : "Delete Permanently"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}