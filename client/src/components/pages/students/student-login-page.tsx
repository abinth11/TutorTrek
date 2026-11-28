import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { loginStudent } from "../../../api/endpoints/auth/student-auth";
import { studentLoginValidationSchema } from "../../../validations/auth/studentLoginValidation";
import { Link, useNavigate } from "react-router-dom";
import GoogleAuthComponent, {
  isGoogleAuthConfigured,
} from "../../common/google-auth-component";
import { useDispatch, useSelector } from "react-redux";
import {
  setToken,
  selectIsLoggedIn,
  selectUserType,
} from "../../../redux/reducers/authSlice";
import BrandLogo from "../../common/brand-logo";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 rounded";

const StudentLoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUserType);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const [formError, setFormError] = useState("");
  const showGoogle = isGoogleAuthConfigured();

  const handleSubmit = async (studentInfo: {
    email: string;
    password: string;
  }) => {
    setFormError("");
    try {
      const response = await loginStudent(studentInfo);
      const {
        accessToken,
        refreshToken,
      }: { accessToken: string; refreshToken: string } = response.data;
      dispatch(setToken({ accessToken, refreshToken, userType: "student" }));
      if (response?.data?.status === "success") {
        navigate("/");
      }
    } catch (error: any) {
      setFormError(
        error?.data?.message || "Invalid email or password. Please try again."
      );
    }
  };

  useEffect(() => {
    if (isLoggedIn && user === "student") {
      navigate("/");
    }
  }, [isLoggedIn, user, navigate]);

  return (
    <div className='min-h-screen bg-[#FBFBFD] flex flex-col justify-center px-4 py-10 sm:px-6 lg:px-8'>
      <div className='mx-auto w-full max-w-md'>
        <div className='mb-4 flex items-center justify-between gap-3'>
          <Link
            to='/'
            className={`text-[13px] font-medium text-[#515154] hover:text-[#1D1D1F] transition-colors py-1 ${focusRing}`}
          >
            &lsaquo; Back to TutorTrek
          </Link>
          <Link
            to='/instructors/login'
            className={`text-[13px] font-medium text-[#515154] hover:text-[#0071E3] transition-colors py-1 ${focusRing}`}
          >
            Instructor sign in
          </Link>
        </div>

        <div className='rounded-2xl bg-white border border-black/[0.07] p-6 sm:p-9 shadow-appleSm'>
          <div className='text-center'>
            <Link
              to='/'
              aria-label='TutorTrek Home'
              className={`inline-flex items-center justify-center ${focusRing}`}
            >
              <BrandLogo size='md' />
            </Link>
            <h1 className='mt-5 text-[24px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'>
              Sign in to your account
            </h1>
            <p className='mt-1.5 text-[14px] text-[#515154]'>
              Continue learning where you left off.
            </p>
          </div>

          {formError && (
            <div
              role='alert'
              className='mt-6 rounded-xl bg-[#FEECEB] border border-[#C62828]/15 px-4 py-3 text-[13.5px] text-[#B71C1C]'
            >
              {formError}
            </div>
          )}

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={studentLoginValidationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, errors, touched }) => (
              <Form className='mt-7 space-y-5' noValidate>
                <div>
                  <label
                    htmlFor='email'
                    className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                  >
                    Email address
                  </label>
                  <Field
                    id='email'
                    name='email'
                    type='email'
                    autoComplete='email'
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={
                      touched.email && errors.email ? "email-error" : undefined
                    }
                    placeholder='you@example.com'
                    required
                    className='apple-input'
                  />
                  <ErrorMessage
                    name='email'
                    render={(msg) => (
                      <p
                        id='email-error'
                        className='mt-1.5 text-[12px] text-[#C62828]'
                      >
                        {msg}
                      </p>
                    )}
                  />
                </div>

                <div>
                  <div className='flex items-center justify-between gap-2 mb-1.5'>
                    <label
                      htmlFor='password'
                      className='block text-[13px] font-medium text-[#1D1D1F]'
                    >
                      Password
                    </label>
                    <Link
                      to='/contact'
                      className={`text-[12px] font-medium text-[#0071E3] hover:underline ${focusRing}`}
                    >
                      Need sign-in help?
                    </Link>
                  </div>
                  <Field
                    id='password'
                    name='password'
                    type='password'
                    autoComplete='current-password'
                    aria-invalid={Boolean(touched.password && errors.password)}
                    aria-describedby={
                      touched.password && errors.password
                        ? "password-error"
                        : undefined
                    }
                    placeholder='Enter your password'
                    required
                    className='apple-input'
                  />
                  <ErrorMessage
                    name='password'
                    render={(msg) => (
                      <p
                        id='password-error'
                        className='mt-1.5 text-[12px] text-[#C62828]'
                      >
                        {msg}
                      </p>
                    )}
                  />
                </div>

                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='apple-btn-primary w-full mt-2 disabled:opacity-60'
                >
                  {isSubmitting ? "Signing in..." : "Sign in"}
                </button>

                {showGoogle && (
                  <>
                    <div className='relative py-2'>
                      <div className='absolute inset-0 flex items-center'>
                        <div className='w-full border-t border-black/[0.08]' />
                      </div>
                      <div className='relative flex justify-center text-[12px]'>
                        <span className='bg-white px-3 text-[#6E6E73]'>
                          or continue with
                        </span>
                      </div>
                    </div>

                    <GoogleAuthComponent />
                  </>
                )}
              </Form>
            )}
          </Formik>

          <p className='mt-7 text-center text-[13px] text-[#515154]'>
            New to TutorTrek?{" "}
            <Link
              to='/register'
              className={`font-medium text-[#0071E3] hover:underline ${focusRing}`}
            >
              Create a learner account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentLoginPage;
