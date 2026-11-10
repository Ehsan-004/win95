"use client";

import React, { useState, useEffect } from "react";
import { useOSStore } from "@/store/use-os-store";
import { APPS_REGISTRY } from "@/config/apps.config";
import { Volume2, Calendar as CalendarIcon, Clock } from "lucide-react";

export const Taskbar: React.FC = () => {
  const [startOpen, setStartOpen] = useState(false);
  const [time, setTime] = useState<string>("");
  const [dateStr, setDateStr] = useState<string>("");
  const [showVolume, setShowVolume] = useState(false);
  const [showClockPopup, setShowClockPopup] = useState(false);
  const [volume, setVolume] = useState(70);

  const { windows, activeWindowId, focusWindow, minimizeWindow, openApp } = useOSStore();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setDateStr(now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleWindowTabClick = (winId: string, isMinimized: boolean) => {
    if (activeWindowId === winId && !isMinimized) {
      minimizeWindow(winId);
    } else {
      focusWindow(winId);
    }
  };

  return (
    <>
      {/* پاپ‌آپ تنظیم صدای ویندوز ۹۵ */}
      {showVolume && (
        <div
          className="fixed bottom-11 right-12 w-28 bg-[#c0c0c0] win-outset p-2 flex flex-col items-center gap-2 z-[999999] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-xs font-bold">Volume</span>
          <div className="h-32 flex items-center justify-center win-inset bg-[#dfdfdf] w-8 py-2">
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="h-28 -rotate-90 appearance-none bg-[#808080] cursor-pointer"
            />
          </div>
          <span className="text-[11px] font-mono">{volume}%</span>
          <label className="flex items-center gap-1 text-[11px] cursor-pointer">
            <input type="checkbox" />
            <span>Mute</span>
          </label>
        </div>
      )}

      {/* پاپ‌آپ ساعت و تقویم ویندوز ۹۵ */}
      {showClockPopup && (
        <div
          className="fixed bottom-11 right-2 w-64 bg-[#c0c0c0] win-outset p-3 flex flex-col gap-2 z-[999999] shadow-2xl text-xs"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-1.5 font-bold border-b border-[#808080] pb-1">
            <Clock size={14} />
            <span>Date & Time Properties</span>
          </div>
          <div className="win-inset bg-white p-2 text-center text-black font-mono">
            <div className="text-lg font-bold">{time}</div>
            <div className="text-xs text-[#555] mt-1">{dateStr}</div>
          </div>
          <div className="text-[11px] text-[#404040]">Current Time Zone: Local System Time</div>
        </div>
      )}

      {/* منوی بازشونده Start */}
      {startOpen && (
        <div
          className="fixed bottom-10 left-1 w-52 bg-[#c0c0c0] win-outset z-[99999] flex flex-row shadow-2xl"
          onClick={() => setStartOpen(false)}
        >
          <div className="w-8 bg-[#000080] flex items-end justify-center pb-2 select-none">
            <span className="text-white font-bold text-sm tracking-widest -rotate-90 origin-bottom-left translate-x-4 whitespace-nowrap">
              Windows<span className="text-[#c0c0c0] ml-1">95</span>
            </span>
          </div>

          <div className="flex-1 py-1 flex flex-col text-xs text-black">
            {Object.values(APPS_REGISTRY).map((app) => (
              <button
                key={app.id}
                onClick={() => openApp(app)}
                className="flex items-center gap-2 px-3 py-1.5 hover:bg-[#000080] hover:text-white text-left w-full cursor-pointer"
              >
                <span>📁</span>
                <span>{app.title}</span>
              </button>
            ))}
            <div className="border-t border-[#808080] border-b border-b-white my-1" />
            <button
              onClick={() => alert("Windows is ready to shut down.")}
              className="px-3 py-1 text-left hover:bg-[#000080] hover:text-white cursor-pointer"
            >
              Shut Down...
            </button>
          </div>
        </div>
      )}

      {/* تسک‌بار اصلی */}
      <footer
        className="fixed bottom-0 left-0 right-0 h-10 bg-[#c0c0c0] border-t-2 border-[#ffffff] flex items-center justify-between px-1 z-[9999]"
        onClick={() => {
          setShowVolume(false);
          setShowClockPopup(false);
        }}
      >
        <div className="flex items-center gap-1.5 h-full py-1 flex-1 overflow-x-auto overflow-y-hidden">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setStartOpen((prev) => !prev);
            }}
            className={`h-full px-2 flex items-center gap-1.5 text-xs font-bold ${
              startOpen ? "win-inset bg-[#dfdfdf]" : "win-outset bg-[#c0c0c0]"
            } active:win-inset`}
          >
            <span className="text-base leading-none">🪟</span>
            <span>Start</span>
          </button>

          <div className="w-[2px] h-6 border-l border-[#808080] border-r border-r-white mx-0.5" />

          {/* تب‌های پنجره‌های باز */}
          <div className="flex items-center gap-1 h-full flex-1">
            {windows.map((win) => {
              const isActive = activeWindowId === win.id && !win.isMinimized;
              return (
                <button
                  key={win.id}
                  onClick={() => handleWindowTabClick(win.id, win.isMinimized)}
                  className={`h-full max-w-[170px] flex-1 px-2 flex items-center gap-1.5 text-xs truncate cursor-pointer text-left ${
                    isActive ? "win-inset bg-[#dfdfdf] font-bold" : "win-outset bg-[#c0c0c0]"
                  }`}
                >
                  <span className="text-xs">📁</span>
                  <span className="truncate">{win.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* System Tray با تعامل صدا و ساعت */}
        <div className="win-inset bg-[#c0c0c0] px-2 h-7 flex items-center gap-2 text-xs font-mono shrink-0 ml-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowVolume((v) => !v);
              setShowClockPopup(false);
            }}
            className="hover:opacity-75 cursor-pointer"
            title="Volume"
          >
            <Volume2 size={13} className="text-black" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowClockPopup((c) => !c);
              setShowVolume(false);
            }}
            className="hover:underline cursor-pointer"
            title="Date & Time"
          >
            {time || "00:00"}
          </button>
        </div>
      </footer>
    </>
  );
};