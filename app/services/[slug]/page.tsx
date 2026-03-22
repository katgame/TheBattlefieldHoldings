import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { ServiceDetailBody } from "@/components/services/service-detail-body";
import { serviceDetails } from "@/content/services";
import { services } from "@/lib/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceDetails[slug];
  if (!s) return {};
  return {
    title: s.title,
    description: s.short,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = serviceDetails[slug];
  if (!s) notFound();

  return (
    <PageShell>
      <PageHero
        breadcrumb={
          <nav aria-label="Breadcrumb">
            <Link className="hover:text-[var(--color-accent)]" href="/services">
              Services
            </Link>{" "}
            <span aria-hidden>/</span> <span className="text-[var(--color-foreground)]">{s.title}</span>
          </nav>
        }
        title={s.title}
        description={s.overview}
      />

      <ServiceDetailBody
        problems={s.problems}
        scope={s.scope}
        methodology={s.methodology}
        engagement={s.engagement}
      />
    </PageShell>
  );
}
