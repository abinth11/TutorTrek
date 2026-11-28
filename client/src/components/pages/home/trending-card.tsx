import { ApiResponseTrending } from "../../../api/types/apiResponses/api-response-home-page-listing";
import { USER_AVATAR } from "../../../constants/common";

interface Props {
  courseInfo: ApiResponseTrending;
}

const TrendingCard: React.FC<Props> = ({ courseInfo }) => {
  const imageUrl = courseInfo?.thumbnailUrl;
  const profileUrl = courseInfo?.profileUrl || USER_AVATAR;
  const instructorName = `${courseInfo.instructorFirstName ?? ""} ${
    courseInfo.instructorLastName ?? ""
  }`.trim();
  const enrolledCount =
    (courseInfo as any)?.coursesEnrolled?.length ??
    (courseInfo as any)?.enrolledCount ??
    0;

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-black/[0.06] transition-all duration-300 hover:shadow-appleMd hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
      <div className='aspect-[16/10] w-full overflow-hidden bg-[#E8E8ED]'>
        <img
          src={imageUrl}
          alt={courseInfo.title}
          loading='lazy'
          className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
        />
      </div>

      <div className='flex flex-1 flex-col justify-between p-5'>
        <div>
          <h3 className='text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#1D1D1F] line-clamp-2 group-hover:text-[#0071E3] transition-colors'>
            {courseInfo.title}
          </h3>
        </div>

        <div className='mt-5 flex items-center justify-between pt-3.5 border-t border-black/[0.05]'>
          <div className='flex items-center gap-2.5 min-w-0'>
            <img
              src={profileUrl}
              alt={instructorName}
              className='h-6 w-6 rounded-full object-cover ring-1 ring-black/10 shrink-0'
            />
            <span className='truncate text-[13px] text-[#6E6E73]'>
              {instructorName || "TutorTrek Instructor"}
            </span>
          </div>
          {enrolledCount > 0 && (
            <span className='text-[12px] text-[#86868B] tabular-nums shrink-0'>
              {enrolledCount} enrolled
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default TrendingCard;
