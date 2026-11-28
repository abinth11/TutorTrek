import { CourseInterface } from "../../../types/course";
import { BsPlayFill } from "react-icons/bs";

const MyCourseCard: React.FC<CourseInterface> = ({
  title,
  thumbnailUrl,
  description,
  duration,
  category,
  level,
}) => {
  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-black/[0.06] transition-all duration-300 hover:shadow-appleMd hover:-translate-y-0.5'>
      <div className='aspect-[16/10] w-full overflow-hidden bg-[#E8E8ED]'>
        <img
          src={thumbnailUrl}
          alt={title}
          className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]'
        />
      </div>

      <div className='flex flex-1 flex-col justify-between p-5'>
        <div>
          <div className='flex items-center gap-1.5 text-[12px] text-[#6E6E73] mb-2'>
            {category && (
              <span className='font-medium text-[#1D1D1F]'>{category}</span>
            )}
            {category && level && <span>&middot;</span>}
            {duration ? <span>{duration} hrs</span> : null}
          </div>
          <h3 className='text-[16px] font-semibold leading-snug text-[#1D1D1F] line-clamp-2 group-hover:text-[#0071E3] transition-colors'>
            {title}
          </h3>
          <p className='mt-2 text-[13.5px] leading-relaxed text-[#6E6E73] line-clamp-2'>
            {description}
          </p>
        </div>

        <div className='mt-5 pt-3.5 border-t border-black/[0.05]'>
          <span className='inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0071E3]'>
            <BsPlayFill className='text-base' />
            Continue Learning
          </span>
        </div>
      </div>
    </article>
  );
};

export default MyCourseCard;
