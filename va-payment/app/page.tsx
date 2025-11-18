'use client';

import {useState} from 'react';
import VANumberInput from './components/VANumberInput';
import PaymentDetail from './components/PaymentDetail';
import PaymentConfirmation from './components/PaymentConfirmation';
import PaymentSuccess from './components/PaymentSuccess';
import {usePayment} from "./hooks/usePayment";
import {InquiryData} from "./hooks/useInquiry";

type FormStep = 'va-input' | 'payment-detail' | 'confirmation';

interface PaymentInput {
    vaNumber: string;
    amount: number;
}

export default function Home() {
    const [formStep, setFormStep] = useState<FormStep>('va-input');
    const [paymentInput, setPaymentInput] = useState<PaymentInput>({
        vaNumber: '',
        amount: 0,
    });
    const [inquiryData, setInquiryData] = useState<InquiryData | null>(null);

    const { data, loading, error, executePayment, reset } = usePayment();

    // TODO: Handle error state

    const handleVANumberInput = (vaNumber: string) => {
        setPaymentInput({ ...paymentInput, vaNumber });
        setFormStep('payment-detail');
    };

    const handleAmountInput = (amount: number, inquiry: InquiryData) => {
        setPaymentInput({ ...paymentInput, amount });
        setInquiryData(inquiry);
        setFormStep('confirmation');
    };

    const handleBackToVAInput = () => {
        setFormStep('va-input');
    };

    const handleBackToPaymentDetail = () => {
        setFormStep('payment-detail');
    };

    const handleConfirmPayment = async () => {
        await executePayment({
            va_number: paymentInput.vaNumber,
            amount: paymentInput.amount,
        });
    };

    const handleBackToHome = () => {
        reset();
        setFormStep('va-input');
        setPaymentInput({ vaNumber: '', amount: 0 });
        setInquiryData(null);
    };

    const formatTimestamp = (isoTimestamp: string) => {
        const date = new Date(isoTimestamp);
        return date.toLocaleString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'Asia/Jakarta',
        }).replace(/\./g, ':') + ' WIB';
    };

    if (data) {
        return (
            <div className="max-w-md mx-auto">
                <PaymentSuccess
                    vaNumber={data.va_number}
                    amount={data.amount.toString()}
                    timestamp={formatTimestamp(data.timestamp)}
                    referenceId={data.reference_id}
                    onBackToHome={handleBackToHome}
                    accountName={inquiryData?.accountName || data.account_name || ""}/>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto">
            {formStep === 'va-input' && <VANumberInput onNext={handleVANumberInput} />}

            {formStep === 'payment-detail' && (
                <PaymentDetail
                    vaNumber={paymentInput.vaNumber}
                    onBack={handleBackToVAInput}
                    onNext={handleAmountInput}
                />
            )}

            {formStep === 'confirmation' && (
                <PaymentConfirmation
                    vaNumber={paymentInput.vaNumber}
                    amount={paymentInput.amount.toString()}
                    onBack={handleBackToPaymentDetail}
                    onConfirm={handleConfirmPayment}
                    loading={loading}
                    inquiryData={inquiryData}/>
            )}
        </div>
    );
}
