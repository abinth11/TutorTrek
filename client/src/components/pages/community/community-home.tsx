import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTrendingCourses } from "../../../api/endpoints/course/course";
import { ApiResponseTrending } from "../../../api/types/apiResponses/api-response-home-page-listing";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const DISCUSSION_STEPS = [
  { num: "1", text: "Open a course from the catalog" },
  { num: "2", text: "Select any lesson to open the player" },
  { num: "3", text: "Switch to the Discussion tab beneath the video" },
];

const PLANNED_ITEMS = [
  {
    title: "Study Cohorts",
    status: "In progress",
    body: "Small groups progressing through the same course together on a shared weekly cadence.",
  },
  {
    title: "Topic Channels",
    status: "Planned",
    body: "Cross-course spaces organized by subject for architecture questions and resource sharing.",
  },
  {
    title: "Instructor Office Hours",
    status: "Planned",
    body: "Scheduled Q&A sessions with verified course authors.",
  },
];

const CommunityHome: React.FC = () => {
  const [courses, setCourses] = useState<ApiResponseTrending[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadCourses = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const res = await getTrendingCourses();
      const list = Array.isArray(res?.data) ? res.data.slice(0, 3) : [];
      setCourses(list);
    } catch {
      setCourses([]);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  return (
    <div className='bg-[#FBFBFD]'>
      {/* Editorial Intro */}
      <section className='mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-10 sm:pt-16 sm:pb-12 border-b border-black/[0.07]'>
        <div className='max-w-2xl'>
          <h1 className='text-[32px] font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-[44px] leading-[1.08]'>
            Community
          </h1>
          <p className='mt-4 text-[16px] sm:text-[18px] leading-[1.55] text-[#515154]'>
            Today, learners connect through peer discussions attached directly
            to every course lesson. Broader community spaces are still in
            development.
          </p>
        </div>
      </section>

      {/* Available Now */}
      <section
        aria-labelledby='available-now-heading'
        className='mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14 border-b border-black/[0.07]'
      >
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12 items-start'>
          <div className='lg:col-span-5'>
            <span className='inline-flex items-center rounded-full bg-[#E8F5E9] px-3 py-1 text-[12px] font-semibold text-[#1B5E20]'>
              Available now
            </span>
            <h2
              id='available-now-heading'
              className='mt-3 text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
            >
              Lesson-level peer discussions
            </h2>

            {/* Simple 3-step visual flow */}
            <ol className='mt-4 space-y-2.5'>
              {DISCUSSION_STEPS.map((step) => (
                <li
                  key={step.num}
                  className='flex items-center gap-3 text-[14px] text-[#515154]'
                >
                  <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0071E3]/10 text-[12px] font-semibold text-[#0071E3] tabular-nums'>
                    {step.num}
                  </span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>

            <div className='mt-6'>
              <Link
                to='/courses'
                className='apple-btn-primary w-full sm:w-auto px-6 text-[14px]'
              >
                Browse courses with discussions
              </Link>
            </div>
          </div>

          <div className='lg:col-span-7'>
            <p className='text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73] mb-3'>
              Courses with lesson discussions
            </p>

            {isLoading ? (
              <div className='divide-y divide-black/[0.07] border-y border-black/[0.07]'>
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className='py-4 space-y-2 animate-pulse motion-reduce:animate-none'
                  >
                    <div className='h-4 w-2/3 rounded bg-black/[0.07]' />
                    <div className='h-3 w-1/3 rounded bg-black/[0.05]' />
                  </div>
                ))}
              </div>
            ) : hasError ? (
              <div
                role='alert'
                className='rounded-xl bg-white border border-black/[0.08] px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'
              >
                <p className='text-[14px] text-[#515154]'>
                  Course list is temporarily unavailable.
                </p>
                <div className='flex items-center gap-4 shrink-0'>
                  <button
                    type='button'
                    onClick={loadCourses}
                    className={`text-[13px] font-semibold text-[#0071E3] hover:underline rounded py-1 ${focusRing}`}
                  >
                    Retry
                  </button>
                  <Link
                    to='/courses'
                    className={`text-[13px] font-medium text-[#1D1D1F] hover:text-[#0071E3] rounded py-1 ${focusRing}`}
                  >
                    Open catalog &rsaquo;
                  </Link>
                </div>
              </div>
            ) : courses.length > 0 ? (
              <ul className='divide-y divide-black/[0.07] border-y border-black/[0.07]'>
                {courses.map((course) => {
                  const instructor = `${course.instructorFirstName ?? ""} ${
                    course.instructorLastName ?? ""
                  }`.trim();
                  return (
                    <li key={course._id}>
                      <Link
                        to={`/courses/${course._id}`}
                        className={`group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#0071E3] rounded ${focusRing}`}
                      >
                        <div className='min-w-0'>
                          <p className='text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate'>
                            {course.title}
                          </p>
                          {instructor && (
                            <p className='mt-0.5 text-[13px] text-[#515154]'>
                              Taught by {instructor}
                            </p>
                          )}
                        </div>
                        <span className='shrink-0 text-[13px] font-medium text-[#0071E3]'>
                          Open course &rsaquo;
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className='border-y border-black/[0.07] py-4 text-[14px] text-[#515154]'>
                No courses are published yet. Discussions become available inside
                each course once published.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* In Progress & Planned */}
      <section
        aria-labelledby='roadmap-heading'
        className='mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14'
      >
        <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8'>
          <div className='max-w-xl'>
            <h2
              id='roadmap-heading'
              className='text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
            >
              In development &amp; planned
            </h2>
            <p className='mt-1.5 text-[14px] text-[#515154]'>
              These community features are not live yet. Let us know which ones
              would help your learning most.
            </p>
          </div>
          <Link
            to='/contact'
            className={`text-[14px] font-medium text-[#0071E3] hover:underline shrink-0 rounded py-1 ${focusRing}`}
          >
            Share interest or feedback &rsaquo;
          </Link>
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          {PLANNED_ITEMS.map((item) => (
            <div
              key={item.title}
              className='border-t border-black/[0.08] pt-5'
            >
              <span className='inline-flex items-center rounded-full bg-black/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-[#515154]'>
                {item.status}
              </span>
              <h3 className='mt-2.5 text-[16px] font-semibold text-[#1D1D1F]'>
                {item.title}
              </h3>
              <p className='mt-1.5 text-[14px] leading-relaxed text-[#515154]'>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CommunityHome;
