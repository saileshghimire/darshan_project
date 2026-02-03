import { CreatePaymentDto, Payment, PaymentSchema, UpdatePaymentDto } from "@/types/payment/payment";
import axios, { AxiosError } from "axios";


const headerData = {
    'Content-Type': 'application/json'
}

export class ApiError extends Error{
    constructor(
        public statusCode: number,
        message: string,
        public originalError?: unknown
    ){
        super(message);
        this.name = "ApiError";
    }
    
}
const handleApiError = (error:unknown) => {
    if (axios.isAxiosError(error)){
        const axiosError = error as AxiosError<{message?: string}>;
        throw new ApiError(
            axiosError.response?.status || 500,
            axiosError.response?.data.message || axiosError.message,
            error
        );
    }
    throw new ApiError(500, "An unknown error occurred", error);
}

export const createPaymentApi = async(body:CreatePaymentDto) =>{
    try {
        const {data} = await axios.post(`${process.env.NEXT_BASE_URL}/api/payment/create-payment`, body, {
        headers: headerData
    });
    return data;
    // return PaymentSchema.parse(data);
    } catch (error) {
        handleApiError(error);
    }
}

export const listPaymentApi = async(): Promise<Payment[]> =>{
    try {
        const {data} = await axios.get(`${process.env.NEXT_BASE_URL}/api/payment/list-payment`, {
        headers: headerData
    });
    return data;
    // return PaymentSchema.parse(data);
    } catch (error) {
        handleApiError(error);
        throw error;
    }
}

export const updatePaymentApi = async(id:string,body:UpdatePaymentDto) =>{
    try {
        const {data} = await axios.put(`${process.env.NEXT_BASE_URL}/api/payment/update-payment`, body, {
        headers: headerData
    });
    return data;
    // return PaymentSchema.parse(data);
    } catch (error) {
        handleApiError(error);
    }
}