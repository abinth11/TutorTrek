import React, { useEffect, useState } from "react";
import CourseCard from "./course-card";
import {
  getAllCourses,
  searchCourse,
} from "../../../api/endpoints/course/course";
import { getAllCategories } from "../../../api/endpoints/category";
import { ApiResponseCategory } from "../../../api/types/apiResponses/api-response-category";
import { toast } from "react-toastify";
import { CourseInterface } from "../../../types/course";
import { Link, useSearchParams } from "react-router-dom";
import { RiSearchLine } from "react-icons/ri";
import { debounce } from "lodash";

const CourseSkeleton: React.FC = () => (
  <div className='rounded-2xl bg-white border border-black/[0.06] overflow-hidden animate-pulse'>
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
  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState<CourseInterface[]>([]);
  const [categories, setCategories] = useState<ApiResponseCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string>(
    searchParams.get("q") || ""
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get("category") || ""
  );

  useEffect(() => {
    getAllCategories()
      .then((res) => setCategories(res?.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await getAllCourses();
        setCourses(response?.data?.data || response?.data || []);
      } catch (error: any) {
        toast.error(error?.data?.message || "Failed to load courses", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      } finally {
        setIsLoading(false);
      }
    };

    const debouncedSearch = debounce(async () => {
      if (searchQuery.trim() !== "" || selectedCategory.trim() !== "") {
        try {
          const response = await searchCourse(
            searchQuery.trim(),
            selectedCategory.trim()
          );
          const list = response?.data?.data ?? response?.data ?? [];
          setCourses(Array.isArray(list) ? list : []);
        } catch {
          toast.error("Failed to search courses", {
            position: toast.POSITION.BOTTOM_RIGHT,
          });
        } finally {
          setIsLoading(false);
        }
      } else {
        fetchCourse();
      }
    }, 220);

    debouncedSearch();
    return () => {
      debouncedSearch.cancel();
    };
  }, [searchQuery, selectedCategory]);

  return (
    <div className='bg-[#F5F5F7] min-h-screen'>
      {/* Header & Filter Bar */}
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 pt-12 pb-8'>
          <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
            <div>
              <h1 className='text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[42px] leading-tight'>
                Courses
              </h1>
              <p className='mt-2 text-[16px] text-[#6E6E73]'>
                {courses.length} structured video courses across engineering,
                AI, cloud, and design.
              </p>
            </div>

            <div className='relative w-full md:w-80'>
              <RiSearchLine
                className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#86868B]'
                size={17}
              />
              <input
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full h-11 pl-10 pr-4 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-[14px] text-[#1D1D1F] placeholder-[#86868B] focus:bg-white focus:border-[#0071E3] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 transition-all'
                placeholder='Search courses...'
              />
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <div className='mt-7 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none'>
            <button
              type='button'
              onClick={() => setSelectedCategory("")}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                selectedCategory === ""
                  ? "bg-[#1D1D1F] text-white"
                  : "bg-[#F5F5F7] text-[#6E6E73] hover:bg-black/[0.07] hover:text-[#1D1D1F]"
              }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat._id}
                  type='button'
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#1D1D1F] text-white"
                      : "bg-[#F5F5F7] text-[#6E6E73] hover:bg-black/[0.07] hover:text-[#1D1D1F]"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className='mx-auto max-w-6xl px-6 py-12'>
        {isLoading ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 6 }).map((_, index) => (
              <CourseSkeleton key={index} />
            ))}
          </div>
        ) : courses.length > 0 ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {courses.map((course: CourseInterface) => (
              <Link
                to={course._id}
                key={course._id}
                className='block h-full'
              >
                <CourseCard {...course} />
              </Link>
            ))}
          </div>
        ) : (
          <div className='rounded-2xl bg-white border border-black/[0.06] py-16 px-6 text-center'>
            <h3 className='text-[17px] font-semibold text-[#1D1D1F]'>
              No courses match your filters
            </h3>
            <p className='mt-1 text-[14px] text-[#6E6E73]'>
              Try a different keyword or view all categories.
            </p>
            {(searchQuery || selectedCategory) && (
              <button
                type='button'
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("");
                }}
                className='apple-btn-secondary mt-5'
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default ListCourse;
