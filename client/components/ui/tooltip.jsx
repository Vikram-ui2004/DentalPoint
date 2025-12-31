import React from "react";

export const TooltipProvider = ({ children }) => <>{children}</>;
export const Tooltip = ({ children }) => <span>{children}</span>;
export const TooltipTrigger = ({ children }) => <span>{children}</span>;
export const TooltipContent = ({ children }) => <div>{children}</div>;

export default TooltipProvider;
