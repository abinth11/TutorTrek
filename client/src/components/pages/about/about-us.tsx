import React from "react";
import { Link } from "react-router-dom";

const PRINCIPLES = [
  {
    title: "Practitioner-led",
    body: "Every course is authored by engineers, designers, and researchers who build production systems every day.",
  },
  {
    title: "Structured for retention",
    body: "Short, focused video lessons paired with quizzes, downloadable guides, and lesson-level discussions.",
  },
  {
    title: "Accessible anywhere",
    body: "Free workshops alongside deep paid tracks so you can explore a field before committing.",
  },
];

const AboutUs: React.FC = () => {
  return (
    <div className='bg-[#F5F5F7] min-h-screen'>
      {/* Editorial Hero */}
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 py-16 sm:py-20'>
          <div className='max-w-3xl'>
            <h1 className='text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-[52px] leading-[1.08]'>
              Built for focused, practical learning.
            </h1>
            <p className='mt-5 text-[18px] leading-relaxed text-[#6E6E73]'>
              TutorTrek connects curious learners with experienced practitioners
              through structured, distraction-free courses designed to help you
              master real-world skills at your own pace.
            </p>
          </div>

          <div className='mt-12 overflow-hidden rounded-2xl bg-[#E8E8ED] aspect-[21/9]'>
            <img
              src='https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=85'
              alt='Learners collaborating in a studio'
              className='h-full w-full object-cover'
            />
          </div>
        </div>
      </section>

      {/* Story + Principles */}
      <section className='mx-auto max-w-6xl px-6 py-16 space-y-16'>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-12'>
          <div className='md:col-span-4'>
            <h2 className='text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F]'>
              Why TutorTrek exists
            </h2>
          </div>
          <div className='md:col-span-8 space-y-5 text-[16px] leading-relaxed text-[#6E6E73]'>
            <p>
              Most online learning platforms optimize for endless catalogs
              rather than genuine comprehension. TutorTrek takes the opposite
              approach: curated courses with clear syllabi, hands-on lessons,
              and direct conversations with peers and instructors.
            </p>
            <p>
              Whether you are picking up full-stack TypeScript, exploring
              applied machine learning, or refining your craft in Figma, every
              lesson is structured so you leave with durable mental models and
              real work you can ship.
            </p>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className='rounded-2xl bg-white border border-black/[0.06] p-7'
            >
              <h3 className='text-[17px] font-semibold text-[#1D1D1F]'>
                {item.title}
              </h3>
              <p className='mt-2.5 text-[14.5px] leading-relaxed text-[#6E6E73]'>
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet CTA */}
        <div className='rounded-2xl bg-white border border-black/[0.06] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6'>
          <div>
            <h2 className='text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F]'>
              Ready to start learning?
            </h2>
            <p className='mt-1 text-[15px] text-[#6E6E73]'>
              Browse the catalog or meet the instructors behind the courses.
            </p>
          </div>
          <div className='flex flex-wrap items-center gap-3 shrink-0'>
            <Link to='/courses' className='apple-btn-primary px-6'>
              Explore Courses
            </Link>
            <Link to='/tutors' className='apple-btn-secondary px-6'>
              Meet Tutors
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
