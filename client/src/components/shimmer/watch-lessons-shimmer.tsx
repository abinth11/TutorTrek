import React from "react";

const ShimmerEffectWatchLessons: React.FC = () => {
  return (
    <div className='bg-[#F5F5F7] min-h-screen animate-pulse'>
      <div className='mx-auto max-w-6xl px-6 py-6'>
        <div className='mb-4 flex items-center justify-between'>
          <div className='h-3.5 w-28 rounded bg-black/[0.06]' />
          <div className='h-3.5 w-52 rounded bg-black/[0.05]' />
        </div>
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-12'>
          <div className='lg:col-span-8 space-y-6'>
            <div className='aspect-video w-full rounded-2xl bg-black/[0.12]' />
            <div className='rounded-2xl bg-white border border-black/[0.06] p-6 space-y-4'>
              <div className='h-6 w-2/3 rounded bg-black/[0.08]' />
              <div className='h-10 w-64 rounded-full bg-black/[0.05]' />
              <div className='h-4 w-full rounded bg-black/[0.05]' />
              <div className='h-4 w-5/6 rounded bg-black/[0.05]' />
            </div>
          </div>
          <div className='lg:col-span-4'>
            <div className='rounded-2xl bg-white border border-black/[0.06] p-5 space-y-4'>
              <div className='h-5 w-32 rounded bg-black/[0.08]' />
              {[1, 2, 3].map((i) => (
                <div key={i} className='flex items-center gap-3'>
                  <div className='h-7 w-7 rounded-full bg-black/[0.07]' />
                  <div className='flex-1 space-y-1.5'>
                    <div className='h-4 w-5/6 rounded bg-black/[0.07]' />
                    <div className='h-3 w-16 rounded bg-black/[0.05]' />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShimmerEffectWatchLessons;
