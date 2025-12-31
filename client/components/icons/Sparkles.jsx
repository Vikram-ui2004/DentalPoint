import React from "react";
export default function SparklesIcon({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} {...props} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l1.5 3L17 8l-3.5 1L12 12l-1.5-3L7 8l3.5-2L12 3z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 13l1 2 2 1-2 1-1 2-1-2-2-1 2-1L4 13z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
