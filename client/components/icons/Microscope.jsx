import React from "react";
export default function MicroscopeIcon({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} {...props} xmlns="http://www.w3.org/2000/svg">
      <path d="M7 21h10M12 17v4M9 7c1.2-1.5 3-2 4-2s2.8.5 4 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 14c2.5-1.5 6-1.5 9 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
