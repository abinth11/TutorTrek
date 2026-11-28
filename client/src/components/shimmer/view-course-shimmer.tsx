import React from "react";

const ViewCourseShimmer: React.FC = () => {
  return (
    <div className='bg-[#F5F5F7] min-h-screen pb-20 animate-pulse'>
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 py-10'>
          <div className='h-3.5 w-20 rounded bg-black/[0.06]' />
          <div className='mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start'>
            <div className='lg:col-span-7 space-y-4'>
              <div className='h-3.5 w-48 rounded bg-black/[0.06]' />
              <div className='h-9 w-11/12 rounded-lg bg-black/[0.08]' />
              <div className='h-9 w-3/4 rounded-lg bg-black/[0.08]' />
              <div className='space-y-2 pt-2'>
                <div className='h-4 w-full rounded bg-black/[0.05]' />
                <div className='h-4 w-5/6 rounded bg-black/[0.05]' />
              </div>
              <div className='pt-4 flex gap-3'>
                <div className='h-11 w-40 rounded-full bg-black/[0.08]' />
                <div className='h-11 w-36 rounded-full bg-black/[0.05]' />
              </div>
            </div>
            <div className='lg:col-span-5'>
              <div className='overflow-hidden rounded-2xl bg-white border border-black/[0.06]'>
                <div className='aspect-[16/10] w-full bg-black/[0.07]' />
                <div className='p-5 flex justify-between'>
                  <div className='h-7 w-24 rounded bg-black/[0.07]' />
                  <div className='h-7 w-20 rounded bg-black/[0.05]' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-6xl px-6 pt-10'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
          <div className='lg:col-span-8 rounded-2xl bg-white border border-black/[0.06] p-6 space-y-4'>
            <div className='h-5 w-44 rounded bg-black/[0.08]' />
            {[1, 2, 3].map((i) => (
              <div key={i} className='h-12 w-full rounded-xl bg-black/[0.04]' />
            ))}
          </div>
          <div className='lg:col-span-4 rounded-2xl bg-white border border-black/[0.06] p-6 space-y-3'>
            <div className='h-5 w-36 rounded bg-black/[0.08]' />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className='h-4 w-full rounded bg-black/[0.05]' />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ViewCourseShimmer;
