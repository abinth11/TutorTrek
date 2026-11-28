import React from "react";

const ShimmerListAllInstructors: React.FC = () => {
  return (
    <div className='bg-[#F5F5F7] min-h-screen animate-pulse'>
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 pt-12 pb-8'>
          <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
            <div className='space-y-2.5'>
              <div className='h-10 w-36 rounded-lg bg-black/[0.08]' />
              <div className='h-4 w-80 rounded bg-black/[0.05]' />
            </div>
            <div className='h-11 w-full md:w-80 rounded-full bg-black/[0.06]' />
          </div>
          <div className='mt-7 flex gap-2'>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className='h-8 w-24 rounded-full bg-black/[0.06]' />
            ))}
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-6xl px-6 py-12'>
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className='rounded-2xl bg-white border border-black/[0.06] p-6 space-y-4'
            >
              <div className='flex items-center gap-4'>
                <div className='h-16 w-16 rounded-full bg-black/[0.08] shrink-0' />
                <div className='flex-1 space-y-2'>
                  <div className='h-4 w-32 rounded bg-black/[0.08]' />
                  <div className='h-3 w-44 rounded bg-black/[0.05]' />
                </div>
              </div>
              <div className='space-y-2'>
                <div className='h-3.5 w-full rounded bg-black/[0.05]' />
                <div className='h-3.5 w-5/6 rounded bg-black/[0.05]' />
              </div>
              <div className='flex gap-2 pt-3 border-t border-black/[0.05]'>
                <div className='h-6 w-20 rounded-full bg-black/[0.06]' />
                <div className='h-6 w-24 rounded-full bg-black/[0.06]' />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ShimmerListAllInstructors;
