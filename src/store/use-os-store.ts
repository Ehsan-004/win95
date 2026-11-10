import { create } from "zustand";
import { WindowInstance, AppMetadata } from "@/types/os";

interface OSState {
  windows: WindowInstance[];
  activeWindowId: string | null;
  highestZIndex: number;
  
  // اکشن‌ها
  openApp: (app: AppMetadata) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  updateWindowBounds: (
    id: string,
    position: { x: number; y: number },
    size: { width: number; height: number }
  ) => void;
}

export const useOSStore = create<OSState>((set, get) => ({
  windows: [],
  activeWindowId: null,
  highestZIndex: 10,

  openApp: (app) => {
    const { windows, highestZIndex } = get();
    // اگر برنامه از قبل باز است، فقط فوکوس شود
    const existing = windows.find((w) => w.appId === app.id);
    if (existing) {
      if (existing.isMinimized) {
        set({
          windows: windows.map((w) =>
            w.id === existing.id ? { ...w, isMinimized: false } : w
          ),
        });
      }
      get().focusWindow(existing.id);
      return;
    }

    const nextZ = highestZIndex + 1;
    // موقعیت تصادفی مختصر برای پنجره‌های جدید (آبشاری)
    const offset = (windows.length % 6) * 26 + 60;
    
    const newWindow: WindowInstance = {
      id: `${app.id}-${Date.now()}`,
      appId: app.id,
      title: app.title,
      iconName: app.iconName,
      isMinimized: false,
      isMaximized: false,
      zIndex: nextZ,
      position: { x: offset, y: offset },
      size: {
        width: app.defaultWidth || 640,
        height: app.defaultHeight || 440,
      },
    };

    set({
      windows: [...windows, newWindow],
      activeWindowId: newWindow.id,
      highestZIndex: nextZ,
    });
  },

  closeWindow: (id) => {
    set((state) => {
      const remaining = state.windows.filter((w) => w.id !== id);
      const nextActive =
        state.activeWindowId === id
          ? remaining.length > 0
            ? remaining[remaining.length - 1].id
            : null
          : state.activeWindowId;

      return {
        windows: remaining,
        activeWindowId: nextActive,
      };
    });
  },

  focusWindow: (id) => {
    const { windows, highestZIndex, activeWindowId } = get();
    if (activeWindowId === id) return;

    const nextZ = highestZIndex + 1;
    set({
      activeWindowId: id,
      highestZIndex: nextZ,
      windows: windows.map((w) =>
        w.id === id ? { ...w, zIndex: nextZ, isMinimized: false } : w
      ),
    });
  },

  minimizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true } : w
      ),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }));
  },

  toggleMaximizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) => {
        if (w.id !== id) return w;
        if (!w.isMaximized) {
          // ذخیره وضعیت قبل از تمام صفحه
          return {
            ...w,
            isMaximized: true,
            prevRect: { ...w.position, ...w.size },
          };
        } else {
          // بازگشت از تمام صفحه
          return {
            ...w,
            isMaximized: false,
            position: w.prevRect ? { x: w.prevRect.x, y: w.prevRect.y } : w.position,
            size: w.prevRect ? { width: w.prevRect.width, height: w.prevRect.height } : w.size,
          };
        }
      }),
    }));
  },

  updateWindowBounds: (id, position, size) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, position, size } : w
      ),
    }));
  },
}));