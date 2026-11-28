import React, { useState, useEffect, useCallback } from "react";
import CourseDiscoveryHero from "../home/course-discovery-hero";
import WorkspacePreviewSection from "../../elements/carousel-page";
import TrendingCard from "../home/trending-card";
import RecommendedCard from "../home/recommended-card";
import {
  ApiResponseRecommended,
  ApiResponseTrending,
} from "../../../api/types/apiResponses/api-response-home-page-listing";
import { ApiResponseCategory } from "../../../api/types/apiResponses/api-response-category";
import { InstructorApiResponse } from "../../../api/types/apiResponses/api-response-instructors";
import {
  selectIsLoggedIn,
  selectUserType,
} from "../../../redux/reducers/authSlice";
import { useSelector } from "react-redux";
import {
  getTrendingCourses,
  getRecommendedCourses,
} from "../../../api/endpoints/course/course";
import { getAllCategories } from "../../../api/endpoints/category";
import { getAllInstructors } from "../../../api/endpoints/instructor-management";
import { USER_AVATAR } from "../../../constants/common";
import { Link } from "react-router-dom";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const CardSkeleton: React.FC = () => (
  <div className='rounded-2xl bg-white border border-black/[0.06] overflow-hidden animate-pulse motion-reduce:animate-none'>
    <div className='aspect-[16/10] bg-black/[0.06]' />
    <div className='p-5 space-y-3'>
      <div className='h-4 w-4/5 rounded bg-black/[0.07]' />
      <div className='h-4 w-3/5 rounded bg-black/[0.05]' />
      <div className='pt-4 flex items-center gap-2.5'>
        <div className='h-6 w-6 rounded-full bg-black/[0.07]' />
        <div className='h-3 w-24 rounded bg-black/[0.05]' />
      </div>
    </div>
  </div>
);

const StudentHomePage: React.FC = () => {
  const [categories, setCategories] = useState<ApiResponseCategory[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  const [trendingCourses, setTrendingCourses] = useState<ApiResponseTrending[]>(
    []
  );
  const [isLoadingTrending, setIsLoadingTrending] = useState(true);
  const [trendingError, setTrendingError] = useState(false);

  const [recommendedCourses, setRecommendedCourses] = useState<
    ApiResponseRecommended[]
  >([]);
  const [isLoadingRecommended, setIsLoadingRecommended] = useState(false);

  const [instructors, setInstructors] = useState<InstructorApiResponse[]>([]);
  const [isLoadingInstructors, setIsLoadingInstructors] = useState(true);
  const [instructorsError, setInstructorsError] = useState(false);

  const [cardsToShow, setCardsToShow] = useState(6);

  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectUserType);
  const isStudent = isLoggedIn && user === "student";

  const fetchTrending = useCallback(async () => {
    try {
      setIsLoadingTrending(true);
      setTrendingError(false);
      const response = await getTrendingCourses();
      const list = Array.isArray(response?.data) ? response.data : [];
      setTrendingCourses(list);
    } catch {
      setTrendingCourses([]);
      setTrendingError(true);
    } finally {
      setIsLoadingTrending(false);
    }
  }, []);

  const fetchInstructors = useCallback(async () => {
    try {
      setIsLoadingInstructors(true);
      setInstructorsError(false);
      const res = await getAllInstructors();
      const raw = res?.data?.data;
      const verified = Array.isArray(raw)
        ? raw.filter(
            (i: InstructorApiResponse) =>
              i.isVerified !== false && !(i as any).isBlocked
          )
        : [];
      setInstructors(verified);
    } catch {
      setInstructors([]);
      setInstructorsError(true);
    } finally {
      setIsLoadingInstructors(false);
    }
  }, []);

  useEffect(() => {
    fetchTrending();
    fetchInstructors();

    getAllCategories()
      .then((res) => {
        const list = Array.isArray(res?.data) ? res.data : [];
        setCategories(list);
      })
      .catch(() => setCategories([]))
      .finally(() => setIsLoadingCategories(false));
  }, [fetchTrending, fetchInstructors]);

  useEffect(() => {
    if (!isStudent) {
      setRecommendedCourses([]);
      return;
    }
    let cancelled = false;
    setIsLoadingRecommended(true);
    getRecommendedCourses()
      .then((response) => {
        if (!cancelled) {
          setRecommendedCourses(
            Array.isArray(response?.data) ? response.data : []
          );
        }
      })
      .catch(() => {
        if (!cancelled) setRecommendedCourses([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingRecommended(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isStudent]);

  return (
    <div className='bg-[#FBFBFD]'>
      {/* 1. Hero & Course Discovery */}
      <CourseDiscoveryHero
        categories={categories}
        isLoadingCategories={isLoadingCategories}
        featuredCourse={trendingCourses[0] ?? null}
        isLoadingFeatured={isLoadingTrending}
      />

      {/* 2. Featured / Trending Courses */}
      <section
        aria-labelledby='trending-heading'
        className='mx-auto max-w-6xl px-4 sm:px-6 pt-2 pb-14 sm:pb-16'
      >
        <div className='flex flex-wrap items-baseline justify-between gap-3 mb-7'>
          <h2
            id='trending-heading'
            className='text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
          >
            Trending courses
          </h2>
          <Link
            to='/courses'
            className={`text-[14px] font-medium text-[#0071E3] hover:underline rounded shrink-0 ${focusRing}`}
          >
            View all &rsaquo;
          </Link>
        </div>

        {isLoadingTrending ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 3 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        ) : trendingError ? (
          <div className='rounded-xl bg-white border border-black/[0.07] px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
            <p className='text-[14px] text-[#515154]'>
              Trending courses are temporarily unavailable.
            </p>
            <div className='flex items-center gap-4 shrink-0'>
              <button
                type='button'
                onClick={fetchTrending}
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
        ) : trendingCourses.length === 0 ? (
          <div className='rounded-xl bg-white border border-black/[0.07] px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
            <p className='text-[14px] text-[#515154]'>
              No trending courses are published yet.
            </p>
            <Link
              to='/courses'
              className={`text-[13px] font-medium text-[#0071E3] hover:underline shrink-0 rounded py-1 ${focusRing}`}
            >
              Open catalog &rsaquo;
            </Link>
          </div>
        ) : (
          <>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {trendingCourses.slice(0, cardsToShow).map((course) => (
                <Link
                  key={course._id}
                  to={`/courses/${course._id}`}
                  className={`block h-full rounded-2xl ${focusRing}`}
                >
                  <TrendingCard courseInfo={course} />
                </Link>
              ))}
            </div>

            {trendingCourses.length > cardsToShow && (
              <div className='mt-9 flex justify-center'>
                <button
                  type='button'
                  className='apple-btn-secondary px-7 text-[14px]'
                  onClick={() => setCardsToShow((prev) => prev + 3)}
                >
                  Show more courses
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Signed-in Student Recommendations (strictly gated) */}
      {isStudent &&
        (isLoadingRecommended || recommendedCourses.length > 0) && (
          <section
            aria-labelledby='recommended-heading'
            className='mx-auto max-w-6xl px-4 sm:px-6 pb-14 sm:pb-16'
          >
            <div className='flex flex-wrap items-baseline justify-between gap-3 mb-7'>
              <div>
                <h2
                  id='recommended-heading'
                  className='text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
                >
                  Picked for you
                </h2>
                <p className='mt-1 text-[14px] text-[#515154]'>
                  Matched to your saved learning interests.
                </p>
              </div>
              <Link
                to='/dashboard/my-courses'
                className={`text-[14px] font-medium text-[#0071E3] hover:underline rounded shrink-0 ${focusRing}`}
              >
                My learning &rsaquo;
              </Link>
            </div>

            {isLoadingRecommended ? (
              <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                {Array.from({ length: 3 }).map((_, index) => (
                  <CardSkeleton key={index} />
                ))}
              </div>
            ) : (
              <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                {recommendedCourses.slice(0, 6).map((item, index) => (
                  <Link
                    key={item.course?._id || index}
                    to={`/courses/${item.course?._id}`}
                    className={`block h-full rounded-2xl ${focusRing}`}
                  >
                    <RecommendedCard courseInfo={item} />
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

      {/* 3. Inside Your Learning Workspace (preserved real preview + concise explainer) */}
      <WorkspacePreviewSection featuredCourse={trendingCourses[0] ?? null} />

      {/* 4. Instructors (real admin-approved profiles) */}
      <section
        aria-labelledby='instructors-heading'
        className='mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16 border-t border-black/[0.07]'
      >
        <div className='flex flex-wrap items-baseline justify-between gap-3 mb-8'>
          <div className='max-w-xl'>
            <h2
              id='instructors-heading'
              className='text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
            >
              Instructors on TutorTrek
            </h2>
            <p className='mt-1.5 text-[14px] leading-relaxed text-[#515154]'>
              Every instructor account is reviewed and approved before courses
              can be published.
            </p>
          </div>
          <Link
            to='/tutors'
            className={`text-[14px] font-medium text-[#0071E3] hover:underline rounded shrink-0 ${focusRing}`}
          >
            Meet all instructors &rsaquo;
          </Link>
        </div>

        {isLoadingInstructors ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className='border-t border-black/[0.08] pt-5 animate-pulse motion-reduce:animate-none space-y-3'
              >
                <div className='flex items-center gap-3'>
                  <div className='h-11 w-11 rounded-full bg-black/[0.07]' />
                  <div className='space-y-2 flex-1'>
                    <div className='h-3.5 w-2/3 rounded bg-black/[0.07]' />
                    <div className='h-3 w-1/2 rounded bg-black/[0.05]' />
                  </div>
                </div>
                <div className='h-3 w-full rounded bg-black/[0.05]' />
              </div>
            ))}
          </div>
        ) : instructorsError ? (
          <div className='rounded-xl bg-white border border-black/[0.07] px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
            <p className='text-[14px] text-[#515154]'>
              Instructor profiles are temporarily unavailable.
            </p>
            <div className='flex items-center gap-4 shrink-0'>
              <button
                type='button'
                onClick={fetchInstructors}
                className={`text-[13px] font-semibold text-[#0071E3] hover:underline rounded py-1 ${focusRing}`}
              >
                Retry
              </button>
              <Link
                to='/tutors'
                className={`text-[13px] font-medium text-[#1D1D1F] hover:text-[#0071E3] rounded py-1 ${focusRing}`}
              >
                Open directory &rsaquo;
              </Link>
            </div>
          </div>
        ) : instructors.length > 0 ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {instructors.slice(0, 4).map((inst) => {
              const fullName = `${inst.firstName} ${inst.lastName}`.trim();
              const primarySubjects = Array.isArray(inst.subjects)
                ? inst.subjects.slice(0, 2).join(" · ")
                : "";
              return (
                <Link
                  key={inst._id}
                  to={`/tutors/${inst._id}`}
                  className={`group flex flex-col justify-between border-t border-black/[0.08] pt-5 transition-colors hover:border-[#0071E3] rounded-b-lg ${focusRing}`}
                >
                  <div>
                    <div className='flex items-center gap-3'>
                      <img
                        src={inst.profileUrl || USER_AVATAR}
                        alt={fullName}
                        loading='lazy'
                        className='h-11 w-11 rounded-full object-cover ring-1 ring-black/10 shrink-0'
                      />
                      <div className='min-w-0'>
                        <h3 className='truncate text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors'>
                          {fullName}
                        </h3>
                        {primarySubjects && (
                          <p className='truncate text-[12px] text-[#515154]'>
                            {primarySubjects}
                          </p>
                        )}
                      </div>
                    </div>

                    {inst.experience && (
                      <p className='mt-3.5 text-[13px] leading-relaxed text-[#515154] line-clamp-2'>
                        {inst.experience}
                      </p>
                    )}
                  </div>

                  {inst.qualification && (
                    <p className='mt-3 truncate text-[12px] text-[#6E6E73]'>
                      {inst.qualification}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        ) : (
          <div className='border-y border-black/[0.08] py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <p className='text-[14px] text-[#515154]'>
              No approved instructors are listed yet. Visit the tutor directory
              or apply to teach on TutorTrek.
            </p>
            <Link
              to='/instructors/register'
              className={`text-[14px] font-medium text-[#0071E3] hover:underline shrink-0 ${focusRing}`}
            >
              Apply to teach &rsaquo;
            </Link>
          </div>
        )}

        {/* Distinct Instructor Recruitment Invitation */}
        <div className='mt-8 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[14px]'>
          <p className='text-[#515154]'>
            <strong className='font-semibold text-[#1D1D1F]'>
              Teach on TutorTrek?
            </strong>{" "}
            Share practical expertise by publishing structured courses.
          </p>
          <Link
            to='/instructors/register'
            className={`font-medium text-[#0071E3] hover:underline shrink-0 rounded py-1 self-start sm:self-auto ${focusRing}`}
          >
            Submit an instructor application &rsaquo;
          </Link>
        </div>
      </section>

      {/* 5. One Clear Closing Action (no nested card box, no repeated Browse CTA) */}
      <section
        aria-labelledby='cta-heading'
        className='mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-6 border-t border-black/[0.07]'
      >
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5'>
          <div className='max-w-xl'>
            <h2
              id='cta-heading'
              className='text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F]'
            >
              {isStudent
                ? "Continue your enrolled courses."
                : "Create a free account to start learning."}
            </h2>
            <p className='mt-1.5 text-[15px] leading-relaxed text-[#515154]'>
              {isStudent
                ? "Open your dashboard to pick up your active courses and lessons."
                : "Enroll in free or paid courses, take lesson quizzes, and join course discussions."}
            </p>
          </div>

          <div className='shrink-0'>
            {isStudent ? (
              <Link
                to='/dashboard'
                className='apple-btn-primary w-full sm:w-auto px-7 text-[15px]'
              >
                Open Dashboard
              </Link>
            ) : (
              <Link
                to='/register'
                className='apple-btn-primary w-full sm:w-auto px-7 text-[15px]'
              >
                Create free account
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentHomePage;
