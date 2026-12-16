import { createFileRoute } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";
import { CloudCatalog } from "@/components/cloud-catalog";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/cloud-computing/experiments")({
  head: () =>
    pageHead(
      "Cloud Computing Experiments",
      "Explore upcoming Cloud Computing practical experiments at Mohan Babu University.",
    ),
  component: () => (
    <PortalShell>
      <CloudCatalog mode="experiments" />
    </PortalShell>
  ),
});
