import { TOPICS } from "@/lib/topics";
import { getTheoryQuestions, type TheoryQuestion } from "@/lib/theory";
import { PrepShell } from "@/components/PrepShell";
import { HomeDashboard } from "@/components/HomeDashboard";

export default function HomePage() {
  const allTheory = getTheoryQuestions();

  // Group counts by topic and send only 2 sample cards per topic (20 total)
  // in the initial SSR/RSC payload so mobile hydration is instant.
  const countMap = new Map<string, number>();
  const initialSample: TheoryQuestion[] = [];
  const perTopicPicked = new Map<string, number>();

  for (const q of allTheory) {
    countMap.set(q.topic, (countMap.get(q.topic) ?? 0) + 1);
    const picked = perTopicPicked.get(q.topic) ?? 0;
    if (picked < 2) {
      initialSample.push(q);
      perTopicPicked.set(q.topic, picked + 1);
    }
  }

  const topicCounts = Array.from(countMap.entries()).map(([topic, count]) => ({
    topic,
    count
  }));

  return (
    <PrepShell topics={TOPICS}>
      <HomeDashboard
        topics={TOPICS}
        initialTheoryCards={initialSample}
        theoryTotalCount={allTheory.length}
        theoryTopicCounts={topicCounts}
      />
    </PrepShell>
  );
}
