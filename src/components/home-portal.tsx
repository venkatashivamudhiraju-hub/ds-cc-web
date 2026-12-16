import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  Clock3,
  Cloud,
  FileText,
  FlaskConical,
  Sparkles,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SubjectSelectDialog } from "@/components/subject-select-dialog";
import { experiments, modules, tools } from "@/lib/learning-data";
import { cloudExperiments, cloudModules, cloudTools } from "@/lib/cloud-data";
import { subjects, useActiveSubject, type SubjectId } from "@/lib/subject-state";
import { usePortalTheme } from "@/lib/theme-state";
import globeHero from "@/assets/images/digital_library_globe_1797434419081.jpg";

type NavSection = "modules" | "experiments" | "tools" | "materials";

const navigationCards: Array<{
  key: NavSection;
  title: string;
  description: string;
  action: string;
  cliCommand: string;
  icon: typeof BookOpen;
  tone: string;
}> = [
  {
    key: "modules",
    title: "MODULES",
    description: "Structured learning modules.",
    action: "Explore Modules",
    cliCommand: "> modules --list",
    icon: BookOpen,
    tone: "text-primary",
  },
  {
    key: "experiments",
    title: "EXPERIMENTS",
    description: "Hands-on practical experiments.",
    action: "Explore Experiments",
    cliCommand: "> experiments --run",
    icon: FlaskConical,
    tone: "text-sky",
  },
  {
    key: "tools",
    title: "TOOLS",
    description: "Essential subject tools.",
    action: "Explore Tools",
    cliCommand: "> tools --catalog",
    icon: Wrench,
    tone: "text-amber",
  },
  {
    key: "materials",
    title: "MATERIALS",
    description: "Study resources and learning materials.",
    action: "Explore Materials",
    cliCommand: "> materials --docs",
    icon: FileText,
    tone: "text-violet",
  },
];

export function HomePortal() {
  const navigate = useNavigate();
  const { activeSubject, setActiveSubject } = useActiveSubject();
  const { theme } = usePortalTheme();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState<NavSection>("modules");

  const handleSelectSubject = (subject: SubjectId) => {
    setActiveSubject(subject);
    void navigate({ to: subjects[subject].basePath });
  };

  const handleNavigationCardClick = (section: NavSection) => {
    if (!activeSubject) {
      setPendingSection(section);
      setDialogOpen(true);
      return;
    }
    void navigate({ to: `${subjects[activeSubject].basePath}/${section}` });
  };

  const handleDialogSelect = (subject: SubjectId) => {
    setActiveSubject(subject);
    setDialogOpen(false);
    void navigate({ to: `${subjects[subject].basePath}/${pendingSection}` });
  };

  const isEditorial = theme === "swiss-editorial";
  const isBento = theme === "modern-saas";
  const isTerminal = theme === "noir-terminal";

  return (
    <div className="page-enter">
      {/* A. Hero section — format adapts cleanly to the active visual architecture */}
      <section className="learning-hero">
        <img
          src={globeHero}
          alt="Futuristic digital globe representing Mohan Babu University Digital Library"
          width={1536}
          height={864}
          referrerPolicy="no-referrer"
        />
        <div className="hero-content">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold tracking-[1.8px] text-primary">
            <span className="h-1 w-5 bg-primary" />
            MOHAN BABU UNIVERSITY
          </p>
          <h1 className="hero-title">
            DIGITAL <span>LIBRARY</span>
          </h1>
          <p className="mt-3 max-w-[480px] text-sm font-medium text-foreground/90">
            Your Gateway to Knowledge and Skills.
          </p>
          <p className="mt-2 max-w-[480px] text-xs leading-relaxed text-muted-foreground">
            Choose your academic track to access structured modules, practical experiments, subject
            toolkits, and dedicated study resources.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              type="button"
              className="h-9 text-[11px]"
              onClick={() => handleSelectSubject("data-science")}
            >
              EXPLORE DATA SCIENCE <ArrowRight size={14} />
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-9 border-primary/35 text-[11px] hover:border-primary hover:bg-accent"
              onClick={() => handleSelectSubject("cloud-computing")}
            >
              <Cloud size={14} /> EXPLORE CLOUD COMPUTING
            </Button>
          </div>
        </div>
      </section>

      {/* B. Subject selection */}
      <section className="mt-8" aria-labelledby="select-subject-heading">
        <div
          className={`mb-4 flex flex-wrap items-center justify-between gap-2 ${
            isEditorial ? "border-b border-border pb-3" : ""
          }`}
        >
          <div>
            <p className="text-[10px] font-semibold tracking-[1.6px] text-primary">
              ACADEMIC TRACKS
            </p>
            <h2
              id="select-subject-heading"
              className="mt-1 font-display text-2xl font-medium tracking-tight"
            >
              SELECT YOUR SUBJECT
            </h2>
          </div>

          {activeSubject && (
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-primary/30 bg-accent px-2.5 py-1 text-[10px] font-semibold text-primary">
                ACTIVE: {subjects[activeSubject].title}
              </span>
              <button
                type="button"
                onClick={() => setActiveSubject(null)}
                className="text-[11px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Clear selection
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* SUBJECT 1 — DATA SCIENCE */}
          <article
            className="glow-card flex flex-col p-6"
            data-active={activeSubject === "data-science"}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="icon-tile text-primary">
                <ChartNoAxesCombined size={22} />
              </span>
              <span className="rounded border border-primary/25 bg-accent px-2.5 py-1 text-[10px] font-semibold text-primary">
                {modules.length} MODULES · {experiments.length} EXPERIMENTS
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold tracking-wide">DATA SCIENCE</h3>
            <p className="mt-2.5 flex-1 text-xs leading-relaxed text-muted-foreground">
              Explore data analysis, Python programming, visualization, and machine learning.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <span className="text-[11px] text-muted-foreground">
                {tools.length} tools · Interactive Python & PDF library
              </span>
              <Button
                type="button"
                className="h-9 text-[11px] font-semibold tracking-wide"
                onClick={() => handleSelectSubject("data-science")}
              >
                EXPLORE DATA SCIENCE <ArrowRight size={14} />
              </Button>
            </div>
          </article>

          {/* SUBJECT 2 — CLOUD COMPUTING */}
          <article
            className="glow-card flex flex-col p-6"
            data-active={activeSubject === "cloud-computing"}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="icon-tile text-primary">
                <Cloud size={22} />
              </span>
              <span className="rounded border border-primary/25 bg-accent px-2.5 py-1 text-[10px] font-semibold text-primary">
                {cloudModules.length} MODULES · {cloudTools.length} TOOLS
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold tracking-wide">
              CLOUD COMPUTING
            </h3>
            <p className="mt-2.5 flex-1 text-xs leading-relaxed text-muted-foreground">
              Learn cloud technologies, virtualization, cloud services, and infrastructure.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <span className="text-[11px] text-muted-foreground">
                {cloudExperiments.length} upcoming labs · 13 tool categories
              </span>
              <Button
                type="button"
                className="h-9 text-[11px] font-semibold tracking-wide"
                onClick={() => handleSelectSubject("cloud-computing")}
              >
                EXPLORE CLOUD COMPUTING <ArrowRight size={14} />
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* Modern SaaS Bento Row: combines Welcome + Learning Progress side-by-side above quick cards */}
      {isBento ? (
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <section className="glass-surface flex flex-col justify-between gap-4 p-6">
            <div>
              <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[1.5px] text-primary">
                <Sparkles size={13} />
                PORTAL WORKSPACE
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold">
                WELCOME TO MBU DIGITAL LIBRARY
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Explore modules, experiments, tools, and learning resources for your selected
                subject.
              </p>
            </div>

            <div>
              {activeSubject ? (
                <Button asChild variant="outline" className="h-9 border-primary/35 text-xs">
                  <Link to={subjects[activeSubject].basePath}>
                    Open {subjects[activeSubject].shortTitle} Dashboard <ArrowRight size={14} />
                  </Link>
                </Button>
              ) : (
                <span className="inline-block rounded-md border border-border bg-secondary px-3 py-1.5 text-[11px] text-muted-foreground">
                  Select a subject above to unlock sections
                </span>
              )}
            </div>
          </section>

          <section className="glass-surface flex flex-col justify-between p-6">
            <div>
              <h2 className="flex items-center gap-2 font-display text-base font-semibold">
                <Clock3 size={17} className="text-primary" />
                Learning Progress
              </h2>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Reflects live recorded progress in your workspace.
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-border bg-muted/40 p-3">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-foreground">Data Science</span>
                  <span className="text-muted-foreground">
                    0 / {experiments.length} experiments
                  </span>
                </div>
                <div className="progress-track">
                  <span style={{ width: "0%" }} />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-muted/40 p-3">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-foreground">Cloud Computing</span>
                  <span className="text-muted-foreground">
                    0 / {cloudExperiments.length} labs (Coming Soon)
                  </span>
                </div>
                <div className="progress-track">
                  <span style={{ width: "0%" }} />
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* C. Standard Welcome card for Editorial, Cyber Mesh & Noir CLI */
        <section className="glass-surface mt-8 flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[1.5px] text-primary">
              <Sparkles size={13} />
              {isEditorial ? "SECTION 02 — WORKSPACE" : "PORTAL WORKSPACE"}
            </p>
            <h2 className="mt-1.5 font-display text-xl font-medium">
              WELCOME TO MBU DIGITAL LIBRARY
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Explore modules, experiments, tools, and learning resources for your selected subject.
            </p>
          </div>

          {activeSubject ? (
            <Button asChild variant="outline" className="h-9 border-primary/35 text-xs">
              <Link to={subjects[activeSubject].basePath}>
                Open {subjects[activeSubject].shortTitle} Dashboard <ArrowRight size={14} />
              </Link>
            </Button>
          ) : (
            <span className="rounded-md border border-border bg-secondary px-3 py-1.5 text-[11px] text-muted-foreground">
              Select a subject above to unlock sections
            </span>
          )}
        </section>
      )}

      {/* D. Four navigation cards — format shifts by visual architecture */}
      <section className="mt-8" aria-label="Subject sections">
        {isEditorial ? (
          /* Swiss Editorial: 2x2 structured print index rows */
          <div className="grid gap-4 md:grid-cols-2">
            {navigationCards.map((card, index) => (
              <article
                key={card.key}
                className="glow-card flex items-start justify-between gap-4 p-5"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display text-2xl font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      className="mt-3 h-auto px-0 py-0.5 text-xs font-semibold text-primary hover:bg-transparent hover:underline"
                      onClick={() => handleNavigationCardClick(card.key)}
                    >
                      {card.action} <ArrowRight size={13} />
                    </Button>
                  </div>
                </div>
                <span className={`icon-tile ${card.tone}`}>
                  <card.icon size={18} />
                </span>
              </article>
            ))}
          </div>
        ) : isTerminal ? (
          /* Noir CLI: 2x2 command matrix */
          <div className="grid gap-3 md:grid-cols-2">
            {navigationCards.map((card) => (
              <article
                key={card.key}
                className="glow-card flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="font-display text-[11px] font-semibold text-primary">
                    {card.cliCommand}
                  </p>
                  <h3 className="mt-1 font-display text-sm font-semibold tracking-wide">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{card.description}</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 shrink-0 border-primary/40 text-[11px] text-primary hover:bg-accent"
                  onClick={() => handleNavigationCardClick(card.key)}
                >
                  {card.action}
                </Button>
              </article>
            ))}
          </div>
        ) : (
          /* Modern SaaS & Cyber Mesh: 4-card grid */
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {navigationCards.map((card) => (
              <article key={card.key} className="glow-card flex flex-col p-5">
                <span className={`icon-tile ${card.tone}`}>
                  <card.icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold tracking-wide">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <div className="mt-5 border-t border-border pt-3.5">
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-auto w-full justify-between px-0 py-1 text-xs font-semibold text-primary hover:bg-transparent hover:text-primary/80"
                    onClick={() => handleNavigationCardClick(card.key)}
                  >
                    {card.action}
                    <ArrowRight size={14} />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* E. Learning progress (for Editorial, Cyber Mesh & Noir CLI; Bento already displays it above) */}
      {!isBento && (
        <section className="glass-surface mt-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 font-display text-base font-medium">
                <Clock3 size={17} className="text-primary" />
                Learning Progress
              </h2>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Reflects live recorded progress in your workspace.
              </p>
            </div>

            <div className="grid w-full gap-4 sm:grid-cols-2 lg:w-auto lg:min-w-[440px]">
              <div className="rounded-lg border border-border bg-secondary/70 p-3.5">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-foreground">Data Science</span>
                  <span className="text-muted-foreground">
                    0 / {experiments.length} experiments
                  </span>
                </div>
                <div className="progress-track">
                  <span style={{ width: "0%" }} />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-secondary/70 p-3.5">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-foreground">Cloud Computing</span>
                  <span className="text-muted-foreground">
                    0 / {cloudExperiments.length} labs (Coming Soon)
                  </span>
                </div>
                <div className="progress-track">
                  <span style={{ width: "0%" }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <SubjectSelectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        targetSection={pendingSection}
        onSelectSubject={handleDialogSelect}
      />
    </div>
  );
}
