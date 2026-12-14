import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "شكرًا لتسجيلك", robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-ink px-4 text-white">
      <div className="cut max-w-lg rounded-2xl bg-white p-8 text-center text-ink sm:p-10">
        <CheckCircle2 className="mx-auto size-16 text-cta" />
        <h1 className="mt-4 text-3xl font-bold text-deep">شكرًا لتسجيلك!</h1>
        <p className="mt-3 leading-7 text-ink/70">استلمنا بياناتك، ومستشار المبيعات هيتواصل معاك في أقرب وقت بالأسعار والمساحات المتاحة.</p>
        <a href={waLink("مرحبًا، سجلت بياناتي وعايز أكمل على واتساب")} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-wa px-6 py-3.5 font-bold text-white">
          <MessageCircle className="size-5" /> كمّل على واتساب
        </a>
        <Link href="/" className="mt-4 block text-sm text-ink/60 hover:text-cta">الرجوع للرئيسية</Link>
        <p className="mt-6 text-xs text-ink/40" dir="ltr">{SITE.phone}</p>
      </div>
    </main>
  );
}
