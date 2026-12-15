import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, getPage, SITE } from "@/lib/site";
import { Header, MobileBar, FloatingButtons } from "@/components/ui";
import { Hero, PairIntro, ProjectBlock, MidCta, Developer, Faq, FinalCta } from "@/components/sections";
import Footer from "@/components/footer";

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: page.title, description: page.description, images: [page.heroImage], locale: "ar_EG", type: "website" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  const pair = page.projects.length > 1;
  const projectName = page.projects.map((p) => p.nameAr).join(" و ");
  const allUnits = pair ? page.projects.map((p) => p.nameAr) : page.projects[0].units.map((u) => u.name);

  const links = [
    ...page.projects.map((p) => ({ href: `#${p.id}`, label: p.nameAr })),
    { href: page.projects[0].quoteOnly ? "#payment" : `#${page.projects[0].id}`, label: "الأسعار" },
    { href: "#faq", label: "أسئلة شائعة" },
    { href: "#contact", label: "تواصل" },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: page.projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": p.administrative ? "Place" : "Residence", name: `${p.nameAr} — ${p.nameEn}`, address: p.area, url: `${SITE.domain}/${page.slug}#${p.id}` },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Header links={links} project={projectName} />
      <main>
        <Hero page={page} />
        {pair && <PairIntro page={page} />}
        {page.projects.map((p, i) => (
          <div key={p.id}>
            <ProjectBlock p={p} index={i} total={page.projects.length} />
            {pair && i === 0 && (
              <MidCta
                image={page.projects[1].hero}
                title={`ولو بتدور على ${page.projects[1].plans[0].title === "استلام فوري" ? "استلام فوري" : "تقسيط أطول"}… شوف ${page.projects[1].nameAr}`}
                sub={`${page.projects[1].nameAr} في ${page.projects[1].area} — ${page.projects[1].plans[0].note}، والأسعار تبدأ من ${page.projects[1].startPrice}.`}
                project={projectName}
                units={allUnits}
              />
            )}
          </div>
        ))}
        {!pair && (
          <MidCta
            image={page.projects[0].featureImage}
            title={`عروض ${page.projects[0].nameAr} الحالية`}
            sub={page.projects[0].quoteOnly ? "اطلب أحدث الأسعار وأنظمة السداد والمساحات المتاحة." : `${page.projects[0].plans.map((x) => x.note).join(" — ")}. الأسعار تبدأ من ${page.projects[0].startPrice}.`}
            project={projectName}
            units={allUnits}
          />
        )}
        <Developer />
        <Faq items={page.faq} />
        <FinalCta image={page.heroImage} project={projectName} units={allUnits} />
      </main>
      <Footer />
      <MobileBar project={projectName} units={allUnits} />
      <FloatingButtons project={projectName} />
    </>
  );
}
