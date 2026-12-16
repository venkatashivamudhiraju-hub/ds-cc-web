import { createFileRoute } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";
import { CloudCatalog } from "@/components/cloud-catalog";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/cloud-computing/materials")({
  head: () =>
    pageHead(
      "Cloud Computing Materials",
      "Cloud Computing study materials at Mohan Babu University.",
    ),
  component: () => (
    <PortalShell>
      <CloudCatalog mode="materials" />
    </PortalShell>
  ),
});
