import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TOPICS } from "@/lib/topics";
import {
  DIAGRAM_TOPICS,
  getDiagramTopicMeta,
  getDiagramsByTopic
} from "@/lib/architecture-diagrams";
import { PrepShell } from "@/components/PrepShell";
import { DiagramsGallery } from "@/components/DiagramsGallery";

export function generateStaticParams() {
  return DIAGRAM_TOPICS.map((t) => ({ topic: t.slug }));
}

async function DiagramTopicContent({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const meta = getDiagramTopicMeta(topic);
  if (!meta) notFound();

  const diagrams = getDiagramsByTopic(topic);
  const sectionLinks = diagrams.map((d, idx) => ({
    id: d.id,
    title: `${String(idx + 1).padStart(2, "0")}. ${d.title}`
  }));

  return (
    <PrepShell
      topics={TOPICS}
      activeRoute="diagrams"
      activeDiagramTopic={meta.slug}
      sections={sectionLinks}
    >
      <DiagramsGallery topicMeta={meta} allTopics={DIAGRAM_TOPICS} diagrams={diagrams} />
    </PrepShell>
  );
}

export default function DiagramTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  return (
    <Suspense
      fallback={
        <PrepShell topics={TOPICS} activeRoute="diagrams">
          <div className="empty-state">Loading diagrams...</div>
        </PrepShell>
      }
    >
      <DiagramTopicContent params={params} />
    </Suspense>
  );
}
