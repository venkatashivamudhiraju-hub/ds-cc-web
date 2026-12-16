import { createFileRoute } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";
import { CloudCatalog } from "@/components/cloud-catalog";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/cloud-computing/")({
  head: () =>
    pageHead(
      "Cloud Computing Portal",
      "Explore cloud technologies, virtualization, cloud services, and infrastructure at Mohan Babu University.",
    ),
  component: () => (
    <PortalShell>
      <CloudCatalog mode="dashboard" />
    </PortalShell>
  ),
});
