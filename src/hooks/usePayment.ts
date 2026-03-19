import { useState, useCallback } from 'react';
import type { PaymentData, PaymentStatus, UsePaymentHandlers } from '@/types/payment';

interface UsePaymentReturn {
  status: PaymentStatus;
  isProcessing: boolean;
  error: string | null;
  reference: string | null;
  processPayment: (data: PaymentData) => Promise<void>;
  resetPayment: () => void;
}

/**
 * Custom hook for handling payment processing
 * 
 * This hook provides the structure for integrating with payment gateways.
 * Implement the handlers to connect to your backend.
 * 
 * @example
 * ```tsx
 * const { processPayment, status, isProcessing } = usePayment({
 *   onInitialize: async (data) => {
 *     // Call your backend to initialize payment
 *     const response = await fetch('/api/payments/initialize', {
 *       method: 'POST',
 *       body: JSON.stringify(data)
 *     });
 *     return response.json();
 *   },
 *   onVerify: async (reference) => {
 *     // Verify payment status from your backend
 *     const response = await fetch(`/api/payments/verify/${reference}`);
 *     return response.json();
 *   },
 *   onSuccess: (data) => {
 *     console.log('Payment successful:', data);
 *   },
 *   onFailure: (error) => {
 *     console.error('Payment failed:', error);
 *   }
 * });
 * ```
 */
export function usePayment(handlers: UsePaymentHandlers = {}): UsePaymentReturn {
  const [status, setStatus] = useState<PaymentStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const processPayment = useCallback(async (data: PaymentData) => {
    setStatus('processing');
    setError(null);

    try {
      // Step 1: Initialize payment (call your backend)
      let paymentRef = data.reference || `PAY_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      if (handlers.onInitialize) {
        const initResult = await handlers.onInitialize(data);
        paymentRef = initResult.reference;
      }
      
      setReference(paymentRef);

      // Step 2: Simulate payment processing
      // In production, this is where you'd:
      // - Open payment gateway modal/redirect
      // - Wait for callback/webhook
      // - Verify payment status
      
      // Simulating async payment for demo
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Step 3: Verify payment (if handler provided)
      if (handlers.onVerify) {
        const verifyResult = await handlers.onVerify(paymentRef);
        
        if (verifyResult.status === 'success') {
          setStatus('success');
          handlers.onSuccess?.({ reference: paymentRef, amount: data.amount });
        } else {
          setStatus('failed');
          setError(verifyResult.message || 'Payment verification failed');
          handlers.onFailure?.({ code: 'VERIFICATION_FAILED', message: verifyResult.message || 'Verification failed' });
        }
      } else {
        // Demo mode - simulate success
        setStatus('success');
        handlers.onSuccess?.({ reference: paymentRef, amount: data.amount });
      }
    } catch (err) {
      setStatus('failed');
      const errorMessage = err instanceof Error ? err.message : 'Payment processing failed';
      setError(errorMessage);
      handlers.onFailure?.({ code: 'PROCESSING_ERROR', message: errorMessage });
    }
  }, [handlers]);

  const resetPayment = useCallback(() => {
    setStatus('idle');
    setError(null);
    setReference(null);
  }, []);

  return {
    status,
    isProcessing: status === 'processing',
    error,
    reference,
    processPayment,
    resetPayment,
  };
}
