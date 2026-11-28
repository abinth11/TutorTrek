import React, { useState } from "react";
import { Card, Typography, List, Button } from "@material-tailwind/react";
import {
  PresentationChartBarIcon,
  PowerIcon,
} from "@heroicons/react/24/solid";
import {
  AcademicCapIcon,
  UserGroupIcon,
  BookOpenIcon,
} from "@heroicons/react/24/outline";
import { APP_LOGO } from "../../../constants/common";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearToken } from "../../../redux/reducers/authSlice";

export function AdminSideNav() {
  const [selected, setSelected] = useState("Dashboard");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const navItems = [
    { icon: PresentationChartBarIcon, label: "Dashboard", path: "" },
    { icon: AcademicCapIcon, label: "Instructors", path: "instructors" },
    { icon: UserGroupIcon, label: "Students", path: "students" },
    { icon: BookOpenIcon, label: "Categories", path: "categories" },
  ];

  const handleNavItemSelect = (val: string) => {
    setSelected(val);
  };

  const handleLogout = () => {
    dispatch(clearToken());
    navigate("/admin/login");
  };

  return (
    <Card className="h-[calc(100vh-1rem)] w-full max-w-[20rem] p-4 m-3 shadow-xl shadow-blue-gray-900/5">
      <div className="mb-2 flex items-center gap-4 p-4">
        <img src={APP_LOGO} alt="brand" className="h-8 w-8" />
        <Typography variant="h5" color="blue-gray">
          TutorTrek
        </Typography>
      </div>
      <List>
        {navItems.map((item, index) => (
          <Link to={`/admin/${item.path}`} key={index}>
            {selected === item.label ? (
              <Button fullWidth className="p-1 text-xs m-1" size="sm" variant="gradient">
                <li
                  className={`cursor-pointer  flex items-center gap-2 p-2.5 rounded-lg`}
                  onClick={() => handleNavItemSelect(item.label)}
                >
                  {React.createElement(item.icon, { className: "h-6 w-6" })}
                  {item.label}
                </li>
              </Button>
            ) : (
              <li  
                className={`cursor-pointer font-semibold text-xs uppercase flex items-center gap-2 p-2.5 m-1 rounded-lg`}
                onClick={() => handleNavItemSelect(item.label)}
              >
                {React.createElement(item.icon, { className: "h-6 w-6" })}
                {item.label}   
              </li>
            )}
          </Link>
        ))}
        <li
          className="cursor-pointer font-semibold text-xs uppercase flex items-center gap-2 p-2.5 m-1 rounded-lg text-red-600 hover:bg-red-50"
          onClick={handleLogout}
        >
          <PowerIcon className="h-6 w-6" />
          Log Out
        </li>
      </List>
    </Card>
  );
}
