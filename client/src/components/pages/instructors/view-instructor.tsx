import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getIndividualInstructors } from "../../../api/endpoints/instructor-management";
import { InstructorApiResponse } from "../../../api/types/apiResponses/api-response-instructors";
import { toast } from "react-toastify";
import ViewInstructorShimmer from "components/shimmer/view-instructor-shimmer";
import { USER_AVATAR } from "../../../constants/common";

const ViewInstructor: React.FC = () => {
  const [instructor, setInstructor] = useState<InstructorApiResponse | null>(
    null
  );
  const { tutorId } = useParams();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchInstructor = async () => {
      try {
        setIsLoading(true);
        const response = await getIndividualInstructors(tutorId ?? "");
        setInstructor(response?.data?.data || null);
      } catch {
        toast.error("Failed to load instructor profile", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchInstructor();
  }, [tutorId]);

  if (isLoading) {
    return <ViewInstructorShimmer />;
  }

  const fullName = `${instructor?.firstName ?? ""} ${
    instructor?.lastName ?? ""
  }`.trim();
  const skillTags = (instructor?.skills || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className='bg-[#F5F5F7] min-h-screen pb-16'>
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-5xl px-6 py-10'>
          <Link
            to='/tutors'
            className='text-[13px] font-medium text-[#0071E3] hover:underline'
          >
            &lsaquo; All Tutors
          </Link>

          <div className='mt-6 flex flex-col sm:flex-row sm:items-center gap-6'>
            <img
              src={instructor?.profileUrl || USER_AVATAR}
              alt={fullName}
              className='h-24 w-24 rounded-full object-cover ring-1 ring-black/10 shrink-0'
            />
            <div>
              <h1 className='text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F]'>
                {fullName}
              </h1>
              {instructor?.qualification && (
                <p className='mt-1 text-[16px] text-[#6E6E73]'>
                  {instructor.qualification}
                </p>
              )}
              {Array.isArray(instructor?.subjects) &&
                instructor!.subjects.length > 0 && (
                  <div className='mt-3 flex flex-wrap gap-2'>
                    {instructor!.subjects.map((subj) => (
                      <span
                        key={subj}
                        className='rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]'
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                )}
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-5xl px-6 pt-10'>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-12'>
          <div className='md:col-span-8 space-y-6'>
            <div className='rounded-2xl bg-white border border-black/[0.06] p-7'>
              <h2 className='text-[18px] font-semibold text-[#1D1D1F] mb-3'>
                About
              </h2>
              <p className='text-[15px] leading-relaxed text-[#6E6E73]'>
                {instructor?.about}
              </p>
            </div>

            {instructor?.experience && (
              <div className='rounded-2xl bg-white border border-black/[0.06] p-7'>
                <h2 className='text-[18px] font-semibold text-[#1D1D1F] mb-3'>
                  Experience
                </h2>
                <p className='text-[15px] leading-relaxed text-[#6E6E73]'>
                  {instructor.experience}
                </p>
              </div>
            )}
          </div>

          <div className='md:col-span-4'>
            {skillTags.length > 0 && (
              <div className='rounded-2xl bg-white border border-black/[0.06] p-6'>
                <h2 className='text-[16px] font-semibold text-[#1D1D1F] mb-4'>
                  Skills &amp; Tools
                </h2>
                <div className='flex flex-wrap gap-2'>
                  {skillTags.map((skill) => (
                    <span
                      key={skill}
                      className='rounded-full bg-[#F5F5F7] px-3 py-1 text-[12.5px] font-medium text-[#1D1D1F]'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ViewInstructor;
