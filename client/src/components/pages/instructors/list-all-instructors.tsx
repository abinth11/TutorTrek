import React, { useEffect, useState, useMemo } from "react";
import InstructorCard from "./instructor-card";
import { Link } from "react-router-dom";
import { getAllInstructors } from "../../../api/endpoints/instructor-management";
import { getAllCategories } from "../../../api/endpoints/category";
import { InstructorApiResponse } from "../../../api/types/apiResponses/api-response-instructors";
import { ApiResponseCategory } from "../../../api/types/apiResponses/api-response-category";
import { toast } from "react-toastify";
import ShimmerListAllInstructors from "../../shimmer/shimmer-list-all-instructors";
import { RiSearchLine } from "react-icons/ri";

const ListAllInstructors: React.FC = () => {
  const [instructors, setInstructors] = useState<InstructorApiResponse[]>([]);
  const [categories, setCategories] = useState<ApiResponseCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [instRes, catRes] = await Promise.all([
          getAllInstructors(),
          getAllCategories().catch(() => ({ data: [] })),
        ]);
        const list = (instRes?.data?.data || []).filter(
          (i: InstructorApiResponse) => i.isVerified !== false
        );
        setInstructors(list);
        setCategories(catRes?.data || []);
      } catch {
        toast.error("Failed to load instructors", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredInstructors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return instructors.filter((instructor) => {
      const fullName = `${instructor.firstName} ${instructor.lastName}`.toLowerCase();
      const skills = (instructor.skills || "").toLowerCase();
      const matchesSearch = !q || fullName.includes(q) || skills.includes(q);
      const matchesSubject =
        !selectedSubject ||
        (Array.isArray(instructor.subjects) &&
          instructor.subjects.some(
            (s) => s.toLowerCase() === selectedSubject.toLowerCase()
          ));
      return matchesSearch && matchesSubject;
    });
  }, [instructors, searchQuery, selectedSubject]);

  if (isLoading) {
    return <ShimmerListAllInstructors />;
  }

  return (
    <div className='bg-[#F5F5F7] min-h-screen'>
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 pt-12 pb-8'>
          <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
            <div>
              <h1 className='text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[42px] leading-tight'>
                Tutors
              </h1>
              <p className='mt-2 text-[16px] text-[#6E6E73]'>
                Meet the engineers, designers, and researchers teaching on
                TutorTrek.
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
                placeholder='Search by name or skill...'
              />
            </div>
          </div>

          <div className='mt-7 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none'>
            <button
              type='button'
              onClick={() => setSelectedSubject("")}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                selectedSubject === ""
                  ? "bg-[#1D1D1F] text-white"
                  : "bg-[#F5F5F7] text-[#6E6E73] hover:bg-black/[0.07] hover:text-[#1D1D1F]"
              }`}
            >
              All Specialties
            </button>
            {categories.map((cat) => {
              const active = selectedSubject === cat.name;
              return (
                <button
                  key={cat._id}
                  type='button'
                  onClick={() => setSelectedSubject(cat.name)}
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

      <section className='mx-auto max-w-6xl px-6 py-12'>
        {filteredInstructors.length > 0 ? (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {filteredInstructors.map((instructor) => (
              <Link
                key={instructor._id}
                to={`/tutors/${instructor._id}`}
                className='block h-full'
              >
                <InstructorCard {...instructor} />
              </Link>
            ))}
          </div>
        ) : (
          <div className='rounded-2xl bg-white border border-black/[0.06] py-16 px-6 text-center'>
            <h3 className='text-[17px] font-semibold text-[#1D1D1F]'>
              No instructors found
            </h3>
            <p className='mt-1 text-[14px] text-[#6E6E73]'>
              Try adjusting your search or clearing the specialty filter.
            </p>
            {(searchQuery || selectedSubject) && (
              <button
                type='button'
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSubject("");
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

export default ListAllInstructors;
