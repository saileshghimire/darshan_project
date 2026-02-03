import { create } from "zustand";
import { Payment } from "@/types/payment/payment";
import { devtools } from "zustand/middleware";

type PaymentStore = {
    selectedPayment: Payment | null;
    setSelectedPayment: (payment: Payment | null) => void;
    clearSelectedPayment: () => void;
};



const usePaymentStore = create<PaymentStore>()(
    devtools(
        (set) => ({
            selectedPayment: null,
            setSelectedPayment: (payment) => set({ selectedPayment: payment }),
            clearSelectedPayment: () => set({ selectedPayment: null }),
        }),
        { name: 'PaymentStore' }
    )
);

export default usePaymentStore;