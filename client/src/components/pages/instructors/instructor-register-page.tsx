import React, { useEffect, useMemo, useState, ChangeEvent } from "react";
import { Formik, Form, Field, FormikHelpers, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import { registerInstructor } from "../../../api/endpoints/auth/instructor-auth";
import { instructorRegistrationValidationSchema } from "../../../validations/auth/InstructorRegisterValidation";
import { InstructorRegisterDataInterface } from "../../../api/types/instructor/auth-interface";
import BrandLogo from "../../common/brand-logo";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const PHOTO_ACCEPT = "image/png,image/jpeg,image/webp";
const CERT_ACCEPT = "image/png,image/jpeg,image/webp,application/pdf";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 rounded";

const initialValues: InstructorRegisterDataInterface = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  qualification: "",
  subjects: "",
  experience: "",
  skills: "",
  about: "",
  password: "",
  confirmPassword: "",
};

interface FileUploadFieldProps {
  id: string;
  label: string;
  required?: boolean;
  accept: string;
  helperText: string;
  file: File | null;
  error: string;
  onSelect: (file: File | null) => void;
}

const FileUploadField: React.FC<FileUploadFieldProps> = ({
  id,
  label,
  required = false,
  accept,
  helperText,
  file,
  error,
  onSelect,
}) => {
  const isImage = Boolean(file && file.type.startsWith("image/"));
  const previewUrl = useMemo(
    () => (file && isImage ? URL.createObjectURL(file) : null),
    [file, isImage]
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] || null;
    onSelect(selected);
    event.target.value = "";
  };

  return (
    <div>
      <div className='flex items-baseline justify-between gap-2 mb-1.5'>
        <label
          htmlFor={id}
          className='block text-[13px] font-medium text-[#1D1D1F]'
        >
          {label}
        </label>
        <span className='text-[12px] text-[#6E6E73]'>
          {required ? "Required" : "Optional"}
        </span>
      </div>

      <div
        className={`rounded-xl border border-dashed p-4 transition-colors ${
          error
            ? "border-[#C62828]/50 bg-[#FEECEB]/30"
            : "border-black/[0.16] bg-[#FBFBFD]"
        }`}
      >
        {file ? (
          <div className='flex flex-col sm:flex-row sm:items-center gap-3.5'>
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Preview of ${label}`}
                className='h-14 w-14 rounded-lg object-cover ring-1 ring-black/10 shrink-0'
              />
            ) : (
              <div className='h-14 w-14 rounded-lg bg-white border border-black/[0.08] flex items-center justify-center text-[11px] font-semibold text-[#515154] shrink-0'>
                PDF
              </div>
            )}
            <div className='min-w-0 flex-1'>
              <p className='truncate text-[13.5px] font-medium text-[#1D1D1F]'>
                {file.name}
              </p>
              <p className='text-[12px] text-[#6E6E73] tabular-nums'>
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
            <div className='flex items-center gap-3 shrink-0'>
              <label
                htmlFor={id}
                className={`cursor-pointer text-[13px] font-medium text-[#0071E3] hover:underline py-1 ${focusRing}`}
              >
                Replace
              </label>
              <button
                type='button'
                onClick={() => onSelect(null)}
                className={`text-[13px] font-medium text-[#C62828] hover:underline py-1 ${focusRing}`}
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2'>
            <p className='text-[13px] text-[#515154]'>{helperText}</p>
            <label
              htmlFor={id}
              className={`cursor-pointer inline-flex min-h-[38px] items-center justify-center rounded-full bg-white border border-black/[0.12] px-4 text-[13px] font-medium text-[#1D1D1F] hover:bg-black/[0.03] shrink-0 ${focusRing}`}
            >
              Choose file
            </label>
          </div>
        )}

        <input
          id={id}
          type='file'
          accept={accept}
          onChange={handleChange}
          aria-describedby={error ? `${id}-error` : undefined}
          className='sr-only'
        />
      </div>

      {error && (
        <p id={`${id}-error`} className='mt-1.5 text-[12px] text-[#C62828]'>
          {error}
        </p>
      )}
    </div>
  );
};

const InstructorRegistrationPage: React.FC = () => {
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [certificateOne, setCertificateOne] = useState<File | null>(null);
  const [certificateTwo, setCertificateTwo] = useState<File | null>(null);

  const [photoError, setPhotoError] = useState("");
  const [certOneError, setCertOneError] = useState("");
  const [certTwoError, setCertTwoError] = useState("");

  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [statusMessage, setStatusMessage] = useState("");

  const validateFile = (
    file: File | null,
    allowedTypes: string[],
    typeLabel: string
  ): string => {
    if (!file) return "";
    if (!allowedTypes.includes(file.type)) {
      return `Unsupported file type. Please upload ${typeLabel}.`;
    }
    if (file.size > MAX_FILE_BYTES) {
      return "File exceeds the 10 MB size limit.";
    }
    return "";
  };

  const handleSelectPhoto = (file: File | null) => {
    const err = validateFile(
      file,
      ["image/png", "image/jpeg", "image/webp"],
      "a PNG, JPG, or WebP image"
    );
    setPhotoError(err);
    setProfilePhoto(err ? null : file);
  };

  const handleSelectCertOne = (file: File | null) => {
    const err = validateFile(
      file,
      ["image/png", "image/jpeg", "image/webp", "application/pdf"],
      "a PNG, JPG, WebP, or PDF file"
    );
    setCertOneError(err);
    setCertificateOne(err ? null : file);
  };

  const handleSelectCertTwo = (file: File | null) => {
    const err = validateFile(
      file,
      ["image/png", "image/jpeg", "image/webp", "application/pdf"],
      "a PNG, JPG, WebP, or PDF file"
    );
    setCertTwoError(err);
    setCertificateTwo(err ? null : file);
  };

  const handleSubmit = async (
    instructorInfo: InstructorRegisterDataInterface,
    { resetForm }: FormikHelpers<InstructorRegisterDataInterface>
  ) => {
    setSubmitState("idle");
    setStatusMessage("");

    let hasFileError = false;
    if (!profilePhoto) {
      setPhotoError("Please upload a profile photo.");
      hasFileError = true;
    }
    if (!certificateOne) {
      setCertOneError("Please upload at least one credential or certificate.");
      hasFileError = true;
    }
    if (hasFileError) return;

    try {
      const formData = new FormData();
      if (profilePhoto) formData.append("images", profilePhoto, "profilePic");
      if (certificateOne)
        formData.append("images", certificateOne, "certificateOne");
      if (certificateTwo)
        formData.append("images", certificateTwo, "certificateTwo");

      Object.keys(instructorInfo).forEach((key) =>
        formData.append(key, instructorInfo[key])
      );

      const response = await registerInstructor(formData);
      setProfilePhoto(null);
      setCertificateOne(null);
      setCertificateTwo(null);
      setPhotoError("");
      setCertOneError("");
      setCertTwoError("");
      resetForm();
      setSubmitState("success");
      setStatusMessage(
        response?.data?.message ||
          "Application submitted. Your account will be reviewed by an administrator before you can publish courses."
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error: any) {
      setSubmitState("error");
      setStatusMessage(
        error?.data?.message ||
          "Could not submit your application. Please review your details and try again."
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className='min-h-screen bg-[#FBFBFD] px-4 py-8 sm:px-6 sm:py-12'>
      <div className='mx-auto w-full max-w-2xl'>
        <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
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
            Already approved? Instructor sign in
          </Link>
        </div>

        <div className='rounded-2xl bg-white border border-black/[0.07] p-6 sm:p-9 shadow-appleSm'>
          <div>
            <Link
              to='/'
              aria-label='TutorTrek Home'
              className={`inline-flex items-center ${focusRing}`}
            >
              <BrandLogo size='md' />
            </Link>
            <h1 className='mt-5 text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-[#1D1D1F] leading-tight'>
              Instructor application
            </h1>
            <p className='mt-2 text-[14.5px] leading-relaxed text-[#515154]'>
              Share your background and credentials to teach on TutorTrek.
              Applications are reviewed by an administrator before courses can
              be published.
            </p>
          </div>

          {submitState === "success" && (
            <div
              role='status'
              aria-live='polite'
              className='mt-6 rounded-xl bg-[#E8F5E9] border border-[#1B5E20]/15 p-4 text-[14px] text-[#1B5E20] space-y-2'
            >
              <p className='font-medium'>{statusMessage}</p>
              <p className='text-[13px]'>
                Once your application is approved, you can sign in through the{" "}
                <Link
                  to='/instructors/login'
                  className='underline font-medium'
                >
                  instructor studio
                </Link>
                .
              </p>
            </div>
          )}

          {submitState === "error" && (
            <div
              role='alert'
              className='mt-6 rounded-xl bg-[#FEECEB] border border-[#C62828]/15 p-4 text-[14px] text-[#B71C1C]'
            >
              {statusMessage}
            </div>
          )}

          <Formik
            initialValues={initialValues}
            validationSchema={instructorRegistrationValidationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, errors, touched }) => (
              <Form className='mt-8 space-y-8' noValidate>
                {/* Section 1: Personal Details */}
                <fieldset className='space-y-4'>
                  <legend className='text-[15px] font-semibold text-[#1D1D1F] pb-2 border-b border-black/[0.07] w-full'>
                    Personal details
                  </legend>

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
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='firstName'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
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
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='lastName'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
                      />
                    </div>
                  </div>

                  <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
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
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='email'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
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
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='mobile'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Section 2: Teaching Background */}
                <fieldset className='space-y-4'>
                  <legend className='text-[15px] font-semibold text-[#1D1D1F] pb-2 border-b border-black/[0.07] w-full'>
                    Teaching background
                  </legend>

                  <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                    <div>
                      <label
                        htmlFor='qualification'
                        className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                      >
                        Qualification
                      </label>
                      <Field
                        id='qualification'
                        name='qualification'
                        type='text'
                        placeholder='e.g. M.S. in Computer Science'
                        aria-invalid={Boolean(
                          touched.qualification && errors.qualification
                        )}
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='qualification'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
                      />
                    </div>

                    <div>
                      <label
                        htmlFor='subjects'
                        className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                      >
                        Primary subjects
                      </label>
                      <Field
                        id='subjects'
                        name='subjects'
                        type='text'
                        placeholder='e.g. Web Development, System Design'
                        aria-invalid={Boolean(
                          touched.subjects && errors.subjects
                        )}
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='subjects'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
                      />
                    </div>
                  </div>

                  <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                    <div>
                      <label
                        htmlFor='experience'
                        className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                      >
                        Experience
                      </label>
                      <Field
                        id='experience'
                        name='experience'
                        type='text'
                        placeholder='e.g. 7 years as Senior Backend Engineer'
                        aria-invalid={Boolean(
                          touched.experience && errors.experience
                        )}
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='experience'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
                      />
                    </div>

                    <div>
                      <label
                        htmlFor='skills'
                        className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                      >
                        Key skills
                      </label>
                      <Field
                        id='skills'
                        name='skills'
                        type='text'
                        placeholder='e.g. TypeScript, PostgreSQL, Docker'
                        aria-invalid={Boolean(touched.skills && errors.skills)}
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='skills'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor='about'
                      className='block text-[13px] font-medium text-[#1D1D1F] mb-1.5'
                    >
                      Short bio
                    </label>
                    <Field
                      as='textarea'
                      id='about'
                      name='about'
                      rows={4}
                      placeholder='Describe your practical background and the topics you plan to teach.'
                      aria-invalid={Boolean(touched.about && errors.about)}
                      required
                      className='apple-input py-2.5 resize-y'
                    />
                    <ErrorMessage
                      name='about'
                      component='p'
                      className='mt-1 text-[12px] text-[#C62828]'
                    />
                  </div>
                </fieldset>

                {/* Section 3: Profile Photo & Credentials */}
                <fieldset className='space-y-4'>
                  <legend className='text-[15px] font-semibold text-[#1D1D1F] pb-2 border-b border-black/[0.07] w-full'>
                    Profile photo &amp; credentials
                  </legend>

                  <FileUploadField
                    id='profile-photo'
                    label='Profile photo'
                    required
                    accept={PHOTO_ACCEPT}
                    helperText='PNG, JPG, or WebP up to 10 MB'
                    file={profilePhoto}
                    error={photoError}
                    onSelect={handleSelectPhoto}
                  />

                  <FileUploadField
                    id='certificate-one'
                    label='Primary certificate or credential'
                    required
                    accept={CERT_ACCEPT}
                    helperText='PNG, JPG, WebP, or PDF up to 10 MB'
                    file={certificateOne}
                    error={certOneError}
                    onSelect={handleSelectCertOne}
                  />

                  <FileUploadField
                    id='certificate-two'
                    label='Additional certificate'
                    accept={CERT_ACCEPT}
                    helperText='Optional · PNG, JPG, WebP, or PDF up to 10 MB'
                    file={certificateTwo}
                    error={certTwoError}
                    onSelect={handleSelectCertTwo}
                  />
                </fieldset>

                {/* Section 4: Account Password */}
                <fieldset className='space-y-4'>
                  <legend className='text-[15px] font-semibold text-[#1D1D1F] pb-2 border-b border-black/[0.07] w-full'>
                    Account password
                  </legend>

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
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='password'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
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
                        required
                        className='apple-input'
                      />
                      <ErrorMessage
                        name='confirmPassword'
                        component='p'
                        className='mt-1 text-[12px] text-[#C62828]'
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Actions */}
                <div className='pt-4 border-t border-black/[0.07] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4'>
                  <Link
                    to='/tutors'
                    className={`text-center sm:text-left text-[14px] font-medium text-[#515154] hover:text-[#1D1D1F] py-2 ${focusRing}`}
                  >
                    &lsaquo; Back to tutors
                  </Link>
                  <button
                    type='submit'
                    disabled={isSubmitting}
                    className='apple-btn-primary w-full sm:w-auto px-7 disabled:opacity-60'
                  >
                    {isSubmitting
                      ? "Submitting application..."
                      : "Submit instructor application"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default InstructorRegistrationPage;
