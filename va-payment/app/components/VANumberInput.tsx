'use client';

import { ArrowLeft } from "lucide-react";
import { useState } from "react";

interface VANumberInputProps {
  onNext: (vaNumber: string) => void;
}

export default function VANumberInput({ onNext }: VANumberInputProps) {
  const [vaNumber, setVaNumber] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (vaNumber) {
      onNext(vaNumber);
    }
  };

  return (
    <div className="h-screen max-h-screen bg-white flex flex-col overflow-hidden">
      <div className="px-6 py-4 flex items-center gap-4 border-b border-gray-100">
        <button className="text-gray-700 mt-3" aria-label="Kembali">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold text-gray-900 mt-3">Virtual Account baru</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col px-6 py-6 overflow-hidden">
        <div className="flex-1">
          <input
            type="text"
            id="vaNumber"
            name="vaNumber"
            value={vaNumber}
            onChange={(e) => setVaNumber(e.target.value)}
            placeholder="Nomor Virtual Account"
            className="w-full px-4 py-3.5 bg-white border-1 border-gray-300 rounded-md text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-teal-400 focus:border-teal-400"
            required
          />
        </div>

        <div className="pb-2">
          <button
            type="submit"
            disabled={!vaNumber}
            className={`w-full font-semibold py-4 rounded-full transition-colors ${
              vaNumber
                ? 'bg-[#71DBD3] hover:bg-[#5fc9c1] text-gray-900'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            Lanjut
          </button>
        </div>
      </form>
    </div>
  );
}
