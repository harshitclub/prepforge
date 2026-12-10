import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TOPICS } from "@/lib/topics";
import { DSA_TOPICS, getDsaGuideBySlug } from "@/lib/dsa-guides";
import { PrepShell } from "@/components/PrepShell";
import { GuideReader } from "@/components/GuideReader";

export function generateStaticParams() {
  return DSA_TOPICS.map((d) => ({ slug: d.slug }));
}

async function DsaGuideContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getDsaGuideBySlug(slug);
  if (!guide) notFound();

  const sectionLinks = guide.sections.map((s) => ({
    id: s.id,
    title: `${String(s.number).padStart(2, "0")}. ${s.title}`
  }));

  return (
    <PrepShell
      topics={TOPICS}
      activeRoute="dsa"
      activeDsaSlug={slug}
      sections={sectionLinks}
    >
      <GuideReader guide={guide} />
    </PrepShell>
  );
}

export default function DsaGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <PrepShell topics={TOPICS} activeRoute="dsa">
          <div className="empty-state">Loading DSA guide...</div>
        </PrepShell>
      }
    >
      <DsaGuideContent params={params} />
    </Suspense>
  );
}
