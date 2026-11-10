"use client";

import React from "react";
import { Rnd } from "react-rnd";
import { useOSStore } from "@/store/use-os-store";
import { WindowInstance } from "@/types/os";
import { Minus, Square, X, Copy } from "lucide-react";

interface WindowFrameProps {
  window: WindowInstance;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ window: win, children }) => {
  const {
    activeWindowId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    updateWindowBounds,
  } = useOSStore();

  const isActive = activeWindowId === win.id;

  if (win.isMinimized) {
    return null;
  }

  const position = win.isMaximized ? { x: 0, y: 0 } : win.position;
  const size = win.isMaximized
    ? { width: "100%", height: "100%" }
    : win.size;

  return (
    <Rnd
      size={size}
      position={position}
      disableDragging={win.isMaximized}
      enableResizing={!win.isMaximized}
      dragHandleClassName="win-drag-handle"
      bounds="parent"
      minWidth={320}
      minHeight={220}
      style={{ zIndex: win.zIndex }}
      onDragStart={() => focusWindow(win.id)}
      onDragStop={(_, d) => {
        updateWindowBounds(win.id, { x: d.x, y: d.y }, win.size);
      }}
      onResizeStop={(_, __, ref, ___, pos) => {
        updateWindowBounds(
          win.id,
          pos,
          { width: ref.offsetWidth, height: ref.offsetHeight }
        );
      }}
      className="absolute bg-[#c0c0c0] win-outset p-[3px] select-none box-border"
      onMouseDown={() => focusWindow(win.id)}
    >
      {/* نگهدارنده کل فضای پنجره با فرمول ارتفاع صریح */}
      <div className="w-full h-full flex flex-col overflow-hidden">
        {/* نوار عنوان پنجره */}
        <div
          className={`win-drag-handle flex items-center justify-between px-2 h-6 shrink-0 select-none cursor-move font-bold text-xs tracking-wider ${
            isActive ? "win-titlebar-active" : "win-titlebar-inactive"
          }`}
          onDoubleClick={() => toggleMaximizeWindow(win.id)}
        >
          <div className="flex items-center gap-1.5 truncate pointer-events-none">
            <span className="text-xs">📁</span>
            <span className="truncate">{win.title}</span>
          </div>

          <div
            className="flex items-center gap-1 shrink-0 ml-2 cursor-default"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => minimizeWindow(win.id)}
              className="w-4 h-4 bg-[#c0c0c0] win-outset active:win-inset flex items-center justify-center text-black"
            >
              <Minus size={10} strokeWidth={3} className="translate-y-1" />
            </button>

            <button
              onClick={() => toggleMaximizeWindow(win.id)}
              className="w-4 h-4 bg-[#c0c0c0] win-outset active:win-inset flex items-center justify-center text-black"
            >
              {win.isMaximized ? (
                <Copy size={9} strokeWidth={2.5} />
              ) : (
                <Square size={9} strokeWidth={2.5} />
              )}
            </button>

            <button
              onClick={() => closeWindow(win.id)}
              className="w-4 h-4 bg-[#c0c0c0] win-outset active:win-inset flex items-center justify-center text-black hover:bg-[#e0e0e0]"
            >
              <X size={10} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* بدنه برنامه: ارتفاع دقیق ۱۰۰٪ منهای ارتفاع نوار عنوان */}
        <div className="w-full h-[calc(100%-24px)] bg-[#c0c0c0] overflow-hidden pt-1">
          {children}
        </div>
      </div>
    </Rnd>
  );
};