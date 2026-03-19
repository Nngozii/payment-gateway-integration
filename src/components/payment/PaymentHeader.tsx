import { Shield, CreditCard } from 'lucide-react';

interface PaymentHeaderProps {
  merchantName?: string;
  merchantLogo?: string;
}

export function PaymentHeader({ merchantName = 'Secure Checkout', merchantLogo }: PaymentHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        {merchantLogo ? (
          <img 
            src={merchantLogo} 
            alt={merchantName} 
            className="h-10 w-10 rounded-lg object-cover"
          />
        ) : (
          <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-primary-foreground" />
          </div>
        )}
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">{merchantName}</h1>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Shield className="w-3 h-3 text-accent" />
            <span>Secure Payment</span>
          </div>
        </div>
      </div>
      
      <div className="payment-badge">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span>Live</span>
      </div>
    </div>
  );
}
