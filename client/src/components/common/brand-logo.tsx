import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  showWordmark?: boolean;
}

const SIZE_MAP = {
  sm: { icon: 24, text: "text-[16px]", gap: "gap-2" },
  md: { icon: 28, text: "text-[18px]", gap: "gap-2.5" },
  lg: { icon: 34, text: "text-[21px]", gap: "gap-3" },
};

const BrandLogo: React.FC<BrandLogoProps> = ({
  size = "md",
  variant = "light",
  showWordmark = true,
}) => {
  const { icon, text, gap } = SIZE_MAP[size];
  const primaryColor = variant === "dark" ? "#FFFFFF" : "#1D1D1F";
  const accentColor = variant === "dark" ? "#2997FF" : "#0071E3";
  const textColor = variant === "dark" ? "text-white" : "text-[#1D1D1F]";

  return (
    <span className={`inline-flex items-center ${gap} select-none`}>
      <svg
        width={icon}
        height={icon}
        viewBox='0 0 36 36'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        aria-hidden='true'
        className='shrink-0'
      >
        <path
          d='M4 27L15.1 7.8C16 6.25 18.25 6.25 19.15 7.8L24.5 17H18.4L17.12 14.8L10.1 27H4Z'
          fill={primaryColor}
        />
        <path
          d='M16.5 27L22.15 17.25C23.05 15.7 25.25 15.7 26.15 17.25L32 27H25.85L24.15 24.05L22.45 27H16.5Z'
          fill={accentColor}
        />
      </svg>
      {showWordmark && (
        <span
          className={`${text} font-semibold tracking-[-0.03em] leading-none ${textColor}`}
        >
          TutorTrek
        </span>
      )}
    </span>
  );
};

export default BrandLogo;
