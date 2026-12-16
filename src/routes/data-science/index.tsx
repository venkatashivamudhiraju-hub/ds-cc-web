import { createFileRoute } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";
import { LearningCatalog } from "@/components/learning-catalog";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/data-science/")({
  head: () =>
    pageHead(
      "Data Science Portal",
      "Explore data science experiments, learning modules, and tools at Mohan Babu University.",
    ),
  component: DataScienceDashboard,
});

function DataScienceDashboard() {
  return (
    <PortalShell>
      <LearningCatalog mode="home" />
    </PortalShell>
  );
}
