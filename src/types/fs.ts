export interface FSNode {
  id: string;
  name: string;
  type: "file" | "folder";
  parentId: string | null; // null یعنی در روت C:\ قرار دارد
  content?: string;
  extension?: string;
  createdAt: number;
  updatedAt: number;
}