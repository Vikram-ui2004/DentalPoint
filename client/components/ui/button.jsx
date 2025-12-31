import React from "react";

export const buttonVariants = (opts = {}) => "";

export function Button({ children, className = "", ...props }) {
  return (
    <button className={"inline-flex items-center justify-center gap-2 " + className} {...props}>
      {children}
    </button>
  );
}

export default Button;
