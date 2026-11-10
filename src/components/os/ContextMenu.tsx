"use client";

import React, { useEffect } from "react";
import { FolderPlus, FileText, Code, RefreshCw, Trash2 } from "lucide-react";

export interface ContextMenuItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  separator?: boolean;
  danger?: boolean;
}

interface ContextMenuProps {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, items, onClose }) => {
  useEffect(() => {
    const handleClickOutside = () => onClose();
    window.addEventListener("click", handleClickOutside);
    window.addEventListener("contextmenu", handleClickOutside);
    return () => {
      window.removeEventListener("click", handleClickOutside);
      window.removeEventListener("contextmenu", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div
      style={{ left: `${x}px`, top: `${y}px` }}
      className="fixed z-[999999] w-48 bg-[#c0c0c0] win-outset shadow-2xl py-1 text-xs select-none"
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          {item.separator && (
            <div className="border-t border-[#808080] border-b border-b-white my-1" />
          )}
          <button
            onClick={() => {
              item.onClick();
              onClose();
            }}
            className={`w-full px-3 py-1.5 flex items-center gap-2 text-left hover:bg-[#000080] hover:text-white cursor-pointer ${
              item.danger ? "text-red-700 hover:text-white" : "text-black"
            }`}
          >
            {item.icon && <span className="shrink-0">{item.icon}</span>}
            <span className="truncate">{item.label}</span>
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};