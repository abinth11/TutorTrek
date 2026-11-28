import { PaymentImplInterface } from '@src/frameworks/database/mongodb/repositories/paymentRepoMongodb';
import { PaymentInfo } from '@src/types/payment';

export const paymentInterface = (
  repository: ReturnType<PaymentImplInterface>
) => {
  const savePayment = async (paymentInfo: PaymentInfo) =>
    await repository.savePaymentInfo(paymentInfo);

  const getPaymentByPaymentId = async (paymentId: string) =>
    await repository.getPaymentByPaymentId(paymentId);

  const getMonthlyRevenue = async () => await repository.getMonthlyRevenue();

  const getRevenueForEachMonth = async ()=> await repository.getRevenueForEachMonth()

  const getCoursesEnrolledPerMonth = async ()=> await repository.getCoursesEnrolledPerMonth()

  return {
    savePayment,
    getPaymentByPaymentId,
    getMonthlyRevenue,
    getRevenueForEachMonth,
    getCoursesEnrolledPerMonth
  };
};

export type PaymentInterface = typeof paymentInterface;
