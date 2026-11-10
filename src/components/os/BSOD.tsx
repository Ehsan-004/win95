"use client";

import React, { useEffect } from "react";

interface BSODProps {
  onRestart: () => void;
}

export const BSOD: React.FC<BSODProps> = ({ onRestart }) => {
  useEffect(() => {
    const handleKeyDown = () => onRestart();
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onRestart]);

  return (
    <div
      onClick={onRestart}
      className="fixed inset-0 z-[9999999] bg-[#0000aa] text-white font-mono p-8 select-none flex flex-col justify-center items-center text-sm cursor-pointer"
    >
      <div className="max-w-2xl leading-relaxed">
        <div className="bg-[#aaaaaa] text-[#0000aa] px-2 py-0.5 inline-block font-bold mb-4">
          Windows
        </div>

        <p className="mb-4">
          A fatal exception 0E has occurred at 0028:C0011E36 in VXD VMM(01) +
          00010E36. The current application will be terminated.
        </p>

        <ul className="list-disc list-inside mb-6 space-y-1">
          <li>Press any key to terminate the current application.</li>
          <li>Press CTRL+ALT+DEL again to restart your computer. You will lose any unsaved information in all applications.</li>
        </ul>

        <div className="text-center font-bold animate-pulse mt-8">
          Press any key to continue _
        </div>
      </div>
    </div>
  );
};