import { InstructorApiResponse } from "../../../api/types/apiResponses/api-response-instructors";
import { USER_AVATAR } from "../../../constants/common";

const InstructorCard: React.FC<InstructorApiResponse> = ({
  firstName,
  lastName,
  subjects,
  qualification,
  profileUrl,
  about,
}) => {
  const fullName = `${firstName ?? ""} ${lastName ?? ""}`.trim();
  const subjectList = Array.isArray(subjects) ? subjects : [];

  return (
    <article className='group flex h-full flex-col justify-between rounded-2xl bg-white border border-black/[0.06] p-6 transition-all duration-300 hover:shadow-appleMd hover:-translate-y-0.5'>
      <div>
        <div className='flex items-center gap-4'>
          <img
            src={profileUrl || USER_AVATAR}
            alt={fullName}
            className='h-16 w-16 rounded-full object-cover ring-1 ring-black/10 shrink-0'
          />
          <div className='min-w-0'>
            <h3 className='text-[17px] font-semibold tracking-[-0.015em] text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate'>
              {fullName}
            </h3>
            {qualification && (
              <p className='mt-0.5 text-[13px] text-[#6E6E73] line-clamp-1'>
                {qualification}
              </p>
            )}
          </div>
        </div>

        <p className='mt-4 text-[14px] leading-relaxed text-[#6E6E73] line-clamp-3'>
          {about}
        </p>
      </div>

      {subjectList.length > 0 && (
        <div className='mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-black/[0.05]'>
          {subjectList.slice(0, 3).map((subj) => (
            <span
              key={subj}
              className='rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]'
            >
              {subj}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};

export default InstructorCard;
