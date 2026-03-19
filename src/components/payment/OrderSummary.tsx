import { Shield, Clock, CheckCircle2 } from 'lucide-react';

interface OrderSummaryProps {
  amount: number;
  currency: string;
  email: string;
  itemDescription?: string;
}

const currencySymbols: Record<string, string> = {
  NGN: '₦',
  USD: '$',
  GHS: '₵',
  KES: 'KSh',
  ZAR: 'R',
};

export function OrderSummary({ amount, currency, email, itemDescription = 'Payment' }: OrderSummaryProps) {
  const symbol = currencySymbols[currency] || currency;
  
  const formatAmount = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  // Simulated fee (you can adjust based on gateway)
  const processingFee = amount * 0.015; // 1.5%
  const total = amount + processingFee;

  return (
    <div className="payment-card space-y-6">
      <h3 className="text-lg font-display font-semibold text-foreground">Order Summary</h3>

      {/* Item Details */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">{itemDescription}</span>
          <span className="font-medium">{symbol}{formatAmount(amount)}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground">Processing Fee</span>
          <span className="text-muted-foreground">{symbol}{formatAmount(processingFee)}</span>
        </div>
        <div className="border-t border-border pt-3">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-display font-bold text-foreground">
              {symbol}{formatAmount(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Email */}
      {email && (
        <div className="p-3 rounded-lg bg-secondary">
          <p className="text-xs text-muted-foreground mb-1">Receipt will be sent to</p>
          <p className="text-sm font-medium truncate">{email}</p>
        </div>
      )}

      {/* Trust Badges */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="w-4 h-4 text-accent" />
          <span>256-bit SSL encrypted</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4 text-accent" />
          <span>Instant confirmation</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CheckCircle2 className="w-4 h-4 text-accent" />
          <span>Secure payment processing</span>
        </div>
      </div>
    </div>
  );
}
