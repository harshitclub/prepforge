import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TOPICS } from "@/lib/topics";
import { GUIDES, type FullGuide } from "@/lib/guides";
import { DOCKER_GUIDE } from "@/lib/docker-guide";
import { GIT_GUIDE } from "@/lib/git-guide";
import { PrepShell } from "@/components/PrepShell";
import { GuideReader } from "@/components/GuideReader";

const GUIDE_MAP: Record<string, FullGuide> = {
  docker: DOCKER_GUIDE,
  git: GIT_GUIDE
};

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

async function GuideContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDE_MAP[slug] ?? null;
  if (!guide) notFound();

  const sectionLinks = guide.sections.map((s) => ({
    id: s.id,
    title: `${String(s.number).padStart(2, "0")}. ${s.title}`
  }));

  return (
    <PrepShell
      topics={TOPICS}
      activeRoute="guides"
      activeGuideSlug={slug}
      sections={sectionLinks}
    >
      <GuideReader guide={guide} />
    </PrepShell>
  );
}

export default function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <PrepShell topics={TOPICS} activeRoute="guides">
          <div className="empty-state">Loading guide...</div>
        </PrepShell>
      }
    >
      <GuideContent params={params} />
    </Suspense>
  );
}
