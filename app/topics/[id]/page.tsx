import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TOPICS, getParsedTopic } from "@/lib/topics";
import { PrepShell } from "@/components/PrepShell";
import { TopicReader } from "@/components/TopicReader";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ id: t.id }));
}

async function TopicContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parsed = getParsedTopic(id);
  if (!parsed) notFound();

  const sectionLinks = parsed.sections.map((s) => ({ id: s.id, title: s.title }));

  return (
    <PrepShell topics={TOPICS} activeTopicId={id} sections={sectionLinks}>
      <TopicReader topic={parsed} />
    </PrepShell>
  );
}

export default function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <PrepShell topics={TOPICS}>
          <div className="empty-state">Loading topic...</div>
        </PrepShell>
      }
    >
      <TopicContent params={params} />
    </Suspense>
  );
}
