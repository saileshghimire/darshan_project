"use client";

import { usePayment } from "@/app/hooks/usePayment";
import { CreatePaymentDto, CreatePaymentSchema } from "@/types/payment/payment";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

export const CreatePayment = () => {
    const { addPayment } = usePayment();
    const [isOpen, setIsOpen] = useState(false);
    
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<CreatePaymentDto>({
        resolver: zodResolver(CreatePaymentSchema),
        defaultValues:{
            amount:0.00,
            currency:"USD",
            method:"credit_card",
            status:"pending",
        },
    });

    const onSubmit = async(data:CreatePaymentDto) =>{
        try {
            await addPayment.mutateAsync(data);
            reset();
            setIsOpen(false);
        } catch (error) {
            console.error("Failed to create payment:", error);
        }
    }

    return (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
                <span className="text-2xl">{isOpen ? '❌' : '➕'}</span>
                <span>{isOpen ? 'Cancel' : 'Create New Payment'}</span>
            </button>

            {isOpen && (
                <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6">
                    <div className="flex items-center space-x-3 mb-6">
                        <span className="text-3xl">➕</span>
                        <h2 className="text-2xl font-bold text-gray-800">Create Payment</h2>
                    </div>
                    
                    {addPayment.isError && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-lg">
                            <div className="flex items-center">
                                <span className="text-2xl mr-3">❌</span>
                                <p className="text-red-700 font-medium">
                                    Error: {addPayment.error?.message || "Failed to create payment"}
                                </p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                💵 Amount <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                {...register("amount", { valueAsNumber: true })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-lg font-semibold bg-white"
                                placeholder="0.00"
                            />
                            {errors.amount && (
                                <p className="text-red-600 text-sm mt-1.5 font-medium">{errors.amount.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                💱 Currency <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("currency")}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium bg-white"
                            >
                                <option value="USD">🇺🇸 USD - US Dollar</option>
                                <option value="EUR">🇪🇺 EUR - Euro</option>
                                <option value="GBP">🇬🇧 GBP - British Pound</option>
                                <option value="JPY">🇯🇵 JPY - Japanese Yen</option>
                                <option value="INR">🇮🇳 INR - Indian Rupee</option>
                            </select>
                            {errors.currency && (
                                <p className="text-red-600 text-sm mt-1.5 font-medium">{errors.currency.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                💳 Payment Method <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("method")}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium bg-white"
                            >
                                <option value="credit_card">💳 Credit Card</option>
                                <option value="debit_card">💵 Debit Card</option>
                                <option value="bank_transfer">🏦 Bank Transfer</option>
                                <option value="paypal">💙 PayPal</option>
                                <option value="cash">💰 Cash</option>
                            </select>
                            {errors.method && (
                                <p className="text-red-600 text-sm mt-1.5 font-medium">{errors.method.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                📊 Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("status")}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium bg-white"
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
                                disabled={isSubmitting || addPayment.isPending}
                                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                {addPayment.isPending ? "⏳ Creating..." : "✅ Create Payment"}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    reset();
                                    setIsOpen(false);
                                }}
                                className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                ❌ Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}