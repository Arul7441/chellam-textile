"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/app/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import {
  ArrowLeft,
  Edit,
  Trash2,
  MoreVertical,
  Image,
  Tag,
  Box,
  Scissors,
  Gem,
  Shirt,
  Sparkles,
  Eye,
  Share2,
  CheckCircle,
  AlertCircle,
  XCircle,
  Truck,
  CreditCard,
  Calendar,
  User,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter, useParams } from "next/navigation";

interface Product {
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
  dimensions: { length: number; width: number; height: number };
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

interface Order {
  id: string;
  date: string;
  customer: string;
  status: string;
  total: number;
  items: number;
}

const mockProduct: Product = {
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

const mockOrders: Order[] = [
  { id: "ORD-20241120-001", date: "2024-11-20", customer: "Priya Sharma", status: "delivered", total: 28500, items: 1 },
  { id: "ORD-20241118-003", date: "2024-11-18", customer: "Anjali Patel", status: "delivered", total: 28500, items: 1 },
  { id: "ORD-20241115-007", date: "2024-11-15", customer: "Rekha Singh", status: "shipped", total: 28500, items: 1 },
  { id: "ORD-20241110-002", date: "2024-11-10", customer: "Meera Reddy", status: "processing", total: 28500, items: 1 },
  { id: "ORD-20241105-004", date: "2024-11-05", customer: "Kavya Nair", status: "delivered", total: 57000, items: 2 },
];

const categoryLabels: Record<string, string> = {
  bridal: "Bridal Wear",
  casual: "Casual Wear",
  festive: "Festive Wear",
  contemporary: "Contemporary",
  menswear: "Menswear",
  accessories: "Accessories",
  kids: "Kids Wear",
};

const statusConfig: Record<string, { label: string; icon: React.ReactNode; color: string; bgColor: string }> = {
  active: { label: "Active", icon: <CheckCircle className="w-3 h-3" />, color: "text-[#10b981]", bgColor: "bg-[#ecfdf5]" },
  draft: { label: "Draft", icon: <XCircle className="w-3 h-3" />, color: "text-[#6b7280]", bgColor: "bg-[#f3f4f6]" },
  archived: { label: "Archived", icon: <AlertCircle className="w-3 h-3" />, color: "text-[#ef4444]", bgColor: "bg-[#fef2f2]" },
};

const orderStatusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  pending: { label: "Pending", color: "text-[#f59e0b]", bgColor: "bg-[#fffbeb]" },
  confirmed: { label: "Confirmed", color: "text-[#3b82f6]", bgColor: "bg-[#eff6ff]" },
  processing: { label: "Processing", color: "text-[#8b5cf6]", bgColor: "bg-[#f5f3ff]" },
  shipped: { label: "Shipped", color: "text-[#06b6d4]", bgColor: "bg-[#ecfeff]" },
  delivered: { label: "Delivered", color: "text-[#10b981]", bgColor: "bg-[#ecfdf5]" },
  cancelled: { label: "Cancelled", color: "text-[#ef4444]", bgColor: "bg-[#fef2f2]" },
  returned: { label: "Returned", color: "text-[#6b7280]", bgColor: "bg-[#f3f4f6]" },
};

export default function AdminProductViewPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setProduct(mockProduct);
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

  if (!product) {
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

  const getStockStatus = () => {
    if (!product.trackQuantity) return { label: "Not Tracked", color: "text-[#6b7280]", bgColor: "bg-[#f3f4f6]" };
    if (product.quantity === 0 && !product.allowBackorder) return { label: "Out of Stock", color: "text-[#ef4444]", bgColor: "bg-[#fef2f2]" };
    if (product.quantity <= product.lowStockThreshold) return { label: "Low Stock", color: "text-[#f59e0b]", bgColor: "bg-[#fffbeb]" };
    return { label: "In Stock", color: "text-[#10b981]", bgColor: "bg-[#ecfdf5]" };
  };

  const stockStatus = getStockStatus();

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Product Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap mb-4">
            <Badge variant="outline" className="text-sm">
              {categoryLabels[product.category] || product.category}
            </Badge>
            {product.subcategory && (
              <Badge variant="info" className="text-sm">
                {product.subcategory}
              </Badge>
            )}
            {product.isFeatured && (
              <Badge variant="default" className="text-sm gap-1">
                <Sparkles className="w-3 h-3" />
                Featured
              </Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold text-[#333] mb-2">{product.name}</h1>
          <p className="text-[#666] text-lg mb-4">{product.shortDescription}</p>
          <div className="flex items-center gap-4 text-sm text-[#666]">
            <span className="flex items-center gap-1">
              <Tag className="w-4 h-4" /> SKU: {product.sku}
            </span>
            <span className="flex items-center gap-1">
              <Box className="w-4 h-4" /> {product.trackQuantity ? `${product.quantity} in stock` : "Not tracked"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className={cn("px-4 py-2 rounded-lg font-medium", stockStatus.bgColor, stockStatus.color)}>
            <span className="flex items-center gap-1">
              {product.trackQuantity && product.quantity === 0 && !product.allowBackorder && <XCircle className="w-4 h-4" />}
              {product.trackQuantity && product.quantity <= product.lowStockThreshold && product.quantity > 0 && <AlertCircle className="w-4 h-4" />}
              {product.trackQuantity && product.quantity > product.lowStockThreshold && <CheckCircle className="w-4 h-4" />}
              {!product.trackQuantity && <Tag className="w-4 h-4" />}
              {stockStatus.label}
            </span>
          </div>
          <div className="text-2xl font-bold text-[#9b2c2c]">
            {formatCurrency(product.price)}
            {product.compareAtPrice > product.price && (
              <span className="ml-3 text-lg text-[#999] line-through font-normal">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Image */}
        <div className="lg:col-span-3">
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#eee] bg-[#fafafa] relative">
            <img
              src={product.images[activeImageIndex] || product.featuredImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.images.length > 1 && (
              <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      activeImageIndex === index ? "bg-white" : "bg-white/50 hover:bg-white/75"
                    )}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Thumbnails */}
        <div className="lg:col-span-1">
          <div className="grid grid-cols-4 gap-2" role="listbox" aria-label="Product images">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImageIndex(index)}
                className={cn(
                  "aspect-square rounded-lg overflow-hidden border-2 transition-all",
                  activeImageIndex === index ? "border-[#9b2c2c]" : "border-transparent hover:border-[#ddd]"
                )}
                role="option"
                aria-selected={activeImageIndex === index}
                aria-label={`Image ${index + 1}`}
              >
                <img src={image} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#fef3c7] rounded-lg">
                <CreditCard className="w-5 h-5 text-[#d4af37]" />
              </div>
              <div>
                <p className="text-sm text-[#666]">Price</p>
                <p className="font-semibold text-[#333]">{formatCurrency(product.price)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#ecfdf5] rounded-lg">
                <Box className="w-5 h-5 text-[#10b981]" />
              </div>
              <div>
                <p className="text-sm text-[#666]">Cost Price</p>
                <p className="font-semibold text-[#333]">{formatCurrency(product.costPrice)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#f5f3ff] rounded-lg">
                <Tag className="w-5 h-5 text-[#8b5cf6]" />
              </div>
              <div>
                <p className="text-sm text-[#666]">Margin</p>
                <p className="font-semibold text-[#333]">
                  {product.costPrice > 0 ? Math.round(((product.price - product.costPrice) / product.price) * 100) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#ecfeff] rounded-lg">
                <Truck className="w-5 h-5 text-[#06b6d4]" />
              </div>
              <div>
                <p className="text-sm text-[#666]">Weight</p>
                <p className="font-semibold text-[#333]">{product.weight} kg</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-gray max-w-none">
            <p className="whitespace-pre-wrap text-[#333] leading-relaxed">{product.description}</p>
          </div>
        </CardContent>
      </Card>

      {/* Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scissors className="w-5 h-5 text-[#9b2c2c]" />
              Specifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {product.material && (
              <div className="flex justify-between py-2 border-b border-[#eee] last:border-0">
                <span className="text-[#666]">Material</span>
                <span className="font-medium text-[#333]">{product.material}</span>
              </div>
            )}
            {product.origin && (
              <div className="flex justify-between py-2 border-b border-[#eee] last:border-0">
                <span className="text-[#666]">Origin</span>
                <span className="font-medium text-[#333]">{product.origin}</span>
              </div>
            )}
            <div className="flex justify-between py-2 border-b border-[#eee] last:border-0">
              <span className="text-[#666]">Weight</span>
              <span className="font-medium text-[#333]">{product.weight} kg</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#eee] last:border-0">
              <span className="text-[#666]">Dimensions</span>
              <span className="font-medium text-[#333]">
                {product.dimensions.length} × {product.dimensions.width} × {product.dimensions.height} cm
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#eee] last:border-0">
              <span className="text-[#666]">SKU</span>
              <span className="font-medium text-[#333] font-mono">{product.sku}</span>
            </div>
            {product.barcode && (
              <div className="flex justify-between py-2 border-b border-[#eee] last:border-0">
                <span className="text-[#666]">Barcode</span>
                <span className="font-medium text-[#333] font-mono">{product.barcode}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shirt className="w-5 h-5 text-[#9b2c2c]" />
              Care Instructions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-[#333] whitespace-pre-wrap">{product.careInstructions || "No care instructions provided."}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tags */}
      {product.tags.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-[#9b2c2c]" />
              Tags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag, index) => (
                <Badge key={index} variant="outline">{tag}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* SEO Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#9b2c2c]" />
            SEO Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-[#666] mb-1">SEO Title</p>
              <p className="text-[#333] font-medium">{product.seoTitle || `${product.name} - Chellam Textile`}</p>
            </div>
            <div>
              <p className="text-sm text-[#666] mb-1">URL</p>
              <p className="text-[#333] font-medium font-mono text-sm">chellamtextile.com/products/{product.slug}</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-[#666] mb-1">SEO Description</p>
            <p className="text-[#333] line-clamp-2">{product.seoDescription || product.shortDescription || product.description.slice(0, 160)}</p>
          </div>
          {product.seoKeywords && (
            <div>
              <p className="text-sm text-[#666] mb-1">SEO Keywords</p>
              <p className="text-[#333]">{product.seoKeywords}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderOrdersTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Recent Orders
            <span className="text-sm text-[#666] font-normal">{mockOrders.length} orders</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead>
                <tr className="border-b border-[#eee]">
                  <th className="text-left py-3 px-4 font-medium text-[#666] text-sm uppercase tracking-wider">Order ID</th>
                  <th className="text-left py-3 px-4 font-medium text-[#666] text-sm uppercase tracking-wider">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-[#666] text-sm uppercase tracking-wider">Customer</th>
                  <th className="text-left py-3 px-4 font-medium text-[#666] text-sm uppercase tracking-wider">Status</th>
                  <th className="text-right py-3 px-4 font-medium text-[#666] text-sm uppercase tracking-wider">Total</th>
                  <th className="text-right py-3 px-4 font-medium text-[#666] text-sm uppercase tracking-wider">Items</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => {
                  const status = orderStatusConfig[order.status] || orderStatusConfig.pending;
                  return (
                    <tr key={order.id} className="border-b border-[#f5f5f5] hover:bg-[#fafafa] cursor-pointer">
                      <td className="py-4 px-4 font-mono text-sm text-[#333]">{order.id}</td>
                      <td className="py-4 px-4 text-sm text-[#666]">{new Date(order.date).toLocaleDateString()}</td>
                      <td className="py-4 px-4 text-sm text-[#333]">{order.customer}</td>
                      <td className="py-4 px-4">
                        <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium", status.bgColor, status.color)}>
                          {status.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#333]">{formatCurrency(order.total)}</td>
                      <td className="py-4 px-4 text-right text-sm text-[#666]">{order.items}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-[#9b2c2c] mb-1">24</div>
            <div className="text-sm text-[#666]">Total Views (30 days)</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-[#10b981] mb-1">8</div>
            <div className="text-sm text-[#666]">Add to Cart</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-[#3b82f6] mb-1">5</div>
            <div className="text-sm text-[#666]">Purchases</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-[#666] mb-2">Conversion Rate</p>
              <div className="h-2 bg-[#eee] rounded-full overflow-hidden">
                <div className="h-full bg-[#9b2c2c] rounded-full" style={{ width: "20.8%" }} />
              </div>
              <p className="text-sm text-[#9b2c2c] mt-1 font-medium">20.8% (5/24)</p>
            </div>
            <div>
              <p className="text-sm text-[#666] mb-2">Cart Addition Rate</p>
              <div className="h-2 bg-[#eee] rounded-full overflow-hidden">
                <div className="h-full bg-[#10b981] rounded-full" style={{ width: "33.3%" }} />
              </div>
              <p className="text-sm text-[#10b981] mt-1 font-medium">33.3% (8/24)</p>
            </div>
          </div>
          <div className="p-4 bg-[#fafafa] rounded-lg">
            <p className="text-sm text-[#666]">
              <strong>Insights:</strong> This product has a healthy conversion rate. Consider featuring it more prominently
              or running a promotion to increase visibility.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview": return renderOverviewTab();
      case "orders": return renderOrdersTab();
      case "analytics": return renderAnalyticsTab();
      default: return null;
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Eye },
    { id: "orders", label: "Orders", icon: Box },
    { id: "analytics", label: "Analytics", icon: Sparkles },
  ];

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
              <h1 className="text-3xl font-bold text-[#9b2c2c]">Product Details</h1>
              <p className="text-[#666] mt-1">{product.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => window.open(`/products/${product.slug}`, "_blank")}>
              <Eye className="w-4 h-4 mr-2" />
              View on Store
            </Button>
            <Button variant="ghost" onClick={() => router.push(`/admin/products/${product.id}/edit`)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>
        </div>

        {/* Tab Navigation */}
        <Card>
          <CardContent className="p-2">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Product detail sections">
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
              <div className="flex-1" />
              <div className="flex items-center gap-2">
                <Badge variant={product.isActive ? "default" : "outline"} className={cn(
                  "gap-1",
                  product.isActive ? "bg-[#ecfdf5] text-[#10b981]" : "border-[#ddd] text-[#666]"
                )}>
                  {product.isActive ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  {product.isActive ? "Active" : "Inactive"}
                </Badge>
                <Badge variant="outline" className={cn("gap-1", stockStatus.bgColor.replace("bg-", "bg-"), stockStatus.color.replace("text-", "text-"))}>
                  {stockStatus.label}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tab Content */}
        <div id={`${activeTab}-panel`} role="tabpanel" className="animate-fade-in">
          {renderTabContent()}
        </div>

        {/* Delete Modal */}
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
                Are you sure you want to delete <strong>"{product.name}"</strong>? This action cannot be undone.
                All product data, images, and order history references will be permanently removed.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                <Button variant="danger" onClick={() => { setShowDeleteModal(false); router.push("/admin/products"); }} className="gap-2">
                  <Trash2 className="w-4 h-4" />
                  Delete Permanently
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}