import React from "react";
import { Link, useLocation } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { FaUserGraduate } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const NavItems = [
  { path: "/dashboard", name: "Overview", icon: MdDashboard },
  { path: "/dashboard/my-courses", name: "My Courses", icon: FaUserGraduate },
  { path: "/dashboard/my-profile", name: "My Profile", icon: CgProfile },
];

const SideNav: React.FC = () => {
  const location = useLocation();

  return (
    <aside className='h-full w-64 border-r border-black/[0.06] bg-white/80 backdrop-blur-xl px-3 py-6 flex flex-col justify-between'>
      <nav className='space-y-1'>
        <p className='px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]'>
          Student Space
        </p>
        {NavItems.map(({ icon: Icon, name, path }) => {
          const active = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-all duration-150 ${
                active
                  ? "bg-[#0071E3] text-white shadow-sm"
                  : "text-[#6E6E73] hover:bg-black/[0.04] hover:text-[#1D1D1F]"
              }`}
            >
              <Icon className='h-5 w-5 shrink-0' />
              <span>{name}</span>
            </Link>
          );
        })}
      </nav>

      <div className='border-t border-black/[0.06] pt-4'>
        <Link
          to='/'
          className='flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-[#6E6E73] hover:bg-black/[0.04] hover:text-[#1D1D1F] transition-colors'
        >
          <ArrowLeftIcon className='h-4 w-4' />
          <span>Back to Home</span>
        </Link>
      </div>
    </aside>
  );
};

export default SideNav;
