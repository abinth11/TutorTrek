import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { registerStudent } from "../../../api/endpoints/auth/student-auth";
import { studentRegistrationValidationSchema } from "../../../validations/auth/studentRegisterValidation";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import SelectInterest from "./custom-select-box";
import { StudentData } from "../../../types/student";
import GoogleAuthComponent from "../../common/google-auth-component";
import BrandLogo from "../../common/brand-logo";

const StudentRegistrationPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = async (studentInfo: StudentData) => {
    try {
      await registerStudent(studentInfo);
      toast.success("Account created! Please sign in.", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
      navigate("/login");
    } catch (error: any) {
      toast.error(error?.data?.message || "Registration failed", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    }
  };

  return (
    <div className='min-h-screen bg-[#F5F5F7] flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8'>
      <div className='mx-auto w-full max-w-lg'>
        <div className='mb-4'>
          <Link
            to='/'
            className='text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors'
          >
            &lsaquo; Back to TutorTrek
          </Link>
        </div>

        <div className='rounded-2xl bg-white border border-black/[0.06] p-8 sm:p-10 shadow-appleSm'>
          <div className='text-center'>
            <Link to='/' className='inline-flex items-center justify-center'>
              <BrandLogo size='md' />
            </Link>
            <h1 className='mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F]'>
              Create your account
            </h1>
            <p className='mt-1.5 text-[14px] text-[#6E6E73]'>
              Start learning with structured courses and quizzes.
            </p>
          </div>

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
            {({ isSubmitting }) => (
              <Form className='mt-8 space-y-4'>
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
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='firstName'
                      component='div'
                      className='mt-1 text-[12px] text-[#FF3B30]'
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
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='lastName'
                      component='div'
                      className='mt-1 text-[12px] text-[#FF3B30]'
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
                    required
                    className='apple-input'
                  />
                  <ErrorMessage
                    name='email'
                    component='div'
                    className='mt-1 text-[12px] text-[#FF3B30]'
                  />
                </div>

                <div>
                  <label
                    htmlFor='mobile'
                    className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                  >
                    Mobile number
                  </label>
                  <Field
                    id='mobile'
                    name='mobile'
                    type='tel'
                    autoComplete='tel'
                    maxLength={10}
                    required
                    className='apple-input'
                  />
                  <ErrorMessage
                    name='mobile'
                    component='div'
                    className='mt-1 text-[12px] text-[#FF3B30]'
                  />
                </div>

                <div>
                  <SelectInterest />
                </div>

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
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='password'
                      component='div'
                      className='mt-1 text-[12px] text-[#FF3B30]'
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
                      required
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='confirmPassword'
                      component='div'
                      className='mt-1 text-[12px] text-[#FF3B30]'
                    />
                  </div>
                </div>

                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='apple-btn-primary w-full mt-2'
                >
                  {isSubmitting ? "Creating account..." : "Create Account"}
                </button>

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

                <div className='flex justify-center'>
                  <GoogleAuthComponent />
                </div>
              </Form>
            )}
          </Formik>

          <p className='mt-8 text-center text-[13px] text-[#6E6E73]'>
            Already have an account?{" "}
            <Link
              to='/login'
              className='font-medium text-[#0071E3] hover:underline'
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
