import React, { useCallback, useEffect, useMemo, useState } from "react";
import InstructorCard from "./instructor-card";
import { Link } from "react-router-dom";
import { getAllInstructors } from "../../../api/endpoints/instructor-management";
import { getAllCategories } from "../../../api/endpoints/category";
import { InstructorApiResponse } from "../../../api/types/apiResponses/api-response-instructors";
import { ApiResponseCategory } from "../../../api/types/apiResponses/api-response-category";
import { RiSearchLine } from "react-icons/ri";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const TutorSkeleton: React.FC = () => (
  <div className='rounded-2xl bg-white border border-black/[0.06] p-6 animate-pulse motion-reduce:animate-none space-y-4'>
    <div className='flex items-center gap-4'>
      <div className='h-14 w-14 rounded-full bg-black/[0.07]' />
      <div className='flex-1 space-y-2'>
        <div className='h-4 w-2/3 rounded bg-black/[0.07]' />
        <div className='h-3 w-1/2 rounded bg-black/[0.05]' />
      </div>
    </div>
    <div className='h-3.5 w-full rounded bg-black/[0.05]' />
    <div className='h-3.5 w-4/5 rounded bg-black/[0.05]' />
  </div>
);

const ListAllInstructors: React.FC = () => {
  const [instructors, setInstructors] = useState<InstructorApiResponse[]>([]);
  const [categories, setCategories] = useState<ApiResponseCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const [instRes, catRes] = await Promise.all([
        getAllInstructors(),
        getAllCategories().catch(() => ({ data: [] })),
      ]);
      const raw = instRes?.data?.data;
      const list = Array.isArray(raw)
        ? raw.filter(
            (i: InstructorApiResponse) =>
              i.isVerified !== false && !(i as any).isBlocked
          )
        : [];
      setInstructors(list);
      setCategories(Array.isArray(catRes?.data) ? catRes.data : []);
    } catch {
      setInstructors([]);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredInstructors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return instructors.filter((instructor) => {
      const fullName = `${instructor.firstName} ${instructor.lastName}`.toLowerCase();
      const skills = (instructor.skills || "").toLowerCase();
      const subjectsText = Array.isArray(instructor.subjects)
        ? instructor.subjects.join(" ").toLowerCase()
        : "";
      const matchesSearch =
        !q ||
        fullName.includes(q) ||
        skills.includes(q) ||
        subjectsText.includes(q);
      const matchesSubject =
        !selectedSubject ||
        (Array.isArray(instructor.subjects) &&
          instructor.subjects.some(
            (s) => s.toLowerCase() === selectedSubject.toLowerCase()
          ));
      return matchesSearch && matchesSubject;
    });
  }, [instructors, searchQuery, selectedSubject]);

  const hasActiveFilters = Boolean(searchQuery.trim() || selectedSubject);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedSubject("");
  };

  return (
    <div className='bg-[#FBFBFD]'>
      <section className='mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-8 sm:pt-14 border-b border-black/[0.07]'>
        <div className='flex flex-col gap-5 md:flex-row md:items-end md:justify-between'>
          <div>
            <h1 className='text-[30px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[40px] leading-tight'>
              Tutors
            </h1>
            <p className='mt-1.5 text-[15px] text-[#515154]'>
              {isLoading
                ? "Loading verified instructors..."
                : hasError
                ? "Instructor directory is temporarily unavailable."
                : `${filteredInstructors.length} verified ${
                    filteredInstructors.length === 1
                      ? "instructor"
                      : "instructors"
                  }${hasActiveFilters ? " matching your filters" : ""}`}
            </p>
          </div>

          <div className='relative w-full md:w-80'>
            <RiSearchLine
              aria-hidden='true'
              className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E6E73]'
              size={17}
            />
            <label htmlFor='tutors-search' className='sr-only'>
              Search instructors by name, skill, or specialty
            </label>
            <input
              id='tutors-search'
              type='search'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full min-h-[44px] pl-10 pr-4 rounded-full bg-white border border-black/[0.12] text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] focus:border-[#0071E3] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 transition-all'
              placeholder='Search by name or skill...'
            />
          </div>
        </div>

        {categories.length > 0 && (
          <div
            role='group'
            aria-label='Filter by specialty'
            className='mt-6 flex flex-wrap items-center gap-2'
          >
            <button
              type='button'
              aria-pressed={selectedSubject === ""}
              onClick={() => setSelectedSubject("")}
              className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors ${focusRing} ${
                selectedSubject === ""
                  ? "bg-[#1D1D1F] text-white"
                  : "bg-white text-[#515154] border border-black/[0.08] hover:border-black/20 hover:text-[#1D1D1F]"
              }`}
            >
              All specialties
            </button>
            {categories.map((cat) => {
              const active = selectedSubject === cat.name;
              return (
                <button
                  key={cat._id}
                  type='button'
                  aria-pressed={active}
                  onClick={() => setSelectedSubject(cat.name)}
                  className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors ${focusRing} ${
                    active
                      ? "bg-[#1D1D1F] text-white"
                      : "bg-white text-[#515154] border border-black/[0.08] hover:border-black/20 hover:text-[#1D1D1F]"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
            {hasActiveFilters && (
              <button
                type='button'
                onClick={clearFilters}
                className={`ml-auto text-[13px] font-medium text-[#0071E3] hover:underline rounded py-1 ${focusRing}`}
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </section>

      <section className='mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12'>
        {isLoading ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 6 }).map((_, idx) => (
              <TutorSkeleton key={idx} />
            ))}
          </div>
        ) : hasError ? (
          <div
            role='alert'
            className='rounded-2xl bg-white border border-black/[0.08] px-6 py-8 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'
          >
            <div className='max-w-lg'>
              <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
                Unable to load instructor profiles
              </h2>
              <p className='mt-1 text-[14px] text-[#515154]'>
                There was a problem loading the tutor directory. Please try
                again.
              </p>
            </div>
            <button
              type='button'
              onClick={loadData}
              className='apple-btn-primary px-6 text-[14px] shrink-0 self-start sm:self-auto'
            >
              Try again
            </button>
          </div>
        ) : filteredInstructors.length > 0 ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {filteredInstructors.map((instructor) => (
              <Link
                key={instructor._id}
                to={`/tutors/${instructor._id}`}
                className={`block h-full rounded-2xl ${focusRing}`}
              >
                <InstructorCard {...instructor} />
              </Link>
            ))}
          </div>
        ) : hasActiveFilters ? (
          <div className='rounded-2xl bg-white border border-black/[0.08] px-6 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div>
              <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
                No instructors match your filters
              </h2>
              <p className='mt-1 text-[14px] text-[#515154]'>
                Try adjusting your search or clearing the specialty filter.
              </p>
            </div>
            <button
              type='button'
              onClick={clearFilters}
              className='apple-btn-secondary px-5 text-[14px] shrink-0 self-start sm:self-auto'
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className='rounded-2xl bg-white border border-black/[0.08] px-6 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div>
              <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
                No approved instructors listed yet
              </h2>
              <p className='mt-1 text-[14px] text-[#515154]'>
                Interested in publishing courses on TutorTrek? Submit an
                instructor application.
              </p>
            </div>
            <Link
              to='/instructors/register'
              className='apple-btn-secondary px-5 text-[14px] shrink-0 self-start sm:self-auto'
            >
              Apply to teach
            </Link>
          </div>
        )}

        {/* Always-visible Instructor Recruitment Callout with verified 3-step flow */}
        <div className='mt-12 pt-8 border-t border-black/[0.07]'>
          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div className='max-w-xl'>
              <h2 className='text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]'>
                Teach on TutorTrek?
              </h2>
              <p className='mt-1 text-[14px] leading-relaxed text-[#515154]'>
                Share practical expertise through structured video courses,
                lesson quizzes, and study guides.
              </p>
            </div>
            <Link
              to='/instructors/register'
              className='apple-btn-primary px-6 text-[14px] shrink-0 self-start sm:self-auto'
            >
              Apply as an instructor
            </Link>
          </div>

          <ol className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 text-[13.5px] text-[#515154]'>
            <li className='border-t border-black/[0.06] pt-3.5'>
              <span className='font-semibold text-[#1D1D1F]'>
                1. Submit application
              </span>
              <p className='mt-1'>
                Share your background, subjects, profile photo, and credentials.
              </p>
            </li>
            <li className='border-t border-black/[0.06] pt-3.5'>
              <span className='font-semibold text-[#1D1D1F]'>
                2. Account review
              </span>
              <p className='mt-1'>
                An administrator reviews your application before approving
                instructor access.
              </p>
            </li>
            <li className='border-t border-black/[0.06] pt-3.5'>
              <span className='font-semibold text-[#1D1D1F]'>
                3. Publish courses
              </span>
              <p className='mt-1'>
                Once approved, add courses, video lessons, PDF guidelines, and
                quizzes from the instructor studio.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
};

export default ListAllInstructors;
