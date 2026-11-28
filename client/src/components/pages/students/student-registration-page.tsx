import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { registerStudent } from "../../../api/endpoints/auth/student-auth";
import { studentRegistrationValidationSchema } from "../../../validations/auth/studentRegisterValidation";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import SelectInterest from "./custom-select-box";
import { StudentData } from "../../../types/student";
import GoogleAuthComponent, {
  isGoogleAuthConfigured,
} from "../../common/google-auth-component";
import BrandLogo from "../../common/brand-logo";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 rounded";

const StudentRegistrationPage: React.FC = () => {
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");
  const showGoogle = isGoogleAuthConfigured();

  const handleSubmit = async (studentInfo: StudentData) => {
    setFormError("");
    try {
      await registerStudent(studentInfo);
      toast.success("Account created! Please sign in.", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
      navigate("/login");
    } catch (error: any) {
      setFormError(
        error?.data?.message || "Registration failed. Please check your details."
      );
    }
  };

  return (
    <div className='min-h-screen bg-[#FBFBFD] flex flex-col justify-center px-4 py-10 sm:px-6 lg:px-8'>
      <div className='mx-auto w-full max-w-lg'>
        <div className='mb-4 flex items-center justify-between gap-3'>
          <Link
            to='/'
            className={`text-[13px] font-medium text-[#515154] hover:text-[#1D1D1F] transition-colors py-1 ${focusRing}`}
          >
            &lsaquo; Back to TutorTrek
          </Link>
          <Link
            to='/instructors/register'
            className={`text-[13px] font-medium text-[#515154] hover:text-[#0071E3] transition-colors py-1 ${focusRing}`}
          >
            Apply to teach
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
              Create your learner account
            </h1>
            <p className='mt-1.5 text-[14px] text-[#515154]'>
              Enroll in courses, take quizzes, and join lesson discussions.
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
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              password: "",
              confirmPassword: "",
              mobile: "",
              interests: [],
            }}
            validationSchema={studentRegistrationValidationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, errors, touched }) => (
              <Form className='mt-7 space-y-4' noValidate>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <div>
                    <label
                      htmlFor='firstName'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      First name
                    </label>
                    <Field
                      id='firstName'
                      name='firstName'
                      type='text'
                      autoComplete='given-name'
                      aria-invalid={Boolean(
                        touched.firstName && errors.firstName
                      )}
                      aria-describedby={
                        touched.firstName && errors.firstName
                          ? "firstName-error"
                          : undefined
                      }
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='firstName'
                      render={(msg) => (
                        <p
                          id='firstName-error'
                          className='mt-1 text-[12px] text-[#C62828]'
                        >
                          {msg}
                        </p>
                      )}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor='lastName'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      Last name
                    </label>
                    <Field
                      id='lastName'
                      name='lastName'
                      type='text'
                      autoComplete='family-name'
                      aria-invalid={Boolean(
                        touched.lastName && errors.lastName
                      )}
                      aria-describedby={
                        touched.lastName && errors.lastName
                          ? "lastName-error"
                          : undefined
                      }
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='lastName'
                      render={(msg) => (
                        <p
                          id='lastName-error'
                          className='mt-1 text-[12px] text-[#C62828]'
                        >
                          {msg}
                        </p>
                      )}
                    />
                  </div>
                </div>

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
                    required
                    className='apple-input'
                  />
                  <ErrorMessage
                    name='email'
                    render={(msg) => (
                      <p
                        id='email-error'
                        className='mt-1 text-[12px] text-[#C62828]'
                      >
                        {msg}
                      </p>
                    )}
                  />
                </div>

                <div>
                  <label
                    htmlFor='mobile'
                    className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                  >
                    Mobile number (10 digits)
                  </label>
                  <Field
                    id='mobile'
                    name='mobile'
                    type='tel'
                    autoComplete='tel'
                    inputMode='numeric'
                    maxLength={10}
                    aria-invalid={Boolean(touched.mobile && errors.mobile)}
                    aria-describedby={
                      touched.mobile && errors.mobile
                        ? "mobile-error"
                        : undefined
                    }
                    required
                    className='apple-input'
                  />
                  <ErrorMessage
                    name='mobile'
                    render={(msg) => (
                      <p
                        id='mobile-error'
                        className='mt-1 text-[12px] text-[#C62828]'
                      >
                        {msg}
                      </p>
                    )}
                  />
                </div>

                <SelectInterest />

                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <div>
                    <label
                      htmlFor='password'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      Password
                    </label>
                    <Field
                      id='password'
                      name='password'
                      type='password'
                      autoComplete='new-password'
                      aria-invalid={Boolean(
                        touched.password && errors.password
                      )}
                      aria-describedby={
                        touched.password && errors.password
                          ? "password-error"
                          : undefined
                      }
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='password'
                      render={(msg) => (
                        <p
                          id='password-error'
                          className='mt-1 text-[12px] text-[#C62828]'
                        >
                          {msg}
                        </p>
                      )}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor='confirmPassword'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      Confirm password
                    </label>
                    <Field
                      id='confirmPassword'
                      name='confirmPassword'
                      type='password'
                      autoComplete='new-password'
                      aria-invalid={Boolean(
                        touched.confirmPassword && errors.confirmPassword
                      )}
                      aria-describedby={
                        touched.confirmPassword && errors.confirmPassword
                          ? "confirmPassword-error"
                          : undefined
                      }
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='confirmPassword'
                      render={(msg) => (
                        <p
                          id='confirmPassword-error'
                          className='mt-1 text-[12px] text-[#C62828]'
                        >
                          {msg}
                        </p>
                      )}
                    />
                  </div>
                </div>

                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='apple-btn-primary w-full mt-2 disabled:opacity-60'
                >
                  {isSubmitting ? "Creating account..." : "Create account"}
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
            Already have an account?{" "}
            <Link
              to='/login'
              className={`font-medium text-[#0071E3] hover:underline ${focusRing}`}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistrationPage;
