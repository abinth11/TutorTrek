import React from "react";
import BrandLogo from "./brand-logo";

interface SplashScreenProps {
  fullScreen?: boolean;
  label?: string;
}

const SplashScreen: React.FC<SplashScreenProps> = ({
  fullScreen = true,
  label = "Loading TutorTrek",
}) => {
  return (
    <div
      role='status'
      aria-live='polite'
      aria-label={label}
      className={`w-full bg-[#FBFBFD] flex flex-col items-center justify-center px-6 select-none ${
        fullScreen ? "min-h-screen" : "min-h-[65vh]"
      }`}
    >
      <div className='flex flex-col items-center'>
        <BrandLogo size='lg' />
        <div
          aria-hidden='true'
          className='mt-6 h-[3px] w-36 overflow-hidden rounded-full bg-black/[0.08]'
        >
          <div className='tutortrek-splash-bar h-full w-1/2 rounded-full bg-[#0071E3]' />
        </div>
        <span className='sr-only'>{label}</span>
      </div>
    </div>
  );
};

export default SplashScreen;
