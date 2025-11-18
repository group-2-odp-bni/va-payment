import { useState } from 'react';

interface PaymentRequest {
  va_number: string;
  amount: number;
}

export interface PaymentData {
  reference_id: string;
  va_number: string;
  amount: number;
  timestamp: string;
  account_name: string;
}

interface PaymentSuccessResponse {
  success: true;
  data: PaymentData;
}

interface PaymentErrorResponse {
  success: false;
  message: string;
}

type PaymentApiResponse = PaymentSuccessResponse | PaymentErrorResponse;


const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://va-payment-service-iz34wyc75a-et.a.run.app';

export const usePayment = () => {
  const [data, setData] = useState<PaymentData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const executePayment = async (paymentRequest: PaymentRequest) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch(`${apiUrl}/pay`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentRequest),
      });

      const result: PaymentApiResponse = await response.json();

      if (result.success) {
        setData(result.data);
      } else {
        setError(result.message || 'Payment failed');
      }
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
  };


  return { data, error, loading, executePayment, reset };
};