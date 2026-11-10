"use client";

import React, { useState, useEffect } from "react";
import { Rnd } from "react-rnd";
import { useOSStore } from "@/store/use-os-store";
import { useFSStore } from "@/store/use-fs-store";
import { APPS_REGISTRY } from "@/config/apps.config";
import { WindowFrame } from "@/components/os/WindowFrame";
import { ContextMenu, ContextMenuItem } from "@/components/os/ContextMenu";
import { AppMetadata } from "@/types/os";
import { FSNode } from "@/types/fs";
import { FolderPlus, FileText, Code, RefreshCw, Trash2, Folder } from "lucide-react";

const CELL_WIDTH = 84;
const CELL_HEIGHT = 86;
const MAX_ROWS = 7;

interface DesktopItem {
  id: string;
  title: string;
  type: "app" | "fs-file" | "fs-folder";
  icon: string;
  appData?: AppMetadata;
  fsNode?: FSNode;
}

export const Desktop: React.FC = () => {
  const { windows, openApp } = useOSStore();
  const { nodes, createNode, deleteNode } = useFSStore();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; items: ContextMenuItem[] } | null>(null);

  // جمع‌آوری تمام آیتم‌های روی دسکتاپ (برنامه‌ها + فایل‌های پوشه Desktop)
  const desktopNodes = Object.values(nodes).filter((n) => n.parentId === "desktop");

  const allItems: DesktopItem[] = [
    // برنامه‌های سیستمی پیش‌فرض
    ...Object.values(APPS_REGISTRY).map((app) => ({
      id: app.id,
      title: app.title,
      type: "app" as const,
      icon: app.id === "codestudio" ? "💻" : app.id === "cmd" ? "📟" : app.id === "explorer" ? "🗂️" : app.id === "minesweeper" ? "💣" : app.id === "resume" ? "💼" : "📝",
      appData: app,
    })),
    // فایل‌ها و پوشه‌های داینامیک ایجاد شده روی دسکتاپ
    ...desktopNodes.map((n) => ({
      id: n.id,
      title: n.name,
      type: n.type === "folder" ? ("fs-folder" as const) : ("fs-file" as const),
      icon: n.type === "folder" ? "📁" : n.extension === "js" ? "📜" : "📄",
      fsNode: n,
    })),
  ];

  // نگاشت موقعیت خانه‌ها: slotKey -> item.id
  // slotKey: "col-row"
  const [slotAssignments, setSlotAssignments] = useState<Record<string, { col: number; row: number }>>({});

  // چیدمان اولیه خودکار در شبکه‌ی دسکتاپ
  useEffect(() => {
    setSlotAssignments((prev) => {
      const next = { ...prev };
      const occupied = new Set(Object.values(next).map((pos) => `${pos.col}-${pos.row}`));

      allItems.forEach((item, index) => {
        if (!next[item.id]) {
          // پیدا کردن اولین خانه خالی
          let found = false;
          let col = 0;
          let row = 0;
          while (!found) {
            const key = `${col}-${row}`;
            if (!occupied.has(key)) {
              next[item.id] = { col, row };
              occupied.add(key);
              found = true;
            } else {
              row++;
              if (row >= MAX_ROWS) {
                row = 0;
                col++;
              }
            }
          }
        }
      });
      return next;
    });
  }, [allItems.length]);

  // منطق جابجایی با امکان تعویض جایگاه (Slot Swap) برای جلوگیری از تداخل
  const handleDragStop = (itemId: string, x: number, y: number) => {
    const targetCol = Math.max(0, Math.round(x / CELL_WIDTH));
    const targetRow = Math.min(MAX_ROWS - 1, Math.max(0, Math.round(y / CELL_HEIGHT)));

    setSlotAssignments((prev) => {
      const currentPos = prev[itemId] || { col: 0, row: 0 };
      // آیا آیتمی از قبل در این خانه قرار دارد؟
      const occupantId = Object.keys(prev).find(
        (id) => id !== itemId && prev[id].col === targetCol && prev[id].row === targetRow
      );

      if (occupantId) {
        // تعویض هوشمند جایگاه دو آیکون
        return {
          ...prev,
          [itemId]: { col: targetCol, row: targetRow },
          [occupantId]: { col: currentPos.col, row: currentPos.row },
        };
      }

      // انتقال به خانه خالی
      return {
        ...prev,
        [itemId]: { col: targetCol, row: targetRow },
      };
    });
  };

  const handleLaunchItem = (item: DesktopItem) => {
    if (item.type === "app" && item.appData) {
      openApp(item.appData);
    } else if (item.type === "fs-folder") {
      openApp(APPS_REGISTRY.explorer);
    } else if (item.type === "fs-file") {
      if (item.fsNode?.extension === "js") {
        openApp(APPS_REGISTRY.codestudio);
      } else {
        openApp(APPS_REGISTRY.notepad);
      }
    }
    setSelectedId(null);
  };

  // راست‌کلیک روی دسکتاپ
  const handleDesktopContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        {
          label: "New Folder",
          icon: <FolderPlus size={14} />,
          onClick: () => {
            const name = prompt("Enter folder name:", "New Folder");
            if (name) createNode("desktop", name, "folder");
          },
        },
        {
          label: "New Text Document",
          icon: <FileText size={14} />,
          onClick: () => {
            const name = prompt("Enter file name:", "New Document.txt");
            if (name) createNode("desktop", name, "file", "");
          },
        },
        {
          label: "New JS Script",
          icon: <Code size={14} />,
          onClick: () => {
            const name = prompt("Enter script name:", "script.js");
            if (name) createNode("desktop", name, "file", '// JS Script\nconsole.log("Running...");');
          },
        },
        { separator: true, label: "", onClick: () => {} },
        {
          label: "Arrange Icons",
          icon: <RefreshCw size={14} />,
          onClick: () => {
            // ریست چیدمان مرتب
            const resetSlots: Record<string, { col: number; row: number }> = {};
            allItems.forEach((it, idx) => {
              resetSlots[it.id] = {
                col: Math.floor(idx / MAX_ROWS),
                row: idx % MAX_ROWS,
              };
            });
            setSlotAssignments(resetSlots);
          },
        },
      ],
    });
  };

  // راست‌کلیک اختصاصی روی هر فایل یا آیکون
  const handleItemContextMenu = (e: React.MouseEvent, item: DesktopItem) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedId(item.id);

    const items: ContextMenuItem[] = [
      {
        label: "Open",
        onClick: () => handleLaunchItem(item),
      },
    ];

    if (item.fsNode) {
      items.push(
        { separator: true, label: "", onClick: () => {} },
        {
          label: "Delete",
          icon: <Trash2 size={14} />,
          danger: true,
          onClick: () => {
            if (confirm(`Are you sure you want to delete '${item.title}'?`)) {
              deleteNode(item.id);
            }
          },
        }
      );
    }

    setContextMenu({ x: e.clientX, y: e.clientY, items });
  };

  return (
    <div
      className="relative w-full h-[calc(100vh-40px)] overflow-hidden bg-[#008080] select-none"
      onClick={() => {
        setSelectedId(null);
        setContextMenu(null);
      }}
      onContextMenu={handleDesktopContextMenu}
    >
      {/* رندر آیکون‌های دسکتاپ با قابلیت درگ ضد-تداخل */}
      {allItems.map((item) => {
        const isSelected = selectedId === item.id;
        const slot = slotAssignments[item.id] || { col: 0, row: 0 };
        const position = {
          x: 16 + slot.col * CELL_WIDTH,
          y: 16 + slot.row * CELL_HEIGHT,
        };

        return (
          <Rnd
            key={item.id}
            position={position}
            enableResizing={false}
            bounds="parent"
            dragGrid={[CELL_WIDTH, CELL_HEIGHT]}
            onDragStop={(_, d) => handleDragStop(item.id, d.x, d.y)}
            className="z-0"
          >
            <div
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId(item.id);
              }}
              onDoubleClick={() => handleLaunchItem(item)}
              onContextMenu={(e) => handleItemContextMenu(e, item)}
              className="flex flex-col items-center justify-center w-[76px] p-1.5 cursor-pointer text-center group"
            >
              <div className={`text-3xl transition-transform ${isSelected ? "opacity-75 filter contrast-125" : ""}`}>
                {item.icon}
              </div>

              <span
                className={`mt-1 text-xs text-white text-center leading-tight px-1 select-none truncate max-w-full ${
                  isSelected ? "bg-[#000080] border border-dotted border-white" : ""
                }`}
              >
                {item.title}
              </span>
            </div>
          </Rnd>
        );
      })}

      {/* پنجره‌های فعال ویندوز */}
      {windows.map((win) => {
        const appDef = APPS_REGISTRY[win.appId];
        if (!appDef) return null;
        const Component = appDef.component;
        return (
          <WindowFrame key={win.id} window={win}>
            <Component windowId={win.id} />
          </WindowFrame>
        );
      })}

      {/* منوی راست‌کلیک */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={contextMenu.items}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  );
};