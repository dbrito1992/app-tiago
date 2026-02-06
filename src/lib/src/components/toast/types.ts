import type React from "react";

export type ToastStatus = 'success' | 'error' | 'info' | 'warning' | 'loading';
export type ToastPosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'bottom-right' | 'bottom-center' | 'bottom-left';

export type Toast = {
  id?: string
  message: string
  Component?: (
    toast: Toast & {
      progressWidth: number
      closeToast: () => void
    },
  ) => React.ReactNode
  duration?: number
  status?: ToastStatus;
  position?: ToastPosition; 
}

export type ToastStore = {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
};
