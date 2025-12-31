import React from "react";

export const ToastProvider = ({ children }) => <>{children}</>;
export const Toast = ({ children }) => <div>{children}</div>;
export const ToastTitle = ({ children }) => <strong>{children}</strong>;
export const ToastDescription = ({ children }) => <div>{children}</div>;
export const ToastClose = () => null;
export const ToastViewport = () => null;

export default ToastProvider;
