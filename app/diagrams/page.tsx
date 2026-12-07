import { TOPICS } from "@/lib/topics";
import { ARCHITECTURE_DIAGRAMS } from "@/lib/architecture-diagrams";
import { PrepShell } from "@/components/PrepShell";
import { DiagramsGallery } from "@/components/DiagramsGallery";

export default function DiagramsPage() {
  const sectionLinks = ARCHITECTURE_DIAGRAMS.map((d) => ({
    id: d.id,
    title: `${String(d.number).padStart(2, "0")}. ${d.title}`
  }));

  return (
    <PrepShell topics={TOPICS} activeRoute="diagrams" sections={sectionLinks}>
      <DiagramsGallery diagrams={ARCHITECTURE_DIAGRAMS} />
    </PrepShell>
  );
}
