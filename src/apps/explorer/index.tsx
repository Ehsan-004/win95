"use client";

import React, { useState } from "react";
import { AppProps } from "@/types/os";
import { useFSStore } from "@/store/use-fs-store";
import { useOSStore } from "@/store/use-os-store";
import { APPS_REGISTRY } from "@/config/apps.config";
import {
  Folder,
  HardDrive,
  FileText,
  FileCode,
  FolderPlus,
  FilePlus,
  Trash2,
  ArrowUp,
} from "lucide-react";

export const ExplorerApp: React.FC<AppProps> = () => {
  const { nodes, createNode, deleteNode } = useFSStore();
  const { openApp } = useOSStore();

  // شناسه پوشه فعلی؛ null به معنای درایو اصلی C:\ است
  const [currentFolderId, setCurrentFolderId] = useState<string | null>("desktop");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // آیتم‌های پوشه کنونی
  const items = Object.values(nodes).filter((n) => n.parentId === currentFolderId);

  // محاسبه مسیر جاری برای نوار آدرس
  const getCurrentPath = (): string => {
    if (!currentFolderId) return "C:";
    const current = nodes[currentFolderId];
    return current ? `C:\\${current.name}` : "C:";
  };

  const handleOpenItem = (id: string, type: "file" | "folder") => {
    if (type === "folder") {
      setCurrentFolderId(id);
      setSelectedNodeId(null);
    } else {
      const file = nodes[id];
      if (!file) return;
      if (file.extension === "js") {
        openApp(APPS_REGISTRY.codestudio);
      } else {
        openApp(APPS_REGISTRY.notepad);
      }
    }
  };

  const handleGoUp = () => {
    if (!currentFolderId) return;
    const current = nodes[currentFolderId];
    setCurrentFolderId(current?.parentId || null);
    setSelectedNodeId(null);
  };

  const handleCreateFolder = () => {
    const name = prompt("Enter folder name:", "New Folder");
    if (name) createNode(currentFolderId, name, "folder");
  };

  const handleCreateFile = () => {
    const name = prompt("Enter file name (e.g. script.js, doc.txt):", "document.txt");
    if (name) createNode(currentFolderId, name, "file", "");
  };

  const handleDelete = () => {
    if (!selectedNodeId) return;
    const node = nodes[selectedNodeId];
    if (node && confirm(`Are you sure you want to delete '${node.name}'?`)) {
      deleteNode(selectedNodeId);
      setSelectedNodeId(null);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#c0c0c0] text-xs select-none">
      {/* منوبار اکسپلورر */}
      <div className="flex gap-3 px-2 py-0.5 border-b border-[#808080] shrink-0">
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">File</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Edit</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">View</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Help</span>
      </div>

      {/* ابزارها و اکشن‌های فایل‌سیستم */}
      <div className="flex items-center gap-1.5 p-1 border-b border-[#808080] shrink-0 bg-[#c0c0c0]">
        <button
          onClick={handleGoUp}
          disabled={!currentFolderId}
          className={`flex items-center gap-1 px-2 py-0.5 win-outset active:win-inset ${
            !currentFolderId ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
          title="Up One Level"
        >
          <ArrowUp size={13} />
          <span>Up</span>
        </button>

        <div className="w-[1px] h-4 bg-[#808080] mx-0.5" />

        <button
          onClick={handleCreateFolder}
          className="flex items-center gap-1 px-2 py-0.5 win-outset active:win-inset cursor-pointer"
        >
          <FolderPlus size={13} />
          <span>New Folder</span>
        </button>

        <button
          onClick={handleCreateFile}
          className="flex items-center gap-1 px-2 py-0.5 win-outset active:win-inset cursor-pointer"
        >
          <FilePlus size={13} />
          <span>New File</span>
        </button>

        {selectedNodeId && (
          <button
            onClick={handleDelete}
            className="flex items-center gap-1 px-2 py-0.5 win-outset active:win-inset cursor-pointer text-red-700"
          >
            <Trash2 size={13} />
            <span>Delete</span>
          </button>
        )}
      </div>

      {/* نوار آدرس (Address Bar) */}
      <div className="flex items-center gap-2 px-2 py-1 border-b border-[#808080] shrink-0">
        <span className="text-[#404040]">Address:</span>
        <div className="flex-1 bg-white win-inset px-2 py-0.5 flex items-center gap-1 font-mono">
          <HardDrive size={13} className="text-[#000080]" />
          <span>{getCurrentPath()}</span>
        </div>
      </div>

      {/* فضای نمایش آیتم‌ها */}
      <div
        className="flex-1 w-full bg-white win-inset p-2 overflow-y-auto"
        onClick={() => setSelectedNodeId(null)}
      >
        <div className="grid grid-cols-4 gap-2">
          {items.map((item) => {
            const isSelected = selectedNodeId === item.id;
            return (
              <div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNodeId(item.id);
                }}
                onDoubleClick={() => handleOpenItem(item.id, item.type)}
                className={`flex flex-col items-center justify-center p-2 cursor-pointer text-center group ${
                  isSelected ? "bg-[#000080] text-white" : "hover:bg-[#dfdfdf] text-black"
                }`}
              >
                {item.type === "folder" ? (
                  <Folder size={32} className="text-[#f5c542] fill-[#f5c542]" />
                ) : item.extension === "js" ? (
                  <FileCode size={30} className={isSelected ? "text-white" : "text-[#3b82f6]"} />
                ) : (
                  <FileText size={30} className={isSelected ? "text-white" : "text-[#64748b]"} />
                )}
                <span className="mt-1 leading-tight break-all text-xs">{item.name}</span>
              </div>
            );
          })}

          {items.length === 0 && (
            <div className="col-span-4 text-center text-[#888] py-8">
              This folder is empty.
            </div>
          )}
        </div>
      </div>

      {/* استاتوس‌بار */}
      <div className="h-5 border-t border-[#808080] px-2 flex items-center justify-between text-[11px] text-[#404040] shrink-0">
        <span>{items.length} object(s)</span>
        <span>Local Disk (C:)</span>
      </div>
    </div>
  );
};