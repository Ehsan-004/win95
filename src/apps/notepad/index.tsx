"use client";

import React, { useState } from "react";
import { AppProps } from "@/types/os";

export const NotepadApp: React.FC<AppProps> = () => {
  const [text, setText] = useState<string>(
    "خوش آمدید به Windows 95 Dev OS!\n\nاکنون ادیتور تا انتهای پنجره کشیده شده است."
  );

  return (
    <div className="w-full h-full flex flex-col bg-[#c0c0c0]">
      {/* منوبار */}
      <div className="flex gap-3 px-2 py-0.5 text-xs border-b border-[#808080] shrink-0 bg-[#c0c0c0]">
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">File</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Edit</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Help</span>
      </div>

      {/* ناحیه متن ۱۰۰ درصد ارتفاع را پر می‌کند */}
      <div className="w-full h-[calc(100%-24px)] p-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-full p-2 bg-white win-inset outline-none font-mono text-xs resize-none text-black selection:bg-[#000080] selection:text-white block"
          spellCheck={false}
        />
      </div>
    </div>
  );
};