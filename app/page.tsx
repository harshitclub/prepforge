import { TOPICS } from "@/lib/topics";
import { getTheoryQuestions } from "@/lib/theory";
import { PrepShell } from "@/components/PrepShell";
import { HomeDashboard } from "@/components/HomeDashboard";

export default function HomePage() {
  const theoryQuestions = getTheoryQuestions();

  return (
    <PrepShell topics={TOPICS}>
      <HomeDashboard topics={TOPICS} theoryQuestions={theoryQuestions} />
    </PrepShell>
  );
}
