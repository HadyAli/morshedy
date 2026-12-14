"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, FileText, Menu, X } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { track, LeadButton } from "@/components/lead";

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function WaLink({ msg, className, children, label }: { msg: string; className?: string; children: React.ReactNode; label?: string }) {
  return (
    <a href={waLink(msg)} target="_blank" rel="noopener" onClick={() => track("whatsapp", label)} className={className}>
      {children}
    </a>
  );
}

export function CallLink({ className, children, label }: { className?: string; children: React.ReactNode; label?: string }) {
  return (
    <a href={`tel:${SITE.phoneIntl}`} onClick={() => track("call", label)} className={className}>
      {children}
    </a>
  );
}

export function Header({ links, project }: { links: { href: string; label: string }[]; project: string }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${solid || open ? "bg-cream/95 shadow-sm backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 py-3">
        <Link href="/" className="flex flex-col leading-none">
          <span className={`font-[family-name:var(--font-head)] text-xl font-bold ${solid || open ? "text-deep" : "text-white"}`}>{SITE.brandAr}</span>
          <span className={`latin text-[10px] font-semibold ${solid || open ? "text-accent" : "text-gold"}`}>{SITE.brandEn}</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`text-sm font-medium transition hover:text-accent ${solid ? "text-ink/80" : "text-white/90"}`}>{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CallLink label="header" className={`hidden sm:flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${solid || open ? "text-deep" : "text-white"}`}>
            <Phone className="size-4" /> <span dir="ltr">{SITE.phone}</span>
          </CallLink>
          <LeadButton source="header" project={project} className="rounded-full bg-cta px-5 py-2.5 text-sm font-bold text-white hover:bg-cta-2">احجز استشارة</LeadButton>
          <button aria-label="القائمة" onClick={() => setOpen(!open)} className={`lg:hidden grid size-10 place-items-center rounded-full ${solid || open ? "text-deep" : "text-white"}`}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-ink/5 bg-cream px-6 py-4 grid gap-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1 font-medium text-ink">{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function MobileBar({ project, units }: { project: string; units: string[] }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink/10 bg-white/95 backdrop-blur lg:hidden">
      <CallLink label="mobile-bar" className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-deep">
        <Phone className="size-5" /> اتصل
      </CallLink>
      <WaLink msg={`مرحبًا، عايز أعرف تفاصيل ${project}`} label="mobile-bar" className="flex flex-col items-center gap-1 bg-wa py-2.5 text-xs font-semibold text-white">
        <MessageCircle className="size-5" /> واتساب
      </WaLink>
      <LeadButton source="mobile-bar" project={project} units={units} title="اعرف الأسعار والمتاح" cta="ابعتلي الأسعار" className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-cta">
        <FileText className="size-5" /> الأسعار
      </LeadButton>
    </div>
  );
}

export function FloatingButtons({ project }: { project: string }) {
  return (
    <div className="fixed bottom-6 left-6 z-40 hidden lg:flex flex-col gap-3">
      <CallLink label="floating" className="grid size-14 place-items-center rounded-full bg-deep text-white shadow-xl hover:bg-ink" >
        <Phone className="size-6" />
      </CallLink>
      <WaLink msg={`مرحبًا، عايز أعرف تفاصيل ${project}`} label="floating" className="pulse grid size-14 place-items-center rounded-full bg-wa text-white shadow-xl">
        <MessageCircle className="size-7" />
      </WaLink>
    </div>
  );
}
