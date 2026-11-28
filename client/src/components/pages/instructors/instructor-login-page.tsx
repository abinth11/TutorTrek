import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { instructorLoginValidationSchema } from "../../../validations/auth/InstructorLoginValidation";
import { Link, useNavigate } from "react-router-dom";
import { loginInstructor } from "../../../api/endpoints/auth/instructor-auth";
import { InstructorLoginInfo } from "../../../api/types/instructor/auth-interface";
import { useDispatch, useSelector } from "react-redux";
import {
  setToken,
  selectUserType,
  selectIsLoggedIn,
} from "../../../redux/reducers/authSlice";
import BrandLogo from "../../common/brand-logo";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 rounded";

const InstructorLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectUserType);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (instructorInfo: InstructorLoginInfo) => {
    setFormError("");
    try {
      const response = await loginInstructor(instructorInfo);
      const {
        accessToken,
        refreshToken,
      }: { accessToken: string; refreshToken: string } = response.data;
      dispatch(setToken({ accessToken, refreshToken, userType: "instructor" }));
      if (response) {
        navigate("/instructors");
      }
    } catch (error: any) {
      setFormError(
        error?.data?.message ||
          "Could not sign in. Check your email, password, or approval status."
      );
    }
  };

  useEffect(() => {
    if (isLoggedIn && user === "instructor") {
      navigate("/instructors");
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
            to='/login'
            className={`text-[13px] font-medium text-[#515154] hover:text-[#0071E3] transition-colors py-1 ${focusRing}`}
          >
            Learner sign in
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
              Instructor sign in
            </h1>
            <p className='mt-1.5 text-[14px] text-[#515154]'>
              Access your instructor studio to manage courses and lessons.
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
            validationSchema={instructorLoginValidationSchema}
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
                      Contact support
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
              </Form>
            )}
          </Formik>

          <p className='mt-7 text-center text-[13px] text-[#515154]'>
            Want to teach on TutorTrek?{" "}
            <Link
              to='/instructors/register'
              className={`font-medium text-[#0071E3] hover:underline ${focusRing}`}
            >
              Submit an instructor application
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default InstructorLoginPage;
