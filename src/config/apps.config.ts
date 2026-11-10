import { RegisteredApp } from "@/types/os";
import { NotepadApp } from "@/apps/notepad";
import { ResumeApp } from "@/apps/resume";
import { CmdApp } from "@/apps/cmd";
import { ExplorerApp } from "@/apps/explorer";
import { MinesweeperApp } from "@/apps/minesweeper";
import { CodeStudioApp } from "@/apps/codestudio";

export const APPS_REGISTRY: Record<string, RegisteredApp> = {
  codestudio: {
    id: "codestudio",
    title: "Code Studio 95",
    iconName: "codestudio",
    defaultWidth: 700,
    defaultHeight: 480,
    minWidth: 400,
    minHeight: 300,
    component: CodeStudioApp,
  },
  notepad: {
    id: "notepad",
    title: "Notepad",
    iconName: "notepad",
    defaultWidth: 540,
    defaultHeight: 400,
    minWidth: 320,
    minHeight: 220,
    component: NotepadApp,
  },
  cmd: {
    id: "cmd",
    title: "MS-DOS Prompt",
    iconName: "cmd",
    defaultWidth: 600,
    defaultHeight: 380,
    minWidth: 350,
    minHeight: 200,
    component: CmdApp,
  },
  explorer: {
    id: "explorer",
    title: "Windows Explorer",
    iconName: "explorer",
    defaultWidth: 640,
    defaultHeight: 420,
    minWidth: 380,
    minHeight: 250,
    component: ExplorerApp,
  },
  minesweeper: {
    id: "minesweeper",
    title: "Minesweeper",
    iconName: "minesweeper",
    defaultWidth: 280,
    defaultHeight: 340,
    minWidth: 280,
    minHeight: 340,
    component: MinesweeperApp,
  },
  resume: {
    id: "resume",
    title: "My Resume",
    iconName: "resume",
    defaultWidth: 580,
    defaultHeight: 450,
    minWidth: 360,
    minHeight: 260,
    component: ResumeApp,
  },
};