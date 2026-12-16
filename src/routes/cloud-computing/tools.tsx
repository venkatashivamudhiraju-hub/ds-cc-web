import { createFileRoute } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";
import { CloudCatalog } from "@/components/cloud-catalog";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/cloud-computing/tools")({
  head: () =>
    pageHead(
      "Cloud Computing Tools",
      "Explore 51 categorized Cloud Computing tools across platforms, virtualization, containers, IaC, networking, and DevOps.",
    ),
  component: () => (
    <PortalShell>
      <CloudCatalog mode="tools" />
    </PortalShell>
  ),
});
