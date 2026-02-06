import { create } from "zustand";
import { generateGUID } from "../../../utils";
import type { Toast, ToastStore } from "../types";

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (toast) =>
    set((s) => ({
      toasts: [...s.toasts, { ...toast, id: generateGUID(), position: toast.position || "top-right" }],
    })),
  removeToast: (id) =>
    set((s) => ({
      toasts: s.toasts.filter((t) => t.id !== id),
    })),
}));

export const createToast = useToastStore.getState().addToast;
export const removeToast = useToastStore.getState().removeToast;

type ToastPromiseMessages = {
  loading: string;
  success?: string | ((data?: any) => string);
  error?: string | ((error?: any) => string);
};

export const toast = {
  promise: async <T = any,>(
    promise: Promise<T>,
    messages: ToastPromiseMessages
  ): Promise<T> => {
    const toastId = generateGUID();
    
    useToastStore.setState((s) => ({
      toasts: [
        ...s.toasts,
        {
          id: toastId,
          message: messages.loading,
          status: 'loading' as const,
          position: 'top-center' as const,
          duration: 999999,
        },
      ],
    }));

    try {
      const result = await promise;
      
      if (messages.success) {
        const successMessage: string = typeof messages.success === 'function'
          ? messages.success(result)
          : messages.success;

        useToastStore.setState((s) => ({
          toasts: s.toasts.map((t) =>
            t.id === toastId
              ? {
                  ...t,
                  message: successMessage,
                  status: 'success' as const,
                  duration: 3000,
                }
              : t
          ),
        }));

        setTimeout(() => {
          removeToast(toastId);
        }, 3000);
      } else {
        removeToast(toastId);
      }

      return result;
    } catch (error) {
      if (messages.error) {
        const errorMessage: string = typeof messages.error === 'function'
          ? messages.error(error)
          : messages.error;

        useToastStore.setState((s) => ({
          toasts: s.toasts.map((t) =>
            t.id === toastId
              ? {
                  ...t,
                  message: errorMessage,
                  status: 'error' as const,
                  duration: 5000,
                }
              : t
          ),
        }));

        setTimeout(() => {
          removeToast(toastId);
        }, 5000);
      } else {
        removeToast(toastId);
      }

      throw error;
    }
  },
  success: (message: string, options?: Omit<Toast, 'message' | 'status'>) => createToast({ message, status: 'success', position: 'top-center', ...options }),
  error: (message: string, options?: Omit<Toast, 'message' | 'status'>) => createToast({ message, status: 'error', position: 'top-center', ...options }),
  info: (message: string, options?: Omit<Toast, 'message' | 'status'>) => createToast({ message, status: 'info', position: 'top-center', ...options }),
  warning: (message: string, options?: Omit<Toast, 'message' | 'status'>) => createToast({ message, status: 'warning', position: 'top-center', ...options }),
  loading: (message: string, options?: Omit<Toast, 'message' | 'status'>) => createToast({ message, status: 'loading', position: 'top-center', duration: 999999, ...options }),
};
