import { ArrowRight, ChartNoAxesCombined, Cloud } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { type SubjectId, subjects } from "@/lib/subject-state";

interface SubjectSelectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  targetSection?: "dashboard" | "modules" | "experiments" | "tools" | "materials";
  onSelectSubject: (subject: SubjectId) => void;
}

export function SubjectSelectDialog({
  open,
  onOpenChange,
  targetSection = "dashboard",
  onSelectSubject,
}: SubjectSelectDialogProps) {
  const sectionLabel = targetSection === "dashboard" ? "learning portal" : targetSection;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-primary/25 bg-card sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-medium">
            Select Your Subject
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Choose a subject first to open {sectionLabel}. Your selection keeps each curriculum and
            resource library cleanly separated.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onSelectSubject("data-science")}
            className="glow-card flex flex-col items-start p-4 text-left"
          >
            <span className="icon-tile text-primary">
              <ChartNoAxesCombined size={20} />
            </span>
            <h3 className="mt-3 font-display text-sm font-semibold tracking-wide">
              {subjects["data-science"].title}
            </h3>
            <p className="mt-1.5 flex-1 text-[11px] leading-relaxed text-muted-foreground">
              {subjects["data-science"].description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary">
              Continue <ArrowRight size={13} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectSubject("cloud-computing")}
            className="glow-card flex flex-col items-start p-4 text-left"
          >
            <span className="icon-tile text-primary">
              <Cloud size={20} />
            </span>
            <h3 className="mt-3 font-display text-sm font-semibold tracking-wide">
              {subjects["cloud-computing"].title}
            </h3>
            <p className="mt-1.5 flex-1 text-[11px] leading-relaxed text-muted-foreground">
              {subjects["cloud-computing"].description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary">
              Continue <ArrowRight size={13} />
            </span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
