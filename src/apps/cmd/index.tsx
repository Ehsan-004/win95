"use client";

import React, { useState, useRef, useEffect } from "react";
import { AppProps } from "@/types/os";

interface HistoryItem {
  command: string;
  output: string;
}

export const CmdApp: React.FC<AppProps> = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "",
      output:
        "Microsoft(R) Windows 95\n(C)Copyright Microsoft Corp 1981-1996.\n\nType 'help' for a list of available commands.",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    let output = "";
    const lower = cmd.toLowerCase();

    if (lower === "help") {
      output = `Supported commands:
  HELP      - Displays this help message
  DIR       - Lists files and directories
  CLS       - Clears the terminal screen
  VER       - Displays Windows version
  DATE      - Displays the current date
  JS <code> - Evaluates JavaScript code (e.g. JS 2+2)
  BSOD      - Triggers Blue Screen of Death
  ECHO <msg>- Prints text to screen`;
    } else if (lower === "cls") {
      setHistory([]);
      setInput("");
      return;
    } else if (lower === "dir") {
      output = ` Directory of C:\\
07/11/1995  09:50 AM    <DIR>          WINDOWS
07/11/1995  09:50 AM    <DIR>          PROGRAM FILES
07/11/1995  09:50 AM    <DIR>          MY DOCUMENTS
07/11/1995  10:20 AM               420 AUTOEXEC.BAT
07/11/1995  10:20 AM               128 CONFIG.SYS
               2 File(s)            548 bytes
               3 Dir(s)   1,420,124,160 bytes free`;
    } else if (lower === "ver") {
      output = "Microsoft Windows [Version 4.00.950]";
    } else if (lower === "date") {
      output = `Current date is: ${new Date().toLocaleDateString()}`;
    } else if (lower.startsWith("echo ")) {
      output = cmd.slice(5);
    } else if (lower.startsWith("js ")) {
      try {
        const res = eval(cmd.slice(3));
        output = String(res);
      } catch (err: any) {
        output = `Error: ${err.message}`;
      }
    } else if (lower === "bsod" || lower === "crash") {
      window.dispatchEvent(new CustomEvent("trigger-bsod"));
      return;
    }
    else {
      output = `'${cmd}' is not recognized as an internal or external command.`;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
    setInput("");
  };

  return (
    <div
      className="w-full h-full bg-black text-[#dfdfdf] font-mono text-xs p-2 overflow-y-auto cursor-text select-text"
      onClick={() => document.getElementById("cmd-input")?.focus()}
    >
      {history.map((h, i) => (
        <div key={i} className="mb-2 whitespace-pre-wrap leading-relaxed">
          {h.command && (
            <div className="text-white">
              <span>C:\&gt;</span> {h.command}
            </div>
          )}
          {h.output && <div className="text-[#c0c0c0] mt-0.5">{h.output}</div>}
        </div>
      ))}

      {/* پرامپت خط فرمان */}
      <form onSubmit={handleCommand} className="flex items-center gap-1">
        <span className="text-white shrink-0">C:\&gt;</span>
        <input
          id="cmd-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs caret-white"
          autoFocus
          spellCheck={false}
        />
      </form>
      <div ref={bottomRef} />
    </div>
  );
};