import React from "react";

const ViewInstructorShimmer: React.FC = () => {
  return (
    <div className='bg-[#F5F5F7] min-h-screen pb-16 animate-pulse'>
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-5xl px-6 py-10'>
          <div className='h-3.5 w-20 rounded bg-black/[0.06]' />
          <div className='mt-6 flex items-center gap-6'>
            <div className='h-24 w-24 rounded-full bg-black/[0.08] shrink-0' />
            <div className='space-y-2.5'>
              <div className='h-8 w-56 rounded-lg bg-black/[0.08]' />
              <div className='h-4 w-72 rounded bg-black/[0.05]' />
              <div className='flex gap-2 pt-1'>
                <div className='h-6 w-24 rounded-full bg-black/[0.06]' />
                <div className='h-6 w-24 rounded-full bg-black/[0.06]' />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-5xl px-6 pt-10'>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-12'>
          <div className='md:col-span-8 space-y-6'>
            <div className='rounded-2xl bg-white border border-black/[0.06] p-7 space-y-3'>
              <div className='h-5 w-24 rounded bg-black/[0.08]' />
              <div className='h-4 w-full rounded bg-black/[0.05]' />
              <div className='h-4 w-5/6 rounded bg-black/[0.05]' />
            </div>
          </div>
          <div className='md:col-span-4 rounded-2xl bg-white border border-black/[0.06] p-6 space-y-3'>
            <div className='h-5 w-28 rounded bg-black/[0.08]' />
            <div className='flex flex-wrap gap-2'>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className='h-6 w-20 rounded-full bg-black/[0.06]' />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ViewInstructorShimmer;
