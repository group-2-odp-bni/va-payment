import { useState, useEffect } from 'react';

export interface InquiryData {
  id: string;
  vaNumber: string;
  accountName: string;
  amount: number;
  status: string;
  provider: string;
  expiresAt: string;
  transactionId: string;
  transactionRef: string;
  paidAmount: number | null;
  paidAt: string | null;
  createdAt: string;
}

interface InquirySuccessResponse {
  success: true;
  data: InquiryData;
}

interface InquiryErrorResponse {
  success: false;
  message?: string;
}

type InquiryApiResponse = InquirySuccessResponse | InquiryErrorResponse;

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://va-payment-service-iz34wyc75a-et.a.run.app';

export const useInquiry = (vaNumber: string | null) => {
  const [data, setData] = useState<InquiryData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!vaNumber) {
      setData(null);
      setError(null);
      return;
    }

    const fetchInquiry = async () => {
      setLoading(true);
      setError(null);
      setData(null);

      try {
        const response = await fetch(`${apiUrl}/inquiry?va_number=${vaNumber}`);

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || 'Failed to fetch VA details');
        }

        const result: InquiryApiResponse = await response.json();

        if (result.success) {
          setData(result.data);
        } else {
          setError(result.message || 'VA not found');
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

    fetchInquiry();
  }, [vaNumber]);

  return { data, error, loading };
};
