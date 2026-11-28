import { PaymentServiceImpl } from '../../frameworks/services/paymentService';

export const paymentServiceInterface = (
  service: ReturnType<PaymentServiceImpl>
) => {
  const createPaymentIntent = async (amount:number) => await service.createPaymentIntent(amount);

  const retrievePaymentIntent = async (paymentIntentId: string) =>
    await service.retrievePaymentIntent(paymentIntentId);

  const getConfig = () => service.getConfig()

  return {
    createPaymentIntent,
    retrievePaymentIntent,
    getConfig
  };
};

export type PaymentServiceInterface = typeof paymentServiceInterface;
