/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      backgroundColor: {
        primary: "#30b0d5",
        secondary: "#d7d7d7",
        darkBlue: "#253e4d",
        green: "#aeea52"
      },
      textColor: {
        primary: "#30b0d5",
        secondary: "#d7d7d7",
        darkBlue: "#253e4d",
        green: "#aeea52"
      },
      borderColor: {
        primary: "#30b0d5",
        secondary: "#d7d7d7",
        darkBlue: "#253e4d",
        green: "#aeea52"
      },
      fontFamily: {
        jakarta: ['PlusJakartaSans_400Regular'],
        'jakarta-medium': ['PlusJakartaSans_500Medium'],
        'jakarta-semibold': ['PlusJakartaSans_600SemiBold'],
        'jakarta-bold': ['PlusJakartaSans_700Bold'],
      },
    },
  },
  plugins: [],
};