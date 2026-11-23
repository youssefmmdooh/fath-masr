"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Monitor,
  Maximize2,
  RotateCcw,
  ExternalLink,
  ArrowRight,
  Sparkles,
  BookOpen,
  Info,
} from "lucide-react";

export default function CoursewarePage() {
  const [iframeKey, setIframeKey] = useState(0);

  const handleReload = () => {
    setIframeKey((prev) => prev + 1);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-900 px-3 py-1 rounded-full text-xs font-black mb-2 border border-indigo-200">
            <Monitor className="w-4 h-4 text-indigo-600" />
            <span>البرمجية التفاعلية الرسمية لدرس فتح مصر</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-amber-950">
            البرمجية التعليمية الإلكترونية (Interactive Courseware) 💻
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-stone-600 mt-1">
            برمجية وسائط متعددة تفاعلية متكاملة لشرح وتطبيق مفاهيم درس فتح مصر
          </p>
        </div>

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <button
            onClick={handleReload}
            className="px-3.5 py-2 bg-white hover:bg-stone-50 border-2 border-stone-200 rounded-xl font-bold text-xs text-stone-700 flex items-center gap-1.5 transition-colors shadow-xs"
            title="إعادة تشغيل البرمجية"
          >
            <RotateCcw className="w-4 h-4 text-amber-700" />
            <span>إعادة تشغيل</span>
          </button>
          <a
            href="/courseware/story.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs flex items-center gap-1.5 shadow-md transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>فتح في نافذة كاملة ↗</span>
          </a>
        </div>
      </div>

      {/* Main Interactive Screen Frame */}
      <div className="bg-stone-900 rounded-3xl p-3 sm:p-5 shadow-2xl border-4 border-amber-500 relative overflow-hidden">
        {/* Top Browser mockup bar */}
        <div className="flex items-center justify-between pb-3 px-2 text-stone-400 text-xs font-mono border-b border-stone-800 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
            <span className="text-stone-300 font-bold mr-2 text-[11px]">
              عرض البرمجية: درس فتح مصر (Storyline Interactive Courseware)
            </span>
          </div>
          <a
            href="/courseware/story.html"
            target="_blank"
            className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="text-[11px]">تكبير الشاشة</span>
          </a>
        </div>

        {/* Embedded Iframe */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-black rounded-2xl overflow-hidden border border-stone-800">
          <iframe
            key={iframeKey}
            src="/courseware/story.html"
            title="برمجية درس فتح مصر"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
          />
        </div>

        {/* Bottom Helper Note */}
        <div className="mt-4 pt-3 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400 font-semibold px-2">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              يمكنك التفاعل بالضغط على الأزرار والشخصيات والأسئلة داخل شاشة العرض مباشرة.
            </span>
          </div>
          <Link
            href="/play"
            className="text-amber-400 hover:underline font-black flex items-center gap-1 shrink-0"
          >
            <span>انتقل لموقع التحدي والمسابقات</span>
            <span>←</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
