import { StarIcon } from "@heroicons/react/24/solid";
import { formatToINR } from "../../../utils/helpers";
import { CourseInterface } from "../../../types/course";

const CourseCard: React.FC<CourseInterface> = ({
  rating,
  price,
  isPaid,
  title,
  thumbnailUrl,
  description,
  category,
  level,
  duration,
}) => {
  const safeRating =
    typeof rating === "number" && !Number.isNaN(rating)
      ? rating.toFixed(1)
      : "0.0";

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
          <div className='flex items-center flex-wrap gap-x-1.5 gap-y-1 text-[12px] text-[#6E6E73] mb-2'>
            {category && (
              <span className='font-medium text-[#1D1D1F]'>{category}</span>
            )}
            {category && level && <span>&middot;</span>}
            {level && <span>{level}</span>}
            {duration ? (
              <>
                <span>&middot;</span>
                <span>{duration} hrs</span>
              </>
            ) : null}
          </div>
          <h3 className='text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#1D1D1F] line-clamp-2 group-hover:text-[#0071E3] transition-colors'>
            {title}
          </h3>
          <p className='mt-2 text-[13.5px] leading-relaxed text-[#6E6E73] line-clamp-2'>
            {description}
          </p>
        </div>

        <div className='mt-5 flex items-center justify-between pt-3.5 border-t border-black/[0.05]'>
          <div className='text-[15px] font-semibold tracking-tight text-[#1D1D1F] tabular-nums'>
            {isPaid ? (
              formatToINR(price)
            ) : (
              <span className='inline-flex items-center rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-[12px] font-semibold text-[#1B5E20]'>
                Free
              </span>
            )}
          </div>
          <div className='inline-flex items-center gap-1 text-[13px] font-medium text-[#1D1D1F] tabular-nums'>
            <StarIcon className='h-3.5 w-3.5 text-[#F59E0B]' />
            <span>{safeRating}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CourseCard;
