"use client";

import React, { useState } from "react";
import { AppProps } from "@/types/os";
import { User, Briefcase, Code, Award, Download } from "lucide-react";

export const ResumeApp: React.FC<AppProps> = () => {
  const [activeTab, setActiveTab] = useState<"about" | "skills" | "experience">("about");

  return (
    <div className="w-full h-full flex flex-col bg-[#c0c0c0] p-2 text-xs">
      {/* تب‌های بالای پنجره مثل ویندوز ۹۵ */}
      <div className="flex gap-1 border-b border-[#808080] pb-[1px] mb-2 shrink-0">
        <button
          onClick={() => setActiveTab("about")}
          className={`px-3 py-1 flex items-center gap-1 ${
            activeTab === "about"
              ? "win-outset bg-[#c0c0c0] font-bold -mb-[2px] pb-[5px] border-b-transparent"
              : "bg-[#b0b0b0] text-[#404040]"
          }`}
        >
          <User size={13} />
          <span>درباره من</span>
        </button>

        <button
          onClick={() => setActiveTab("skills")}
          className={`px-3 py-1 flex items-center gap-1 ${
            activeTab === "skills"
              ? "win-outset bg-[#c0c0c0] font-bold -mb-[2px] pb-[5px] border-b-transparent"
              : "bg-[#b0b0b0] text-[#404040]"
          }`}
        >
          <Code size={13} />
          <span>مهارت‌ها</span>
        </button>

        <button
          onClick={() => setActiveTab("experience")}
          className={`px-3 py-1 flex items-center gap-1 ${
            activeTab === "experience"
              ? "win-outset bg-[#c0c0c0] font-bold -mb-[2px] pb-[5px] border-b-transparent"
              : "bg-[#b0b0b0] text-[#404040]"
          }`}
        >
          <Briefcase size={13} />
          <span>سوابق کاری</span>
        </button>
      </div>

      {/* محتوای تب فعال با قاب فرورفته کلاسیک */}
      <div className="flex-1 w-full bg-white win-inset p-4 overflow-y-auto text-black leading-relaxed">
        {activeTab === "about" && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 border-b pb-3">
              <div className="w-16 h-16 bg-[#c0c0c0] win-outset flex items-center justify-center text-3xl font-bold">
                👨‍💻
              </div>
              <div>
                <h2 className="text-base font-bold">توسعه‌دهنده فول‌استک و نرم‌افزار</h2>
                <p className="text-[#555]">علاقه‌مند به سیستم‌های تعاملی، وب مدرن و رترو</p>
              </div>
            </div>
            <p>
              سلام! من عاشق ساخت تجربیات کاربری نوآورانه و سیستم‌های وب تعاملی هستم. این پروژه یک شبیه‌ساز کامل سیستم‌عامل ویندوز ۹۵ با قابلیت اجرای زنده کد و مدیریت پنجره‌هاست که روی استک مدرن Next.js پیاده شده است.
            </p>
            <div className="pt-2">
              <a
                href="#download-cv"
                onClick={(e) => {
                  e.preventDefault();
                  alert("فایل رزومه PDF را می‌توانید در پوشه public قرار دهید تا دانلود شود.");
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#c0c0c0] win-outset active:win-inset font-bold text-xs"
              >
                <Download size={13} />
                <span>دریافت فایل رزومه (PDF)</span>
              </a>
            </div>
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-3">
            <h3 className="font-bold border-b pb-1">جعبه ابزار من (Tech Stack):</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 win-outset bg-[#f0f0f0]">
                <strong>Frontend:</strong> React, Next.js, TypeScript, Tailwind CSS
              </div>
              <div className="p-2 win-outset bg-[#f0f0f0]">
                <strong>State & Architecture:</strong> Zustand, Redux, Event-Driven
              </div>
              <div className="p-2 win-outset bg-[#f0f0f0]">
                <strong>Backend & APIs:</strong> Node.js, RESTful APIs, Next.js API Routes
              </div>
              <div className="p-2 win-outset bg-[#f0f0f0]">
                <strong>Tools:</strong> Git, Docker, Webpack, Monaco Editor
              </div>
            </div>
          </div>
        )}

        {activeTab === "experience" && (
          <div className="space-y-3">
            <div className="border-l-2 border-[#000080] pl-3 py-1">
              <h4 className="font-bold">توسعه‌دهنده ارشد فرانت‌اند</h4>
              <span className="text-[#666] text-[11px]">۱۴۰۱ - اکنون</span>
              <p className="mt-1">طراحی و پیاده‌سازی پلتفرم‌های پیچیده تحت وب با تمرکز بر پرفورمنس بالا.</p>
            </div>
            <div className="border-l-2 border-[#000080] pl-3 py-1">
              <h4 className="font-bold">توسعه‌دهنده فول‌استک</h4>
              <span className="text-[#666] text-[11px]">۱۳۹۹ - ۱۴۰۱</span>
              <p className="mt-1">توسعه سامانه‌های مقیاس‌پذیر و داشبوردهای مدیریتی تعاملی.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};