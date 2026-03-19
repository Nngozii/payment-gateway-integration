import { useState } from 'react';

interface AmountInputProps {
  amount: number;
  currency: string;
  onAmountChange: (amount: number) => void;
  onCurrencyChange: (currency: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
}

const currencies = [
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'GHS', symbol: '₵', name: 'Ghanaian Cedi' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
];

export function AmountInput({ 
  amount, 
  currency, 
  onAmountChange, 
  onCurrencyChange, 
  disabled,
  readOnly 
}: AmountInputProps) {
  const [focused, setFocused] = useState(false);
  
  const currentCurrency = currencies.find(c => c.code === currency) || currencies[0];

  const formatAmount = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(rawValue) || 0;
    onAmountChange(parsed);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">Amount</label>
      <div 
        className={`
          flex items-center gap-2 rounded-xl border-2 bg-background p-1 transition-all duration-200
          ${focused ? 'border-accent ring-2 ring-accent/20' : 'border-border'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {/* Currency Selector */}
        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
          disabled={disabled}
          className="
            h-12 px-3 bg-secondary rounded-lg border-0 font-semibold text-sm
            cursor-pointer focus:outline-none focus:ring-0
            appearance-none
          "
          aria-label="Select currency"
        >
          {currencies.map((curr) => (
            <option key={curr.code} value={curr.code}>
              {curr.symbol} {curr.code}
            </option>
          ))}
        </select>

        {/* Amount Input */}
        <input
          type="text"
          inputMode="decimal"
          value={readOnly ? formatAmount(amount) : amount || ''}
          onChange={handleAmountChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          readOnly={readOnly}
          placeholder="0.00"
          className="
            flex-1 h-12 px-4 bg-transparent border-0 text-2xl font-display font-bold
            focus:outline-none focus:ring-0
            placeholder:text-muted-foreground/50
          "
          aria-label="Payment amount"
        />
      </div>
    </div>
  );
}
