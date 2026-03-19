import { useState } from 'react';
import { CreditCard, Lock } from 'lucide-react';
import type { CardDetails } from '@/types/payment';

interface CardFormProps {
  value: CardDetails;
  onChange: (details: CardDetails) => void;
  disabled?: boolean;
}

export function CardForm({ value, onChange, disabled }: CardFormProps) {
  const [focused, setFocused] = useState<string | null>(null);

  const formatCardNumber = (input: string) => {
    const digits = input.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (input: string) => {
    const digits = input.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleChange = (field: keyof CardDetails, rawValue: string) => {
    let formattedValue = rawValue;
    
    if (field === 'number') {
      formattedValue = formatCardNumber(rawValue);
    } else if (field === 'expiry') {
      formattedValue = formatExpiry(rawValue);
    } else if (field === 'cvv') {
      formattedValue = rawValue.replace(/\D/g, '').slice(0, 4);
    }
    
    onChange({ ...value, [field]: formattedValue });
  };

  const getCardType = (number: string) => {
    const cleaned = number.replace(/\s/g, '');
    if (cleaned.startsWith('4')) return 'visa';
    if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return 'mastercard';
    if (cleaned.startsWith('506') || cleaned.startsWith('650')) return 'verve';
    return null;
  };

  const cardType = getCardType(value.number);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Card Number */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Card Number</label>
        <div className="relative">
          <input
            type="text"
            inputMode="numeric"
            placeholder="1234 5678 9012 3456"
            value={value.number}
            onChange={(e) => handleChange('number', e.target.value)}
            onFocus={() => setFocused('number')}
            onBlur={() => setFocused(null)}
            disabled={disabled}
            className="payment-input pl-12 pr-16"
            aria-label="Card number"
          />
          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          {cardType && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase text-muted-foreground">
              {cardType}
            </span>
          )}
        </div>
      </div>

      {/* Cardholder Name */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Cardholder Name</label>
        <input
          type="text"
          placeholder="John Doe"
          value={value.name}
          onChange={(e) => handleChange('name', e.target.value)}
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused(null)}
          disabled={disabled}
          className="payment-input"
          aria-label="Cardholder name"
        />
      </div>

      {/* Expiry & CVV */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Expiry Date</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="MM/YY"
            value={value.expiry}
            onChange={(e) => handleChange('expiry', e.target.value)}
            onFocus={() => setFocused('expiry')}
            onBlur={() => setFocused(null)}
            disabled={disabled}
            className="payment-input"
            aria-label="Expiry date"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">CVV</label>
          <div className="relative">
            <input
              type="password"
              inputMode="numeric"
              placeholder="•••"
              value={value.cvv}
              onChange={(e) => handleChange('cvv', e.target.value)}
              onFocus={() => setFocused('cvv')}
              onBlur={() => setFocused(null)}
              disabled={disabled}
              className="payment-input pr-10"
              aria-label="CVV"
            />
            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
