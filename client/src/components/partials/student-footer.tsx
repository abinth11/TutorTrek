import { Link } from "react-router-dom";
import BrandLogo from "../common/brand-logo";

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    items: [
      { label: "Courses", to: "/courses" },
      { label: "Tutors", to: "/tutors" },
      { label: "Community", to: "/community" },
    ],
  },
  {
    title: "TutorTrek",
    items: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Accounts",
    items: [
      { label: "Student Sign In", to: "/login" },
      { label: "Create Account", to: "/register" },
      { label: "Instructor Studio", to: "/instructors/login" },
    ],
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 rounded";

const currentYear = new Date().getFullYear();

export default function StudentFooter() {
  return (
    <footer className='w-full border-t border-black/[0.07] bg-[#F5F5F7] mt-12'>
      <div className='mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12'>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-12'>
          <div className='md:col-span-4 space-y-2.5'>
            <Link to='/' aria-label='TutorTrek Home' className={focusRing}>
              <BrandLogo size='sm' />
            </Link>
            <p className='text-[13px] leading-relaxed text-[#515154] max-w-[260px]'>
              Self-paced technical and design courses with chaptered lessons,
              quizzes, and peer discussions.
            </p>
          </div>

          <div className='md:col-span-8 grid grid-cols-2 gap-6 sm:grid-cols-3'>
            {FOOTER_COLUMNS.map(({ title, items }) => (
              <div key={title}>
                <h2 className='text-[12px] font-semibold text-[#1D1D1F] mb-2.5'>
                  {title}
                </h2>
                <ul className='space-y-2'>
                  {items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className={`text-[13px] text-[#515154] transition-colors hover:text-[#1D1D1F] ${focusRing}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className='mt-8 border-t border-black/[0.06] pt-5'>
          <p className='text-[12px] text-[#6E6E73]'>
            Copyright &copy; {currentYear} TutorTrek. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
