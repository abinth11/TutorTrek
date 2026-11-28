import React from "react";
import { Link } from "react-router-dom";

const CommunityHome: React.FC = () => {
  return (
    <div className='bg-[#F5F5F7] min-h-screen'>
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 py-16 sm:py-20'>
          <div className='max-w-2xl'>
            <h1 className='text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-[48px] leading-tight'>
              Community
            </h1>
            <p className='mt-4 text-[18px] leading-relaxed text-[#6E6E73]'>
              Dedicated topic channels, peer code reviews, and live instructor
              office hours are currently in development.
            </p>
            <div className='mt-8 flex flex-wrap items-center gap-4'>
              <Link to='/courses' className='apple-btn-primary px-6'>
                Join Course Discussions
              </Link>
              <Link
                to='/contact'
                className='text-[15px] font-medium text-[#0071E3] hover:underline'
              >
                Request early access &rsaquo;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-6xl px-6 py-14'>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          {[
            {
              title: "Lesson Discussions",
              status: "Available now",
              body: "Ask questions and share takeaways directly beneath every lesson video.",
            },
            {
              title: "Study Cohorts",
              status: "In progress",
              body: "Small weekly accountability groups working through the same course track together.",
            },
            {
              title: "Instructor Office Hours",
              status: "Planned",
              body: "Live Q&A sessions with course authors for architecture reviews and career advice.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className='rounded-2xl bg-white border border-black/[0.06] p-6'
            >
              <span className='text-[12px] font-medium text-[#6E6E73]'>
                {item.status}
              </span>
              <h2 className='mt-1.5 text-[17px] font-semibold text-[#1D1D1F]'>
                {item.title}
              </h2>
              <p className='mt-2 text-[14px] leading-relaxed text-[#6E6E73]'>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CommunityHome;
