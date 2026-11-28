import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ApiResponseTrending } from "../../api/types/apiResponses/api-response-home-page-listing";
import { getLessonsByCourse } from "../../api/endpoints/course/lesson";
import { ApiResponseLesson } from "../../api/types/apiResponses/ap-response-lesson";
import { USER_AVATAR } from "../../constants/common";

interface CarouselProps {
  featuredCourse?: ApiResponseTrending | null;
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const WORKSPACE_DETAILS = [
  "Chaptered video playback paired with a persistent course outline.",
  "Written lesson notes, topic checklists, and downloadable PDF course guidelines.",
  "Built-in multiple-choice quizzes and peer Q&A threads attached to each lesson.",
];

const ILLUSTRATION_SLOTS = [
  { num: "01", label: "Active lesson" },
  { num: "02", label: "Next chapter" },
  { num: "03", label: "Hands-on walkthrough" },
  { num: "04", label: "Review & quiz" },
];

export default function CarouselComponent({ featuredCourse }: CarouselProps) {
  const [lessons, setLessons] = useState<ApiResponseLesson[]>([]);

  useEffect(() => {
    if (!featuredCourse?._id) {
      setLessons([]);
      return;
    }
    let cancelled = false;
    getLessonsByCourse(featuredCourse._id)
      .then((res) => {
        if (!cancelled && Array.isArray(res?.data)) {
          setLessons(res.data);
        }
      })
      .catch(() => {
        if (!cancelled) setLessons([]);
      });
    return () => {
      cancelled = true;
    };
  }, [featuredCourse?._id]);

  const hasLiveData = Boolean(
    featuredCourse?._id && featuredCourse?.title && lessons.length > 0
  );
  const activeLesson = hasLiveData ? lessons[0] : null;
  const instructorName = hasLiveData
    ? `${featuredCourse?.instructorFirstName ?? ""} ${
        featuredCourse?.instructorLastName ?? ""
      }`.trim()
    : "";

  return (
    <section
      aria-labelledby='workspace-preview-heading'
      className='mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16 border-t border-black/[0.07]'
    >
      <div className='grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12'>
        {/* Left Column: Concise Product Explainer */}
        <div className='lg:col-span-5'>
          <p className='text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0071E3]'>
            Inside your learning workspace
          </p>
          <h2
            id='workspace-preview-heading'
            className='mt-2 text-[26px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[32px] leading-[1.14]'
          >
            Video, notes, quizzes, and discussion in one view.
          </h2>

          <ul className='mt-5 space-y-3 text-[14px] sm:text-[15px] leading-relaxed text-[#515154]'>
            {WORKSPACE_DETAILS.map((detail) => (
              <li key={detail} className='flex items-start gap-2.5'>
                <span
                  aria-hidden='true'
                  className='mt-2 h-1.5 w-1.5 rounded-full bg-[#0071E3] shrink-0'
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          {hasLiveData && featuredCourse?._id && (
            <div className='mt-6'>
              <Link
                to={`/courses/${featuredCourse._id}`}
                className={`inline-flex min-h-[40px] items-center text-[14px] font-medium text-[#0071E3] hover:underline rounded ${focusRing}`}
              >
                Inspect this course &rsaquo;
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Live Course Workspace OR Intentional Labeled Product Illustration */}
        <div className='lg:col-span-7'>
          <div
            aria-hidden='true'
            className='rounded-2xl bg-[#F5F5F7] border border-black/[0.08] shadow-appleMd overflow-hidden'
          >
            {/* Top Chrome */}
            <div className='flex items-center justify-between gap-3 bg-white border-b border-black/[0.06] px-4 py-2.5'>
              <div className='flex items-center gap-2 min-w-0'>
                <span className='inline-flex items-center gap-1.5 shrink-0'>
                  <span className='h-2 w-2 rounded-full bg-black/[0.14]' />
                  <span className='h-2 w-2 rounded-full bg-black/[0.14]' />
                  <span className='h-2 w-2 rounded-full bg-black/[0.14]' />
                </span>
                <span className='truncate text-[12px] font-medium text-[#515154]'>
                  {hasLiveData
                    ? featuredCourse?.title
                    : "Product illustration — Lesson workspace"}
                </span>
              </div>
              <span className='shrink-0 rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#515154]'>
                {hasLiveData ? `${lessons.length} lessons` : "Illustration"}
              </span>
            </div>

            {hasLiveData && activeLesson ? (
              <div className='p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3.5'>
                <div className='sm:col-span-7 flex flex-col gap-3 min-w-0'>
                  <div className='relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#1D1D1F]'>
                    {featuredCourse?.thumbnailUrl && (
                      <img
                        src={featuredCourse.thumbnailUrl}
                        alt=''
                        loading='lazy'
                        className='h-full w-full object-cover opacity-85'
                      />
                    )}
                    <div className='absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent' />

                    <div className='absolute inset-0 flex items-center justify-center'>
                      <span className='flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#1D1D1F] shadow-sm'>
                        <svg
                          width='14'
                          height='16'
                          viewBox='0 0 14 16'
                          fill='none'
                          className='ml-0.5'
                        >
                          <path
                            d='M1.5 1.75L12.5 8L1.5 14.25V1.75Z'
                            fill='currentColor'
                          />
                        </svg>
                      </span>
                    </div>

                    <div className='absolute inset-x-3 bottom-2.5 flex items-center gap-2.5 text-[11px] text-white/90'>
                      <span className='h-1 flex-1 rounded-full bg-white/25 overflow-hidden'>
                        <span className='block h-full w-1/3 rounded-full bg-[#0071E3]' />
                      </span>
                      {activeLesson.duration > 0 && (
                        <span className='tabular-nums font-medium shrink-0'>
                          {activeLesson.duration} min
                        </span>
                      )}
                    </div>
                  </div>

                  <div className='rounded-xl bg-white border border-black/[0.06] p-3.5'>
                    <p className='text-[13px] font-semibold leading-snug text-[#1D1D1F] line-clamp-1'>
                      {String(activeLesson.title || "").replace(/^\d+\.\s*/, "")}
                    </p>

                    <div className='mt-2.5 inline-flex items-center rounded-full bg-[#F5F5F7] p-0.5 border border-black/[0.05]'>
                      <span className='rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] shadow-sm'>
                        About
                      </span>
                      <span className='px-2.5 py-1 text-[11px] font-medium text-[#6E6E73]'>
                        Discussion
                      </span>
                      <span className='px-2.5 py-1 text-[11px] font-medium text-[#6E6E73]'>
                        Quizzes
                      </span>
                    </div>

                    {activeLesson.about && (
                      <p className='mt-2.5 text-[12px] leading-relaxed text-[#515154] line-clamp-2'>
                        {activeLesson.about}
                      </p>
                    )}
                  </div>
                </div>

                <div className='hidden sm:flex sm:col-span-5 rounded-xl bg-white border border-black/[0.06] flex-col justify-between overflow-hidden min-w-0'>
                  <div>
                    <div className='flex items-center justify-between border-b border-black/[0.06] px-3.5 py-2.5'>
                      <span className='text-[12px] font-semibold text-[#1D1D1F]'>
                        Course Lessons
                      </span>
                      <span className='text-[11px] font-medium text-[#6E6E73] tabular-nums'>
                        {lessons.length}
                      </span>
                    </div>

                    <ul className='divide-y divide-black/[0.05]'>
                      {lessons.slice(0, 4).map((item, idx) => (
                        <li
                          key={item._id || idx}
                          className={`px-3.5 py-2.5 flex items-start gap-2.5 ${
                            idx === 0 ? "bg-[#0071E3]/[0.07]" : ""
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold tabular-nums ${
                              idx === 0
                                ? "bg-[#0071E3] text-white"
                                : "bg-black/[0.06] text-[#515154]"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className='min-w-0 flex-1'>
                            <p
                              className={`text-[12px] leading-snug line-clamp-1 ${
                                idx === 0
                                  ? "font-semibold text-[#0071E3]"
                                  : "font-medium text-[#1D1D1F]"
                              }`}
                            >
                              {String(item.title || "").replace(/^\d+\.\s*/, "")}
                            </p>
                            {item.duration > 0 && (
                              <p className='mt-0.5 text-[11px] text-[#6E6E73] tabular-nums'>
                                {item.duration} min
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className='border-t border-black/[0.06] bg-[#F5F5F7]/60 px-3.5 py-2.5 flex items-center gap-2 min-w-0'>
                    <img
                      src={featuredCourse?.profileUrl || USER_AVATAR}
                      alt=''
                      loading='lazy'
                      className='h-5 w-5 rounded-full object-cover ring-1 ring-black/10 shrink-0'
                    />
                    <span className='truncate text-[11px] text-[#515154]'>
                      Taught by{" "}
                      <strong className='font-medium text-[#1D1D1F]'>
                        {instructorName || "Course Instructor"}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              /* Intentional, clearly labeled architectural product illustration (no gray skeleton bars) */
              <div className='p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5'>
                <div className='sm:col-span-7 flex flex-col gap-3'>
                  <div className='relative aspect-[16/10] w-full rounded-xl bg-[#1D1D1F] p-4 flex flex-col justify-between text-white'>
                    <div className='flex items-center justify-between text-[11px] text-white/60'>
                      <span>Video theater</span>
                      <span>Self-paced playback</span>
                    </div>
                    <div className='flex items-center justify-center'>
                      <span className='flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1D1D1F]'>
                        <svg
                          width='13'
                          height='15'
                          viewBox='0 0 14 16'
                          fill='none'
                          className='ml-0.5'
                        >
                          <path
                            d='M1.5 1.75L12.5 8L1.5 14.25V1.75Z'
                            fill='currentColor'
                          />
                        </svg>
                      </span>
                    </div>
                    <div className='h-1 w-full rounded-full bg-white/20 overflow-hidden'>
                      <div className='h-full w-1/3 rounded-full bg-[#2997FF]' />
                    </div>
                  </div>

                  <div className='rounded-xl bg-white border border-black/[0.06] p-3.5'>
                    <div className='inline-flex items-center rounded-full bg-[#F5F5F7] p-0.5 border border-black/[0.05]'>
                      <span className='rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] shadow-sm'>
                        About
                      </span>
                      <span className='px-2.5 py-1 text-[11px] font-medium text-[#6E6E73]'>
                        Discussion
                      </span>
                      <span className='px-2.5 py-1 text-[11px] font-medium text-[#6E6E73]'>
                        Quizzes
                      </span>
                    </div>
                    <p className='mt-2.5 text-[12px] leading-relaxed text-[#515154]'>
                      Lesson summary, key topic checklist, peer Q&amp;A, and
                      multiple-choice checks live directly beneath the video.
                    </p>
                  </div>
                </div>

                <div className='hidden sm:flex sm:col-span-5 rounded-xl bg-white border border-black/[0.06] flex-col justify-between overflow-hidden'>
                  <div>
                    <div className='border-b border-black/[0.06] px-3.5 py-2.5 flex items-center justify-between'>
                      <span className='text-[12px] font-semibold text-[#1D1D1F]'>
                        Course Outline
                      </span>
                      <span className='text-[11px] text-[#6E6E73]'>
                        Sequential
                      </span>
                    </div>
                    <ul className='divide-y divide-black/[0.05]'>
                      {ILLUSTRATION_SLOTS.map((slot, idx) => (
                        <li
                          key={slot.num}
                          className={`px-3.5 py-2.5 flex items-center gap-2.5 ${
                            idx === 0 ? "bg-[#0071E3]/[0.06]" : ""
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold tabular-nums ${
                              idx === 0
                                ? "bg-[#0071E3] text-white"
                                : "bg-black/[0.06] text-[#515154]"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span
                            className={`text-[12px] ${
                              idx === 0
                                ? "font-semibold text-[#0071E3]"
                                : "font-medium text-[#515154]"
                            }`}
                          >
                            {slot.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className='border-t border-black/[0.06] bg-[#F5F5F7]/60 px-3.5 py-2.5 text-[11px] text-[#515154]'>
                    Sample layout of the TutorTrek player
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
