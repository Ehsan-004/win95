import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Windows 95 Dev OS | محیط توسعه وب نوستالژیک",
    short_name: "Win95 OS",
    description: "شبیه‌ساز سیستم‌عامل ویندوز ۹۵ مجهز به ویرایشگر کد، خط فرمان و سیستم فایل محلی",
    start_url: "/",
    id: "win95-dev-os",
    display: "standalone",
    background_color: "#008080",
    theme_color: "#008080",
    orientation: "landscape-primary",
    icons: [
      {
        src: "/icons/win95.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}