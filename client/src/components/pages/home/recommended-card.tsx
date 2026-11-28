import { ApiResponseRecommended } from "../../../api/types/apiResponses/api-response-home-page-listing";
import { USER_AVATAR } from "../../../constants/common";

interface Props {
  courseInfo: ApiResponseRecommended;
}

const RecommendedCard: React.FC<Props> = ({ courseInfo }) => {
  const { course, instructor, media } = courseInfo;
  const imageUrl = media?.thumbnailUrl;
  const profileUrl = media?.profileUrl || USER_AVATAR;
  const instructorName = `${instructor?.firstName ?? ""} ${
    instructor?.lastName ?? ""
  }`.trim();

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-black/[0.06] transition-all duration-300 hover:shadow-appleMd hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
      <div className='aspect-[16/10] w-full overflow-hidden bg-[#E8E8ED]'>
        <img
          src={imageUrl}
          alt={course?.name}
          loading='lazy'
          className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
        />
      </div>

      <div className='flex flex-1 flex-col justify-between p-5'>
        <h3 className='text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#1D1D1F] line-clamp-2 group-hover:text-[#0071E3] transition-colors'>
          {course?.name}
        </h3>

        <div className='mt-5 flex items-center gap-2.5 pt-3.5 border-t border-black/[0.05]'>
          <img
            src={profileUrl}
            alt={instructorName}
            className='h-6 w-6 rounded-full object-cover ring-1 ring-black/10 shrink-0'
          />
          <span className='truncate text-[13px] text-[#6E6E73]'>
            {instructorName || "TutorTrek Instructor"}
          </span>
        </div>
      </div>
    </article>
  );
};

export default RecommendedCard;
