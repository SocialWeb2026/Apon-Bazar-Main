import { useEffect, useState, FormEvent } from 'react';
import { Minus, Plus, Trash2, X, CheckCircle2, ArrowLeft } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  Product,
  ProductVariant,
  STANDARD_SHIPPING_FEE,
  formatBDT,
} from '../data/products';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (variantId: string, delta: number) => void;
  onRemoveItem: (variantId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Dhaka');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'card'>('cod');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, step, items.length]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingFee = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setFormError('Please enter your name, phone number, street address, and postal code.');
      return;
    }

    setFormError('');
    const orderNumber = `AB-${Math.floor(1040 + Math.random() * 8900)}`;
    setConfirmation({
      orderNumber,
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: `${city.trim()} ${postalCode.trim()}`,
      paymentMethod:
        paymentMethod === 'cod'
          ? 'Cash on Delivery'
          : paymentMethod === 'bkash'
            ? 'bKash Mobile Payment'
            : 'Debit / Credit Card',
      items: [...items],
      subtotal,
      shipping: shippingFee,
      total,
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleDone = () => {
    setStep('bag');
    setConfirmation(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FAF9F7] h-full border-l border-[#E5E3DD] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5E3DD]">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 rounded-lg text-[#64615B] hover:text-[#18181B] hover:bg-[#F3F2EE] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-semibold text-[#18181B]">
              {step === 'bag'
                ? `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`
                : step === 'checkout'
                  ? 'Delivery & Payment'
                  : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#64615B] hover:text-[#18181B] hover:bg-[#F3F2EE] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Bag Items */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#F3F2EE] border-b border-[#E5E3DD] text-xs text-[#46443F]">
                {qualifiesForFreeShipping ? (
                  <span>Your order qualifies for complimentary nationwide delivery.</span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="font-semibold text-[#18181B] tabular-nums">
                      {formatBDT(remainingForFreeShipping)}
                    </strong>{' '}
                    more for complimentary delivery.
                  </span>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <p className="font-display text-lg text-[#18181B]">Your bag is empty</p>
                  <p className="text-sm text-[#64615B] max-w-xs">
                    Browse handloom textiles, hammered brassware, and single-origin pantry items to
                    begin your order.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 text-xs font-medium rounded-lg bg-[#1B4332] text-white hover:bg-[#143326] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map(({ product, variant, quantity }) => (
                  <div
                    key={variant.id}
                    className="flex gap-4 pb-5 border-b border-[#E5E3DD] last:border-b-0"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-[#E5E3DD]">
                      <ProductVisual product={product} className="w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#18181B] truncate">
                            {product.name}
                          </h3>
                          <p className="text-xs text-[#64615B] mt-0.5">{variant.label}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(variant.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#64615B] hover:text-[#18181B] transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#E5E3DD] bg-white rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(variant.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#18181B] hover:bg-[#F3F2EE]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(variant.id, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#18181B] hover:bg-[#F3F2EE]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#18181B] tabular-nums">
                          {formatBDT(variant.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E5E3DD] bg-white space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#64615B]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#18181B]">
                      {formatBDT(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#64615B]">
                    <span>Nationwide Delivery</span>
                    <span className="tabular-nums font-medium text-[#18181B]">
                      {shippingFee === 0 ? 'Complimentary' : formatBDT(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E5E3DD] text-base font-semibold text-[#18181B]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatBDT(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full h-11 rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 px-6 py-5 space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#18181B] mb-1.5">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nusrat Jahan"
                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#E5E3DD] text-sm text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#18181B] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#E5E3DD] text-sm text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-medium text-[#18181B] mb-1.5">
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block / Area"
                  className="w-full p-3 rounded-lg bg-white border border-[#E5E3DD] text-sm text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-city" className="block text-xs font-medium text-[#18181B] mb-1.5">
                    City / District
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-white border border-[#E5E3DD] text-sm text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-postal" className="block text-xs font-medium text-[#18181B] mb-1.5">
                    Postal Code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="1212"
                    className="w-full h-10 px-3 rounded-lg bg-white border border-[#E5E3DD] text-sm text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <span className="block text-xs font-medium text-[#18181B]">Payment Method</span>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { id: 'cod' as const, label: 'Cash on Delivery (Pay upon arrival)' },
                    { id: 'bkash' as const, label: 'bKash Mobile Wallet' },
                    { id: 'card' as const, label: 'Visa / Mastercard' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPaymentMethod(option.id)}
                      className={`h-10 px-3.5 rounded-lg border text-left text-xs font-medium transition-colors ${
                        paymentMethod === option.id
                          ? 'border-[#1B4332] bg-[#1B4332]/5 text-[#1B4332]'
                          : 'border-[#E5E3DD] bg-white text-[#18181B] hover:border-[#18181B]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-5 border-t border-[#E5E3DD] bg-white space-y-3">
              <div className="flex justify-between text-sm font-semibold text-[#18181B]">
                <span>Total Payable</span>
                <span className="tabular-nums">{formatBDT(total)}</span>
              </div>
              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium transition-colors"
              >
                Place Order
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation Receipt */}
        {step === 'confirmed' && confirmation && (
          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1B4332] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-[#1B4332] tabular-nums">
                    Order #{confirmation.orderNumber} Confirmed — Preparing Shipment
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#18181B] mt-1">
                    Thank you, {confirmation.customerName}
                  </h3>
                  <p className="text-xs text-[#64615B] mt-1">
                    Estimated delivery: 2–3 business days inside Dhaka, 3–5 days nationwide.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-white border border-[#E5E3DD] space-y-3 text-xs">
                <div className="space-y-1">
                  <p className="font-medium text-[#18181B]">Dispatch Address</p>
                  <p className="text-[#64615B]">
                    {confirmation.address}, {confirmation.city}
                  </p>
                  <p className="text-[#64615B] tabular-nums">{confirmation.phone}</p>
                </div>

                <div className="pt-2 border-t border-[#E5E3DD] space-y-1">
                  <p className="font-medium text-[#18181B]">Payment Terms</p>
                  <p className="text-[#64615B]">{confirmation.paymentMethod}</p>
                </div>

                <div className="pt-2 border-t border-[#E5E3DD] space-y-2">
                  <p className="font-medium text-[#18181B]">Items</p>
                  {confirmation.items.map(({ product, variant, quantity }) => (
                    <div
                      key={variant.id}
                      className="flex justify-between text-[#46443F] gap-2"
                    >
                      <span>
                        {product.name} ({variant.label}) × {quantity}
                      </span>
                      <span className="tabular-nums font-medium text-[#18181B] shrink-0">
                        {formatBDT(variant.price * quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#E5E3DD] flex justify-between font-semibold text-[#18181B] text-sm">
                    <span>Total</span>
                    <span className="tabular-nums">{formatBDT(confirmation.total)}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDone}
              className="w-full h-11 rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium transition-colors"
            >
              Return to Storefront
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
