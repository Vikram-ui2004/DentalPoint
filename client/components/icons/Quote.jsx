import React from "react";
export default function QuoteIcon({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} {...props} xmlns="http://www.w3.org/2000/svg">
      <path d="M7 7h4v6H7V7zm6 0h4v6h-4V7z" fill="currentColor" />
    </svg>
  );
}
