import { createFileRoute } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";
import { HomePortal } from "@/components/home-portal";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Digital Library",
      "Mohan Babu University Digital Library Portal — explore Data Science and Cloud Computing.",
    ),
  component: Index,
});

function Index() {
  return (
    <PortalShell>
      <HomePortal />
    </PortalShell>
  );
}
