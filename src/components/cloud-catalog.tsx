import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cloud,
  FileText,
  FlaskConical,
  Gauge,
  HardDrive,
  Layers,
  Network,
  Search,
  Server,
  Wrench,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  cloudExperiments,
  cloudModules,
  cloudToolCategories,
  cloudTools,
  type CloudModuleIcon,
} from "@/lib/cloud-data";
import { usePortalTheme } from "@/lib/theme-state";
import cloudHero from "@/assets/images/cloud_infrastructure_hero_1797434414868.jpg";

function CloudModuleGlyph({ icon }: { icon: CloudModuleIcon }) {
  if (icon === "server") return <Server size={20} />;
  if (icon === "network") return <Network size={20} />;
  if (icon === "gauge") return <Gauge size={20} />;
  if (icon === "layers") return <Layers size={20} />;
  return <HardDrive size={20} />;
}

function ToolLogo({ name, slug, accentHex }: { name: string; slug: string; accentHex: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="icon-tile font-display text-sm font-semibold text-primary">
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <span className="icon-tile text-primary">
      <img
        src={`https://cdn.simpleicons.org/${slug}/${accentHex}`}
        alt={`${name} logo`}
        width={22}
        height={22}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-[22px] w-[22px] object-contain"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

export function CloudCatalog({
  mode = "dashboard",
}: {
  mode?: "dashboard" | "modules" | "experiments" | "tools" | "materials";
}) {
  const { themeMeta } = usePortalTheme();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");

  if (mode === "materials") {
    return (
      <div className="page-enter py-9">
        <p className="mb-2 text-[10px] font-semibold tracking-[1.5px] text-primary">
          CLOUD COMPUTING WORKSPACE
        </p>
        <h1 className="font-display text-3xl font-medium">CLOUD COMPUTING MATERIALS</h1>

        <div className="glow-card mt-8 flex flex-col items-center p-10 text-center">
          <span className="icon-tile text-primary">
            <FileText size={22} />
          </span>
          <span className="mt-5 rounded border border-primary/30 bg-accent px-3 py-1 text-[10px] font-semibold tracking-[1.5px] text-primary">
            COMING SOON
          </span>
          <h2 className="mt-4 font-display text-xl font-medium">
            Cloud Computing study materials will be available soon.
          </h2>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
            Curated lecture notes, lab manuals, and architecture references for all five Cloud
            Computing modules will appear here once published.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline" className="h-9 text-xs">
              <Link to="/cloud-computing/modules">
                <BookOpen size={14} /> View Cloud Modules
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
    );
  }

  const filteredModules = cloudModules.filter((m) =>
    `${m.number} ${m.title} ${m.description}`.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredExperiments = cloudExperiments.filter((e) =>
    `Experiment ${e.number} ${e.title} ${e.description}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const filteredTools = cloudTools.filter(
    (t) =>
      `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || t.category === category),
  );

  return (
    <div className="page-enter">
      {mode === "dashboard" ? (
        <section className="learning-hero">
          <img
            src={cloudHero}
            alt="Futuristic cloud computing servers and connected networks"
            width={1536}
            height={864}
            referrerPolicy="no-referrer"
          />
          <div className="hero-content">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold tracking-[1.6px] text-primary">
              <span className="h-1 w-5 bg-primary" />
              YOUR JOURNEY INTO CLOUD TECHNOLOGY STARTS HERE
            </p>
            <h1 className="hero-title">
              CLOUD COMPUTING
              <br />
              <span>LEARNING PORTAL</span>
            </h1>
            <p className="mt-3 max-w-[520px] text-xs leading-relaxed text-foreground/85">
              Explore cloud technologies, understand virtualization, discover cloud services, and
              develop practical cloud computing skills.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="h-9 text-[11px]">
                <Link to="/cloud-computing/modules">
                  Explore Modules <ArrowRight size={14} />
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-9 text-[11px]">
                <Link to="/cloud-computing/experiments">
                  <FlaskConical size={14} />
                  Experiments
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-9 text-[11px]">
                <Link to="/cloud-computing/tools">
                  <Wrench size={14} />
                  Tools ({cloudTools.length})
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-9 text-[11px]">
                <Link to="/cloud-computing/materials">
                  <FileText size={14} />
                  Materials
                </Link>
              </Button>
            </div>
          </div>
        </section>
      ) : (
        <div className="py-9">
          <p className="mb-2 text-[10px] font-semibold tracking-[1.5px] text-primary">
            CLOUD COMPUTING WORKSPACE
          </p>
          <h1 className="font-display text-3xl font-medium">
            {mode === "modules"
              ? "Cloud Computing Modules"
              : mode === "experiments"
                ? "Cloud Computing Experiments"
                : "Cloud Computing Toolkit"}
          </h1>
          <p className="mt-3 text-xs text-muted-foreground">
            {mode === "modules"
              ? "Five foundational modules covering virtualization, cloud architectures, PaaS, and IaaS."
              : mode === "experiments"
                ? "Ten upcoming hands-on cloud computing labs."
                : "51 essential cloud platforms, virtualization, container, IaC, networking, and DevOps tools."}
          </p>
        </div>
      )}

      {mode === "dashboard" && (
        <div className="stat-strip">
          {[
            {
              icon: BookOpen,
              count: String(cloudModules.length),
              label: "Cloud modules",
              tone: "primary",
            },
            {
              icon: FlaskConical,
              count: String(cloudExperiments.length),
              label: "Upcoming experiments",
              tone: "sky",
            },
            {
              icon: Wrench,
              count: String(cloudTools.length),
              label: "Cloud tools",
              tone: "amber",
            },
            {
              icon: Layers,
              count: String(cloudToolCategories.length),
              label: "Tool categories",
              tone: "violet",
            },
          ].map((s) => (
            <div className="stat-item" key={s.label}>
              <span className={`icon-tile text-${s.tone}`}>
                <s.icon size={19} />
              </span>
              <div>
                <p className="font-display text-2xl font-medium leading-none">{s.count}</p>
                <p className="mt-2 text-[9px] text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Search bar for Modules, Experiments, and Tools */}
      {mode !== "dashboard" && (
        <div className="relative mb-6">
          <Search size={17} className="absolute left-4 top-4 text-muted-foreground" />
          <input
            className="search-field"
            aria-label={`Search cloud computing ${mode}`}
            placeholder={
              mode === "modules"
                ? "Search cloud computing modules..."
                : mode === "experiments"
                  ? "Search cloud computing experiments..."
                  : "Search 51 cloud tools by name or category..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search ? (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1"
              aria-label="Clear search"
              onClick={() => setSearch("")}
            >
              <X />
            </Button>
          ) : (
            <span className="absolute right-4 top-4 hidden text-[10px] text-muted-foreground sm:block">
              {mode === "tools" ? `${cloudTools.length} verified tools` : "Search Cloud Computing"}
            </span>
          )}
        </div>
      )}

      {/* Dashboard Learning Path & Quick Navigation */}
      {mode === "dashboard" && (
        <>
          <section className="mt-7">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-medium">Cloud Computing Learning Path</h2>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  Five structured modules from cloud fundamentals to IaaS and PaaS.
                </p>
              </div>
              <Link
                to="/cloud-computing/modules"
                className="flex items-center gap-1 text-[10px] font-medium text-primary"
              >
                All modules <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {cloudModules.map((m) => (
                <article className="glow-card flex flex-col p-6" key={m.id}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="icon-tile text-primary">
                      <CloudModuleGlyph icon={m.icon} />
                    </span>
                    <span className="rounded border border-primary/25 bg-accent px-2.5 py-1 text-[10px] font-semibold text-primary">
                      MODULE {m.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug">
                    {m.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {m.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-[10px] text-muted-foreground">Academic module</span>
                    <Link
                      to="/cloud-computing/modules/$moduleId"
                      params={{ moduleId: m.id }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
                    >
                      View Module <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                to: "/cloud-computing/modules" as const,
                title: "Modules",
                desc: "5 structured Cloud Computing modules.",
                icon: BookOpen,
                cta: "Explore Modules",
              },
              {
                to: "/cloud-computing/experiments" as const,
                title: "Experiments",
                desc: "10 Cloud Computing labs (Coming Soon).",
                icon: FlaskConical,
                cta: "Explore Experiments",
              },
              {
                to: "/cloud-computing/tools" as const,
                title: "Tools",
                desc: "51 categorized cloud computing tools.",
                icon: Wrench,
                cta: "Explore Tools",
              },
              {
                to: "/cloud-computing/materials" as const,
                title: "Materials",
                desc: "Cloud Computing study resources.",
                icon: FileText,
                cta: "Explore Materials",
              },
            ].map((nav) => (
              <article key={nav.to} className="glass-surface flex flex-col p-5">
                <span className="icon-tile text-primary">
                  <nav.icon size={19} />
                </span>
                <h3 className="mt-4 font-display text-base font-medium">{nav.title}</h3>
                <p className="mt-1.5 flex-1 text-xs text-muted-foreground">{nav.desc}</p>
                <Link
                  to={nav.to}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
                >
                  {nav.cta} <ArrowRight size={13} />
                </Link>
              </article>
            ))}
          </section>
        </>
      )}

      {/* Modules page */}
      {mode === "modules" && (
        <section>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredModules.map((m) => (
              <article className="glow-card flex flex-col p-6" key={m.id}>
                <div className="flex items-center justify-between gap-3">
                  <span className="icon-tile text-primary">
                    <CloudModuleGlyph icon={m.icon} />
                  </span>
                  <span className="rounded border border-primary/25 bg-accent px-2.5 py-1 text-[10px] font-semibold text-primary">
                    MODULE {m.number}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-base font-semibold leading-snug">
                  {m.title}
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {m.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-[10px] text-muted-foreground">Coming Soon content</span>
                  <Button asChild variant="outline" size="sm" className="h-8 text-[11px]">
                    <Link to="/cloud-computing/modules/$moduleId" params={{ moduleId: m.id }}>
                      View Module <ArrowUpRight size={13} />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {!filteredModules.length && (
            <div className="py-14 text-center">
              <Search className="mx-auto mb-3 text-muted-foreground" />
              <h3 className="font-display text-lg">No modules found</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                Try clearing or adjusting your search query.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Experiments page — 10 Coming Soon cards */}
      {mode === "experiments" && (
        <section>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredExperiments.map((e) => (
              <article className="glass-surface experiment-card" key={e.id}>
                <div className="flex items-center justify-between">
                  <span className="icon-tile text-primary">
                    <Cloud size={20} />
                  </span>
                  <span className="rounded border border-primary/30 bg-accent px-2.5 py-1 text-[9px] font-semibold tracking-wider text-primary">
                    {e.status}
                  </span>
                </div>
                <p className="mb-2 mt-4 text-[10px] font-semibold tracking-[1.3px] text-muted-foreground">
                  EXPERIMENT {e.number}
                </p>
                <h2 className="font-display text-base font-semibold">{e.title}</h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {e.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[10px] text-muted-foreground">
                  <span>Cloud Computing Lab</span>
                  <span className="text-primary">Coming Soon</span>
                </div>
              </article>
            ))}
          </div>

          {!filteredExperiments.length && (
            <div className="py-14 text-center">
              <Search className="mx-auto mb-3 text-muted-foreground" />
              <h3 className="font-display text-lg">No experiments found</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                Try searching for Experiment 01 through Experiment 10.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Tools page — 51 tools across 13 categories */}
      {mode === "tools" && (
        <section>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {["All", ...cloudToolCategories].map((cat) => (
              <Button
                key={cat}
                variant="ghost"
                className="filter-chip"
                data-active={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <p className="mb-4 text-[11px] text-muted-foreground">
            Showing {filteredTools.length} of {cloudTools.length} Cloud Computing tools
          </p>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredTools.map((t) => (
              <article className="glass-surface flex flex-col p-5" key={t.id}>
                <div className="flex items-start justify-between gap-2">
                  <ToolLogo name={t.name} slug={t.slug} accentHex={themeMeta.simpleIconHex} />
                  <span className="tool-tag">#{String(t.id).padStart(2, "0")}</span>
                </div>
                <h2 className="mb-1 mt-4 font-display text-base font-semibold">{t.name}</h2>
                <p className="text-[10px] font-medium text-primary">{t.category}</p>
                <p className="mb-5 mt-3 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {t.description}
                </p>
                <Button variant="outline" asChild className="text-xs">
                  <a href={t.url} target="_blank" rel="noopener noreferrer">
                    Explore <ArrowUpRight size={14} />
                  </a>
                </Button>
              </article>
            ))}
          </div>

          {!filteredTools.length && (
            <div className="py-14 text-center">
              <Search className="mx-auto mb-3 text-muted-foreground" />
              <h3 className="font-display text-lg">No tools found</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                No Cloud Computing tools matched your search or category filter.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4 text-xs"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Reset filters
              </Button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
