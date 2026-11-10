"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AppProps } from "@/types/os";
import { useFSStore } from "@/store/use-fs-store";
import { Play, RotateCcw, Save, FileCode, Plus } from "lucide-react";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

export const CodeStudioApp: React.FC<AppProps> = () => {
  const { nodes, createNode, updateContent } = useFSStore();

  // فیلتر فایل‌های جاوااسکریپت موجود در سیستم
  const jsFiles = Object.values(nodes).filter(
    (n) => n.type === "file" && n.extension === "js"
  );

  const [activeFileId, setActiveFileId] = useState<string>(
    jsFiles[0]?.id || ""
  );
  const [code, setCode] = useState<string>(
    jsFiles[0]?.content || '// Code Studio 95\nconsole.log("Ready!");'
  );
  const [logs, setLogs] = useState<string[]>([]);
  const [activeView, setActiveView] = useState<"editor" | "output">("editor");

  // همگام‌سازی کد هنگام تغییر فایل انتخابی
  useEffect(() => {
    if (activeFileId && nodes[activeFileId]) {
      setCode(nodes[activeFileId].content || "");
    }
  }, [activeFileId, nodes]);

  const handleSave = () => {
    if (activeFileId) {
      updateContent(activeFileId, code);
      alert("File saved successfully to Virtual File System!");
    } else {
      const name = prompt("Save file as:", "script.js");
      if (name) {
        const newNode = createNode("desktop", name, "file", code);
        setActiveFileId(newNode.id);
      }
    }
  };

  const handleNewFile = () => {
    const name = prompt("New script name:", "untitled.js");
    if (name) {
      const newNode = createNode("desktop", name, "file", '// New Script\nconsole.log("Hello!");');
      setActiveFileId(newNode.id);
      setCode(newNode.content || "");
    }
  };

  const runCode = () => {
    setActiveView("output");
    setLogs([]);
    const captured: string[] = [];

    const customConsole = {
      log: (...args: any[]) => {
        captured.push(
          args
            .map((a) => (typeof a === "object" ? JSON.stringify(a, null, 2) : String(a)))
            .join(" ")
        );
      },
      error: (...args: any[]) => {
        captured.push("ERROR: " + args.join(" "));
      },
    };

    try {
      const runner = new Function("console", code);
      runner(customConsole);
      setLogs(captured.length ? captured : ["Code executed successfully with no logs."]);
    } catch (err: any) {
      setLogs([...captured, `Runtime Error: ${err.message}`]);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#c0c0c0] text-xs">
      {/* تولبار اصلی */}
      <div className="flex items-center justify-between p-1 border-b border-[#808080] shrink-0">
        <div className="flex items-center gap-1.5">
          <button
            onClick={runCode}
            className="flex items-center gap-1 px-3 py-1 bg-[#c0c0c0] win-outset active:win-inset font-bold text-green-800 hover:bg-[#e0e0e0]"
          >
            <Play size={13} fill="currentColor" />
            <span>Run</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-1 px-2.5 py-1 bg-[#c0c0c0] win-outset active:win-inset"
            title="Save (Ctrl+S)"
          >
            <Save size={12} />
            <span>Save</span>
          </button>

          <button
            onClick={handleNewFile}
            className="flex items-center gap-1 px-2.5 py-1 bg-[#c0c0c0] win-outset active:win-inset"
          >
            <Plus size={12} />
            <span>New</span>
          </button>
        </div>

        {/* سوییچ ادیتور و کنسول */}
        <div className="flex gap-1">
          <button
            onClick={() => setActiveView("editor")}
            className={`px-2 py-0.5 ${
              activeView === "editor" ? "win-inset font-bold bg-[#dfdfdf]" : "win-outset"
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => setActiveView("output")}
            className={`px-2 py-0.5 ${
              activeView === "output" ? "win-inset font-bold bg-[#dfdfdf]" : "win-outset"
            }`}
          >
            Console Output
          </button>
        </div>
      </div>

      {/* بدنه دو ستونه (فهرست فایل‌ها + ویرایشگر) */}
      <div className="flex-1 w-full min-h-0 flex bg-white win-inset overflow-hidden">
        {/* سایدبار فایل‌های پروژه */}
        <div className="w-36 bg-[#dfdfdf] border-r border-[#808080] p-1 flex flex-col gap-1 shrink-0 overflow-y-auto">
          <span className="font-bold text-[10px] text-[#555] uppercase px-1">Files (.js)</span>
          {jsFiles.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFileId(f.id)}
              className={`flex items-center gap-1.5 px-2 py-1 text-left rounded-xs truncate cursor-pointer ${
                activeFileId === f.id
                  ? "bg-[#000080] text-white font-bold"
                  : "hover:bg-[#c0c0c0] text-black"
              }`}
            >
              <FileCode size={13} />
              <span className="truncate">{f.name}</span>
            </button>
          ))}
        </div>

        {/* ناحیه ادیتور یا خروجی */}
        <div className="flex-1 h-full min-h-0">
          {activeView === "editor" ? (
            <Editor
              height="100%"
              defaultLanguage="javascript"
              value={code}
              onChange={(val) => setCode(val || "")}
              theme="vs-dark"
              options={{
                fontSize: 12,
                minimap: { enabled: false },
                wordWrap: "on",
                scrollBeyondLastLine: false,
              }}
            />
          ) : (
            <div className="w-full h-full bg-black text-[#33ff33] font-mono p-3 overflow-y-auto">
              <div className="border-b border-[#333] pb-1 mb-2 text-[#888]">
                --- Output Terminal ---
              </div>
              {logs.map((log, idx) => (
                <pre key={idx} className="whitespace-pre-wrap leading-relaxed">
                  {log}
                </pre>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* استاتوس‌بار */}
      <div className="h-5 border-t border-[#808080] px-2 flex items-center justify-between text-[11px] text-[#404040] shrink-0">
        <span>File: {nodes[activeFileId]?.name || "Unsaved"}</span>
        <span>Environment: Windows 95 JavaScript Engine</span>
      </div>
    </div>
  );
};