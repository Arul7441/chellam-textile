"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useCartStore } from "@/stores/cartStore";
import { formatCurrency } from "@/lib/utils";
import type { CartItem } from "@/types";
import {
  ChevronRight,
  Check,
  Truck,
  CreditCard,
  Shield,
  Mail,
  MapPin,
  Phone,
  User,
  Lock,
  ArrowLeft,
  ArrowRight,
  Loader2,
  X,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CheckoutStep = "shipping" | "payment" | "review" | "confirmation";

const steps: { id: CheckoutStep; label: string; icon: React.ReactNode }[] = [
  { id: "shipping", label: "Shipping", icon: <Truck className="w-5 h-5" /> },
  { id: "payment", label: "Payment", icon: <CreditCard className="w-5 h-5" /> },
  { id: "review", label: "Review", icon: <Shield className="w-5 h-5" /> },
  { id: "confirmation", label: "Confirmation", icon: <Check className="w-5 h-5" /> },
];

const initialShippingInfo = {
  fullName: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
  saveInfo: false,
};

const initialPaymentInfo = {
  method: "upi",
  upiId: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvv: "",
  cardName: "",
  saveCard: false,
};

export default function CheckoutPage() {
  const { items, clearCart, getSubtotal, getTotalItems } = useCartStore();
  const subtotal = getSubtotal();
  const totalItems = getTotalItems();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("shipping");
  const [shippingInfo, setShippingInfo] = useState(initialShippingInfo);
  const [paymentInfo, setPaymentInfo] = useState(initialPaymentInfo);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Snapshot taken at "Place Order" so totals survive clearCart()
  const [placedOrder, setPlacedOrder] = useState<{
    items: CartItem[];
    subtotal: number;
    shippingCost: number;
    tax: number;
    total: number;
  } | null>(null);

  const shippingCost = subtotal >= 5000 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shippingCost + tax;

  const stepIndex = steps.findIndex(s => s.id === currentStep);

  const validateShipping = () => {
    const newErrors: Record<string, string> = {};
    if (!shippingInfo.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!shippingInfo.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.email)) newErrors.email = "Invalid email format";
    if (!shippingInfo.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(shippingInfo.phone.replace(/\D/g, ""))) newErrors.phone = "Invalid Indian phone number";
    if (!shippingInfo.addressLine1.trim()) newErrors.addressLine1 = "Address is required";
    if (!shippingInfo.city.trim()) newErrors.city = "City is required";
    if (!shippingInfo.state.trim()) newErrors.state = "State is required";
    if (!shippingInfo.pincode.trim()) newErrors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(shippingInfo.pincode)) newErrors.pincode = "Invalid pincode (6 digits)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors: Record<string, string> = {};
    if (paymentInfo.method === "card") {
      if (!paymentInfo.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
      else if (!/^\d{16}$/.test(paymentInfo.cardNumber.replace(/\s/g, ""))) newErrors.cardNumber = "Invalid card number";
      if (!paymentInfo.cardExpiry.trim()) newErrors.cardExpiry = "Expiry date is required";
      else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentInfo.cardExpiry)) newErrors.cardExpiry = "Invalid format (MM/YY)";
      if (!paymentInfo.cardCvv.trim()) newErrors.cardCvv = "CVV is required";
      else if (!/^\d{3}$/.test(paymentInfo.cardCvv)) newErrors.cardCvv = "Invalid CVV";
      if (!paymentInfo.cardName.trim()) newErrors.cardName = "Name on card is required";
    } else if (paymentInfo.method === "upi") {
      if (!paymentInfo.upiId.trim()) newErrors.upiId = "UPI ID is required";
      else if (!/^[\w.-]+@[\w.-]+$/.test(paymentInfo.upiId)) newErrors.upiId = "Invalid UPI ID format";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (currentStep === "shipping") {
      if (!validateShipping()) return;
      setCurrentStep("payment");
    } else if (currentStep === "payment") {
      if (!validatePayment()) return;
      setCurrentStep("review");
    } else if (currentStep === "review") {
      setIsProcessing(true);
      // Snapshot the order BEFORE clearCart() so totals survive
      setPlacedOrder({ items, subtotal, shippingCost, tax, total });
      // Simulate order processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      const newOrderId = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      setOrderId(newOrderId);
      setOrderConfirmed(true);
      setCurrentStep("confirmation");
      clearCart();
      setIsProcessing(false);
    }
  };

  const handleBack = () => {
    if (currentStep === "payment") setCurrentStep("shipping");
    else if (currentStep === "review") setCurrentStep("payment");
    else if (currentStep === "confirmation") setCurrentStep("review");
  };

  const goToStep = (step: CheckoutStep) => {
    const targetIndex = steps.findIndex(s => s.id === step);
    if (targetIndex <= stepIndex + 1) {
      setCurrentStep(step);
    }
  };

  if (items.length === 0 && currentStep !== "confirmation") {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="container mx-auto px-6 py-20 text-center">
          <Truck className="w-20 h-20 mx-auto mb-6 text-[#ddd]" />
          <h1 className="text-3xl font-bold text-[#9b2c2c] mb-4">Your Cart is Empty</h1>
          <p className="text-[#666] mb-8">Add some beautiful textiles to your cart before checking out.</p>
          <Button variant="primary" className="w-full">Continue Shopping</Button>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Header />

      {/* Progress Indicator */}
      <div className="bg-white border-b border-[#e2e8f0] sticky top-16 z-10" aria-label="Checkout progress">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all",
                  index < stepIndex
                    ? "bg-[#9b2c2c] border-[#9b2c2c] text-white"
                    : index === stepIndex
                    ? "border-[#9b2c2c] text-[#9b2c2c] bg-white"
                    : "border-[#ddd] text-[#999] bg-white"
                )}>
                  {index < stepIndex ? <Check className="w-5 h-5" /> : step.icon}
                </div>
                <span className={cn("ml-2 hidden sm:block text-sm font-medium", index <= stepIndex ? "text-[#333]" : "text-[#999]")}>
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div className={cn("ml-4 w-20 h-0.5 hidden md:block", index < stepIndex ? "bg-[#9b2c2c]" : "bg-[#ddd]")} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 bg-[#fdf6e3]" aria-labelledby="checkout-title">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 id="checkout-title" className="text-3xl font-bold text-[#9b2c2c] font-semibold mb-2">Checkout</h1>
              <p className="text-[#666]">{totalItems} item{totalItems > 1 ? "s" : ""} in your order</p>
            </div>

            {/* Shipping Step */}
            {currentStep === "shipping" && (
              <ShippingForm
                shippingInfo={shippingInfo}
                setShippingInfo={setShippingInfo}
                errors={errors}
                items={items}
                subtotal={subtotal}
                shippingCost={shippingCost}
                tax={tax}
                total={total}
                onNext={handleNext}
              />
            )}

            {/* Payment Step */}
            {currentStep === "payment" && (
              <PaymentForm
                paymentInfo={paymentInfo}
                setPaymentInfo={setPaymentInfo}
                errors={errors}
                items={items}
                subtotal={subtotal}
                shippingCost={shippingCost}
                tax={tax}
                total={total}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}

            {/* Review Step */}
            {currentStep === "review" && (
              <ReviewOrder
                shippingInfo={shippingInfo}
                paymentInfo={paymentInfo}
                items={items}
                subtotal={subtotal}
                shippingCost={shippingCost}
                tax={tax}
                total={total}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}

            {/* Confirmation Step */}
            {currentStep === "confirmation" && orderConfirmed && placedOrder && (
              <OrderConfirmation
                orderId={orderId}
                shippingInfo={shippingInfo}
                items={placedOrder.items}
                subtotal={placedOrder.subtotal}
                shippingCost={placedOrder.shippingCost}
                tax={placedOrder.tax}
                total={placedOrder.total}
              />
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ShippingForm({
  shippingInfo,
  setShippingInfo,
  errors,
  items,
  subtotal,
  shippingCost,
  tax,
  total,
  onNext,
}: {
  shippingInfo: typeof initialShippingInfo;
  setShippingInfo: React.Dispatch<React.SetStateAction<typeof initialShippingInfo>>;
  errors: Record<string, string>;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  onNext: () => void;
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const value = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
    setShippingInfo(prev => ({ ...prev, [target.name]: value }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#9b2c2c]" />
              Shipping Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-[#333] mb-1">Full Name *</label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={shippingInfo.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  error={errors.fullName}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#333] mb-1">Email Address *</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={shippingInfo.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  error={errors.email}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-[#333] mb-1">Phone Number *</label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={shippingInfo.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                error={errors.phone}
                required
              />
            </div>
            <div>
              <label htmlFor="addressLine1" className="block text-sm font-medium text-[#333] mb-1">Address Line 1 *</label>
              <Input
                id="addressLine1"
                name="addressLine1"
                value={shippingInfo.addressLine1}
                onChange={handleChange}
                placeholder="House/Building number, Street name"
                error={errors.addressLine1}
                required
              />
            </div>
            <div>
              <label htmlFor="addressLine2" className="block text-sm font-medium text-[#333] mb-1">Address Line 2</label>
              <Input
                id="addressLine2"
                name="addressLine2"
                value={shippingInfo.addressLine2}
                onChange={handleChange}
                placeholder="Apartment, suite, floor (optional)"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-[#333] mb-1">City *</label>
                <Input
                  id="city"
                  name="city"
                  value={shippingInfo.city}
                  onChange={handleChange}
                  placeholder="City"
                  error={errors.city}
                  required
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-sm font-medium text-[#333] mb-1">State *</label>
                <Input
                  id="state"
                  name="state"
                  value={shippingInfo.state}
                  onChange={handleChange}
                  placeholder="State"
                  error={errors.state}
                  required
                />
              </div>
              <div>
                <label htmlFor="pincode" className="block text-sm font-medium text-[#333] mb-1">Pincode *</label>
                <Input
                  id="pincode"
                  name="pincode"
                  value={shippingInfo.pincode}
                  onChange={handleChange}
                  placeholder="110001"
                  error={errors.pincode}
                  required
                  maxLength={6}
                />
              </div>
            </div>
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-[#333] mb-1">Country</label>
              <select
                id="country"
                name="country"
                value={shippingInfo.country}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#ddd] rounded-lg bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#9b2c2c]"
              >
                <option value="India">India</option>
              </select>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="saveInfo"
                checked={shippingInfo.saveInfo}
                onChange={handleChange}
                className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
              />
              <span className="text-sm text-[#666]">Save this information for next time</span>
            </label>
          </CardContent>
        </Card>

        <Button onClick={onNext} className="w-full py-4 text-lg" size="lg">
          Continue to Payment
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      <OrderSummary
        items={items}
        subtotal={subtotal}
        shippingCost={shippingCost}
        tax={tax}
        total={total}
      />
    </div>
  );
}

function PaymentForm({
  paymentInfo,
  setPaymentInfo,
  errors,
  items,
  subtotal,
  shippingCost,
  tax,
  total,
  onNext,
  onBack,
}: {
  paymentInfo: typeof initialPaymentInfo;
  setPaymentInfo: React.Dispatch<React.SetStateAction<typeof initialPaymentInfo>>;
  errors: Record<string, string>;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  onNext: () => void;
  onBack: () => void;
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const value = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
    setPaymentInfo(prev => ({ ...prev, [target.name]: value }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#9b2c2c]" />
              Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4" role="radiogroup" aria-label="Select payment method">
              {[
                { id: "upi", label: "UPI", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg> },
                { id: "card", label: "Credit/Debit Card", icon: <CreditCard className="w-5 h-5" /> },
                { id: "cod", label: "Cash on Delivery", icon: <Truck className="w-5 h-5" /> },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => handleChange({ target: { name: "method", value: method.id } } as any)}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    paymentInfo.method === method.id
                      ? "border-[#9b2c2c] bg-[#fdf6e3]"
                      : "border-[#ddd] hover:border-[#d4af37]"
                  )}
                  role="radio"
                  aria-checked={paymentInfo.method === method.id}
                >
                  <span className={cn("text-lg", paymentInfo.method === method.id ? "text-[#9b2c2c]" : "text-[#666]")}>
                    {method.icon}
                  </span>
                  <span className={cn("font-medium", paymentInfo.method === method.id ? "text-[#9b2c2c]" : "text-[#333]")}>
                    {method.label}
                  </span>
                </button>
              ))}
            </div>

            {paymentInfo.method === "upi" && (
              <div className="space-y-4">
                <label htmlFor="upiId" className="block text-sm font-medium text-[#333] mb-1">UPI ID *</label>
                <Input
                  id="upiId"
                  name="upiId"
                  value={paymentInfo.upiId}
                  onChange={handleChange}
                  placeholder="yourname@upi"
                  error={errors.upiId}
                  required
                />
                <p className="text-sm text-[#666]">Enter your UPI ID (e.g., name@paytm, name@oksbi)</p>
              </div>
            )}

            {paymentInfo.method === "card" && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-[#333] mb-1">Card Number *</label>
                  <Input
                    id="cardNumber"
                    name="cardNumber"
                    value={paymentInfo.cardNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    error={errors.cardNumber}
                    required
                    maxLength={19}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="cardExpiry" className="block text-sm font-medium text-[#333] mb-1">Expiry (MM/YY) *</label>
                    <Input
                      id="cardExpiry"
                      name="cardExpiry"
                      value={paymentInfo.cardExpiry}
                      onChange={handleChange}
                      placeholder="12/25"
                      error={errors.cardExpiry}
                      required
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label htmlFor="cardCvv" className="block text-sm font-medium text-[#333] mb-1">CVV *</label>
                    <Input
                      id="cardCvv"
                      name="cardCvv"
                      type="password"
                      value={paymentInfo.cardCvv}
                      onChange={handleChange}
                      placeholder="123"
                      error={errors.cardCvv}
                      required
                      maxLength={3}
                    />
                  </div>
                  <div>
                    <label htmlFor="cardName" className="block text-sm font-medium text-[#333] mb-1">Name on Card *</label>
                    <Input
                      id="cardName"
                      name="cardName"
                      value={paymentInfo.cardName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      error={errors.cardName}
                      required
                    />
                  </div>
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="saveCard"
                    checked={paymentInfo.saveCard}
                    onChange={handleChange}
                    className="w-4 h-4 text-[#9b2c2c] border-[#ddd] rounded focus:ring-[#9b2c2c]"
                  />
                  <span className="text-sm text-[#666]">Save card for future purchases</span>
                </label>
              </div>
            )}

            {paymentInfo.method === "cod" && (
              <div className="p-4 bg-[#fef3c7] border border-[#f59e0b] rounded-lg">
                <p className="text-sm text-[#92400e]">
                  <strong>Cash on Delivery available.</strong> Pay when your order arrives. Additional ₹50 COD charges may apply.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} className="flex-1">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <Button onClick={onNext} className="flex-1">
            Continue to Review
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      <OrderSummary
        items={items}
        subtotal={subtotal}
        shippingCost={shippingCost}
        tax={tax}
        total={total}
      />
    </div>
  );
}

function ReviewOrder({
  shippingInfo,
  paymentInfo,
  items,
  subtotal,
  shippingCost,
  tax,
  total,
  onNext,
  onBack,
}: {
  shippingInfo: typeof initialShippingInfo;
  paymentInfo: typeof initialPaymentInfo;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  onNext: () => void;
  onBack: () => void;
}) {
  const paymentMethodLabels = {
    upi: "UPI",
    card: "Credit/Debit Card",
    cod: "Cash on Delivery",
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#9b2c2c]" />
              Shipping Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <address className="not-italic text-[#666] leading-relaxed">
              <p className="font-semibold text-[#333]">{shippingInfo.fullName}</p>
              <p>{shippingInfo.addressLine1}</p>
              {shippingInfo.addressLine2 && <p>{shippingInfo.addressLine2}</p>}
              <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.pincode}</p>
              <p>{shippingInfo.country}</p>
              <p className="mt-2"><Mail className="w-4 h-4 inline mr-1" /> {shippingInfo.email}</p>
              <p><Phone className="w-4 h-4 inline mr-1" /> {shippingInfo.phone}</p>
            </address>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#9b2c2c]" />
              Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium text-[#333]">{paymentMethodLabels[paymentInfo.method as keyof typeof paymentMethodLabels]}</p>
            {paymentInfo.method === "upi" && <p className="text-[#666]">{paymentInfo.upiId}</p>}
            {paymentInfo.method === "card" && <p className="text-[#666]">•••• •••• •••• {paymentInfo.cardNumber.slice(-4)}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#9b2c2c]" />
              Order Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {items.map((item) => {
                const unitPrice = item.product.salePrice || item.product.price;
                return (
                  <div key={item.productId} className="flex gap-4">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#333] truncate">{item.product.name}</p>
                      <p className="text-sm text-[#666]">{item.selectedColor} / {item.selectedSize}</p>
                      <p className="text-sm text-[#9b2c2c] font-medium">{formatCurrency(unitPrice)} × {item.quantity}</p>
                    </div>
                    <p className="font-medium text-[#333]">{formatCurrency(unitPrice * item.quantity)}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} className="flex-1">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <Button onClick={onNext} className="flex-1 py-4 text-lg" size="lg">
            Place Order
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      <OrderSummary
        items={items}
        subtotal={subtotal}
        shippingCost={shippingCost}
        tax={tax}
        total={total}
      />
    </div>
  );
}

function OrderSummary({
  items,
  subtotal,
  shippingCost,
  tax,
  total,
}: {
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
}) {
  return (
    <div>
      <Card className="sticky top-24">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {items.map((item) => {
              const unitPrice = item.product.salePrice || item.product.price;
              return (
                <div key={item.productId} className="flex gap-3">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-12 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#333] truncate">{item.product.name}</p>
                    <p className="text-xs text-[#666]">{item.selectedColor} / {item.selectedSize} × {item.quantity}</p>
                  </div>
                  <p className="text-sm font-medium text-[#333]">{formatCurrency(unitPrice * item.quantity)}</p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-[#e2e8f0] pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#666]">Subtotal ({items.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
              <span className="text-[#333]">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#666]">Shipping</span>
              <span className="text-[#333]">{shippingCost === 0 ? "FREE" : formatCurrency(shippingCost)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#666]">Tax (18% GST)</span>
              <span className="text-[#333]">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-[#9b2c2c] border-t border-[#e2e8f0] pt-2">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
            {shippingCost === 0 && (
              <p className="text-xs text-[#10b981] text-center">Free shipping applied!</p>
            )}
            {shippingCost > 0 && (
              <p className="text-xs text-[#666] text-center">Add ₹{5000 - subtotal} more for free shipping</p>
            )}
          </div>
          <div className="pt-4 border-t border-[#e2e8f0] space-y-2 text-xs text-[#666]">
            <p className="flex items-center gap-1"><Shield className="w-3 h-3" /> Secure checkout</p>
            <p className="flex items-center gap-1"><Lock className="w-3 h-3" /> SSL encrypted</p>
            <p className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Easy returns</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function OrderConfirmation({
  orderId,
  shippingInfo,
  items,
  subtotal,
  shippingCost,
  tax,
  total,
}: {
  orderId: string;
  shippingInfo: typeof initialShippingInfo;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
}) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="w-24 h-24 mx-auto mb-6 bg-[#ecfdf5] rounded-full flex items-center justify-center">
        <svg className="w-12 h-12 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold text-[#9b2c2c] font-semibold mb-4">Order Confirmed!</h1>
      <p className="text-[#666] mb-8">Thank you for your order. We've sent a confirmation email to <strong>{shippingInfo.email}</strong>.</p>

      <Card className="mb-8 text-left">
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span className="text-[#666]">Order ID</span>
            <span className="font-mono font-medium text-[#333]">{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666]">Order Date</span>
            <span className="text-[#333]">{new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666]">Total</span>
            <span className="font-bold text-[#9b2c2c] text-lg">{formatCurrency(total)}</span>
          </div>
          <div className="border-t border-[#e2e8f0] pt-4">
            <p className="font-medium text-[#333] mb-2">Shipping to:</p>
            <address className="not-italic text-[#666] leading-relaxed">
              <p>{shippingInfo.fullName}</p>
              <p>{shippingInfo.addressLine1}</p>
              {shippingInfo.addressLine2 && <p>{shippingInfo.addressLine2}</p>}
              <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.pincode}</p>
            </address>
          </div>
          <div className="border-t border-[#e2e8f0] pt-4">
            <p className="font-medium text-[#333] mb-2">Items Ordered:</p>
            <div className="space-y-2">
              {items.map((item) => {
                const unitPrice = item.product.salePrice || item.product.price;
                return (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span>{item.product.name} ({item.selectedColor} / {item.selectedSize}) × {item.quantity}</span>
                    <span>{formatCurrency(unitPrice * item.quantity)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="outline" onClick={() => window.location.href = "/collections"} className="flex-1">
          View All Collections
        </Button>
        <Button variant="outline" onClick={() => window.location.href = "/collections"} className="flex-1">
          Continue Shopping
        </Button>
      </div>

      <p className="mt-8 text-sm text-[#666]">Your order will be processed within 1-2 business days. You'll receive tracking information via email once it ships.</p>
    </div>
  );
}