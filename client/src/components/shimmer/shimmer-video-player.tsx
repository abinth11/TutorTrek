import React from "react";

const ShimmerVideoPlayer: React.FC = () => {
  return (
    <div className='h-full w-full bg-[#1D1D1F] animate-pulse flex items-center justify-center'>
      <div className='h-14 w-14 rounded-full bg-white/10' />
    </div>
  );
};

export default ShimmerVideoPlayer;
