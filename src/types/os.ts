import { ComponentType } from "react";

export interface AppMetadata {
  id: string;
  title: string;
  iconName: string;
  defaultWidth?: number;
  defaultHeight?: number;
  minWidth?: number;
  minHeight?: number;
}

export interface WindowInstance {
  id: string;
  appId: string;
  title: string;
  iconName: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  prevRect?: { x: number; y: number; width: number; height: number };
}

export interface AppProps {
  windowId: string;
}

export interface RegisteredApp extends AppMetadata {
  component: ComponentType<AppProps>;
}