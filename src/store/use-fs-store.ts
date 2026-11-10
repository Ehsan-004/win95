import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FSNode } from "@/types/fs";

interface FSState {
  nodes: Record<string, FSNode>;
  createNode: (parentId: string | null, name: string, type: "file" | "folder", content?: string) => FSNode;
  deleteNode: (id: string) => void;
  renameNode: (id: string, newName: string) => void;
  updateContent: (id: string, content: string) => void;
  getChildren: (parentId: string | null) => FSNode[];
}

const DEFAULT_NODES: Record<string, FSNode> = {
  desktop: {
    id: "desktop",
    name: "Desktop",
    type: "folder",
    parentId: null,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  "welcome-file": {
    id: "welcome-file",
    name: "ReadMe.txt",
    type: "file",
    parentId: "desktop",
    extension: "txt",
    content: "به ویندوز ۹۵ خوش آمدید!\nهر فایلی که اینجا ایجاد یا ویرایش کنید، در مرورگر شما ذخیره خواهد شد.",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  "sample-script": {
    id: "sample-script",
    name: "hello.js",
    type: "file",
    parentId: "desktop",
    extension: "js",
    content: '// فایل تستی جاوااسکریپت\nconsole.log("Hello from Desktop script!");',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
};

export const useFSStore = create<FSState>()(
  persist(
    (set, get) => ({
      nodes: DEFAULT_NODES,

      createNode: (parentId, name, type, content = "") => {
        const id = `node-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
        const ext = type === "file" && name.includes(".") ? name.split(".").pop() : undefined;

        const newNode: FSNode = {
          id,
          name,
          type,
          parentId,
          extension: ext,
          content,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };

        set((state) => ({
          nodes: { ...state.nodes, [id]: newNode },
        }));

        return newNode;
      },

      deleteNode: (id) => {
        set((state) => {
          const newNodes = { ...state.nodes };
          const deleteRecursive = (nodeId: string) => {
            // حذف همه فرزندان در صورت پوشه بودن
            Object.values(newNodes).forEach((child) => {
              if (child.parentId === nodeId) {
                deleteRecursive(child.id);
              }
            });
            delete newNodes[nodeId];
          };

          deleteRecursive(id);
          return { nodes: newNodes };
        });
      },

      renameNode: (id, newName) => {
        set((state) => {
          const node = state.nodes[id];
          if (!node) return state;
          const ext = node.type === "file" && newName.includes(".") ? newName.split(".").pop() : node.extension;
          return {
            nodes: {
              ...state.nodes,
              [id]: { ...node, name: newName, extension: ext, updatedAt: Date.now() },
            },
          };
        });
      },

      updateContent: (id, content) => {
        set((state) => {
          const node = state.nodes[id];
          if (!node || node.type !== "file") return state;
          return {
            nodes: {
              ...state.nodes,
              [id]: { ...node, content, updatedAt: Date.now() },
            },
          };
        });
      },

      getChildren: (parentId) => {
        const { nodes } = get();
        return Object.values(nodes).filter((n) => n.parentId === parentId);
      },
    }),
    {
      name: "win95-vfs-storage",
    }
  )
);