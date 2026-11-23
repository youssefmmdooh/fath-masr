"use client";

import Link from "next/link";
import {
  Compass,
  Calendar,
  ShieldAlert,
  ShieldCheck,
  MapPin,
  Landmark,
  CheckCircle2,
  Printer,
  ArrowRight,
  Sparkles,
  Users,
  BookOpen,
  Award,
} from "lucide-react";

export default function InfographicPage() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full print:p-0 print:max-w-none">
      {/* Action Bar (Hidden on print) */}
      <div className="flex items-center justify-between gap-4 mb-6 print:hidden">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-bold text-stone-600 hover:text-amber-800 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للرئيسية</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-white hover:bg-stone-50 border-2 border-stone-300 rounded-xl font-bold text-xs sm:text-sm text-stone-800 flex items-center gap-2 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4 text-amber-700" />
            <span>طباعة / حفظ كـ PDF 🖨️</span>
          </button>
          <Link
            href="/play"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-black text-xs sm:text-sm shadow-md transition-transform active:scale-95 flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-yellow-300 fill-current" />
            <span>انطلق للعبة التفاعلية ⚔️</span>
          </Link>
        </div>
      </div>

      {/* Main Infographic Poster Container */}
      <div className="bg-gradient-to-b from-amber-50/80 via-white to-amber-50/50 rounded-3xl border-4 border-amber-500 shadow-2xl p-6 sm:p-10 relative overflow-hidden print:border-2 print:shadow-none print:rounded-none">
        {/* Top Decorative Header */}
        <div className="text-center pb-8 border-b-4 border-amber-300 relative">
          <div className="inline-flex items-center gap-2 bg-amber-200/90 text-amber-950 px-4 py-1.5 rounded-full text-xs font-black mb-3 border border-amber-400">
            <span>الصف السادس الابتدائي</span>
            <span>•</span>
            <span>الفصل الدراسي الثاني</span>
            <span>•</span>
            <span>مادة الدراسات الاجتماعية</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-amber-950 tracking-tight leading-tight">
            إنفوجرافيك تعليمي: ملحمة فتح مصر 🇪🇬 🏰
          </h1>
          <p className="text-sm sm:text-base font-bold text-amber-800 mt-2 max-w-2xl mx-auto">
            دليل بصري شامل يلخص محطات وأحداث وتواريخ الفتح الإسلامي لمصر ونتائجه الحضارية
          </p>

          <div className="mt-4 inline-block bg-white/90 px-4 py-1.5 rounded-2xl border border-amber-300 text-xs font-bold text-stone-700 shadow-xs">
            إعداد الطالب: <span className="font-black text-amber-950">يوسف ممدوح علي علي</span> | الفرقة الثالثة (مجموعة ج)
          </div>
        </div>

        {/* Section 1: Comparison - Egypt Before vs After Conquest */}
        <div className="my-8">
          <h2 className="text-lg sm:text-2xl font-black text-amber-950 text-center mb-6 flex items-center justify-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center text-sm font-black">1</span>
            <span>مصر قبل الفتح وبعده (مقارنة حضارية)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Before Conquest */}
            <div className="bg-red-50/70 border-3 border-red-300 rounded-3xl p-5 sm:p-6 relative">
              <div className="flex items-center gap-2 text-red-900 font-black text-base sm:text-lg mb-3">
                <ShieldAlert className="w-6 h-6 text-red-600" />
                <span>أحوال مصر تحت حكم الرومان (قبل الفتح)</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-stone-800">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-black">✕</span>
                  <span><strong>التبعية السياسية:</strong> كانت مصر جزءاً من الإمبراطورية البيزنطية وعاصمتها القسطنطينية.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-black">✕</span>
                  <span><strong>الاستغلال الاقتصادي:</strong> فرض ضرائب ثقيلة باهظة ونهب الكثير من المحاصيل الزراعية.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-black">✕</span>
                  <span><strong>الاضطهاد الديني:</strong> معظم المصريين كانوا أقباطاً تعرضوا للاضطهاد لاختلاف المذهب.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-black">✕</span>
                  <span><strong>عدم الاستقرار:</strong> اضطرابات وحروب مستمرة بين الرومان والفرس أثقلت كاهل الشعب.</span>
                </li>
              </ul>
            </div>

            {/* After Conquest */}
            <div className="bg-green-50/70 border-3 border-green-300 rounded-3xl p-5 sm:p-6 relative">
              <div className="flex items-center gap-2 text-green-900 font-black text-base sm:text-lg mb-3">
                <ShieldCheck className="w-6 h-6 text-green-600" />
                <span>أحوال مصر بعد الفتح الإسلامي</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-stone-800">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-black">✓</span>
                  <span><strong>الأمان والحرية:</strong> إعطاء المصريين الأمان التام على أنفسهم وأموالهم وحرية العقيدة.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-black">✓</span>
                  <span><strong>العدل المالي:</strong> تخفيف الضرائب ورفع الظلم والمعاناة التي عاشها المصريون قروناً.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-black">✓</span>
                  <span><strong>بناء العاصمة والمسجد:</strong> تأسيس الفسطاط وبناء جامع عمرو بن العاص (أول مسجد بمصر).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-black">✓</span>
                  <span><strong>التسامح الديني:</strong> انتشار اللغة العربية والإسلام والعيش المشترك في أمان وسلام.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 2: Chronological Timeline */}
        <div className="my-10 bg-amber-100/50 p-6 sm:p-8 rounded-3xl border-3 border-amber-300">
          <h2 className="text-lg sm:text-2xl font-black text-amber-950 text-center mb-6 flex items-center justify-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center text-sm font-black">2</span>
            <span>الخط الزمني لمسار الفتح الإسلامي (18هـ - 21هـ)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
            {/* Step 1 */}
            <div className="bg-white p-5 rounded-2xl border-2 border-amber-400 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white font-black flex items-center justify-center text-base mb-3 shadow-xs">
                18هـ
              </div>
              <div className="text-xs font-bold text-amber-700">639 ميلادية</div>
              <h3 className="font-black text-base text-amber-950 mt-1 mb-2">
                انطلاق الجيش ودخول العريش
              </h3>
              <p className="text-xs text-stone-700 font-semibold leading-relaxed">
                استأذن عمرو بن العاص الخليفة عمر بن الخطاب وسار بجيش قوامه نحو <strong>4000 مقاتل</strong>. دخل من جهة العريش، ثم فتح <strong>الفرما</strong> بعد حصارها، ثم مدينة <strong>بلبيس</strong>.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-5 rounded-2xl border-2 border-amber-400 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center text-base mb-3 shadow-xs">
                20هـ
              </div>
              <div className="text-xs font-bold text-amber-700">641 ميلادية</div>
              <h3 className="font-black text-base text-amber-950 mt-1 mb-2">
                عين شمس وحصن بابليون
              </h3>
              <p className="text-xs text-stone-700 font-semibold leading-relaxed">
                وصول الجيش لحصن بابليون (أقوى حصون الرومان). أرسل الخليفة مدداً بقيادة <strong>الزبير بن العوام</strong>. انتصر المسلمون في معركة <strong>عين شمس</strong> ثم فُتح الحصن.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-5 rounded-2xl border-2 border-amber-400 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-amber-700 text-white font-black flex items-center justify-center text-base mb-3 shadow-xs">
                21هـ
              </div>
              <div className="text-xs font-bold text-amber-700">642 ميلادية</div>
              <h3 className="font-black text-base text-amber-950 mt-1 mb-2">
                فتح الإسكندرية وإنهاء الرومان
              </h3>
              <p className="text-xs text-stone-700 font-semibold leading-relaxed">
                سار عمرو للإسكندرية (عاصمة الرومان بمصر)، وفُتحت بصلح يؤمن أهلها على أنفسهم ودينهم وأموالهم، وبذلك <strong>انتهى حكم الرومان لمصر نهائياً</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Key Figures of the Conquest */}
        <div className="my-8">
          <h2 className="text-lg sm:text-2xl font-black text-amber-950 text-center mb-6 flex items-center justify-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center text-sm font-black">3</span>
            <span>الشخصيات البارزة في درس فتح مصر</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border-2 border-stone-200 shadow-xs text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-2xl mx-auto mb-3">
                🐎
              </div>
              <h3 className="font-black text-base text-stone-900">عمرو بن العاص</h3>
              <p className="text-xs font-bold text-amber-700 mt-0.5">قائد جيش فتح مصر</p>
              <p className="text-xs text-stone-600 font-semibold mt-2 leading-relaxed">
                كان يعرف مصر جيداً لزيارتها بالتجارة قبل الإسلام، وقاد الفتح وأسس مدينة الفسطاط ومسجدها.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border-2 border-stone-200 shadow-xs text-center">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 border-2 border-indigo-300 flex items-center justify-center text-2xl mx-auto mb-3">
                📜
              </div>
              <h3 className="font-black text-base text-stone-900">عمر بن الخطاب</h3>
              <p className="text-xs font-bold text-indigo-700 mt-0.5">خليفة المسلمين (أمير المؤمنين)</p>
              <p className="text-xs text-stone-600 font-semibold mt-2 leading-relaxed">
                تردد في البداية خوفاً على الجيش، ثم وافق بعد التشاور مع كبار الصحابة، وأرسل المدد لعمرو.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border-2 border-stone-200 shadow-xs text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center text-2xl mx-auto mb-3">
                🛡️
              </div>
              <h3 className="font-black text-base text-stone-900">الزبير بن العوام</h3>
              <p className="text-xs font-bold text-emerald-700 mt-0.5">قائد المدد العسكري</p>
              <p className="text-xs text-stone-600 font-semibold mt-2 leading-relaxed">
                أرسله الخليفة على رأس قوة مساندة لدعم حصار حصن بابليون وتحقيق النصر في عين شمس.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Highlights Summary Footer */}
        <div className="mt-8 pt-6 border-t-2 border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-stone-600">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            <span>مبادرة التعلم بالتلعيب • مادة الدراسات الاجتماعية</span>
          </div>
          <div className="bg-amber-100/80 px-3.5 py-1.5 rounded-xl border border-amber-300 text-amber-900">
            العاصمة بعد الفتح: <strong>الفسطاط</strong> | أول مسجد: <strong>مسجد عمرو بن العاص</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
