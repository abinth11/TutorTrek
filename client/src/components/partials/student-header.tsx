import React from "react";
import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Link, useLocation } from "react-router-dom";
import ProfileMenu from "../elements/profile-menu";
import {
  selectIsLoggedIn,
  selectUserType,
} from "../../redux/reducers/authSlice";
import { useSelector } from "react-redux";
import BrandLogo from "../common/brand-logo";

const navigation = [
  { name: "Courses", href: "/courses" },
  { name: "Tutors", href: "/tutors" },
  { name: "Community", href: "/community" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2";

const StudentHeader: React.FC = () => {
  const location = useLocation();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectUserType);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header>
      <Disclosure as='nav' aria-label='Main navigation' className='apple-glass w-full'>
        {({ open, close }) => (
          <>
            <div className='mx-auto max-w-6xl px-4 sm:px-6'>
              <div className='flex h-14 items-center justify-between gap-4'>
                <div className='flex items-center gap-6 lg:gap-9 min-w-0'>
                  <Link
                    to='/'
                    aria-label='TutorTrek Home'
                    className={`rounded-lg py-1 ${focusRing}`}
                  >
                    <BrandLogo size='sm' />
                  </Link>

                  <div className='hidden md:flex items-center gap-5 lg:gap-6'>
                    {navigation.map((item) => {
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          className={`relative py-1 text-[13px] transition-colors duration-150 rounded ${focusRing} ${
                            active
                              ? "font-semibold text-[#1D1D1F] after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-[#1D1D1F]"
                              : "font-normal text-[#515154] hover:text-[#1D1D1F]"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {isLoggedIn && user === "student" ? (
                  <div className='hidden md:flex items-center gap-3 shrink-0'>
                    <Link
                      to='/dashboard'
                      className={`inline-flex items-center justify-center rounded-full bg-[#1D1D1F] px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-black/80 ${focusRing}`}
                    >
                      Dashboard
                    </Link>
                    <ProfileMenu />
                  </div>
                ) : (
                  <div className='hidden md:flex items-center gap-4 lg:gap-5 shrink-0'>
                    <Link
                      to='/instructors/login'
                      className={`text-[13px] font-normal text-[#515154] transition-colors hover:text-[#1D1D1F] rounded py-1 ${focusRing}`}
                    >
                      Teach
                    </Link>
                    <Link
                      to='/login'
                      className={`text-[13px] font-medium text-[#1D1D1F] transition-colors hover:text-[#0071E3] rounded py-1 ${focusRing}`}
                    >
                      Sign in
                    </Link>
                    <Link
                      to='/register'
                      className={`inline-flex items-center justify-center rounded-full bg-[#1D1D1F] px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-black/80 ${focusRing}`}
                    >
                      Get Started
                    </Link>
                  </div>
                )}

                <div className='flex md:hidden shrink-0'>
                  <Disclosure.Button
                    aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-black/[0.05] ${focusRing}`}
                  >
                    {open ? (
                      <XMarkIcon className='h-5 w-5' aria-hidden='true' />
                    ) : (
                      <Bars3Icon className='h-5 w-5' aria-hidden='true' />
                    )}
                  </Disclosure.Button>
                </div>
              </div>
            </div>

            <Disclosure.Panel className='md:hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-xl'>
              <div className='space-y-1 px-4 pt-3 pb-4'>
                {navigation.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => close()}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] ${focusRing} ${
                        active
                          ? "bg-black/[0.05] font-semibold text-[#1D1D1F] border-l-2 border-[#0071E3]"
                          : "text-[#515154] hover:bg-black/[0.03] hover:text-[#1D1D1F]"
                      }`}
                    >
                      <span>{item.name}</span>
                      {active && (
                        <span className='text-[11px] font-medium text-[#0071E3]'>
                          Current
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
              <div className='border-t border-black/[0.06] px-4 py-4 space-y-2.5'>
                {isLoggedIn && user === "student" ? (
                  <Link
                    to='/dashboard'
                    onClick={() => close()}
                    className='apple-btn-primary w-full'
                  >
                    Open Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to='/register'
                      onClick={() => close()}
                      className='apple-btn-primary w-full'
                    >
                      Get Started
                    </Link>
                    <div className='grid grid-cols-2 gap-2 pt-0.5'>
                      <Link
                        to='/login'
                        onClick={() => close()}
                        className='apple-btn-secondary w-full text-[14px]'
                      >
                        Sign in
                      </Link>
                      <Link
                        to='/instructors/login'
                        onClick={() => close()}
                        className='apple-btn-secondary w-full text-[14px]'
                      >
                        Instructor
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </header>
  );
};

export default StudentHeader;
