import { useEffect, useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, Stripe } from "@stripe/stripe-js";
import PaymentForm from "./payment-form";
import { toast } from "react-toastify";
import {
  getConfig,
  createStripePayment,
} from "../../../api/endpoints/payment/stripe";
import { useParams, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectIsLoggedIn,
  selectUserType,
} from "../../../redux/reducers/authSlice";

function StripeContainer() {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const userType = useSelector(selectUserType);
  const [stripePromise, setStripePromise] =
    useState<Promise<Stripe | null> | null>(null);
  const [clientSecret, setClientSecret] = useState<string>("");
  const [loadError, setLoadError] = useState<string | null>(null);
  const { courseId } = useParams();

  useEffect(() => {
    if (!isLoggedIn || userType !== "student") return;
    const initStripe = async () => {
      try {
        const [configRes, intentRes] = await Promise.all([
          getConfig(),
          createStripePayment(courseId ?? ""),
        ]);
        const publishableKey = configRes.data;
        setStripePromise(() => loadStripe(publishableKey));
        setClientSecret(intentRes.data.clientSecret);
      } catch (error) {
        setLoadError("Unable to initialize payment. Please try again later.");
        toast.error("Something went wrong", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      }
    };
    initStripe();
  }, [courseId, isLoggedIn, userType]);

  if (!isLoggedIn || userType !== "student") {
    return <Navigate to='/login' replace />;
  }

  return (
    <div className='p-5 flex items-center h-screen justify-center '>
      <div className='w-full max-w-lg'>
        {loadError ? (
          <div className='p-4 rounded-lg bg-red-50 text-red-700 text-center'>
            {loadError}
          </div>
        ) : clientSecret && stripePromise ? (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <PaymentForm />
          </Elements>
        ) : (
          <div className='text-center text-gray-600'>
            Initializing secure checkout...
          </div>
        )}
      </div>
    </div>
  );
}

export default StripeContainer;
