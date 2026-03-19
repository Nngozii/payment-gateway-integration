import { useState } from 'react';
import { PaymentForm } from '@/components/payment/PaymentForm';
import { PaymentHeader } from '@/components/payment/PaymentHeader';
import { OrderSummary } from '@/components/payment/OrderSummary';
import type { UsePaymentHandlers } from '@/types/payment';

const Index = () => {
  const [email] = useState('customer@example.com');
  
  /**
   * Payment handlers for backend integration
   * 
   * Implement these handlers to connect to your payment gateway backend:
   * - Flutterwave: https://developer.flutterwave.com/docs
   * - Paystack: https://paystack.com/docs
   * - Monnify: https://docs.monnify.com
   */
  const paymentHandlers: UsePaymentHandlers = {
    /**
     * Initialize payment on your backend
     * This should call your server which then calls the payment gateway API
     * 
     * @example
     * onInitialize: async (data) => {
     *   const response = await fetch('/api/payments/initialize', {
     *     method: 'POST',
     *     headers: { 'Content-Type': 'application/json' },
     *     body: JSON.stringify({
     *       amount: data.amount,
     *       currency: data.currency,
     *       email: data.email,
     *       payment_method: data.method,
     *     }),
     *   });
     *   const result = await response.json();
     *   return { reference: result.reference };
     * }
     */
    onInitialize: async (data) => {
      console.log('🚀 Payment initialized:', data);
      // TODO: Implement your backend call here
      return { reference: `REF_${Date.now()}` };
    },

    /**
     * Verify payment status from your backend
     * This should call your server which verifies with the payment gateway
     * 
     * @example
     * onVerify: async (reference) => {
     *   const response = await fetch(`/api/payments/verify/${reference}`);
     *   const result = await response.json();
     *   return { 
     *     status: result.status === 'success' ? 'success' : 'failed',
     *     message: result.message 
     *   };
     * }
     */
    onVerify: async (reference) => {
      console.log('✓ Payment verification for:', reference);
      // TODO: Implement your backend verification here
      // Simulating success for demo
      return { status: 'success' as const };
    },

    /**
     * Handle successful payment
     */
    onSuccess: (data) => {
      console.log('✅ Payment successful!', data);
      // TODO: Navigate to success page, update UI, etc.
    },

    /**
     * Handle failed payment
     */
    onFailure: (error) => {
      console.error('❌ Payment failed:', error);
      // TODO: Show error notification, log to analytics, etc.
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Payment Gateway
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Secure payments powered by your choice of gateway. Fast, reliable, and protected.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Payment Form */}
          <div className="lg:col-span-3">
            <div className="payment-card">
              <PaymentHeader merchantName="Your Business Name" />
              <PaymentForm 
                defaultAmount={5000}
                defaultCurrency="NGN"
                itemDescription="Product Purchase"
                handlers={paymentHandlers}
              />
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <OrderSummary
              amount={5000}
              currency="NGN"
              email={email}
              itemDescription="Product Purchase"
            />

            {/* Integration Guide Card */}
            <div className="payment-card mt-6">
              <h4 className="font-display font-semibold mb-3">🔌 Backend Integration</h4>
              <p className="text-sm text-muted-foreground mb-4">
                This UI is ready for integration. Check the console for payment events and implement the handlers in your backend.
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Flutterwave</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Paystack</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Monnify</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center">
          <p className="text-xs text-muted-foreground">
            Payments secured with 256-bit SSL encryption
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
