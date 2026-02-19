import api from "./axios";

export const createOrder = async (amount, planName) => {
    const response = await api.post("/payment/create-order", { amount, planName });
    return response.data;
};

export const verifyPayment = async (paymentData) => {
    const response = await api.post("/payment/verify-payment", paymentData);
    return response.data;
};

export const getUserPayments = () => api.get("/payment/user");

export const downloadInvoice = (orderId) => api.get(`/payment/invoice/${orderId}`, {
    responseType: 'blob'
});


