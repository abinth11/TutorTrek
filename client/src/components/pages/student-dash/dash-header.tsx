import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserGraduate } from "react-icons/fa";
import { PowerIcon } from "@heroicons/react/24/solid";
import { MdDashboard } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDispatch } from "react-redux";
import { clearToken } from "../../../redux/reducers/authSlice";
import { clearDetails } from "../../../redux/reducers/studentSlice";
import BrandLogo from "../../common/brand-logo";

const NavItems = [
  { path: "/dashboard", name: "Dashboard", icon: MdDashboard },
  { path: "/dashboard/my-courses", name: "My Courses", icon: FaUserGraduate },
  { path: "/dashboard/my-profile", name: "My Profile", icon: CgProfile },
];

export default function DashHeader() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsNavOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleLogout = () => {
    dispatch(clearToken());
    dispatch(clearDetails());
    navigate("/");
  };

  return (
    <header className='apple-glass sticky top-0 z-40 w-full'>
      <div className='flex h-16 items-center justify-between px-4 sm:px-6'>
        <Link to='/' className='inline-flex items-center'>
          <BrandLogo size='sm' />
        </Link>

        <div className='hidden md:flex items-center gap-3'>
          <Link
            to='/courses'
            className='rounded-full px-3.5 py-2 text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.04] transition-colors'
          >
            Browse Courses
          </Link>
          <button
            type='button'
            onClick={handleLogout}
            className='inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium text-[#FF3B30] hover:bg-[#FF3B30]/10 transition-colors'
          >
            <PowerIcon className='h-4 w-4' />
            Sign Out
          </button>
        </div>

        <button
          type='button'
          onClick={() => setIsNavOpen((cur) => !cur)}
          className='md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-black/[0.05]'
          aria-label='Toggle dashboard menu'
        >
          {isNavOpen ? (
            <XMarkIcon className='h-6 w-6' />
          ) : (
            <Bars3Icon className='h-6 w-6' />
          )}
        </button>
      </div>

      {isNavOpen && (
        <div className='md:hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-xl px-4 py-3 space-y-1'>
          {NavItems.map(({ name, icon: Icon, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setIsNavOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium ${
                  active
                    ? "bg-[#0071E3]/10 text-[#0071E3]"
                    : "text-[#6E6E73] hover:bg-black/[0.04] hover:text-[#1D1D1F]"
                }`}
              >
                <Icon className='h-5 w-5' />
                {name}
              </Link>
            );
          })}
          <button
            type='button'
            onClick={handleLogout}
            className='flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#FF3B30] hover:bg-[#FF3B30]/10'
          >
            <PowerIcon className='h-5 w-5' />
            Sign Out
          </button>
        </div>
      )}
    </header>
  );
}
