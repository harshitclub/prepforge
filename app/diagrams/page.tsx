import { TOPICS } from "@/lib/topics";
import { ARCHITECTURE_DIAGRAMS, DIAGRAM_TOPICS } from "@/lib/architecture-diagrams";
import { PrepShell } from "@/components/PrepShell";
import { DiagramsHub } from "@/components/DiagramsHub";

export default function DiagramsPage() {
  return (
    <PrepShell topics={TOPICS} activeRoute="diagrams">
      <DiagramsHub topics={DIAGRAM_TOPICS} diagrams={ARCHITECTURE_DIAGRAMS} />
    </PrepShell>
  );
}
