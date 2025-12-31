import React from "react";
export default function ShieldIcon({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} {...props} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2l7 3v5c0 5-3.5 9.5-7 12-3.5-2.5-7-7-7-12V5l7-3z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
