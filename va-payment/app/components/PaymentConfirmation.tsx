'use client';

import {ArrowLeft} from "lucide-react";
import {InquiryData} from "../hooks/useInquiry";

interface PaymentConfirmationProps {
  vaNumber: string;
  amount: string;
  inquiryData: InquiryData | null;
  onBack: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

export default function PaymentConfirmation({
  vaNumber,
  amount,
  inquiryData,
  onBack,
  onConfirm,
  loading = false,
}: PaymentConfirmationProps) {
  const formatAmount = (amount: string) => {
    return new Intl.NumberFormat('id-ID').format(parseInt(amount));
  };

  const formatProvider = (provider: string) => {
    const providerMap: Record<string, string> = {
      'BNI_VA': 'BNI Virtual Account',
      'MANDIRI_VA': 'Mandiri Virtual Account',
      'BCA_VA': 'BCA Virtual Account',
      'BRI_VA': 'BRI Virtual Account',
    };
    return providerMap[provider] || provider.replace('_', ' ');
  };

  const formatExpiryDate = (expiresAt: string) => {
    const date = new Date(expiresAt);
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta'
    }).format(date);
  };

  console.log(inquiryData);

  return (
    <div className="h-screen max-h-screen w-screen max-w-full bg-white flex flex-col overflow-hidden">
      <div className="px-6 py-4 flex items-center gap-4 border-b border-gray-100">
        <button onClick={onBack} className="text-gray-700 mt-3" aria-label="Kembali">
            <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold text-gray-900 mt-3">Konfirmasi transaksi</h1>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto overflow-x-hidden">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-900 mb-2">Tujuan</label>
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4">
            {inquiryData?.accountName && (
              <p className="font-semibold text-gray-900 mb-1">{inquiryData.accountName}</p>
            )}
            <p className="text-sm text-gray-600">{vaNumber}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-900 mb-2">Sumber dana</label>
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4">
            <p className="font-semibold text-gray-900 mb-1">TEUKU MUNAWAR KHALIL</p>
            <p className="text-sm text-gray-600">TAPLUS DIGITAL • *******345</p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">
            Detail transaksi
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Total tagihan</span>
              <span className="font-semibold text-gray-900">Rp{formatAmount(amount)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Biaya admin</span>
              <span className="font-semibold text-gray-900">Rp0</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 px-6 py-4">
        <div className="flex justify-between items-center mb-5 mt-1">
          <span className="text-gray-700 font-medium">Total</span>
          <span className="text-2xl font-bold text-gray-900">Rp{formatAmount(amount)}</span>
        </div>
        <div className="pb-4">
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`w-full font-semibold py-4 rounded-full transition-colors flex items-center justify-center gap-2 ${
              loading
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-teal-400 hover:bg-teal-500 text-gray-900'
            }`}
          >
            {loading && (
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            {loading ? 'Memproses...' : 'Transaksi Sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
}
