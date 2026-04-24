import React, { useState } from 'react';
import { ShoppingCart, Check, AlertCircle } from 'lucide-react';

interface OrderProps {
  onNavigate?: (page: string) => void;
}

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  pickupDate: string;
  requests: string;
}

export default function Order({ onNavigate }: OrderProps) {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([
    { id: 1, name: 'Sourdough Loaf', price: 8.99, quantity: 0 },
    { id: 2, name: 'Butter Croissants (6 pack)', price: 12.99, quantity: 0 },
    { id: 3, name: 'Cinnamon Rolls (4 pack)', price: 16.99, quantity: 0 },
    { id: 4, name: 'Seasonal Pie', price: 16.99, quantity: 0 },
    { id: 5, name: 'Focaccia Loaf', price: 7.99, quantity: 0 },
    { id: 6, name: 'Whole Wheat Bread', price: 9.99, quantity: 0 },
  ]);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    pickupDate: '',
    requests: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateQuantity = (id: number, delta: number) => {
    setOrderItems(
      orderItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      )
    );
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.pickupDate) newErrors.pickupDate = 'Pickup date is required';

    const selectedItems = orderItems.filter((item) => item.quantity > 0);
    if (selectedItems.length === 0) {
      newErrors.items = 'Please select at least one item';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setOrderItems(orderItems.map((item) => ({ ...item, quantity: 0 })));
      setFormData({
        name: '',
        email: '',
        phone: '',
        pickupDate: '',
        requests: '',
      });
    }, 3000);
  };

  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const selectedItems = orderItems.filter((item) => item.quantity > 0);

  // Get minimum pickup date (48 hours from now)
  const today = new Date();
  today.setDate(today.getDate() + 2);
  const minDate = today.toISOString().split('T')[0];

  return (
    <div className="page-transition min-h-screen bg-cream-50">
      {/* Header */}
      <section className="bg-sage-50 border-b border-stone-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-semibold text-stone-900 mb-3 flex items-center gap-4 tracking-tight">
            <ShoppingCart className="w-10 h-10 text-emerald-600" />
            Place Your Order
          </h1>
          <p className="text-lg text-stone-600">
            Please allow 48 hours for processing. All orders must be placed 2 days in advance.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-soft p-8">
              {/* Items Selection */}
              <div className="mb-10">
                <h2 className="text-2xl font-semibold text-stone-900 mb-6">
                  Select Items
                </h2>
                {errors.items && (
                  <div className="flex items-center gap-2 text-red-600 mb-4 p-3 bg-red-50 rounded">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.items}</span>
                  </div>
                )}
                <div className="space-y-4">
                  {orderItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-stone-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50/50 transition-all duration-200"
                    >
                      <div>
                        <h3 className="font-medium text-stone-900">{item.name}</h3>
                        <p className="text-emerald-700 font-semibold">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-10 h-10 flex items-center justify-center border border-stone-200 rounded-lg hover:bg-stone-100 hover:border-stone-300 transition-all duration-200"
                          disabled={item.quantity === 0}
                        >
                          −
                        </button>
                        <span className="w-12 text-center font-semibold text-stone-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-10 h-10 flex items-center justify-center border border-stone-200 rounded-lg hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="mb-10">
                <h2 className="text-2xl font-semibold text-stone-900 mb-6">
                  Your Information
                </h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-stone-700 font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 ${
                        errors.name ? 'border-red-500' : 'border-stone-200'
                      }`}
                      placeholder="Jane Smith"
                    />
                    {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-stone-700 font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 ${
                          errors.email ? 'border-red-500' : 'border-stone-200'
                        }`}
                        placeholder="jane@example.com"
                      />
                      {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-stone-700 font-medium mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 ${
                          errors.phone ? 'border-red-500' : 'border-stone-200'
                        }`}
                        placeholder="(555) 123-4567"
                      />
                      {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-2">
                      Preferred Pickup Date * (minimum 48 hours from now)
                    </label>
                    <input
                      type="date"
                      name="pickupDate"
                      value={formData.pickupDate}
                      onChange={handleInputChange}
                      min={minDate}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 ${
                        errors.pickupDate ? 'border-red-500' : 'border-stone-200'
                      }`}
                    />
                    {errors.pickupDate && (
                      <p className="text-red-600 text-sm mt-1">{errors.pickupDate}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-2">
                      Special Requests
                    </label>
                    <textarea
                      name="requests"
                      value={formData.requests}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 resize-none"
                      placeholder="Any dietary restrictions, allergies, or special instructions..."
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitted}
                className={`w-full btn-primary text-lg py-4 flex items-center justify-center gap-2 ${
                  submitted ? 'bg-green-600 hover:bg-green-700' : ''
                }`}
              >
                {submitted ? (
                  <>
                    <Check className="w-5 h-5" />
                    Order Requested!
                  </>
                ) : (
                  'Request Order'
                )}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-24 max-h-fit">
              <h2 className="text-2xl font-semibold text-stone-900 mb-6">
                Order Summary
              </h2>

              {selectedItems.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                  <p className="text-stone-500">No items selected yet</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {selectedItems.map((item) => (
                      <div key={item.id} className="border-b border-stone-200 pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-stone-900">{item.name}</span>
                          <span className="text-sm text-stone-500">x{item.quantity}</span>
                        </div>
                        <div className="flex justify-between text-stone-700">
                          <span className="text-sm">${item.price.toFixed(2)} each</span>
                          <span className="font-semibold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-stone-300 pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-stone-700">Subtotal</span>
                      <span className="text-stone-900">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-stone-600 text-sm mb-4">
                      <span>Tax (estimated)</span>
                      <span>${(total * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-2xl font-bold text-stone-900">
                      <span>Total</span>
                      <span className="text-emerald-700">${(total * 1.08).toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}

              <div className="mt-6 pt-6 border-t border-stone-200">
                <p className="text-xs text-stone-600 text-center">
                  This is a mock ordering interface. No payment is required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
