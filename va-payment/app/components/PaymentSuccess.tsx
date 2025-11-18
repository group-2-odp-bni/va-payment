'use client';

interface PaymentSuccessProps {
    vaNumber: string;
    accountName: string;
    amount: string;
    timestamp: string;
    referenceId: string;
    onBackToHome: () => void;
}

export default function PaymentSuccess({
                                           vaNumber,
                                           accountName,
                                           amount,
                                           timestamp,
                                           referenceId,
                                           onBackToHome,
                                       }: PaymentSuccessProps) {
    const formatAmount = (amount: string) => {
        return new Intl.NumberFormat('id-ID').format(parseInt(amount));
    };

    return (
        <div className="h-screen max-h-screen w-screen max-w-full bg-white flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
                <div className="pt-6 pb-6 flex flex-col items-center px-6">
                    <div className="relative mb-1">
                        <div className="relative w-80 h-52">
                            <img
                                src="/images/success-illustration.png"
                                alt="Success Illustration"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>

                    <h1 className="text-xl font-bold text-gray-900 mb-3">Transaksi berhasil!</h1>
                    <p className="text-4xl font-extrabold text-gray-900 mb-3">Rp{formatAmount(amount)}</p>
                    <p className="text-sm text-gray-500 text-center">{timestamp}</p>
                    <p className="text-sm text-gray-500">Ref ID: {referenceId}</p>
                </div>

                <div className="px-6 mb-6">
                    <div className="flex gap-16 justify-center">
                        <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                            <div className="w-16 h-16 bg-orange-400 rounded-2xl flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor"
                                     viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                </svg>
                            </div>
                            <span className="text-sm font-semibold text-gray-900 text-center leading-tight">Bukti<br/>Transaksi</span>
                        </button>

                        <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                            <div className="w-16 h-16 bg-orange-400 rounded-2xl flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor"
                                     viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                                </svg>
                            </div>
                            <span className="text-sm font-semibold text-gray-900 text-center">Bagikan</span>
                        </button>
                    </div>
                </div>

                <div className="px-6 pb-4">
                    <div className="mb-4">
                        <label className="block text-base font-semibold text-gray-900 mb-3">Tujuan</label>
                        <div className="bg-white border border-gray-200 rounded-2xl px-5 py-4">
                            <p className="font-semibold text-gray-900 mb-1 text-base">{accountName}</p>
                            <div className="text-black rounded pt-1 inline-block select-none">
                                {vaNumber}
                            </div>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-base font-semibold text-gray-900 mb-3">Sumber dana</label>
                        <div className="bg-white border border-gray-200 rounded-2xl px-5 py-4">
                            <p className="font-semibold text-gray-900 mb-1 text-base">TEUKU MUNAWAR KHALIL</p>
                            <p className="text-base text-gray-600">TAPLUS DIGITAL • *******345</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-6 py-6 flex-shrink-0">
                <div className="pb-2">
                    <button
                        onClick={onBackToHome}
                        className="w-full bg-teal-400 hover:bg-teal-500 text-gray-900 font-semibold py-4 rounded-full transition-colors"
                    >
                        Kembali ke Beranda
                    </button>
                </div>
            </div>
        </div>
    );
}
