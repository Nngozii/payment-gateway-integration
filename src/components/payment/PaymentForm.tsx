import { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaymentMethodTabs } from './PaymentMethodTabs';
import { CardForm } from './CardForm';
import { BankTransferForm } from './BankTransferForm';
import { MobileMoneyForm } from './MobileMoneyForm';
import { AmountInput } from './AmountInput';
import { OrderSummary } from './OrderSummary';
import { PaymentStatus } from './PaymentStatus';
import { usePayment } from '@/hooks/usePayment';
import type { PaymentMethod, CardDetails, BankDetails, MobileMoneyDetails, PaymentData, UsePaymentHandlers } from '@/types/payment';

interface PaymentFormProps {
  defaultAmount?: number;
  defaultCurrency?: string;
  itemDescription?: string;
  handlers?: UsePaymentHandlers;
}

export function PaymentForm({ 
  defaultAmount = 0, 
  defaultCurrency = 'NGN',
  itemDescription = 'Payment',
  handlers = {}
}: PaymentFormProps) {
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [amount, setAmount] = useState(defaultAmount);
  const [currency, setCurrency] = useState(defaultCurrency);
  const [email, setEmail] = useState('');
  
  const [cardDetails, setCardDetails] = useState<CardDetails>({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
  });
  
  const [bankDetails, setBankDetails] = useState<BankDetails>({
    bankCode: '',
    accountNumber: '',
  });
  
  const [mobileDetails, setMobileDetails] = useState<MobileMoneyDetails>({
    provider: '',
    phoneNumber: '',
  });

  const { status, isProcessing, error, reference, processPayment, resetPayment } = usePayment(handlers);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const paymentData: PaymentData = {
      amount,
      currency,
      email,
      method,
      cardDetails: method === 'card' ? cardDetails : undefined,
      bankDetails: method === 'bank' ? bankDetails : undefined,
      mobileDetails: method === 'mobile' ? mobileDetails : undefined,
    };

    await processPayment(paymentData);
  };

  const isFormValid = () => {
    if (!amount || amount <= 0 || !email) return false;
    
    if (method === 'card') {
      return cardDetails.number.replace(/\s/g, '').length >= 16 &&
             cardDetails.expiry.length >= 5 &&
             cardDetails.cvv.length >= 3 &&
             cardDetails.name.length > 0;
    }
    
    if (method === 'bank') {
      return bankDetails.bankCode && bankDetails.accountNumber.length >= 10;
    }
    
    if (method === 'mobile') {
      return mobileDetails.provider && mobileDetails.phoneNumber.length >= 10;
    }
    
    return false;
  };

  // Show status screen when not idle
  if (status !== 'idle') {
    return (
      <PaymentStatus
        status={status}
        reference={reference}
        error={error}
        amount={amount}
        currency={currency}
        onRetry={() => handleSubmit(new Event('submit') as unknown as React.FormEvent)}
        onNewPayment={resetPayment}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Amount Input */}
      <AmountInput
        amount={amount}
        currency={currency}
        onAmountChange={setAmount}
        onCurrencyChange={setCurrency}
        disabled={isProcessing}
      />

      {/* Email */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Email Address</label>
        <div className="relative">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isProcessing}
            required
            className="payment-input pl-12"
            aria-label="Email address"
          />
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="space-y-4">
        <label className="text-sm font-medium text-foreground">Payment Method</label>
        <PaymentMethodTabs activeMethod={method} onMethodChange={setMethod} />
      </div>

      {/* Payment Method Forms */}
      <div className="min-h-[200px]">
        {method === 'card' && (
          <CardForm 
            value={cardDetails} 
            onChange={setCardDetails} 
            disabled={isProcessing}
          />
        )}
        {method === 'bank' && (
          <BankTransferForm 
            value={bankDetails} 
            onChange={setBankDetails} 
            disabled={isProcessing}
          />
        )}
        {method === 'mobile' && (
          <MobileMoneyForm 
            value={mobileDetails} 
            onChange={setMobileDetails} 
            disabled={isProcessing}
          />
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="payment"
        size="xl"
        disabled={!isFormValid() || isProcessing}
        className="w-full"
      >
        {isProcessing ? (
          <>Processing...</>
        ) : (
          <>
            Pay Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </>
        )}
      </Button>

      {/* Security Notice */}
      <p className="text-xs text-center text-muted-foreground">
        Your payment information is encrypted and secure. By proceeding, you agree to our terms of service.
      </p>
    </form>
  );
}
