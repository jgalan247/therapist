// SumUp Payment Integration
// Documentation: https://developer.sumup.com/docs/

export interface SumUpCheckout {
  checkout_reference: string;
  amount: number;
  currency: string;
  description: string;
  return_url?: string;
  merchant_code: string;
}

export interface SumUpPaymentResponse {
  id: string;
  status: 'PENDING' | 'PAID' | 'FAILED';
  amount: number;
  currency: string;
  checkout_reference: string;
}

export class SumUpService {
  private apiKey: string;
  private merchantCode: string;
  private baseUrl = 'https://api.sumup.com/v0.1';

  constructor() {
    this.apiKey = process.env.SUMUP_API_KEY || '';
    this.merchantCode = process.env.SUMUP_MERCHANT_CODE || '';
  }

  async createCheckout(params: {
    amount: number;
    currency: string;
    description: string;
    reference: string;
    returnUrl?: string;
  }): Promise<{ checkoutId: string; checkoutUrl: string } | null> {
    try {
      // If SumUp is not configured, return mock data for development
      if (!this.apiKey || !this.merchantCode) {
        console.warn('SumUp not configured. Using mock payment.');
        return {
          checkoutId: `mock_${Date.now()}`,
          checkoutUrl: `${params.returnUrl}?status=success&checkout_id=mock_${Date.now()}`,
        };
      }

      const response = await fetch(`${this.baseUrl}/checkouts`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          checkout_reference: params.reference,
          amount: params.amount,
          currency: params.currency,
          description: params.description,
          return_url: params.returnUrl,
          merchant_code: this.merchantCode,
        }),
      });

      if (!response.ok) {
        console.error('SumUp checkout creation failed:', await response.text());
        return null;
      }

      const data = await response.json();
      return {
        checkoutId: data.id,
        checkoutUrl: data.checkout_url,
      };
    } catch (error) {
      console.error('SumUp error:', error);
      return null;
    }
  }

  async getCheckoutStatus(checkoutId: string): Promise<SumUpPaymentResponse | null> {
    try {
      // Mock for development
      if (!this.apiKey || checkoutId.startsWith('mock_')) {
        return {
          id: checkoutId,
          status: 'PAID',
          amount: 0,
          currency: 'EUR',
          checkout_reference: '',
        };
      }

      const response = await fetch(`${this.baseUrl}/checkouts/${checkoutId}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('SumUp error:', error);
      return null;
    }
  }
}

export const sumup = new SumUpService();
