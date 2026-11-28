import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RiSearchLine } from "react-icons/ri";
import { ApiResponseCategory } from "../../../api/types/apiResponses/api-response-category";
import { ApiResponseTrending } from "../../../api/types/apiResponses/api-response-home-page-listing";
import { USER_AVATAR } from "../../../constants/common";

interface CourseDiscoveryHeroProps {
  categories: ApiResponseCategory[];
  isLoadingCategories: boolean;
  featuredCourse?: ApiResponseTrending | null;
  isLoadingFeatured?: boolean;
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const CourseDiscoveryHero: React.FC<CourseDiscoveryHeroProps> = ({
  categories,
  isLoadingCategories,
  featuredCourse,
  isLoadingFeatured = false,
}) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/courses?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/courses");
    }
  };

  const hasFeatured = Boolean(
    featuredCourse?._id &&
      featuredCourse?.title &&
      featuredCourse?.thumbnailUrl
  );
  const showTwoColumn = isLoadingFeatured || hasFeatured;

  const instructorName = hasFeatured
    ? `${featuredCourse?.instructorFirstName ?? ""} ${
        featuredCourse?.instructorLastName ?? ""
      }`.trim()
    : "";

  return (
    <section
      aria-labelledby='hero-heading'
      className='mx-auto max-w-6xl px-4 sm:px-6 pt-9 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14'
    >
      <div
        className={
          showTwoColumn
            ? "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            : "max-w-3xl"
        }
      >
        {/* Left Column: Clear Promise, Live Course Search & Primary Action */}
        <div className={showTwoColumn ? "lg:col-span-6 min-w-0" : "min-w-0"}>
          <h1
            id='hero-heading'
            className='text-[30px] font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-[42px] lg:text-[48px] leading-[1.07]'
          >
            Technical courses designed to finish, not skim.
          </h1>

          <p className='mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[#515154] max-w-xl'>
            Search by topic or explore the catalog—every TutorTrek course brings
            together chaptered video lessons, written notes, quizzes, and peer
            discussions in one focused workspace.
          </p>

          {/* Live Course Search + Primary Catalog Action */}
          <div className='mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3'>
            <form
              onSubmit={handleSearchSubmit}
              role='search'
              aria-label='Search courses'
              className='flex flex-1 min-w-0 items-center gap-2 rounded-full bg-white border border-black/[0.12] p-1.5 pl-4 shadow-appleSm focus-within:border-[#0071E3] focus-within:ring-4 focus-within:ring-[#0071E3]/12 transition-all'
            >
              <RiSearchLine
                aria-hidden='true'
                size={17}
                className='shrink-0 text-[#6E6E73]'
              />
              <label htmlFor='hero-course-search' className='sr-only'>
                Search courses by title, topic, or keyword
              </label>
              <input
                id='hero-course-search'
                type='search'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search TypeScript, PyTorch, SQL...'
                className='w-full min-w-0 bg-transparent py-1.5 text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] focus:outline-none'
              />
              <button
                type='submit'
                className={`shrink-0 inline-flex min-h-[36px] items-center justify-center rounded-full bg-[#1D1D1F] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-black/80 ${focusRing}`}
              >
                Search
              </button>
            </form>

            <Link
              to='/courses'
              className='apple-btn-primary w-full sm:w-auto px-6 text-[14px] shrink-0'
            >
              Browse courses
            </Link>
          </div>
        </div>

        {/* Right Column: One Strong Real Course Visual (collapses cleanly when unavailable) */}
        {showTwoColumn && (
          <div className='lg:col-span-6 min-w-0'>
            {isLoadingFeatured ? (
              <div className='rounded-2xl bg-white border border-black/[0.07] overflow-hidden animate-pulse motion-reduce:animate-none'>
                <div className='aspect-[16/10] bg-black/[0.06]' />
                <div className='p-4 space-y-2'>
                  <div className='h-4 w-3/4 rounded bg-black/[0.07]' />
                  <div className='h-3 w-1/3 rounded bg-black/[0.05]' />
                </div>
              </div>
            ) : (
              hasFeatured &&
              featuredCourse && (
                <Link
                  to={`/courses/${featuredCourse._id}`}
                  className={`group block overflow-hidden rounded-2xl bg-white border border-black/[0.08] shadow-appleMd transition-shadow hover:shadow-appleLg ${focusRing}`}
                >
                  <div className='aspect-[16/10] w-full overflow-hidden bg-[#1D1D1F]'>
                    <img
                      src={featuredCourse.thumbnailUrl}
                      alt={`Course preview: ${featuredCourse.title}`}
                      className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                    />
                  </div>
                  <div className='px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-4'>
                    <div className='min-w-0'>
                      <p className='text-[11px] font-medium text-[#6E6E73]'>
                        Featured in catalog
                      </p>
                      <p className='mt-0.5 truncate text-[14px] sm:text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors'>
                        {featuredCourse.title}
                      </p>
                      {instructorName && (
                        <div className='mt-1.5 flex items-center gap-2'>
                          <img
                            src={featuredCourse.profileUrl || USER_AVATAR}
                            alt=''
                            className='h-5 w-5 rounded-full object-cover ring-1 ring-black/10 shrink-0'
                          />
                          <span className='truncate text-[12px] text-[#515154]'>
                            {instructorName}
                          </span>
                        </div>
                      )}
                    </div>
                    <span className='shrink-0 text-[13px] font-medium text-[#0071E3]'>
                      View &rsaquo;
                    </span>
                  </div>
                </Link>
              )
            )}
          </div>
        )}
      </div>

      {/* Inline Real Topic Index — gracefully omitted if unavailable */}
      {(isLoadingCategories || categories.length > 0) && (
        <div className='mt-8 sm:mt-10 pt-6 border-t border-black/[0.07]'>
          <div className='flex flex-wrap items-center gap-2'>
            <span className='text-[12px] font-medium text-[#6E6E73] mr-1'>
              Topics
            </span>
            {isLoadingCategories
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <span
                    key={idx}
                    className='h-8 w-24 rounded-full bg-black/[0.05] animate-pulse motion-reduce:animate-none'
                  />
                ))
              : categories.map((cat) => (
                  <Link
                    key={cat._id}
                    to={`/courses?category=${encodeURIComponent(cat.name)}`}
                    className={`inline-flex min-h-[36px] items-center rounded-full bg-white px-3.5 py-1 text-[13px] font-medium text-[#1D1D1F] border border-black/[0.08] transition-colors hover:border-[#0071E3]/45 hover:text-[#0071E3] ${focusRing}`}
                  >
                    {cat.name}
                  </Link>
                ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default CourseDiscoveryHero;
