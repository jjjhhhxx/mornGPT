/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          50: "#f7f8fa",
          100: "#eef1f5",
          200: "#e2e7ef",
          300: "#cfd9e6",
          400: "#b7c8dc",
          500: "#9fb7d1",
          600: "#7f9fbe",
          700: "#6687a6",
          800: "#526c85",
          900: "#44596d"
        },
        brand: {
          50: "#eef6ff",
          100: "#d9ecff",
          200: "#b6d9ff",
          300: "#88c0ff",
          400: "#5ba7ff",
          500: "#2f8eff",
          600: "#1676ea",
          700: "#0f5ebd",
          800: "#0d4e99",
          900: "#0c427e"
        }
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.06)"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"]
      }
    }
  },
  plugins: []
};