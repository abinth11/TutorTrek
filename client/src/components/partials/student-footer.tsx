import { Link } from "react-router-dom";
import BrandLogo from "../common/brand-logo";

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    items: [
      { label: "All Courses", to: "/courses" },
      { label: "Tutors", to: "/tutors" },
      { label: "Community", to: "/community" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Student Sign In", to: "/login" },
      { label: "Instructor Studio", to: "/instructors/login" },
      { label: "Admin Console", to: "/admin/login" },
    ],
  },
];

const currentYear = new Date().getFullYear();

export default function StudentFooter() {
  return (
    <footer className='w-full border-t border-black/[0.07] bg-[#F5F5F7] mt-16'>
      <div className='mx-auto max-w-6xl px-6 py-12'>
        <div className='grid grid-cols-1 gap-10 md:grid-cols-4'>
          <div className='space-y-3'>
            <Link to='/'>
              <BrandLogo size='sm' />
            </Link>
            <p className='text-[13px] leading-relaxed text-[#6E6E73] max-w-[230px]'>
              Structured video courses taught by practicing engineers,
              designers, and architects.
            </p>
          </div>

          {FOOTER_COLUMNS.map(({ title, items }) => (
            <div key={title}>
              <h3 className='text-[12px] font-semibold text-[#1D1D1F] mb-3'>
                {title}
              </h3>
              <ul className='space-y-2'>
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className='text-[13px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]'
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className='mt-10 flex flex-col items-center justify-between gap-2 border-t border-black/[0.06] pt-6 sm:flex-row'>
          <p className='text-[12px] text-[#6E6E73]'>
            Copyright &copy; {currentYear} TutorTrek. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
