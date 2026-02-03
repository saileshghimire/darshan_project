"use client";

import { CreatePayment } from "@/components/payment/create";
import { PaymentList } from "@/components/payment/payemntList";
import { UpdatePayment } from "@/components/payment/update";
import usePaymentStore from "@/store/payment/paymentStore";

export default function PaymentPage() {
    const { selectedPayment } = usePaymentStore();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            <div className="container mx-auto px-4 py-8 max-w-7xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
                        💰 Payment Tracker
                    </h1>
                    <p className="text-gray-600 text-lg">Manage your payments with ease</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Create & List */}
                    <div className="lg:col-span-2 space-y-8">
                        <CreatePayment />
                        <PaymentList />
                    </div>
                    
                    {/* Right Column - Update */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            {selectedPayment ? (
                                <UpdatePayment />
                            ) : (
                                <div className="bg-white/80 backdrop-blur-sm border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center shadow-lg">
                                    <div className="text-6xl mb-4">📝</div>
                                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a Payment</h3>
                                    <p className="text-gray-500">Click on any payment card to edit its details</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}