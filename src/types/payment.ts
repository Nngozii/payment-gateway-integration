export type PaymentMethod = 'card' | 'bank' | 'mobile';

export type PaymentStatus = 'idle' | 'processing' | 'success' | 'failed';

export interface CardDetails {
  number: string;
  expiry: string;
  cvv: string;
  name: string;
}

export interface BankDetails {
  bankCode: string;
  accountNumber: string;
}

export interface MobileMoneyDetails {
  provider: string;
  phoneNumber: string;
}

export interface PaymentData {
  amount: number;
  currency: string;
  email: string;
  method: PaymentMethod;
  cardDetails?: CardDetails;
  bankDetails?: BankDetails;
  mobileDetails?: MobileMoneyDetails;
  reference?: string;
  metadata?: Record<string, unknown>;
}

export interface PaymentConfig {
  publicKey: string;
  gateway: 'flutterwave' | 'paystack' | 'monnify';
  environment: 'test' | 'live';
}

// Hook types for backend integration
export interface UsePaymentHandlers {
  onInitialize?: (data: PaymentData) => Promise<{ reference: string }>;
  onVerify?: (reference: string) => Promise<{ status: PaymentStatus; message?: string }>;
  onSuccess?: (data: { reference: string; amount: number }) => void;
  onFailure?: (error: { code: string; message: string }) => void;
  onClose?: () => void;
}
