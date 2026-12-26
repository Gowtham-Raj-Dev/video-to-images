import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { USE_PAGES, getUsePage } from "@/lib/use-pages";

export function usePageMeta(slug: string): Metadata {
  const page = getUsePage(slug);
  const meta = pageMetadata({ title: page.title, description: page.description, path: `/${slug}` });
  return {
    ...meta,
    title: { absolute: page.title },
    openGraph: { ...meta.openGraph, title: page.title },
    twitter: { ...meta.twitter, title: page.title },
  };
}

/** Links to every keyword page (home page, and the bottom of each keyword page). */
export function PopularUses({ except }: { except?: string }) {
  return (
    <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
      {USE_PAGES.filter((p) => p.slug !== except).map((p) => (
        <li key={p.slug}>
          <Link href={`/${p.slug}`} className="chip font-semibold text-[color:var(--fg)] transition-colors hover:text-accent">
            {p.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function UsePage({ slug, children }: { slug: string; children: ReactNode }) {
  const page = getUsePage(slug);
  const tool = getTool(page.tool)!;

  return (
    <div className="flex w-full flex-col items-center">
      <JsonLd data={faqJsonLd(page.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: tool.name, path: `/${tool.slug}` },
          { name: page.label, path: `/${slug}` },
        ])}
      />

      <section className="w-full border-b border-[color:var(--border)] surface-alt">
        <div className="container-px py-14 sm:py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: tool.name, href: `/${tool.slug}` }, { label: page.label }]} />
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">{page.h1}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{page.intro}</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted">
              {["No watermark", "No signup", "Files stay on your device"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div id="workspace" className="mx-auto mt-12 w-full max-w-5xl scroll-mt-24">
            {children}
          </div>
        </div>
      </section>

      <section className="container-px w-full py-16 sm:py-20">
        <SectionHeading eyebrow="How to" title="Three simple steps" />
        <ol className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {page.steps.map((s, i) => (
            <li key={s} className="card p-6">
              <span className="font-display text-4xl font-bold text-accent/40">{i + 1}</span>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="w-full border-y border-[color:var(--border)] surface-alt">
        <div className="container-px py-16 sm:py-20">
          <div className="mx-auto max-w-3xl space-y-10">
            {page.sections.map((s) => (
              <div key={s.h2}>
                <h2 className="font-display text-2xl font-bold tracking-tight">{s.h2}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{s.p}</p>
              </div>
            ))}
            <Link href={`/${tool.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
              More about the {tool.name} tool <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-px w-full py-16 sm:py-20">
        <SectionHeading eyebrow="FAQ" title="Common questions" />
        <div className="mt-12">
          <Faq items={page.faqs} />
        </div>
      </section>

      <section className="w-full border-t border-[color:var(--border)] surface-alt">
        <div className="container-px py-16">
          <SectionHeading eyebrow="More" title="Other things you can do" />
          <PopularUses except={slug} />
        </div>
      </section>
    </div>
  );
}
