import Link from "next/link";
import { MapPin, ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { PAGES, SITE } from "@/lib/site";
import { Header, MobileBar, FloatingButtons, Reveal, WaLink, CallLink } from "@/components/ui";
import { LeadForm } from "@/components/lead";
import { Developer } from "@/components/sections";
import Footer from "@/components/footer";

export default function Home() {
  const all = PAGES.flatMap((p) => p.projects);
  const names = all.map((p) => p.nameAr);
  return (
    <>
      <Header links={PAGES.map((p) => ({ href: `/${p.slug}`, label: p.projects.map((x) => x.nameAr).join(" و ") }))} project={SITE.brandAr} />
      <main>
        <section className="relative min-h-[100svh] overflow-hidden bg-ink text-white" data-popup-units={names.join("|")} data-popup-project={SITE.brandAr}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/zh/hero.webp" alt="مشروعات معمار المرشدي" className="absolute inset-0 size-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-l from-ink/95 via-ink/70 to-ink/30" />
          <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-4 pt-28 pb-16 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
                <MapPin className="size-4 text-gold" /> القاهرة • أكتوبر • الساحل الشمالي
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.2] sm:text-5xl lg:text-6xl">
                مشروعات معمار المرشدي
                <span className="mt-2 block text-gold">مقدم من 5% وتقسيط حتى 10 سنين</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-white/80">قطامية جيت، ريحانة أفينيو، ويست كورتس، ليك فرونت، لاند مارك، وزهرة الساحل الشمالي وأكسيس أدمن وسكاي لاين — وفي المشروعات السكنية وحدات استلام فوري.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <WaLink msg="مرحبًا، عايز أعرف تفاصيل مشروعات معمار المرشدي" label="home-hero" className="inline-flex items-center gap-2 rounded-xl bg-wa px-6 py-3.5 font-bold"><MessageCircle className="size-5" /> واتساب</WaLink>
                <CallLink label="home-hero" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-bold backdrop-blur"><Phone className="size-5" /> <span dir="ltr">{SITE.phone}</span></CallLink>
              </div>
            </div>
            <div className="cut rounded-2xl bg-white p-6 text-ink shadow-2xl sm:p-8">
              <span className="eyebrow">سجّل الآن</span>
              <h2 className="mt-2 text-2xl font-bold text-deep">اختار المشروع واعرف الأسعار</h2>
              <div className="mt-5"><LeadForm source="home-hero" units={names} project={SITE.brandAr} cta="ابعتلي الأسعار" /></div>
            </div>
          </div>
        </section>

        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal className="text-center">
              <span className="eyebrow">المشروعات</span>
              <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">اختار مشروعك</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PAGES.map((pg, i) => (
                <Reveal key={pg.slug} delay={(i % 2) * 120}>
                  <Link href={`/${pg.slug}`} className="group relative block h-[420px] overflow-hidden rounded-2xl cut-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={pg.heroImage} alt={pg.h1a} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <span className="text-sm text-gold">{pg.pill}</span>
                      <h3 className="mt-1 text-2xl font-bold sm:text-3xl">{pg.projects.map((p) => p.nameAr).join(" و ")}</h3>
                      <div className="mt-4 grid gap-2">
                        {pg.projects.map((p) => (
                          <div key={p.id} className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="font-bold">{p.nameAr}:</span>
                            <span className="rounded-full bg-gold px-2.5 py-0.5 font-bold text-ink">{p.quoteOnly ? "اطلب السعر" : `من ${p.startPrice}`}</span>
                            <span className="rounded-full bg-white/15 px-2.5 py-0.5">{p.quoteOnly ? "مكاتب من 102 م²" : p.plans.map((x) => `${x.title === "استلام فوري" ? "استلام فوري " : ""}${x.down ? `${x.down} / ` : ""}${x.years} سنين`).join(" • ")}</span>
                          </div>
                        ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-2 font-bold text-gold">شوف التفاصيل <ArrowLeft className="size-4 transition group-hover:-translate-x-1" /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Developer />
      </main>
      <Footer />
      <MobileBar project={SITE.brandAr} units={names} />
      <FloatingButtons project={SITE.brandAr} />
    </>
  );
}
