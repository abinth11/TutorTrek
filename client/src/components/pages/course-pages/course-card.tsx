import React from "react";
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
  const hasRating =
    typeof rating === "number" && !Number.isNaN(rating) && rating > 0;

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-black/[0.07] transition-all duration-300 hover:shadow-appleMd hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
      <div className='aspect-[16/10] w-full overflow-hidden bg-[#E8E8ED]'>
        <img
          src={thumbnailUrl}
          alt={title}
          loading='lazy'
          className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
        />
      </div>

      <div className='flex flex-1 flex-col justify-between p-5'>
        <div>
          <div className='flex items-center flex-wrap gap-x-1.5 gap-y-1 text-[12px] text-[#515154] mb-2'>
            {category && (
              <span className='font-medium text-[#1D1D1F]'>{category}</span>
            )}
            {category && level && <span aria-hidden='true'>&middot;</span>}
            {level && <span>{level}</span>}
            {duration ? (
              <>
                <span aria-hidden='true'>&middot;</span>
                <span className='tabular-nums'>{duration} hrs</span>
              </>
            ) : null}
          </div>
          <h2 className='text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#1D1D1F] line-clamp-2 group-hover:text-[#0071E3] transition-colors'>
            {title}
          </h2>
          {description && (
            <p className='mt-2 text-[13.5px] leading-relaxed text-[#515154] line-clamp-2'>
              {description}
            </p>
          )}
        </div>

        <div className='mt-5 flex items-center justify-between pt-3.5 border-t border-black/[0.06]'>
          <div className='text-[15px] font-semibold tracking-tight text-[#1D1D1F] tabular-nums'>
            {isPaid ? (
              formatToINR(price)
            ) : (
              <span className='inline-flex items-center rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-[12px] font-semibold text-[#1B5E20]'>
                Free
              </span>
            )}
          </div>
          {hasRating && (
            <div
              className='inline-flex items-center gap-1 text-[13px] font-medium text-[#1D1D1F] tabular-nums'
              aria-label={`Rated ${rating.toFixed(1)} out of 5`}
            >
              <StarIcon className='h-3.5 w-3.5 text-[#F59E0B]' aria-hidden='true' />
              <span>{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default CourseCard;
