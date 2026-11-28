import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllInstructors } from "../../../api/endpoints/instructor-management";
import { InstructorApiResponse } from "../../../api/types/apiResponses/api-response-instructors";
import { USER_AVATAR } from "../../../constants/common";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const PUBLISHING_PROCESS = [
  {
    step: "01",
    title: "Instructor application & review",
    body: "Prospective instructors submit their background, teaching subjects, photo, and credentials. Administrators review each application before enabling publishing access.",
  },
  {
    step: "02",
    title: "Course & lesson authoring",
    body: "Approved instructors structure courses with syllabi, prerequisites, downloadable PDF guidelines, chaptered video lessons, written notes, and multiple-choice quizzes.",
  },
  {
    step: "03",
    title: "Enrollment & self-paced study",
    body: "Learners browse free and paid courses, enroll directly or via Stripe Checkout, track enrolled courses in their dashboard, and ask questions inside lesson discussions.",
  },
];

const AboutUs: React.FC = () => {
  const [instructors, setInstructors] = useState<InstructorApiResponse[]>([]);

  useEffect(() => {
    let cancelled = false;
    getAllInstructors()
      .then((res) => {
        const raw = res?.data?.data;
        const verified = Array.isArray(raw)
          ? raw.filter(
              (i: InstructorApiResponse) =>
                i.isVerified !== false && !(i as any).isBlocked
            )
          : [];
        if (!cancelled) setInstructors(verified.slice(0, 4));
      })
      .catch(() => {
        if (!cancelled) setInstructors([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className='bg-[#FBFBFD]'>
      {/* Concise Product-Led Intro */}
      <section className='mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-10 sm:pt-16 sm:pb-12 border-b border-black/[0.07]'>
        <div className='max-w-3xl'>
          <h1 className='text-[32px] font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-[48px] leading-[1.08]'>
            About TutorTrek
          </h1>
          <p className='mt-4 text-[16px] sm:text-[18px] leading-[1.55] text-[#515154]'>
            TutorTrek connects learners with approved instructors through
            self-paced courses designed for structured study rather than
            scattered tutorials.
          </p>
        </div>
      </section>

      {/* Verified Instructor Review & Course Publishing Flow (distinct from Home) */}
      <section
        aria-labelledby='publishing-process-heading'
        className='mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14 border-b border-black/[0.07]'
      >
        <div className='max-w-2xl'>
          <h2
            id='publishing-process-heading'
            className='text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
          >
            How courses reach learners
          </h2>
          <p className='mt-1.5 text-[14.5px] leading-relaxed text-[#515154]'>
            Every course in the catalog follows a straightforward review and
            publishing process.
          </p>
        </div>

        <ol className='mt-8 grid grid-cols-1 gap-8 md:grid-cols-3'>
          {PUBLISHING_PROCESS.map((item) => (
            <li
              key={item.step}
              className='border-t border-black/[0.08] pt-5'
            >
              <span className='text-[12px] font-semibold text-[#0071E3] tabular-nums'>
                {item.step}
              </span>
              <h3 className='mt-1.5 text-[16px] font-semibold text-[#1D1D1F]'>
                {item.title}
              </h3>
              <p className='mt-2 text-[14px] leading-relaxed text-[#515154]'>
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Real Instructors Proof (only rendered when real approved profiles load) */}
      {instructors.length > 0 && (
        <section
          aria-labelledby='about-instructors-heading'
          className='mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14 border-b border-black/[0.07]'
        >
          <div className='flex flex-wrap items-baseline justify-between gap-3 mb-8'>
            <div>
              <h2
                id='about-instructors-heading'
                className='text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
              >
                Instructors teaching on TutorTrek
              </h2>
              <p className='mt-1 text-[14px] text-[#515154]'>
                Approved instructors currently publishing courses in the
                catalog.
              </p>
            </div>
            <Link
              to='/tutors'
              className={`text-[14px] font-medium text-[#0071E3] hover:underline rounded ${focusRing}`}
            >
              View all instructors &rsaquo;
            </Link>
          </div>

          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {instructors.map((inst) => {
              const fullName = `${inst.firstName} ${inst.lastName}`.trim();
              const subjects = Array.isArray(inst.subjects)
                ? inst.subjects.slice(0, 2).join(" · ")
                : "";
              return (
                <Link
                  key={inst._id}
                  to={`/tutors/${inst._id}`}
                  className={`group border-t border-black/[0.08] pt-5 transition-colors hover:border-[#0071E3] rounded-b-lg ${focusRing}`}
                >
                  <div className='flex items-center gap-3'>
                    <img
                      src={inst.profileUrl || USER_AVATAR}
                      alt={fullName}
                      loading='lazy'
                      className='h-11 w-11 rounded-full object-cover ring-1 ring-black/10 shrink-0'
                    />
                    <div className='min-w-0'>
                      <p className='truncate text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors'>
                        {fullName}
                      </p>
                      {subjects && (
                        <p className='truncate text-[12px] text-[#515154]'>
                          {subjects}
                        </p>
                      )}
                    </div>
                  </div>
                  {inst.qualification && (
                    <p className='mt-3 text-[12.5px] text-[#6E6E73] line-clamp-2'>
                      {inst.qualification}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Calm Closing Action */}
      <section className='mx-auto max-w-6xl px-4 sm:px-6 py-12'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5'>
          <div>
            <h2 className='text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F]'>
              Explore the catalog or apply to teach.
            </h2>
            <p className='mt-1 text-[15px] text-[#515154]'>
              Browse available courses or submit an instructor application.
            </p>
          </div>
          <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0'>
            <Link to='/courses' className='apple-btn-primary px-6 text-[14px]'>
              Browse courses
            </Link>
            <Link
              to='/instructors/register'
              className='apple-btn-secondary px-6 text-[14px]'
            >
              Apply to teach
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
