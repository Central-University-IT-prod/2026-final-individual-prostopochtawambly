/** @type {import('tailwindcss').Config} */
import scrollbar from "tailwind-scrollbar";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      opacity: {
        "subtext": "var(--subtext-opacity)",
        "hover": "var(--hover-opacity)",
        "active": "var(--active-opacity)",
        "disabled": "var(--disabled-opacity)",
      },
      colors: {
        bg: "var(--bg)",
        "main-text": "var(--main-text)",
        panel: "var(--panel)",
        "panel-text": "var(--panel-text)",
        border: "var(--border)",
        btn: "var(--btn)",
        "btn-text": "var(--btn-text)",
        "btn-border": "var(--btn-border)",
        primary: "var(--primary)",
        "primary-text": "var(--primary-text)",
        danger: "var(--danger)",
        success: "var(--success)",
        "panel-header": "var(--panel-header)",
        "panel-text-secondary": "var(--panel-text-secondary)",
        "control-btn": "var(--control-btn)",
        subpanel: "var(--subpanel)",
        "sub-btn": "var(--sub-btn)",
        "sub-btn-hover": "var(--sub-btn-hover)",
        "danger-btn": "var(--danger-btn)",
        "danger-btn-hover": "var(--danger-btn-hover)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [scrollbar({ nocompatible: true })],
};
