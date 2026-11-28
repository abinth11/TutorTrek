import React from "react";
import { InstructorApiResponse } from "../../../api/types/apiResponses/api-response-instructors";
import { USER_AVATAR } from "../../../constants/common";

const InstructorCard: React.FC<InstructorApiResponse> = ({
  firstName,
  lastName,
  subjects,
  qualification,
  experience,
  profileUrl,
  about,
  coursesCreated,
}) => {
  const fullName = `${firstName ?? ""} ${lastName ?? ""}`.trim();
  const subjectList = Array.isArray(subjects) ? subjects : [];
  const publishedCount = Array.isArray(coursesCreated)
    ? coursesCreated.length
    : 0;

  return (
    <article className='group flex h-full flex-col justify-between rounded-2xl bg-white border border-black/[0.07] p-6 transition-all duration-300 hover:shadow-appleMd hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
      <div>
        <div className='flex items-center gap-4'>
          <img
            src={profileUrl || USER_AVATAR}
            alt={fullName}
            loading='lazy'
            className='h-14 w-14 rounded-full object-cover ring-1 ring-black/10 shrink-0'
          />
          <div className='min-w-0'>
            <h2 className='text-[16px] font-semibold tracking-[-0.015em] text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate'>
              {fullName}
            </h2>
            {qualification && (
              <p className='mt-0.5 text-[12.5px] text-[#515154] line-clamp-1'>
                {qualification}
              </p>
            )}
          </div>
        </div>

        {experience && (
          <p className='mt-4 text-[13.5px] font-medium leading-snug text-[#1D1D1F] line-clamp-2'>
            {experience}
          </p>
        )}

        {about && (
          <p className='mt-2 text-[13.5px] leading-relaxed text-[#515154] line-clamp-2'>
            {about}
          </p>
        )}
      </div>

      <div className='mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-2'>
        <div className='flex flex-wrap gap-1.5 min-w-0'>
          {subjectList.slice(0, 2).map((subj) => (
            <span
              key={subj}
              className='rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[12px] font-medium text-[#1D1D1F]'
            >
              {subj}
            </span>
          ))}
        </div>
        {publishedCount > 0 && (
          <span className='shrink-0 text-[12px] font-medium text-[#515154] tabular-nums'>
            {publishedCount} {publishedCount === 1 ? "course" : "courses"}
          </span>
        )}
      </div>
    </article>
  );
};

export default InstructorCard;
