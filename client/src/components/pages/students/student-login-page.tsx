import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { loginStudent } from "../../../api/endpoints/auth/student-auth";
import { studentLoginValidationSchema } from "../../../validations/auth/studentLoginValidation";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import GoogleAuthComponent from "../../common/google-auth-component";
import { useDispatch, useSelector } from "react-redux";
import {
  setToken,
  selectIsLoggedIn,
  selectUserType,
} from "../../../redux/reducers/authSlice";
import BrandLogo from "../../common/brand-logo";

const StudentLoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUserType);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const handleSubmit = async (studentInfo: any) => {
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
      toast.error(error?.data?.message || "Invalid email or password", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    }
  };

  useEffect(() => {
    if (isLoggedIn && user === "student") {
      navigate("/");
    }
  }, [isLoggedIn, user, navigate]);

  return (
    <div className='min-h-screen bg-[#F5F5F7] flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8'>
      <div className='mx-auto w-full max-w-md'>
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
            <h1 className='mt-6 text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F]'>
              Sign in to your account
            </h1>
            <p className='mt-1.5 text-[14px] text-[#6E6E73]'>
              Continue learning where you left off.
            </p>
          </div>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={studentLoginValidationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className='mt-8 space-y-5'>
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
                    placeholder='you@example.com'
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
                  <div className='flex items-center justify-between mb-1.5'>
                    <label
                      htmlFor='password'
                      className='block text-[13px] font-medium text-[#1D1D1F]'
                    >
                      Password
                    </label>
                    <Link
                      to='/contact'
                      className='text-[12px] font-medium text-[#0071E3] hover:underline'
                    >
                      Need help?
                    </Link>
                  </div>
                  <Field
                    id='password'
                    name='password'
                    type='password'
                    autoComplete='current-password'
                    placeholder='Enter your password'
                    required
                    className='apple-input'
                  />
                  <ErrorMessage
                    name='password'
                    component='div'
                    className='mt-1 text-[12px] text-[#FF3B30]'
                  />
                </div>

                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='apple-btn-primary w-full mt-2'
                >
                  {isSubmitting ? "Signing in..." : "Sign In"}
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
            New to TutorTrek?{" "}
            <Link
              to='/register'
              className='font-medium text-[#0071E3] hover:underline'
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentLoginPage;
