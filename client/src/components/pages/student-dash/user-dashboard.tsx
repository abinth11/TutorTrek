import React from "react";
import DashSideNav from "./dash-side-nav";
import DashHeader from "./dash-header";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectIsLoggedIn,
  selectUserType,
} from "../../../redux/reducers/authSlice";

type Props = {};

const UserDashboard: React.FC = (props: Props) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const userType = useSelector(selectUserType);

  if (!isLoggedIn || userType !== "student") {
    return <Navigate to='/login' replace />;
  }

  return (
    <div className='fixed inset-x-0 top-0 flex flex-col font-sans'>
      <DashHeader />
      <div className='flex flex-1'>
        <div className='hidden md:block w-64 h-screen overflow-y-auto scrollbar-thin'>
          <DashSideNav />
        </div>
        <div className='flex flex-col flex-1'>
          <div className='p-4 bg-customBlueShade overflow-y-auto scrollbar-thin pb-32 h-screen'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
