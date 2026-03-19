import { Building2 } from 'lucide-react';
import type { BankDetails } from '@/types/payment';

interface BankTransferFormProps {
  value: BankDetails;
  onChange: (details: BankDetails) => void;
  disabled?: boolean;
}

const banks = [
  { code: 'access', name: 'Access Bank' },
  { code: 'gtb', name: 'GTBank' },
  { code: 'firstbank', name: 'First Bank' },
  { code: 'uba', name: 'UBA' },
  { code: 'zenith', name: 'Zenith Bank' },
  { code: 'stanbic', name: 'Stanbic IBTC' },
  { code: 'ecobank', name: 'Ecobank' },
  { code: 'fcmb', name: 'FCMB' },
];

export function BankTransferForm({ value, onChange, disabled }: BankTransferFormProps) {
  const handleChange = (field: keyof BankDetails, rawValue: string) => {
    let formattedValue = rawValue;
    
    if (field === 'accountNumber') {
      formattedValue = rawValue.replace(/\D/g, '').slice(0, 10);
    }
    
    onChange({ ...value, [field]: formattedValue });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Bank Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Select Bank</label>
        <div className="relative">
          <select
            value={value.bankCode}
            onChange={(e) => handleChange('bankCode', e.target.value)}
            disabled={disabled}
            className="payment-input appearance-none cursor-pointer"
            aria-label="Select bank"
          >
            <option value="">Choose your bank</option>
            {banks.map((bank) => (
              <option key={bank.code} value={bank.code}>
                {bank.name}
              </option>
            ))}
          </select>
          <Building2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      {/* Account Number */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Account Number</label>
        <input
          type="text"
          inputMode="numeric"
          placeholder="0123456789"
          value={value.accountNumber}
          onChange={(e) => handleChange('accountNumber', e.target.value)}
          disabled={disabled}
          className="payment-input"
          aria-label="Account number"
        />
      </div>

      {/* Info Banner */}
      <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
        <p className="text-sm text-muted-foreground">
          You'll receive a one-time account number to complete the transfer. Account expires after 30 minutes.
        </p>
      </div>
    </div>
  );
}
