import React, { useState } from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { submitResponse } from "api/endpoints/contact";
import { Link } from "react-router-dom";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const FAQ_ITEMS = [
  {
    q: "How do free and paid courses work?",
    a: "Free courses can be enrolled in directly once signed into a student account. Paid courses use Stripe Checkout and unlock immediately in your dashboard after payment completes.",
  },
  {
    q: "Where do I find quizzes and peer discussions?",
    a: "Open any course lesson to access the About (notes & topics), Discussion, and Quizzes tabs directly beneath the video player.",
  },
  {
    q: "How do I apply to teach on TutorTrek?",
    a: "Submit your details, subjects, and credentials through the Instructor Registration form. Applications are reviewed by an administrator before publishing courses.",
  },
];

const ContactUs: React.FC = () => {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [statusMessage, setStatusMessage] = useState("");

  const initialValues = {
    name: "",
    email: "",
    message: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().trim().required("Please enter your name"),
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Please enter your email"),
    message: Yup.string().trim().required("Please enter a message"),
  });

  const onSubmit = async (
    values: typeof initialValues,
    { resetForm }: any
  ) => {
    setSubmitState("idle");
    setStatusMessage("");
    try {
      const response = await submitResponse(values);
      if (response?.status === "success") {
        setSubmitState("success");
        setStatusMessage(
          response?.message || "Your message has been sent. Thank you."
        );
        resetForm();
      } else {
        setSubmitState("error");
        setStatusMessage("Could not send your message. Please try again.");
      }
    } catch {
      setSubmitState("error");
      setStatusMessage("Failed to submit your message. Please try again.");
    }
  };

  return (
    <div className='bg-[#FBFBFD] min-h-screen'>
      <section className='mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-10 sm:pt-14 border-b border-black/[0.07]'>
        <h1 className='text-[32px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[44px] leading-tight'>
          Contact Us
        </h1>
        <p className='mt-3 text-[16px] sm:text-[17px] text-[#515154] max-w-xl leading-relaxed'>
          Have a question about a course, your account, or teaching on
          TutorTrek? Send us a note below.
        </p>
      </section>

      <section className='mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12'>
        <div className='grid grid-cols-1 gap-10 lg:grid-cols-12 items-start'>
          {/* Left Column: Direct Support & Grounded FAQ */}
          <div className='lg:col-span-5 space-y-8'>
            <div className='space-y-4'>
              <div className='border-t border-black/[0.08] pt-5'>
                <h2 className='text-[15px] font-semibold text-[#1D1D1F]'>
                  Learner Support
                </h2>
                <p className='mt-1.5 text-[14px] leading-relaxed text-[#515154]'>
                  Include your account email and the course name so we can help
                  faster.
                </p>
                <a
                  href='mailto:support@tutortrek.online'
                  className={`mt-2.5 inline-block text-[14px] font-medium text-[#0071E3] hover:underline rounded ${focusRing}`}
                >
                  support@tutortrek.online
                </a>
              </div>

              <div className='border-t border-black/[0.08] pt-5'>
                <h2 className='text-[15px] font-semibold text-[#1D1D1F]'>
                  Instructor Applications
                </h2>
                <p className='mt-1.5 text-[14px] leading-relaxed text-[#515154]'>
                  Interested in publishing a course? Apply directly through the
                  instructor portal.
                </p>
                <Link
                  to='/instructors/register'
                  className={`mt-2.5 inline-block text-[14px] font-medium text-[#0071E3] hover:underline rounded ${focusRing}`}
                >
                  Apply to teach &rsaquo;
                </Link>
              </div>
            </div>

            {/* Verified Product FAQ */}
            <div className='border-t border-black/[0.08] pt-6'>
              <h2 className='text-[15px] font-semibold text-[#1D1D1F] mb-4'>
                Common questions
              </h2>
              <dl className='space-y-4'>
                {FAQ_ITEMS.map((item) => (
                  <div key={item.q}>
                    <dt className='text-[14px] font-medium text-[#1D1D1F]'>
                      {item.q}
                    </dt>
                    <dd className='mt-1 text-[13.5px] leading-relaxed text-[#515154]'>
                      {item.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className='lg:col-span-7 rounded-2xl bg-white border border-black/[0.07] p-6 sm:p-8'>
            <h2 className='text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-5'>
              Send a message
            </h2>

            {submitState === "success" && (
              <div
                role='status'
                aria-live='polite'
                className='mb-5 rounded-xl bg-[#E8F5E9] border border-[#1B5E20]/15 px-4 py-3 text-[14px] text-[#1B5E20]'
              >
                {statusMessage}
              </div>
            )}

            {submitState === "error" && (
              <div
                role='alert'
                className='mb-5 rounded-xl bg-[#FEECEB] border border-[#C62828]/15 px-4 py-3 text-[14px] text-[#B71C1C]'
              >
                {statusMessage}
              </div>
            )}

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={onSubmit}
            >
              {({ isSubmitting, errors, touched }) => (
                <Form className='space-y-5' noValidate>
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
                      autoComplete='name'
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby={
                        touched.name && errors.name ? "name-error" : undefined
                      }
                      placeholder='Alex Morgan'
                      className='apple-input'
                    />
                    <ErrorMessage
                      name='name'
                      render={(msg) => (
                        <p
                          id='name-error'
                          className='mt-1.5 text-[12px] text-[#C62828]'
                        >
                          {msg}
                        </p>
                      )}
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
                      autoComplete='email'
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={
                        touched.email && errors.email
                          ? "email-error"
                          : undefined
                      }
                      placeholder='you@example.com'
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
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={
                        touched.message && errors.message
                          ? "message-error"
                          : undefined
                      }
                      placeholder='How can we help?'
                      className='apple-input py-3 resize-y'
                    />
                    <ErrorMessage
                      name='message'
                      render={(msg) => (
                        <p
                          id='message-error'
                          className='mt-1.5 text-[12px] text-[#C62828]'
                        >
                          {msg}
                        </p>
                      )}
                    />
                  </div>

                  <div className='pt-1'>
                    <button
                      type='submit'
                      disabled={isSubmitting}
                      className='apple-btn-primary w-full sm:w-auto px-7 disabled:opacity-60'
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
