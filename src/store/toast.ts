import { create } from "zustand";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "info" | "error";
  icon?: string;
}

interface ToastStore {
  toasts: Toast[];
  addToast: (message: string, type?: Toast["type"], icon?: string) => void;
  removeToast: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set, get) => ({
  toasts: [],
  addToast: (message, type = "success", icon) => {
    const id = Math.random().toString(36).slice(2);
    set({ toasts: [...get().toasts, { id, message, type, icon }] });
    setTimeout(() => {
      set({ toasts: get().toasts.filter((t) => t.id !== id) });
    }, 3000);
  },
  removeToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));
