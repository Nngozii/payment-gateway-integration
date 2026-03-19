import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PaymentStatus as Status } from '@/types/payment';

interface PaymentStatusProps {
  status: Status;
  reference?: string | null;
  error?: string | null;
  amount?: number;
  currency?: string;
  onRetry?: () => void;
  onNewPayment?: () => void;
}

const currencySymbols: Record<string, string> = {
  NGN: '₦',
  USD: '$',
  GHS: '₵',
  KES: 'KSh',
  ZAR: 'R',
};

export function PaymentStatus({ 
  status, 
  reference, 
  error,
  amount,
  currency = 'NGN',
  onRetry, 
  onNewPayment 
}: PaymentStatusProps) {
  const symbol = currencySymbols[currency] || currency;
  
  const formatAmount = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  if (status === 'processing') {
    return (
      <div className="payment-card text-center py-12 animate-fade-in">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-6">
          <Loader2 className="w-10 h-10 text-accent animate-spin" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-2">Processing Payment</h3>
        <p className="text-muted-foreground">
          Please wait while we process your payment...
        </p>
        <p className="text-sm text-muted-foreground mt-4">
          Do not close this window
        </p>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="payment-card text-center py-12 animate-slide-up">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10 mb-6">
          <CheckCircle2 className="w-10 h-10 text-success" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-2 text-success">Payment Successful!</h3>
        {amount && (
          <p className="text-2xl font-display font-bold mb-2">
            {symbol}{formatAmount(amount)}
          </p>
        )}
        <p className="text-muted-foreground mb-6">
          Your payment has been processed successfully.
        </p>
        {reference && (
          <div className="inline-block px-4 py-2 rounded-lg bg-secondary mb-6">
            <p className="text-xs text-muted-foreground mb-1">Reference</p>
            <p className="font-mono text-sm font-medium">{reference}</p>
          </div>
        )}
        {onNewPayment && (
          <Button variant="payment" onClick={onNewPayment} className="w-full max-w-xs">
            Make Another Payment
          </Button>
        )}
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="payment-card text-center py-12 animate-slide-up">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-destructive/10 mb-6">
          <XCircle className="w-10 h-10 text-destructive" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-2 text-destructive">Payment Failed</h3>
        <p className="text-muted-foreground mb-6">
          {error || 'We couldn\'t process your payment. Please try again.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {onRetry && (
            <Button variant="payment" onClick={onRetry}>
              Try Again
            </Button>
          )}
          {onNewPayment && (
            <Button variant="outline" onClick={onNewPayment}>
              Start Over
            </Button>
          )}
        </div>
      </div>
    );
  }

  return null;
}
