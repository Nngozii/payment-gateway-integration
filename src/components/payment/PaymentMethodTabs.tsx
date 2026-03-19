import { CreditCard, Building2, Smartphone } from 'lucide-react';
import type { PaymentMethod } from '@/types/payment';

interface PaymentMethodTabsProps {
  activeMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
}

const methods: { id: PaymentMethod; label: string; icon: React.ElementType }[] = [
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'bank', label: 'Bank Transfer', icon: Building2 },
  { id: 'mobile', label: 'Mobile Money', icon: Smartphone },
];

export function PaymentMethodTabs({ activeMethod, onMethodChange }: PaymentMethodTabsProps) {
  return (
    <div className="flex gap-2 p-1 bg-secondary rounded-xl">
      {methods.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onMethodChange(id)}
          data-active={activeMethod === id}
          className="payment-method-tab"
          aria-pressed={activeMethod === id}
        >
          <Icon className="w-4 h-4" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
