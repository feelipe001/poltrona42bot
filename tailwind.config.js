/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#050505",
        ember: "#ff003c"
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 36px rgba(255, 0, 60, 0.35)",
        panel: "0 24px 80px rgba(0,0,0,0.48)"
      },
      backgroundImage: {
        "radial-red": "radial-gradient(circle at center, rgba(255,0,60,.24), transparent 45%)"
      }
    }
  },
  plugins: []
};
