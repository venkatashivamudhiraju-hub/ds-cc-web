import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Clock3, FlaskConical, Wrench } from "lucide-react";
import { PortalShell } from "@/components/portal-shell";
import { Button } from "@/components/ui/button";
import { cloudModules } from "@/lib/cloud-data";
import { pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/cloud-computing/modules/$moduleId")({
  head: ({ params }) => {
    const mod = cloudModules.find((m) => m.id === params.moduleId);
    return pageHead(
      mod ? `Module ${mod.number} · ${mod.title}` : "Cloud Module",
      mod?.description ?? "Cloud Computing module details at Mohan Babu University.",
    );
  },
  component: CloudModuleDetailPage,
});

function CloudModuleDetailPage() {
  const { moduleId } = Route.useParams();
  const mod = cloudModules.find((m) => m.id === moduleId);

  if (!mod) {
    return (
      <PortalShell>
        <div className="py-14">
          <h1 className="font-display text-3xl font-medium">Module not found</h1>
          <p className="mt-2 text-xs text-muted-foreground">
            The requested Cloud Computing module does not exist.
          </p>
          <Button asChild variant="outline" className="mt-6 text-xs">
            <Link to="/cloud-computing/modules">
              <ArrowLeft size={14} /> Back to Cloud Modules
            </Link>
          </Button>
        </div>
      </PortalShell>
    );
  }

  return (
    <PortalShell>
      <div className="page-enter py-8">
        <Link
          to="/cloud-computing/modules"
          className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
        >
          <ArrowLeft size={14} />
          All Cloud Computing modules
        </Link>

        <p className="text-[10px] font-semibold tracking-[1.5px] text-primary">
          MODULE {mod.number} · CLOUD COMPUTING
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
          {mod.title}
        </h1>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {mod.description}
        </p>

        <div className="glow-card mt-8 flex flex-col items-center p-10 text-center">
          <span className="icon-tile text-primary">
            <Clock3 size={22} />
          </span>
          <span className="mt-5 rounded border border-primary/30 bg-accent px-3 py-1 text-[10px] font-semibold tracking-[1.5px] text-primary">
            COMING SOON
          </span>
          <h2 className="mt-4 font-display text-xl font-medium">
            Module academic content is coming soon
          </h2>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
            Official syllabus topics, lecture notes, and guided exercises for{" "}
            <span className="font-medium text-foreground">{mod.title}</span> will be published here
            once provided.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline" className="h-9 text-xs">
              <Link to="/cloud-computing/modules">
                <BookOpen size={14} /> Browse All 5 Modules
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-9 text-xs">
              <Link to="/cloud-computing/experiments">
                <FlaskConical size={14} /> View Experiments
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-9 text-xs">
              <Link to="/cloud-computing/tools">
                <Wrench size={14} /> Explore 51 Cloud Tools
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
