import React from "react";

const ShimmerCard: React.FC = () => {
  return (
    <div className='rounded-2xl bg-white border border-black/[0.06] overflow-hidden animate-pulse'>
      <div className='aspect-[16/10] w-full bg-black/[0.06]' />
      <div className='p-5 space-y-3'>
        <div className='h-3 w-28 rounded bg-black/[0.05]' />
        <div className='h-4 w-4/5 rounded bg-black/[0.07]' />
        <div className='h-3.5 w-full rounded bg-black/[0.05]' />
        <div className='pt-4 flex items-center justify-between border-t border-black/[0.05]'>
          <div className='h-4 w-16 rounded bg-black/[0.07]' />
          <div className='h-4 w-10 rounded bg-black/[0.05]' />
        </div>
      </div>
    </div>
  );
};

export default ShimmerCard;
