// tailwind.config.cjs
module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
    "./pages/**/*.{ts,tsx,js,jsx}",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  darkMode: "class", // or "media" if you prefer automatic dark-mode
  theme: {
    extend: {
        animation: {
            'border': 'border 4s linear infinite',
            'float': 'float 3s ease-in-out infinite',
        },
        keyframes: {
            'border': {
                to: { '--border-angle': '360deg' },
            },
            'float': {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-10px)' },
            }
        },
        colors: {
            primary: "#D4AF37", // Gold
            secondary: "#8B7355", // Bronze
            accent: "#F5E6D3", // Cream
            luxury: {
              50: "#FDF8F3",
              100: "#F9EFE1",
              200: "#F5E6D3",
              300: "#E8D4B8",
              400: "#D4AF37",
              500: "#B8941F",
              600: "#8B7355",
              700: "#6B5744",
              800: "#4A3F35",
              900: "#2C2419",
            },
        },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};