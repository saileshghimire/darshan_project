import { z } from 'zod';


export const PaymentSchema = z.object({
    id: z.string(),
    amount: z.number().positive(),
    currency: z.string().length(3).max(3),
    status: z.enum(['pending', 'completed', 'failed']),
    method: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export const CreatePaymentSchema = PaymentSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const UpdatePaymentSchema = PaymentSchema.partial().required({ id: true });

export type Payment = z.infer<typeof PaymentSchema>;
export type CreatePaymentDto = z.infer<typeof CreatePaymentSchema>;
export type UpdatePaymentDto = z.infer<typeof UpdatePaymentSchema>;
export type PaymentStatus = z.infer<typeof PaymentSchema.shape.status>;
