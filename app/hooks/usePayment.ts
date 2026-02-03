import { createPaymentApi, listPaymentApi, updatePaymentApi } from "@/libs/api/payment";
import { Payment, UpdatePaymentDto } from "@/types/payment/payment";
import { QueryClient, useMutation, UseMutationResult, useQuery, UseQueryResult } from "@tanstack/react-query"
import { error } from "console";
import { string } from "zod";

const PAYMENT_QUERY_KEY = ['payments'] as const;

interface UsePaymentReturn {
    paymentQuery: UseQueryResult<Payment[], Error>;
    addPayment: UseMutationResult<Payment, Error, any>;
    updatePayment: UseMutationResult<Payment, Error, {id:string, body:Partial<Payment>}>;

}


export const usePayment =() => {
    const queryClient = new QueryClient();
    
    const paymentQuery = useQuery({
        queryKey:['payments'],
        queryFn: listPaymentApi,
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 3,
    });

    const addPayment = useMutation({
        mutationFn: createPaymentApi,
        onSuccess: (newPayment) =>{
            queryClient.setQueryData<Payment[]>(PAYMENT_QUERY_KEY, (old) => {
                return old ? [...old, newPayment] : [newPayment];
            });
        },
        onError: (error) => {
            console.error("Error creating payment:", error);
        }
    });

    const updatePayment = useMutation({
        mutationFn: ({id, body}:{ id:string, body: UpdatePaymentDto}) =>
            updatePaymentApi(id, body),
        onMutate: async ({id, body}) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({
                queryKey: PAYMENT_QUERY_KEY
            });

            // Snapshot the previous value
            const previousPayments = queryClient.getQueryData<Payment[]>(PAYMENT_QUERY_KEY);

            // Optimistically update
            queryClient.setQueryData<Payment[]>(PAYMENT_QUERY_KEY, (old) => {
                return old?.map((payment) => 
                    payment.id === id ? { ...payment, ...body } : payment
                ) ?? [];
            });
            return { previousPayments };
        },

        onError: (error, variables, context) => {
            // Rollback on error
            if (context?.previousPayments) {
                queryClient.setQueryData<Payment[]>(PAYMENT_QUERY_KEY, context.previousPayments);
            }
            console.error("Error updating payment:", error);
        },
        onSettled: () =>{
            queryClient.invalidateQueries({
                // Always refetch after error or success
                queryKey: PAYMENT_QUERY_KEY
            })
        }
    });

    return {
        paymentQuery,
        addPayment,
        updatePayment
    };
};