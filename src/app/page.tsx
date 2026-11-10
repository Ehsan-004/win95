"use client";

import React, { useState, useEffect } from "react";
import { Desktop } from "@/components/os/Desktop";
import { Taskbar } from "@/components/os/Taskbar";
import { BSOD } from "@/components/os/BSOD";
import { sounds } from "@/lib/sound";

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isBSOD, setIsBSOD] = useState(false);

  // صدای استارت‌آپ ویندوز ۹۵ در اولین تعامل کاربر
  useEffect(() => {
    const handleFirstClick = () => {
      if (!hasStarted) {
        sounds.playStartup();
        setHasStarted(true);
      }
    };
    window.addEventListener("click", handleFirstClick, { once: true });
    return () => window.removeEventListener("click", handleFirstClick);
  }, [hasStarted]);

  // رویدادهای سیستمی سراسری (مثل دستور کرش از کنسول یا منو)
  useEffect(() => {
    const handleTriggerBSOD = () => {
      sounds.playError();
      setIsBSOD(true);
    };
    window.addEventListener("trigger-bsod", handleTriggerBSOD);
    return () => window.removeEventListener("trigger-bsod", handleTriggerBSOD);
  }, []);

  return (
    <main className="w-screen h-screen overflow-hidden flex flex-col justify-between bg-[#008080]">
      {isBSOD ? (
        <BSOD onRestart={() => setIsBSOD(false)} />
      ) : (
        <>
          <Desktop />
          <Taskbar />
        </>
      )}
    </main>
  );
}