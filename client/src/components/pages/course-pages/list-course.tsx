import React, { useCallback, useEffect, useMemo, useState } from "react";
import CourseCard from "./course-card";
import {
  getAllCourses,
  searchCourse,
} from "../../../api/endpoints/course/course";
import { getAllCategories } from "../../../api/endpoints/category";
import { ApiResponseCategory } from "../../../api/types/apiResponses/api-response-category";
import { CourseInterface } from "../../../types/course";
import { Link, useSearchParams } from "react-router-dom";
import { RiSearchLine } from "react-icons/ri";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { debounce } from "lodash";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"] as const;
const PRICE_FILTERS = ["All", "Free", "Paid"] as const;
type SortOption = "default" | "rating" | "duration" | "price-asc";

const CourseSkeleton: React.FC = () => (
  <div className='rounded-2xl bg-white border border-black/[0.06] overflow-hidden animate-pulse motion-reduce:animate-none'>
    <div className='aspect-[16/10] bg-black/[0.06]' />
    <div className='p-5 space-y-3'>
      <div className='h-3 w-28 rounded bg-black/[0.05]' />
      <div className='h-4 w-4/5 rounded bg-black/[0.07]' />
      <div className='h-3.5 w-full rounded bg-black/[0.05]' />
      <div className='pt-4 flex items-center justify-between'>
        <div className='h-4 w-16 rounded bg-black/[0.07]' />
        <div className='h-4 w-10 rounded bg-black/[0.05]' />
      </div>
    </div>
  </div>
);

const ListCourse: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState<CourseInterface[]>([]);
  const [categories, setCategories] = useState<ApiResponseCategory[]>([]);
  const [categoriesError, setCategoriesError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>(
    searchParams.get("q") || ""
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get("category") || ""
  );
  const [selectedLevel, setSelectedLevel] = useState<string>(
    searchParams.get("level") || "All"
  );
  const [selectedPrice, setSelectedPrice] = useState<string>(
    searchParams.get("price") || "All"
  );
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "default"
  );

  useEffect(() => {
    const next = new URLSearchParams();
    if (searchQuery.trim()) next.set("q", searchQuery.trim());
    if (selectedCategory) next.set("category", selectedCategory);
    if (selectedLevel !== "All") next.set("level", selectedLevel);
    if (selectedPrice !== "All") next.set("price", selectedPrice);
    if (sortBy !== "default") next.set("sort", sortBy);
    setSearchParams(next, { replace: true });
  }, [
    searchQuery,
    selectedCategory,
    selectedLevel,
    selectedPrice,
    sortBy,
    setSearchParams,
  ]);

  const fetchCategories = useCallback(() => {
    setCategoriesError(false);
    getAllCategories()
      .then((res) => setCategories(Array.isArray(res?.data) ? res.data : []))
      .catch(() => {
        setCategories([]);
        setCategoriesError(true);
      });
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const fetchCoursesNow = useCallback(async (q: string, cat: string) => {
    setIsLoading(true);
    setHasError(false);
    try {
      if (q.trim() !== "" || cat.trim() !== "") {
        const response = await searchCourse(q.trim(), cat.trim());
        const list = response?.data?.data ?? response?.data ?? [];
        setCourses(Array.isArray(list) ? list : []);
      } else {
        const response = await getAllCourses();
        const list = response?.data?.data ?? response?.data ?? [];
        setCourses(Array.isArray(list) ? list : []);
      }
    } catch {
      setCourses([]);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const debounced = debounce(() => {
      fetchCoursesNow(searchQuery, selectedCategory);
    }, 220);
    debounced();
    return () => {
      debounced.cancel();
    };
  }, [searchQuery, selectedCategory, fetchCoursesNow]);

  const filteredCourses = useMemo(() => {
    let list = courses.filter((course) => {
      const matchesLevel =
        selectedLevel === "All" ||
        (course.level || "").toLowerCase() === selectedLevel.toLowerCase();
      const matchesPrice =
        selectedPrice === "All" ||
        (selectedPrice === "Free" && !course.isPaid) ||
        (selectedPrice === "Paid" && Boolean(course.isPaid));
      return matchesLevel && matchesPrice;
    });

    if (sortBy === "rating") {
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "duration") {
      list = [...list].sort((a, b) => (a.duration || 0) - (b.duration || 0));
    } else if (sortBy === "price-asc") {
      list = [...list].sort(
        (a, b) => (a.isPaid ? a.price || 0 : 0) - (b.isPaid ? b.price || 0 : 0)
      );
    }
    return list;
  }, [courses, selectedLevel, selectedPrice, sortBy]);

  const activeFilterChips: { key: string; label: string; onRemove: () => void }[] =
    [];
  if (searchQuery.trim()) {
    activeFilterChips.push({
      key: "q",
      label: `Search: "${searchQuery.trim()}"`,
      onRemove: () => setSearchQuery(""),
    });
  }
  if (selectedCategory) {
    activeFilterChips.push({
      key: "category",
      label: `Topic: ${selectedCategory}`,
      onRemove: () => setSelectedCategory(""),
    });
  }
  if (selectedLevel !== "All") {
    activeFilterChips.push({
      key: "level",
      label: `Level: ${selectedLevel}`,
      onRemove: () => setSelectedLevel("All"),
    });
  }
  if (selectedPrice !== "All") {
    activeFilterChips.push({
      key: "price",
      label: `Price: ${selectedPrice}`,
      onRemove: () => setSelectedPrice("All"),
    });
  }

  const hasActiveFilters = activeFilterChips.length > 0 || sortBy !== "default";

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedLevel("All");
    setSelectedPrice("All");
    setSortBy("default");
  };

  return (
    <div className='bg-[#FBFBFD]'>
      {/* Header & Discovery Controls */}
      <section className='mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-7 sm:pt-14 border-b border-black/[0.07]'>
        <div className='flex flex-col gap-5 md:flex-row md:items-end md:justify-between'>
          <div>
            <h1 className='text-[30px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[40px] leading-tight'>
              Courses
            </h1>
            <p className='mt-1.5 text-[15px] text-[#515154]' aria-live='polite'>
              {isLoading
                ? "Loading course catalog..."
                : hasError
                ? "Course catalog is temporarily unavailable."
                : `${filteredCourses.length} ${
                    filteredCourses.length === 1 ? "course" : "courses"
                  }${hasActiveFilters ? " matching your filters" : " available"}`}
            </p>
          </div>

          <div className='relative w-full md:w-80'>
            <RiSearchLine
              aria-hidden='true'
              className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E6E73]'
              size={17}
            />
            <label htmlFor='catalog-search' className='sr-only'>
              Search courses
            </label>
            <input
              id='catalog-search'
              type='search'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full min-h-[44px] pl-10 pr-4 rounded-full bg-white border border-black/[0.12] text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] focus:border-[#0071E3] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 transition-all'
              placeholder='Search by title or keyword...'
            />
          </div>
        </div>

        {/* Category Filter Chips (with compact error retry if categories fail) */}
        {categories.length > 0 ? (
          <div
            role='group'
            aria-label='Filter by topic'
            className='mt-6 flex flex-wrap items-center gap-2'
          >
            <button
              type='button'
              aria-pressed={selectedCategory === ""}
              onClick={() => setSelectedCategory("")}
              className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors ${focusRing} ${
                selectedCategory === ""
                  ? "bg-[#1D1D1F] text-white"
                  : "bg-white text-[#515154] border border-black/[0.08] hover:border-black/20 hover:text-[#1D1D1F]"
              }`}
            >
              All topics
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat._id}
                  type='button'
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat.name)}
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
          </div>
        ) : categoriesError ? (
          <div className='mt-5 flex flex-wrap items-center gap-3 text-[13px] text-[#515154]'>
            <span>Topic filters could not be loaded.</span>
            <button
              type='button'
              onClick={fetchCategories}
              className={`font-medium text-[#0071E3] hover:underline rounded ${focusRing}`}
            >
              Retry topics
            </button>
          </div>
        ) : null}

        {/* Secondary Filters: Level, Price, Sort */}
        <div className='mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.06]'>
          <div className='flex flex-wrap items-center gap-2.5'>
            <label className='inline-flex items-center'>
              <span className='sr-only'>Filter by level</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className={`min-h-[36px] rounded-full bg-white border border-black/[0.1] px-3.5 py-1 text-[13px] font-medium text-[#1D1D1F] ${focusRing}`}
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl === "All" ? "All levels" : lvl}
                  </option>
                ))}
              </select>
            </label>

            <label className='inline-flex items-center'>
              <span className='sr-only'>Filter by price</span>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className={`min-h-[36px] rounded-full bg-white border border-black/[0.1] px-3.5 py-1 text-[13px] font-medium text-[#1D1D1F] ${focusRing}`}
              >
                {PRICE_FILTERS.map((pf) => (
                  <option key={pf} value={pf}>
                    {pf === "All" ? "Free & Paid" : pf}
                  </option>
                ))}
              </select>
            </label>

            <label className='inline-flex items-center'>
              <span className='sr-only'>Sort courses</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className={`min-h-[36px] rounded-full bg-white border border-black/[0.1] px-3.5 py-1 text-[13px] font-medium text-[#1D1D1F] ${focusRing}`}
              >
                <option value='default'>Sort: Featured</option>
                <option value='rating'>Sort: Highest rated</option>
                <option value='duration'>Sort: Shortest duration</option>
                <option value='price-asc'>Sort: Price low to high</option>
              </select>
            </label>
          </div>

          {hasActiveFilters && (
            <button
              type='button'
              onClick={clearAllFilters}
              className={`text-[13px] font-medium text-[#0071E3] hover:underline rounded py-1 ${focusRing}`}
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Removable Active Filter Chips */}
        {activeFilterChips.length > 0 && (
          <div className='mt-3 flex flex-wrap items-center gap-2'>
            {activeFilterChips.map((chip) => (
              <button
                key={chip.key}
                type='button'
                onClick={chip.onRemove}
                aria-label={`Remove ${chip.label} filter`}
                className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-full bg-[#0071E3]/[0.09] px-3 py-1 text-[12px] font-medium text-[#0071E3] hover:bg-[#0071E3]/[0.16] transition-colors ${focusRing}`}
              >
                <span>{chip.label}</span>
                <XMarkIcon className='h-3.5 w-3.5' aria-hidden='true' />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Course Grid / Distinct Error & Empty States */}
      <section className='mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12'>
        {isLoading ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 6 }).map((_, index) => (
              <CourseSkeleton key={index} />
            ))}
          </div>
        ) : hasError ? (
          <div
            role='alert'
            className='rounded-xl bg-white border border-black/[0.08] px-5 py-5 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'
          >
            <div>
              <h2 className='text-[15px] font-semibold text-[#1D1D1F]'>
                Unable to load courses
              </h2>
              <p className='mt-0.5 text-[14px] text-[#515154]'>
                There was a problem connecting to the catalog. Please try again.
              </p>
            </div>
            <button
              type='button'
              onClick={() => fetchCoursesNow(searchQuery, selectedCategory)}
              className='apple-btn-primary px-5 text-[14px] shrink-0 self-start sm:self-auto'
            >
              Try again
            </button>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {filteredCourses.map((course: CourseInterface) => (
              <Link
                to={course._id}
                key={course._id}
                className={`block h-full rounded-2xl ${focusRing}`}
              >
                <CourseCard {...course} />
              </Link>
            ))}
          </div>
        ) : hasActiveFilters ? (
          <div className='rounded-xl bg-white border border-black/[0.08] px-5 py-6 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div>
              <h2 className='text-[15px] font-semibold text-[#1D1D1F]'>
                No courses match your current filters
              </h2>
              <p className='mt-0.5 text-[14px] text-[#515154]'>
                Try removing one of your active filters or searching a broader
                term.
              </p>
            </div>
            <button
              type='button'
              onClick={clearAllFilters}
              className='apple-btn-secondary px-5 text-[14px] shrink-0 self-start sm:self-auto'
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className='rounded-xl bg-white border border-black/[0.08] px-5 py-6 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div>
              <h2 className='text-[15px] font-semibold text-[#1D1D1F]'>
                No courses published yet
              </h2>
              <p className='mt-0.5 text-[14px] text-[#515154]'>
                Courses will appear here once published by approved instructors.
              </p>
            </div>
            <Link
              to='/tutors'
              className='apple-btn-secondary px-5 text-[14px] shrink-0 self-start sm:self-auto'
            >
              Meet the instructors
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default ListCourse;
