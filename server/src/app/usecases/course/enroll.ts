import { CourseDbRepositoryInterface } from '../../repositories/courseDbRepository';
import HttpStatusCodes from '../../../constants/HttpStatusCodes';
import AppError from '../../../utils/appError';
import { PaymentInterface } from '@src/app/repositories/paymentDbRepository';
import { PaymentServiceInterface } from '../../services/paymentServiceInterface';

export const enrollStudentU = async (
  courseId: string,
  studentId: string,
  paymentInfo: any,
  courseDbRepository: ReturnType<CourseDbRepositoryInterface>,
  paymentDbRepository: ReturnType<PaymentInterface>,
  paymentService: ReturnType<PaymentServiceInterface>
) => {
  if (!courseId) {
    throw new AppError(
      'Please provide course details',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  if (!studentId) {
    throw new AppError(
      'Please provide valid student details',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  const course = await courseDbRepository.getCourseById(courseId);
  if (!course) {
    throw new AppError('Course not found', HttpStatusCodes.NOT_FOUND);
  }
  if (course.isPaid) {
    const paymentIntentId = paymentInfo?.id;
    if (!paymentIntentId || typeof paymentIntentId !== 'string') {
      throw new AppError(
        'Valid payment confirmation is required for paid courses',
        HttpStatusCodes.BAD_REQUEST
      );
    }

    const existingPayment = await paymentDbRepository.getPaymentByPaymentId(
      paymentIntentId
    );
    if (existingPayment) {
      throw new AppError(
        'This payment has already been used for enrollment',
        HttpStatusCodes.CONFLICT
      );
    }

    let verifiedIntent;
    try {
      verifiedIntent = await paymentService.retrievePaymentIntent(
        paymentIntentId
      );
    } catch {
      throw new AppError(
        'Unable to verify payment with Stripe',
        HttpStatusCodes.BAD_REQUEST
      );
    }

    const expectedAmountSmallestUnit = Math.round((course.price ?? 0) * 100);
    if (
      verifiedIntent.status !== 'succeeded' ||
      verifiedIntent.amount < expectedAmountSmallestUnit
    ) {
      throw new AppError(
        'Payment has not succeeded or does not match the course price',
        HttpStatusCodes.PAYMENT_REQUIRED
      );
    }

    const payment = {
      paymentId: verifiedIntent.id,
      courseId: courseId,
      studentId: studentId,
      amount: verifiedIntent.amount / 100,
      currency: verifiedIntent.currency,
      payment_method: String(
        verifiedIntent.payment_method ?? paymentInfo?.payment_method ?? 'card'
      ),
      status: verifiedIntent.status
    };
    await Promise.all([
      courseDbRepository.enrollStudent(courseId, studentId),
      paymentDbRepository.savePayment(payment)
    ]);
  } else {
    await courseDbRepository.enrollStudent(courseId, studentId);
  }
};
