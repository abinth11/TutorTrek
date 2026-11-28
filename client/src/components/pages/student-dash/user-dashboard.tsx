import React from "react";
import DashSideNav from "./dash-side-nav";
import DashHeader from "./dash-header";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectIsLoggedIn,
  selectUserType,
} from "../../../redux/reducers/authSlice";

const UserDashboard: React.FC = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const userType = useSelector(selectUserType);

  if (!isLoggedIn || userType !== "student") {
    return <Navigate to='/login' replace />;
  }

  return (
    <div className='min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col font-sans'>
      <DashHeader />
      <div className='flex flex-1 min-h-0'>
        <div className='hidden md:block shrink-0'>
          <DashSideNav />
        </div>
        <main className='flex-1 p-6 lg:p-8 overflow-y-auto'>
          <div className='mx-auto max-w-6xl'>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
