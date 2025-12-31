import React from "react";
export default function ToothIcon({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} {...props} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2c1.5 0 2.8.6 3.8 1.6.9.9 1.7 2.4 2 4 .2 1 .2 1.8.2 2.6 0 2.8-.7 5-2 6.6-.9 1.1-2 1.8-3 2.2-.9.3-1.7.4-2 .4s-1.1-.1-2-.4c-1-.4-2.1-1.1-3-2.2-1.3-1.6-2-3.8-2-6.6 0-.8 0-1.6.2-2.6.3-1.6 1.1-3.1 2-4C9.2 2.6 10.5 2 12 2z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
