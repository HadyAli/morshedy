import { MapPin, Phone, MessageCircle, Check, Download, Plus, Waves, Dumbbell, ShoppingBag, Coffee, ShieldCheck, Trees, Baby, Stethoscope, Car, Wifi, Sparkles, GraduationCap, Building2 } from "lucide-react";
import { SITE, type LandingPage, type Project } from "@/lib/site";
import { LeadButton, LeadForm } from "@/components/lead";
import { Reveal, WaLink, CallLink } from "@/components/ui";
import Calculator from "@/components/calculator";

const unitChips = (p: Project) => p.units.map((u) => u.name);
const toNum = (s: string) => parseFloat(s) * 1_000_000;

/* ---------------- HERO ---------------- */
export function Hero({ page }: { page: LandingPage }) {
  const pair = page.projects.length > 1;
  const single = page.projects[0];
  const formUnits = pair ? page.projects.map((p) => p.nameAr) : unitChips(single);
  const projectName = pair ? page.projects.map((p) => p.nameAr).join(" / ") : single.nameAr;
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-white" data-popup-units={formUnits.join("|")} data-popup-project={projectName}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={page.heroImage} alt={page.h1a} className="absolute inset-0 size-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-l from-ink/95 via-ink/70 to-ink/30" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/80 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 pt-28 pb-16 lg:grid-cols-[1.25fr_1fr] lg:pt-32 min-h-[100svh]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
            <MapPin className="size-4 text-gold" /> {page.pill}
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.2] sm:text-5xl lg:text-6xl">
            {page.h1a}
            <span className="mt-2 block text-gold">{page.h1b}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            {pair
              ? `${page.projects[0].tagline}، و${page.projects[1].tagline}.`
              : single.tagline}
          </p>

          {pair ? (
            <div className="mt-8 grid gap-3 sm:grid-cols-2 max-w-2xl">
              {page.projects.map((p) => (
                <a key={p.id} href={`#${p.id}`} className="group rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur transition hover:border-gold">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-lg font-bold">{p.nameAr}</span>
                    <span className="latin text-[10px] text-gold">{p.nameEn}</span>
                  </div>
                  <div className="mt-1 text-xs text-white/60">{p.area}</div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div><div className="text-[11px] text-white/60">يبدأ من</div><div className="font-bold text-gold">{p.startPrice}</div></div>
                    <div><div className="text-[11px] text-white/60">مقدم</div><div className="font-bold">{p.plans[0].down}</div></div>
                    <div><div className="text-[11px] text-white/60">سنين</div><div className="font-bold">{p.plans[0].years}</div></div>
                  </div>
                  {p.plans[0].title === "استلام فوري" && <div className="mt-2 rounded-full bg-gold/20 py-1 text-center text-xs font-semibold text-gold">استلام فوري</div>}
                </a>
              ))}
            </div>
          ) : single.quoteOnly ? (
            <div className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/15 rounded-2xl border border-white/15 bg-white/10 backdrop-blur">
              {single.stats.map((stat) => <div key={stat.label} className="p-4 text-center"><div className="text-xs text-white/60">{stat.label}</div><div dir="ltr" className="mt-1 text-xl font-bold text-gold">{stat.value}</div></div>)}
            </div>
          ) : (
            <div className={`mt-8 grid max-w-xl ${single.plans[0].down ? "grid-cols-3" : "grid-cols-2"} divide-x divide-x-reverse divide-white/15 rounded-2xl border border-white/15 bg-white/10 backdrop-blur`}>
              <div className="p-4 text-center"><div className="text-xs text-white/60">الأسعار تبدأ من</div><div className="mt-1 text-xl font-bold text-gold">{single.startPrice}</div></div>
              {single.plans[0].down && <div className="p-4 text-center"><div className="text-xs text-white/60">مقدم يبدأ من</div><div className="mt-1 text-xl font-bold">{single.plans[0].down}</div></div>}
              <div className="p-4 text-center"><div className="text-xs text-white/60">تقسيط حتى</div><div className="mt-1 text-xl font-bold">{single.plans[0].years} سنين</div></div>
            </div>
          )}

          {single.id === "axis-admin" && <p className="mt-3 text-sm text-white/80">مقدم يبدأ من 900,000 جنيه</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <WaLink msg={`مرحبًا، عايز أعرف تفاصيل ${projectName}`} label="hero" className="inline-flex items-center gap-2 rounded-xl bg-wa px-6 py-3.5 font-bold text-white hover:brightness-110">
              <MessageCircle className="size-5" /> واتساب
            </WaLink>
            <CallLink label="hero" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur hover:bg-white/20">
              <Phone className="size-5" /> <span dir="ltr">{SITE.phone}</span>
            </CallLink>
          </div>
        </div>

        <div className="cut rounded-2xl bg-white p-6 sm:p-8 text-ink shadow-2xl" id="register">
          <span className="eyebrow">سجّل الآن</span>
          <h2 className="mt-2 text-2xl font-bold text-deep">اعرف الأسعار والمتاح</h2>
          <p className="mt-1 text-sm text-ink/60">{pair ? "اختار المشروع وسيب رقمك" : "اختار نوع الوحدة وسيب رقمك"}</p>
          <div className="mt-5">
            <LeadForm source="hero-form" units={formUnits} project={projectName} cta="ابعتلي الأسعار" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PAIR SWITCHER ---------------- */
export function PairIntro({ page }: { page: LandingPage }) {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="eyebrow">مشروعين في صفحة واحدة</span>
          <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">اختار المشروع المناسب ليك</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {page.projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              <a href={`#${p.id}`} className="group relative block overflow-hidden rounded-2xl cut-lg h-[380px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.featureImage} alt={p.nameAr} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="latin text-xs text-gold">{p.nameEn}</span>
                  <h3 className="mt-1 text-3xl font-bold">{p.nameAr}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75"><MapPin className="size-4" /> {p.area}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-sm">
                    <span className="rounded-full bg-gold px-3 py-1 font-bold text-ink">يبدأ من {p.startPrice}</span>
                    {p.plans.map((pl) => (
                      <span key={pl.title} className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{pl.title === "استلام فوري" ? "استلام فوري • " : ""}{pl.down} مقدم / {pl.years} سنين</span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROJECT BLOCK ---------------- */
const AMENITY_ICONS: [RegExp, React.ComponentType<{ className?: string }>][] = [
  [/سباحة|لاجون|بحير|شاطئ|دولفين/, Waves],
  [/جيم|نادي|تنس|بادل|كرة|كورة|باسكت|جري|دراجات|جو كارت/, Dumbbell],
  [/مول|محلات|تجاري|Northed/, ShoppingBag],
  [/مطاعم|كافيه/, Coffee],
  [/أمن|بوابات/, ShieldCheck],
  [/خضر|روف|لاندسكيب|ممشى|كورت|شواء/, Trees],
  [/أطفال|حضانة|العائلة/, Baby],
  [/طبي/, Stethoscope],
  [/جراج|شواحن/, Car],
  [/Vodafone/, Wifi],
  [/مدرس/, GraduationCap],
  [/سبا|AKTI|فنادق|كلوب/, Sparkles],
];
const iconFor = (a: string) => AMENITY_ICONS.find(([r]) => r.test(a))?.[1] ?? Building2;

export function ProjectBlock({ p, index, total }: { p: Project; index: number; total: number }) {
  const units = unitChips(p);
  return (
    <div id={p.id} className="scroll-mt-20">
      {/* ABOUT */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            {total > 1 && <span className="mb-4 inline-block rounded-full bg-tint px-3 py-1 text-xs font-bold text-deep">المشروع {index + 1} من {total}</span>}
            <span className="eyebrow block">{p.area}</span>
            <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">{p.nameAr} <span className="latin text-base text-accent align-middle">{p.nameEn}</span></h2>
            {p.about.map((t, i) => <p key={i} className="mt-4 leading-8 text-ink/75">{t}</p>)}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {p.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-cream p-4 text-center ring-1 ring-ink/5">
                  <div className="text-2xl font-bold text-deep" dir="ltr">{s.value}</div>
                  <div className="mt-1 text-xs text-ink/60">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <LeadButton source={`${p.id}-about`} project={p.nameAr} units={units} title={`تفاصيل ${p.nameAr}`} cta="ابعتلي التفاصيل" className="rounded-xl bg-cta px-6 py-3.5 font-bold text-white hover:bg-cta-2">اعرف المساحات والمتاح</LeadButton>
              <WaLink msg={`مرحبًا، عايز أعرف تفاصيل ${p.nameAr}`} label={`${p.id}-about`} className="inline-flex items-center gap-2 rounded-xl border border-ink/10 px-6 py-3.5 font-bold text-deep hover:border-wa hover:text-wa">
                <MessageCircle className="size-5" /> واتساب
              </WaLink>
            </div>
          </Reveal>
          <Reveal delay={150} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.hero} alt={`${p.nameAr} ${p.area}`} loading="lazy" className="cut-lg h-[420px] w-full rounded-2xl object-cover sm:h-[520px]" />
            <div className="absolute -bottom-5 right-6 rounded-2xl bg-deep px-6 py-4 text-white shadow-xl">
              <div className="latin text-sm text-gold">{p.nameEn}</div>
              <div className="text-xs text-white/70">by Morshedy Group</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* UNITS */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">{p.administrative ? "مساحات المكاتب" : "الوحدات المتاحة"}</span>
              <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">وحدات {p.nameAr}</h2>
            </div>
            <p className="max-w-md text-sm text-ink/60">{p.quoteOnly ? "اطلب أحدث الأسعار والمساحات المتاحة من فريق المبيعات." : <>الأسعار تبدأ من <b className="text-deep">{p.startPrice} جنيه</b>{p.priceNote ? ` (${p.priceNote})` : ""} — أسعار استرشادية قابلة للتغيير.</>}</p>
          </Reveal>
          <div className={`mt-10 grid gap-6 sm:grid-cols-2 ${p.id === "skyline" ? "lg:grid-cols-4" : p.units.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {p.units.map((u, i) => (
              <Reveal key={u.name} delay={i * 100}>
                <article className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink/5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-56">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={u.image} alt={`${u.name} ${p.nameAr}`} loading="lazy" className={p.id === "skyline" ? "size-full object-contain bg-white" : "size-full object-cover"} />
                    <span className="latin absolute top-4 right-4 rounded-full bg-ink/70 px-3 py-1 text-[11px] text-gold backdrop-blur">{u.latin}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-deep">{u.name}</h3>
                    {p.id === "skyline" && <a href={u.image} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-bold text-cta underline">شوف مخطط الوحدة</a>}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {u.chips.map((c) => <span key={c} className="rounded-full bg-tint px-3 py-1 text-xs font-medium text-deep">{c}</span>)}
                    </div>
                    <div className="mt-5 rounded-xl bg-cream px-4 py-3">
                      <div className="text-xs text-ink/50">السعر</div>
                      <div className="text-lg font-bold text-deep">{u.price}</div>
                    </div>
                    <LeadButton source={`${p.id}-unit`} project={p.nameAr} units={units} unit={u.name} title={`${u.name} — ${p.nameAr}`} sub="سيب رقمك وهنبعتلك المساحات والأسعار المتاحة" cta="ابعتلي المتاح" className="mt-4 w-full rounded-xl bg-cta py-3.5 font-bold text-white hover:bg-cta-2">
                      اعرف المساحات والمتاح
                    </LeadButton>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <WaLink msg={`مرحبًا، عايز أعرف أسعار ${u.name} في ${p.nameAr}`} label={`${p.id}-unit`} className="flex items-center justify-center gap-1.5 rounded-xl bg-wa/10 py-2.5 text-sm font-bold text-wa hover:bg-wa hover:text-white">
                        <MessageCircle className="size-4" /> واتساب
                      </WaLink>
                      <CallLink label={`${p.id}-unit`} className="flex items-center justify-center gap-1.5 rounded-xl bg-deep/5 py-2.5 text-sm font-bold text-deep hover:bg-deep hover:text-white">
                        <Phone className="size-4" /> اتصل
                      </CallLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PAYMENT */}
      {p.id === "skyline" ? (
        <section id="payment" className="bg-deep py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal><span className="eyebrow">الأسعار وأنظمة السداد</span><h2 className="mt-3 text-3xl font-bold sm:text-4xl">امتلك وحدتك في <span className="text-gold">{p.nameAr}</span></h2>
              <div className="mt-6 grid grid-cols-2 gap-4 text-center">{[{label:"السعر يبدأ من", value:p.startPrice + " جنيه"},{label:"التقسيط", value:p.plans[0].years + " سنوات"}].map(item => <div key={item.label} className="rounded-xl border border-white/15 bg-white/5 p-4"><div className="text-xs text-white/70">{item.label}</div><div className="mt-2 text-xl font-bold text-gold">{item.value}</div></div>)}</div>
              <p className="mt-5 leading-8 text-white/75">اطلب أحدث الأسعار وجدول السداد والمقدم حسب الوحدة المتاحة.</p></Reveal>
            <Reveal className="rounded-2xl bg-white p-6 text-ink sm:p-8"><LeadForm source="skyline-payment" units={units} project={p.nameAr} cta="ابعتلي خطة السداد" /></Reveal>
          </div>
        </section>
      ) : (p.quoteOnly || p.id === "axis-admin") ? (
        <section id="payment" className="bg-deep py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal><span className="eyebrow">الأسعار وأنظمة السداد</span><h2 className="mt-3 text-3xl font-bold sm:text-4xl">اعرف تكلفة مكتبك في <span className="text-gold">{p.nameAr}</span></h2>{!p.quoteOnly && <><div className="mt-6 grid grid-cols-3 gap-2 text-center sm:gap-4">{[{label:"السعر يبدأ من", value:p.startPrice + " جنيه"},{label:"المقدم", value:p.plans[0].down},{label:"التقسيط", value:p.plans[0].years + " سنوات"}].map(item => <div key={item.label} className="rounded-xl border border-white/15 bg-white/5 p-3"><div className="text-xs text-white/70">{item.label}</div><div className="mt-2 text-lg font-bold text-gold">{item.value}</div></div>)}</div><p className="mt-4 text-white/85">مقدم يبدأ من 900,000 جنيه على سعر البداية.</p></>}<p className="mt-5 leading-8 text-white/75">اطلب أحدث قائمة أسعار وتفاصيل السداد حسب المساحة والوحدات المتاحة حاليًا.</p></Reveal>
            <Reveal className="rounded-2xl bg-white p-6 text-ink sm:p-8"><LeadForm source={`${p.id}-payment`} units={units} project={p.nameAr} cta="اطلب عرض سعر" /></Reveal>
          </div>
        </section>
      ) : <section className="relative overflow-hidden bg-deep py-20 text-white sm:py-24">
        <div className="absolute -left-24 -top-24 size-96 rounded-full bg-cta/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">أنظمة السداد</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {p.plans.map((pl) => `${pl.down} مقدم`).join(" أو ")} <span className="text-gold">على {p.plans[0].years} سنين</span>
            </h2>
            <div className="mt-8 grid gap-4">
              {p.plans.map((pl) => (
                <div key={pl.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">{pl.title}</span>
                    <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold text-ink">{pl.down} / {pl.years} سنين</span>
                  </div>
                  <p className="mt-2 text-sm text-white/70">{pl.note}</p>
                </div>
              ))}
            </div>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {["سجّل بياناتك", "مكالمة مع مستشار المبيعات", "اختار وحدتك ونظام السداد", "ادفع المقدم ووقّع العقد"].map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/50 font-bold text-gold">{i + 1}</span>
                  <span className="text-sm text-white/85">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={150}>
            <Calculator start={toNum(p.startPrice)} plans={p.plans} project={p.nameAr} />
          </Reveal>
        </div>
      </section>}

      {/* LIFESTYLE */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <span className="eyebrow">{p.administrative ? "بيئة العمل" : `الحياة في ${p.nameAr}`}</span>
            <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">خدمات ومميزات {p.nameAr}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {p.lifestyle.map((l, i) => (
              <Reveal key={l.title} delay={i * 80}>
                <div className="group relative h-64 overflow-hidden rounded-2xl sm:h-80">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image} alt={`${l.title} ${p.nameAr}`} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  <h3 className="absolute bottom-4 right-4 left-4 font-bold text-white">{l.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {p.amenities.map((a) => {
              const Icon = iconFor(a);
              return (
                <div key={a} className="flex items-center gap-3 rounded-xl bg-cream px-4 py-3 ring-1 ring-ink/5">
                  <Icon className="size-5 shrink-0 text-accent" />
                  <span className="text-sm font-medium text-ink/80">{a}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">الموقع</span>
            <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">موقع {p.nameAr}</h2>
            <p className="mt-4 leading-8 text-ink/75">{p.location.text}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {p.location.distances.map((d) => (
                <div key={d.place} className="rounded-2xl bg-white p-4 ring-1 ring-ink/5">
                  <div className="text-lg font-bold text-cta">{d.time}</div>
                  <div className="text-sm text-ink/70">{d.place}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.location.nearby.map((n) => (
                <span key={n} className="inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1.5 text-sm text-deep"><MapPin className="size-3.5" /> {n}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <iframe
              title={`موقع ${p.nameAr}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(p.location.mapQuery)}&z=13&output=embed`}
              className="cut h-[380px] w-full rounded-2xl border-0 lg:h-full lg:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      {p.id === "skyline" && (
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <span className="eyebrow">المخططات</span><h2 className="mt-3 text-3xl font-bold text-deep">الماستر بلان وتوزيع الوحدات</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">{[{src:p.masterplan!, title:"الماستر بلان"},{src:"/images/skyline/floor-layout.webp",title:"مخطط برج A3 — الأدوار 2 إلى 10"}].map(x => <a key={x.src} href={x.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-ink/10"><img src={x.src} alt={x.title} loading="lazy" className="w-full object-contain"/><h3 className="mt-3 text-center font-bold text-deep">{x.title} — اضغط للتكبير</h3></a>)}</div>
            <p className="mt-4 text-sm text-ink/60">الصور والمخططات تصورات من البروشور، والتوافر والتفاصيل النهائية حسب المطور.</p>
          </div>
        </section>
      )}
      {/* MASTERPLAN / BROCHURE MAGNET */}
      {p.masterplan && (
        <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.masterplan} alt={`ماستر بلان ${p.nameAr}`} loading="lazy" className="absolute inset-0 size-full scale-110 object-cover opacity-30 blur-md" />
          <div className="relative mx-auto max-w-2xl px-4 text-center">
            <Reveal>
              <span className="eyebrow justify-center">الماستر بلان والبروشور</span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">احصل على ماستر بلان وبروشور {p.nameAr}</h2>
              <p className="mt-4 text-white/75">المساحات وتقسيمات الوحدات والأسعار المحدثة — هتوصلك على واتساب.</p>
              <LeadButton source={`${p.id}-brochure`} project={p.nameAr} units={units} title={`بروشور ${p.nameAr}`} sub="سيب رقمك وهنبعتلك البروشور والماستر بلان على واتساب" cta="ابعتلي البروشور" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gold px-8 py-4 font-bold text-ink hover:brightness-105">
                <Download className="size-5" /> حمّل البروشور
              </LeadButton>
            </Reveal>
          </div>
        </section>
      )}

      {p.floorplan && (
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <span className="eyebrow">مخطط الدور الأول</span>
            <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">تعرّف على تقسيمات المكاتب</h2>
            <p className="mt-3 text-ink/70">15 وحدة في المخطط بمساحات من 102 إلى 355 م²، منها الوحدة رقم 15 بمساحة 103 م². يرجى الاستفسار عن التوافر الحالي.</p>
            <a href={p.floorplan} target="_blank" rel="noopener noreferrer" className="mt-6 block overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.floorplan} alt="مخطط الدور الأول لأكسيس أدمن — اضغط للتكبير" loading="lazy" className="w-full object-contain" />
            </a>
            <p className="mt-2 text-sm text-ink/60">اضغط على المخطط للتكبير.</p>
            <LeadButton source={`${p.id}-floorplan`} project={p.nameAr} units={["مكتب إداري 103 م²"]} cta="اعرف المتاح والأسعار" className="mt-6 inline-flex rounded-xl bg-cta px-6 py-3 font-bold text-white">استفسر عن مكتب 103 م²</LeadButton>
          </div>
        </section>
      )}
      {/* GALLERY */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <span className="eyebrow">معرض الصور</span>
            <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">صور {p.nameAr}</h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:grid-cols-4">
            {p.gallery.map((g, i) => (
              <Reveal key={g} delay={(i % 4) * 60} className={`relative ${i === 0 ? "col-span-2 row-span-2" : i === 5 ? "lg:col-span-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g} alt={`${p.nameAr} صورة ${i + 1}`} loading="lazy" className="size-full rounded-2xl object-cover" />
                {p.galleryLabels?.[i] && <span className="absolute bottom-2 right-2 rounded-md bg-ink/80 px-2 py-1 text-xs text-white">{p.galleryLabels[i]}</span>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------------- MID CTA ---------------- */
export function MidCta({ image, title, sub, project, units }: { image: string; title: string; sub: string; project: string; units: string[] }) {
  return (
    <section className="relative overflow-hidden py-20 text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-ink/75" />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        <p className="mt-3 text-white/80">{sub}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LeadButton source="mid-cta" project={project} units={units} cta="ابعتلي العروض" className="rounded-xl bg-cta px-8 py-4 font-bold hover:bg-cta-2">اعرف العروض الحالية</LeadButton>
          <WaLink msg={`مرحبًا، عايز أعرف عروض ${project}`} label="mid-cta" className="inline-flex items-center gap-2 rounded-xl bg-wa px-8 py-4 font-bold">
            <MessageCircle className="size-5" /> واتساب
          </WaLink>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- DEVELOPER ---------------- */
export function Developer() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="cut-lg flex h-64 flex-col items-center justify-center rounded-2xl bg-deep text-white">
            <span className="font-[family-name:var(--font-head)] text-4xl font-bold">معمار المرشدي</span>
            <span className="latin mt-3 text-sm text-gold">MORSHEDY GROUP</span>
            <span className="mt-6 text-xs text-white/60">منذ 1983</span>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <span className="eyebrow">عن المطور</span>
          <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">معمار المرشدي — أكثر من 40 سنة تطوير</h2>
          <p className="mt-4 leading-8 text-ink/75">
            بدأت مجموعة المرشدي سنة 1983، وهي مسؤولة بالكامل عن الهندسة والتخطيط والتصميم المعماري والتنفيذ في كل مشروعاتها. اشتغلت مع أسماء عالمية زي المطوّر والمعماري محمد حديد ومكتب VDP الإسباني، وعندها مشروعات في المعادي والقطامية ومدينة نصر وأكتوبر والساحل الشمالي.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {["تصميمات بالتعاون مع محمد حديد و VDP", "تنفيذ وتسليم بفريق هندسي داخلي", "مشروعات سكنية وتجارية متكاملة", "أنظمة سداد حتى 10 سنوات"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-ink/80"><Check className="size-5 text-cta" /> {t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" className="bg-white py-20 sm:py-24 scroll-mt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="eyebrow">أسئلة شائعة</span>
          <h2 className="mt-3 text-3xl font-bold text-deep sm:text-4xl">كل اللي محتاج تعرفه</h2>
        </Reveal>
        <div className="mt-10 grid gap-3">
          {items.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-cream p-5 ring-1 ring-ink/5">
              <summary className="flex items-center justify-between gap-4 font-bold text-deep">
                {f.q}
                <Plus className="faq-icon size-5 shrink-0 text-accent transition" />
              </summary>
              <p className="mt-3 leading-7 text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FINAL CTA ---------------- */
export function FinalCta({ image, project, units }: { image: string; project: string; units: string[] }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24 scroll-mt-20">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-25" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">تواصل معنا</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">احجز وحدتك في <span className="text-gold">{project}</span></h2>
          <p className="mt-4 max-w-lg text-white/75">سيب بياناتك ومستشار المبيعات هيكلمك بآخر الأسعار والمساحات المتاحة وأنسب نظام سداد ليك.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallLink label="final" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-bold hover:bg-white/10">
              <Phone className="size-5" /> <span dir="ltr">{SITE.phone}</span>
            </CallLink>
            <WaLink msg={`مرحبًا، عايز أحجز في ${project}`} label="final" className="inline-flex items-center gap-2 rounded-xl bg-wa px-6 py-3.5 font-bold">
              <MessageCircle className="size-5" /> واتساب
            </WaLink>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="cut rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
            <LeadForm source="final-form" units={units} project={project} cta="احجز استشارتك" dark />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
