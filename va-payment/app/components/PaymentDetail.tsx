'use client';

import { ArrowLeft, Eye, ChevronRight, Loader2 } from "lucide-react";
import { useInquiry } from "../hooks/useInquiry";

interface PaymentDetailProps {
  vaNumber: string;
  onBack: () => void;
  onNext: (amount: number, inquiryData: any) => void;
}

export default function PaymentDetail({ vaNumber, onBack, onNext }: PaymentDetailProps) {
  const { data: inquiryData, loading, error } = useInquiry(vaNumber);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inquiryData && inquiryData.status === 'ACTIVE') {
      onNext(inquiryData.amount, inquiryData);
    }
  };

  const formatAmount = (value: number) => {
    return new Intl.NumberFormat('id-ID').format(value || 0);
  };

  const getInitials = (name: string) => {
    if (!name) return "";
    const parts = name.split(' ');
    if (parts.length === 0) return "";
    return parts[0][0] + (parts.length > 1 && parts[1] ? parts[1][0] : '');
  };

  const formatExpiry = (expiresAt: string) => {
    const expiry = new Date(expiresAt);
    const now = new Date();
    const diff = expiry.getTime() - now.getTime();

    if (diff <= 0) return 'Expired';

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m`;
  };


  const sourceAccount = "TAPLUS DIGITAL";
  const sourceBalance = "2304000000";

  const isValidPayment = () => {
    if (!inquiryData) return false;
    if (inquiryData.status !== 'ACTIVE') return false;
    if (inquiryData.amount > parseInt(sourceBalance)) return false;
    return true;
  };

  return (
    <div className="h-screen max-h-screen w-screen max-w-full bg-white flex flex-col overflow-hidden">
      <div className="px-6 py-4 flex items-center gap-4 border-b border-gray-100">
        <button onClick={onBack} className="text-gray-700 mt-3" aria-label="Kembali">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold text-gray-900 mt-3">Virtual Account</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-x-hidden overflow-y-hidden">
        <div className="flex-1 px-6 py-6 overflow-y-auto overflow-x-hidden">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-xl font-semibold text-teal-500">
                {getInitials(inquiryData?.accountName || '')}
              </span>
            </div>
            <div>
              <h2 className="font-bold text-lg text-gray-900">{inquiryData?.accountName || '...'}</h2>
              <p className="text-sm text-gray-600">{vaNumber}</p>
            </div>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="animate-spin text-teal-500" size={32} />
              <span className="ml-3 text-gray-600">Memuat detail VA...</span>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-6">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {inquiryData && (
            <>
              {inquiryData.status !== 'ACTIVE' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 mb-6">
                  <p className="text-yellow-700 text-sm font-medium">
                    VA Status: {inquiryData.status}
                  </p>
                  <p className="text-yellow-600 text-xs mt-1">
                    Virtual Account tidak dapat digunakan
                  </p>
                </div>
              )}

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-2">Nominal</label>
                <div className="bg-gray-50 border border-gray-200 rounded-md px-4 py-4">
                  <div className="flex items-baseline">
                    <span className="text-3xl font-bold text-gray-900 mr-2">Rp</span>
                    <span className="bg-transparent text-3xl font-bold text-gray-900 flex-1">
                      {formatAmount(inquiryData.amount)}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Nominal ditentukan oleh merchant
                </p>
              </div>

              <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-900">Berlaku hingga</p>
                    <p className="text-xs text-blue-600 mt-1">{formatExpiry(inquiryData.expiresAt)}</p>
                  </div>
                  <div className="text-blue-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-900">Sumber dana</label>
                  <Eye size={20} className="text-gray-400" />
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{sourceAccount}</p>
                    <p className="text-sm text-gray-600">Rp{formatAmount(parseInt(sourceBalance))}</p>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </div>

              {inquiryData.amount > parseInt(sourceBalance) && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-6">
                  <p className="text-red-600 text-sm">Saldo tidak mencukupi untuk melakukan pembayaran ini</p>
                </div>
              )}

              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">
                  Detail transaksi
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Nominal</span>
                    <span className="font-semibold text-gray-900">
                      Rp{formatAmount(inquiryData.amount)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Biaya admin</span>
                    <span className="font-semibold text-gray-900">Rp0</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                    <span className="text-gray-900 font-semibold">Total</span>
                    <span className="font-bold text-gray-900">
                      Rp{formatAmount(inquiryData.amount)}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-6 border-t border-gray-100">
          <div className="pb-2">
            <button
              type="submit"
              disabled={!isValidPayment() || loading}
              className={`w-full font-semibold py-4 rounded-full transition-colors ${
                isValidPayment() && !loading
                  ? 'bg-teal-400 hover:bg-teal-500 text-gray-900'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {loading ? 'Memuat...' : 'Lanjut'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
