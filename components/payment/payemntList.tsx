"use client";

import { usePayment } from "@/app/hooks/usePayment";
import usePaymentStore from "@/store/payment/paymentStore";
import { Payment } from "@/types/payment/payment";


export const PaymentList = () => {
    const { paymentQuery } = usePayment();
    const {selectedPayment, setSelectedPayment } = usePaymentStore();

    const handleDelete = async(e: React.MouseEvent, id:string) => {
        e.stopPropagation();
        if(window.confirm("Are you sure you want to delete this payment?")) {
            try {
                // await deletePaymentApi.mutateAsync(id);
            } catch (error) {
                console.error("Failed to delete payment:", error);
            }
        }
    };

    if (paymentQuery.isLoading) {
        return (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
                <div className="flex items-center justify-center space-x-3">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></div>
                    <span className="text-lg font-medium text-gray-700">Loading payments...</span>
                </div>
            </div>
        );
    }  
    
    if(paymentQuery.isError){
        return(
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-3">
                    <span className="text-3xl">⚠️</span>
                    <div className="flex-1">
                        <strong className="text-red-800 block mb-2">Error: {paymentQuery.error.message || "Failed to load payments."}</strong>
                        <button
                            onClick={()=> paymentQuery.refetch()}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
                        >
                            🔄 Retry
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    if(!paymentQuery.data || paymentQuery.data.length === 0){
        return (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-12 text-center">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No Payments Yet</h3>
                <p className="text-gray-500">Create your first payment to get started!</p>
            </div>
        );
    }

    return(
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6">
            <div className="flex items-center space-x-3 mb-6">
                <span className="text-3xl">💳</span>
                <h2 className="text-2xl font-bold text-gray-800">All Payments</h2>
                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {paymentQuery.data.length}
                </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
                {paymentQuery.data.map((payment:Payment)=>(
                    <div 
                    key={payment.id}
                    onClick={() => setSelectedPayment(payment)}
                    className={`
                            group relative border-2 rounded-xl p-5 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1
                            ${selectedPayment?.id === payment.id 
                                ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg' 
                                : 'border-gray-200 bg-white hover:border-blue-300'}
                        `}
                    >
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <div className="text-xs font-medium text-gray-500 mb-1">Amount</div>
                                <h3 className="text-2xl font-bold text-gray-900">
                                    {payment.currency} {payment.amount.toFixed(2)}
                                </h3>
                            </div>
                            <span
                            className={`
                                px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wide
                                ${payment.status === 'completed' ? 'bg-green-100 text-green-700 border border-green-300' : ''}
                                ${payment.status === 'pending' ? 'bg-yellow-100 text-yellow-700 border border-yellow-300' : ''}
                                ${payment.status === 'failed' ? 'bg-red-100 text-red-700 border border-red-300' : ''}
                            `}
                            >{payment.status}</span>
                        </div>
                        <div className="space-y-2 text-sm">
                            <p className="flex items-center text-gray-600">
                                <span className="font-medium mr-2">💰 Method:</span>
                                <span className="capitalize">{payment.method.replace('_', ' ')}</span>
                            </p>
                            <p className="flex items-center text-gray-500">
                                <span className="font-medium mr-2">📅 Date:</span>
                                {new Date(payment.createdAt).toLocaleDateString('en-US', { 
                                    year: 'numeric', 
                                    month: 'short', 
                                    day: 'numeric' 
                                })}
                            </p>
                        </div>
                        {selectedPayment?.id === payment.id && (
                            <div className="absolute top-3 right-3">
                                <span className="flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}