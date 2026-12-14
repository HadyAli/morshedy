"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem("cookie-ok")) setShow(true); } catch {}
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-3 bottom-20 lg:bottom-6 lg:right-6 lg:left-auto lg:max-w-sm z-[70] rounded-2xl bg-ink p-5 text-white shadow-2xl">
      <p className="text-sm leading-relaxed text-white/85">
        بنستخدم ملفات تعريف الارتباط (الكوكيز) لتحسين تجربتك وقياس أداء الإعلانات. <Link href="/privacy" className="underline text-gold">سياسة الخصوصية</Link>
      </p>
      <button onClick={() => { try { localStorage.setItem("cookie-ok", "1"); } catch {} setShow(false); }} className="mt-3 rounded-full bg-cta px-5 py-2 text-sm font-bold hover:bg-cta-2">
        موافق
      </button>
    </div>
  );
}
