import { createFileRoute } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";
import { CloudCatalog } from "@/components/cloud-catalog";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/cloud-computing/modules/")({
  head: () =>
    pageHead(
      "Cloud Computing Modules",
      "Explore the five Cloud Computing modules at Mohan Babu University.",
    ),
  component: () => (
    <PortalShell>
      <CloudCatalog mode="modules" />
    </PortalShell>
  ),
});
