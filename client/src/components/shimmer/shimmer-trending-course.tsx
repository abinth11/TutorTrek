import React from "react";

const TrendingCardShimmer: React.FC = () => {
  return (
    <div className='rounded-2xl bg-white border border-black/[0.06] overflow-hidden animate-pulse'>
      <div className='aspect-[16/10] w-full bg-black/[0.06]' />
      <div className='p-5 space-y-3'>
        <div className='h-4 w-4/5 rounded bg-black/[0.07]' />
        <div className='h-4 w-3/5 rounded bg-black/[0.05]' />
        <div className='pt-4 flex items-center gap-2.5 border-t border-black/[0.05]'>
          <div className='h-6 w-6 rounded-full bg-black/[0.07]' />
          <div className='h-3 w-24 rounded bg-black/[0.05]' />
        </div>
      </div>
    </div>
  );
};

export default TrendingCardShimmer;
