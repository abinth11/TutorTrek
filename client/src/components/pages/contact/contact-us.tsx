import React from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { submitResponse } from "api/endpoints/contact";
import { Link } from "react-router-dom";

const ContactUs: React.FC = () => {
  const initialValues = {
    name: "",
    email: "",
    message: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Please enter your name"),
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Please enter your email"),
    message: Yup.string().required("Please enter a message"),
  });

  const onSubmit = async (
    values: typeof initialValues,
    { resetForm }: any
  ) => {
    try {
      const response = await submitResponse(values);
      if (response.status === "success") {
        toast.success(response?.message || "Message sent successfully", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      }
      resetForm();
    } catch {
      toast.error("Failed to submit your message. Please try again.", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    }
  };

  return (
    <div className='bg-[#F5F5F7] min-h-screen'>
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 py-14'>
          <h1 className='text-4xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[48px] leading-tight'>
            Contact Us
          </h1>
          <p className='mt-3 text-[17px] text-[#6E6E73] max-w-xl'>
            Have a question about a course, team access, or teaching on
            TutorTrek? Send us a note and we&apos;ll get back to you.
          </p>
        </div>
      </section>

      <section className='mx-auto max-w-6xl px-6 py-12'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12 items-start'>
          {/* Support Details */}
          <div className='lg:col-span-5 space-y-4'>
            <div className='rounded-2xl bg-white border border-black/[0.06] p-6'>
              <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
                Learner Support
              </h2>
              <p className='mt-1.5 text-[14px] leading-relaxed text-[#6E6E73]'>
                Questions about enrollment, course materials, or your account?
                We typically respond within one business day.
              </p>
              <p className='mt-3 text-[14px] font-medium text-[#1D1D1F]'>
                support@tutortrek.online
              </p>
            </div>

            <div className='rounded-2xl bg-white border border-black/[0.06] p-6'>
              <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
                Become an Instructor
              </h2>
              <p className='mt-1.5 text-[14px] leading-relaxed text-[#6E6E73]'>
                Want to publish a course on TutorTrek? Apply directly through
                the instructor portal.
              </p>
              <Link
                to='/instructors/register'
                className='mt-3 inline-block text-[14px] font-medium text-[#0071E3] hover:underline'
              >
                Apply to teach &rsaquo;
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className='lg:col-span-7 rounded-2xl bg-white border border-black/[0.06] p-7 sm:p-8'>
            <h2 className='text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-6'>
              Send a message
            </h2>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={onSubmit}
            >
              {({ isSubmitting }) => (
                <Form className='space-y-5'>
                  <div>
                    <label
                      htmlFor='name'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      Your name
                    </label>
                    <Field
                      type='text'
                      id='name'
                      name='name'
                      placeholder='Alex Morgan'
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='name'
                      component='div'
                      className='mt-1 text-[12px] text-[#FF3B30]'
                    />
                  </div>

                  <div>
                    <label
                      htmlFor='email'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      Email address
                    </label>
                    <Field
                      type='email'
                      id='email'
                      name='email'
                      placeholder='you@example.com'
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
                      htmlFor='message'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      Message
                    </label>
                    <Field
                      as='textarea'
                      id='message'
                      name='message'
                      rows={5}
                      placeholder='How can we help?'
                      className='apple-input py-3 resize-y'
                    />
                    <ErrorMessage
                      name='message'
                      component='div'
                      className='mt-1 text-[12px] text-[#FF3B30]'
                    />
                  </div>

                  <div className='pt-1'>
                    <button
                      type='submit'
                      disabled={isSubmitting}
                      className='apple-btn-primary px-7'
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
