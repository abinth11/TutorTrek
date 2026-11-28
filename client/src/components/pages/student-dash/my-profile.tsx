import React, { useEffect, useState } from "react";
import ProfileForm from "./profile-from";
import ChangePasswordForm from "./chage-password-form";
import { fetchStudentData } from "../../../redux/reducers/studentSlice";
import { useDispatch } from "react-redux";

const MyProfile: React.FC = () => {
  const dispatch = useDispatch();
  const [editState, setEditState] = useState({ mode: false, type: "" });

  useEffect(() => {
    dispatch(fetchStudentData());
  }, [dispatch]);

  const toggleEdit = (type: string) => {
    setEditState((prev) =>
      prev.mode && prev.type === type
        ? { mode: false, type: "" }
        : { mode: true, type }
    );
  };

  const handleEditModeClose = () => {
    setEditState({ mode: false, type: "" });
  };

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F]'>
          Profile &amp; Security
        </h1>
        <p className='mt-1 text-[15px] text-[#6E6E73]'>
          Manage your personal information and account password.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-12 items-start'>
        <div className='lg:col-span-7 rounded-2xl bg-white border border-black/[0.06] overflow-hidden'>
          <div className='flex items-center justify-between border-b border-black/[0.06] px-6 py-4'>
            <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
              Account Information
            </h2>
            <button
              type='button'
              onClick={() => toggleEdit("account")}
              className='rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#0071E3] hover:bg-[#0071E3]/10 transition-colors'
            >
              {editState.mode && editState.type === "account"
                ? "Cancel"
                : "Edit"}
            </button>
          </div>
          <div className='p-6'>
            <ProfileForm
              editMode={editState.mode && editState.type === "account"}
              setEditMode={handleEditModeClose}
            />
          </div>
        </div>

        <div className='lg:col-span-5 rounded-2xl bg-white border border-black/[0.06] overflow-hidden'>
          <div className='flex items-center justify-between border-b border-black/[0.06] px-6 py-4'>
            <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
              Password
            </h2>
            <button
              type='button'
              onClick={() => toggleEdit("password")}
              className='rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#0071E3] hover:bg-[#0071E3]/10 transition-colors'
            >
              {editState.mode && editState.type === "password"
                ? "Cancel"
                : "Change"}
            </button>
          </div>
          <div className='p-6'>
            <ChangePasswordForm
              editMode={editState.mode && editState.type === "password"}
              setEditMode={handleEditModeClose}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
