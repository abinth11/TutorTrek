/** @type {import('tailwindcss').Config} */
import withMT from "@material-tailwind/react/utils/withMT";

export default withMT({
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: [
        "-apple-system",
        "BlinkMacSystemFont",
        '"SF Pro Display"',
        '"SF Pro Text"',
        '"Inter"',
        "system-ui",
        "sans-serif",
      ],
    },
    extend: {
      scrollbar: ["rounded"],
      padding: {
        custom: ".5px",
      },
      colors: {
        appleBg: "#F5F5F7",
        appleSurface: "#FFFFFF",
        appleInk: "#1D1D1F",
        appleMuted: "#6E6E73",
        appleBlue: "#0071E3",
        appleBlueHover: "#0077ED",
        customBlue: "#1D1D1F",
        customFontColorBlack: "#1D1D1F",
        customBlueShade: "#F5F5F7",
        hoverBlue: "#E8F0FE",
        customTextColor: "#1D1D1F",
        skyBlueCustom: "#F5F5F7",
      },
      boxShadow: {
        appleSm: "0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.03)",
        appleMd: "0 4px 16px rgba(0, 0, 0, 0.05), 0 12px 32px rgba(0, 0, 0, 0.06)",
        appleLg: "0 8px 28px rgba(0, 0, 0, 0.07), 0 24px 60px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
});
