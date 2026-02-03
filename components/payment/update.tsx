"use client";

import { usePayment } from "@/app/hooks/usePayment";
import usePaymentStore from "@/store/payment/paymentStore";
import { UpdatePaymentDto, UpdatePaymentSchema } from "@/types/payment/payment";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";


export const UpdatePayment = () => {
    const { updatePayment } = usePayment();
    const { selectedPayment, clearSelectedPayment } = usePaymentStore();

    const { 
        register,
        handleSubmit,
        formState:{ errors, isSubmitting },
        reset } = useForm<UpdatePaymentDto>({
        resolver: zodResolver(UpdatePaymentSchema),
    });

    useEffect(()=>{
        if(selectedPayment){
            reset(selectedPayment)
        }
    },[selectedPayment, reset]);

    const onSubmit = async (data: UpdatePaymentDto) => {
        if(!selectedPayment?.id) return;
        try {
            await updatePayment.mutateAsync({id: selectedPayment.id, body: data});
            clearSelectedPayment();
            reset();
        } catch (error) {
            console.error("Failed to update payment:", error)
        }
    };
    if(!selectedPayment){
        return <div>No payment selected</div>
    }
    return (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
                <span className="text-3xl">✏️</span>
                <h2 className="text-2xl font-bold text-gray-800">
                    Update Payment
                </h2>
            </div>
            {updatePayment.isError &&(
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-lg">
                    <div className="flex items-center">
                        <span className="text-2xl mr-3">❌</span>
                        <p className="text-red-700 font-medium">
                            Error: {updatePayment.error.message || "Failed to update payment."}
                        </p>
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">💵 Amount</label>
                    <input 
                    type="number"
                    step="0.01"
                    {...register("amount", { valueAsNumber: true })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-lg font-semibold"
                    placeholder="0.00"
                    />
                    {errors.amount && <p className="text-red-600 text-sm mt-1.5 font-medium">{errors.amount.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">💱 Currency</label>
                    <input 
                    type="text"
                    {...register("currency")}
                    maxLength={3}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none uppercase font-semibold"
                    placeholder="USD"
                     />
                     {errors.currency && (
                        <p className="text-red-600 text-sm mt-1.5 font-medium">{errors.currency.message}</p>
                     )}
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">💳 Payment Method</label>
                    <input 
                    type="text" 
                    {...register("method")}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none"
                    placeholder="Credit Card"
                    />
                    { errors.method && (
                        <p className="text-red-600 text-sm mt-1.5 font-medium">{errors.method.message}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">📊 Status</label>
                    <select 
                        id="status" 
                        {...register("status")}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium"
                    >
                        <option value="pending">⏳ Pending</option>
                        <option value="completed">✅ Completed</option>
                        <option value="failed">❌ Failed</option>
                    </select>
                    {errors.status && (
                        <p className="text-red-600 text-sm mt-1.5 font-medium">{errors.status.message}</p>
                    )}
                </div>
                <div className="flex gap-3 pt-4">
                    <button
                    type="submit"
                    disabled={isSubmitting || updatePayment.isPending}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        {updatePayment.isPending ? "⏳ Updating..." : "✅ Update Payment"}
                    </button>
                    <button
                    type="button"
                    onClick={clearSelectedPayment}
                    className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        ❌ Cancel
                    </button>
                </div>
            </form>
        </div>
    )

}