
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0f172a",
        panel: "#0b1220",
        border: "#1f2937",
        primary: "#2563eb",
        accent: "#10b981",
        danger: "#ef4444",
        blueDark: "#1e3a8a",
        text: "#e5e7eb",
        muted: "#9ca3af"
      }
    }
  },
  plugins: []
}
