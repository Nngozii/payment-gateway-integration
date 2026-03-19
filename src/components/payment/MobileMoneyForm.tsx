import { Smartphone } from 'lucide-react';
import type { MobileMoneyDetails } from '@/types/payment';

interface MobileMoneyFormProps {
  value: MobileMoneyDetails;
  onChange: (details: MobileMoneyDetails) => void;
  disabled?: boolean;
}

const providers = [
  { code: 'mtn', name: 'MTN Mobile Money', color: '#FFCC00' },
  { code: 'airtel', name: 'Airtel Money', color: '#FF0000' },
  { code: 'glo', name: 'Glo Mobile Money', color: '#00A651' },
  { code: '9mobile', name: '9mobile Money', color: '#006E51' },
  { code: 'mpesa', name: 'M-Pesa', color: '#00A650' },
];

export function MobileMoneyForm({ value, onChange, disabled }: MobileMoneyFormProps) {
  const handleChange = (field: keyof MobileMoneyDetails, rawValue: string) => {
    let formattedValue = rawValue;
    
    if (field === 'phoneNumber') {
      formattedValue = rawValue.replace(/\D/g, '').slice(0, 11);
    }
    
    onChange({ ...value, [field]: formattedValue });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Provider Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Mobile Money Provider</label>
        <div className="grid grid-cols-2 gap-2">
          {providers.slice(0, 4).map((provider) => (
            <button
              key={provider.code}
              type="button"
              onClick={() => handleChange('provider', provider.code)}
              disabled={disabled}
              className={`
                flex items-center gap-2 p-3 rounded-lg border-2 transition-all duration-200
                ${value.provider === provider.code 
                  ? 'border-accent bg-accent/10' 
                  : 'border-border hover:border-accent/50 bg-background'
                }
              `}
            >
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: provider.color }}
              />
              <span className="text-sm font-medium truncate">{provider.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Phone Number */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Phone Number</label>
        <div className="relative">
          <input
            type="tel"
            inputMode="tel"
            placeholder="08012345678"
            value={value.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            disabled={disabled}
            className="payment-input pl-12"
            aria-label="Phone number"
          />
          <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        </div>
      </div>

      {/* Info Banner */}
      <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
        <p className="text-sm text-muted-foreground">
          You'll receive a prompt on your phone to authorize this payment. Please ensure your mobile money wallet is funded.
        </p>
      </div>
    </div>
  );
}
