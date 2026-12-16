import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode, type ChangeEvent } from "react";
import {
  GraduationCap,
  Home,
  BookOpen,
  FlaskConical,
  Wrench,
  Github,
  Linkedin,
  Menu,
  X,
  ArrowUpRight,
  ArrowLeft,
  UserRound,
  Camera,
  FileText,
  LayoutDashboard,
  RefreshCw,
  ChartNoAxesCombined,
  Cloud,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SubjectSelectDialog } from "@/components/subject-select-dialog";
import { student } from "@/lib/learning-data";
import { subjects, useActiveSubject, type SubjectId } from "@/lib/subject-state";
import { portalThemes, usePortalTheme, type ThemeId } from "@/lib/theme-state";

type SectionKey = "dashboard" | "modules" | "experiments" | "tools" | "materials";

const workspaceItems: Array<{
  key: SectionKey;
  label: string;
  icon: typeof BookOpen;
}> = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "modules", label: "Modules", icon: BookOpen },
  { key: "experiments", label: "Experiments", icon: FlaskConical },
  { key: "tools", label: "Tools", icon: Wrench },
  { key: "materials", label: "Materials", icon: FileText },
];

const PROFILE_IMAGE_KEY = "mbu-student-profile-image";

function getSectionHref(subject: SubjectId, section: SectionKey): string {
  const base = subjects[subject].basePath;
  return section === "dashboard" ? base : `${base}/${section}`;
}

function getHeaderPageMeta(
  pathname: string,
  urlSubject: SubjectId | null,
): { eyebrow: string; title: string } {
  const eyebrow = urlSubject ? subjects[urlSubject].shortTitle.toUpperCase() : "MBU PORTAL";
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean === "/") {
    return { eyebrow: "DIGITAL LIBRARY", title: "Home" };
  }
  if (clean === "/data-science" || clean === "/cloud-computing") {
    return { eyebrow, title: "Dashboard" };
  }
  if (clean.endsWith("/modules")) {
    return { eyebrow, title: "Modules" };
  }
  if (clean.includes("/modules/")) {
    return { eyebrow, title: "Module Details" };
  }
  if (clean.endsWith("/experiments")) {
    return { eyebrow, title: "Experiments" };
  }
  if (clean.includes("/experiments/")) {
    return { eyebrow, title: "Experiment Details" };
  }
  if (clean.endsWith("/tools")) {
    return { eyebrow, title: "Tools" };
  }
  if (clean.endsWith("/materials")) {
    return { eyebrow, title: "Materials" };
  }

  return { eyebrow, title: "Digital Library" };
}

export function PortalShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { activeSubject, urlSubject, setActiveSubject } = useActiveSubject(pathname);
  const { theme, setTheme } = usePortalTheme();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState<SectionKey>("dashboard");

  const [profileImage, setProfileImage] = useState<string>("");
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PROFILE_IMAGE_KEY);
      if (saved) setProfileImage(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
      setImageError("Please select an image smaller than 1.5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setImageError("Unable to read the selected image.");
        return;
      }

      try {
        window.localStorage.setItem(PROFILE_IMAGE_KEY, reader.result);
        setProfileImage(reader.result);
        setImageError("");
      } catch {
        setImageError("Storage is full. Please choose a smaller image.");
      }
    };

    reader.onerror = () => {
      setImageError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleRemoveImage = () => {
    try {
      window.localStorage.removeItem(PROFILE_IMAGE_KEY);
      setProfileImage("");
      setImageError("");
    } catch {
      setImageError("Unable to remove the saved image.");
    }
  };

  const handleWorkspaceClick = (section: SectionKey) => {
    setMobileSidebarOpen(false);
    if (!activeSubject) {
      setPendingSection(section);
      setDialogOpen(true);
      return;
    }
    void navigate({ to: getSectionHref(activeSubject, section) });
  };

  const handleDialogSelect = (subject: SubjectId) => {
    setActiveSubject(subject);
    setDialogOpen(false);
    void navigate({ to: getSectionHref(subject, pendingSection) });
  };

  const isItemActive = (key: SectionKey): boolean => {
    if (!activeSubject) return false;
    const base = subjects[activeSubject].basePath;
    if (key === "dashboard") return pathname === base || pathname === `${base}/`;
    return pathname.startsWith(`${base}/${key}`);
  };

  const renderSidebarContent = () => {
    return (
      <>
        <div className="flex items-center justify-between">
          <p className="sidebar-label">Portal Menu</p>
          {activeSubject && (
            <span className="rounded bg-accent px-2 py-0.5 text-[9px] font-semibold text-primary">
              {subjects[activeSubject].shortTitle}
            </span>
          )}
        </div>

        <nav className="mt-3 space-y-1" aria-label="Primary portal navigation">
          <Link
            to="/"
            onClick={() => setMobileSidebarOpen(false)}
            className={`flex items-center justify-between rounded-md px-2.5 py-2.5 text-xs transition-colors ${
              pathname === "/"
                ? "bg-accent font-semibold text-primary"
                : "text-muted-foreground hover:bg-accent/60 hover:text-primary"
            }`}
          >
            <span className="flex items-center gap-3">
              <Home size={15} />
              Digital Library
            </span>
            <ArrowUpRight size={13} />
          </Link>

          {workspaceItems.map((item) => {
            const active = isItemActive(item.key);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleWorkspaceClick(item.key)}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-2.5 text-left text-xs transition-colors ${
                  active
                    ? "bg-accent font-semibold text-primary"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-primary"
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon size={15} />
                  {item.label}
                </span>
                <ArrowUpRight size={13} />
              </button>
            );
          })}
        </nav>

        <div className="my-5 border-t border-border" />

        <p className="sidebar-label">Academic Tracks</p>
        <div className="mt-2.5 space-y-1">
          {(["data-science", "cloud-computing"] as SubjectId[]).map((subjectId) => {
            const active = activeSubject === subjectId;
            const TrackIcon = subjectId === "data-science" ? ChartNoAxesCombined : Cloud;
            return (
              <button
                key={subjectId}
                type="button"
                onClick={() => {
                  setMobileSidebarOpen(false);
                  setActiveSubject(subjectId);
                  void navigate({ to: subjects[subjectId].basePath });
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                  active
                    ? "border border-primary/25 bg-accent/80 font-semibold text-primary"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <TrackIcon size={15} />
                  {subjects[subjectId].shortTitle}
                </span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>

        <div className="my-5 border-t border-border" />

        <p className="sidebar-label">Account</p>
        <div className="mt-2.5 space-y-1">
          <button
            type="button"
            onClick={() => {
              setMobileSidebarOpen(false);
              setProfileDialogOpen(true);
            }}
            className="flex w-full items-center justify-between rounded-md border border-border bg-card/60 px-2.5 py-2.5 text-left text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent/60 hover:text-primary"
          >
            <span className="flex items-center gap-2.5">
              <UserRound size={15} className="text-primary" />
              <span>Student Profile</span>
            </span>
            <ChevronRight size={14} className="text-muted-foreground" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileSidebarOpen(false);
              setPendingSection("dashboard");
              setDialogOpen(true);
            }}
            className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
          >
            <span className="flex items-center gap-2.5">
              <RefreshCw size={14} />
              <span>Switch Subject</span>
            </span>
            <ChevronRight size={13} />
          </button>
        </div>

        <div className="my-5 border-t border-border" />

        <p className="sidebar-label">Visual style</p>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {(Object.keys(portalThemes) as ThemeId[]).map((id) => {
            const preset = portalThemes[id];
            const active = theme === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTheme(id)}
                aria-pressed={active}
                title={`${preset.label} — ${preset.subtitle}`}
                className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-[10px] font-medium transition-colors ${
                  active
                    ? "border-primary bg-accent text-primary"
                    : "border-border bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-foreground/20"
                  style={{ backgroundColor: preset.accentHex }}
                />
                <span className="whitespace-nowrap">{preset.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 border-t border-border pt-5">
          <span className="flex items-center gap-2 text-xs text-foreground">
            <BookOpen size={14} className="text-primary" />
            Keep your curiosity alive.
          </span>
          <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
            Every experiment is a step toward your next discovery.
          </p>
        </div>
      </>
    );
  };

  const headerMeta = getHeaderPageMeta(pathname, urlSubject);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="portal-header">
        <div className="mx-auto flex h-full max-w-[1536px] items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={mobileSidebarOpen ? "Close portal menu" : "Open portal menu"}
              title="Open portal menu"
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="shrink-0"
            >
              {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>

            <Link to="/" className="flex min-w-0 items-center gap-3">
              <span className="university-mark shrink-0 bg-white px-1.5">
                <img
                  src="/mbu-logo.jpeg"
                  alt="Mohan Babu University logo"
                  className="h-10 w-10 object-contain"
                />
              </span>

              <span className="min-w-0">
                <span className="block truncate text-[9px] font-semibold tracking-[1.6px] text-primary sm:text-[10px]">
                  {headerMeta.eyebrow}
                </span>
                <span className="mt-0.5 block truncate font-display text-sm font-semibold text-foreground sm:text-base">
                  {headerMeta.title}
                </span>
              </span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-1.5 text-[10px] font-medium tracking-wider text-muted-foreground sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              STUDENT PORTAL
            </span>

            <button
              type="button"
              onClick={() => setProfileDialogOpen(true)}
              aria-label="Open student profile"
              title="View student profile"
              className="flex cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card/80 py-1 pl-1 pr-3 transition-colors hover:border-primary/50 hover:bg-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="h-8 w-8 overflow-hidden rounded-full border border-primary/30 bg-accent">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={`${student.name}'s avatar`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-xs font-semibold text-primary">
                    {student.name?.trim().charAt(0).toUpperCase() || "S"}
                  </div>
                )}
              </div>
              <span className="hidden text-xs font-medium text-foreground md:inline">
                {student.name}
              </span>
              <ChevronDown size={13} className="hidden text-muted-foreground md:inline" />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
        <SheetContent
          side="left"
          className="w-[296px] overflow-y-auto border-r border-border bg-secondary p-6 text-foreground"
        >
          <SheetTitle className="sr-only">Portal navigation menu</SheetTitle>
          {renderSidebarContent()}
        </SheetContent>
      </Sheet>

      <div className="portal-layout">
        <main className="portal-main">
          {urlSubject && (
            <div className="flex flex-wrap items-center gap-2.5 border-b border-border py-3.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 text-[11px] text-muted-foreground hover:border-primary/40 hover:text-primary"
                onClick={() => {
                  if (window.history.length > 1) {
                    window.history.back();
                  } else {
                    void navigate({ to: "/" });
                  }
                }}
              >
                <ArrowLeft size={13} />
                Back
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                title="Click to change subject"
                aria-label={`Active subject: ${subjects[urlSubject].shortTitle}. Click to change subject`}
                className="h-8 gap-2 border-primary/30 bg-accent px-3 text-[10px] font-semibold tracking-wider text-primary hover:border-primary hover:bg-accent/80 hover:text-primary"
                onClick={() => {
                  setPendingSection("dashboard");
                  setDialogOpen(true);
                }}
              >
                SUBJECT: {subjects[urlSubject].title}
                <RefreshCw size={12} />
              </Button>
            </div>
          )}

          {children}

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-[11px] text-muted-foreground">
            <span className="font-display font-semibold tracking-wider text-foreground">
              MOHAN BABU UNIVERSITY
            </span>
            <span className="flex items-center gap-2 font-medium tracking-[1.6px] text-primary">
              <GraduationCap size={14} />
              DREAM. BELIEVE. ACHIEVE.
            </span>
          </footer>
        </main>
      </div>

      <SubjectSelectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        targetSection={pendingSection}
        onSelectSubject={handleDialogSelect}
      />

      <Dialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen}>
        <DialogContent className="max-w-md border-border bg-card text-foreground">
          <DialogHeader>
            <DialogTitle className="font-display text-lg">Student Profile</DialogTitle>
            <DialogDescription className="text-xs">
              Mohan Babu University · Academic Record
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 flex flex-col items-center border-b border-border pb-5">
            <label
              htmlFor="modal-profile-image-upload"
              className="group relative cursor-pointer"
              title="Click to upload or change your profile picture"
            >
              <div className="profile-avatar overflow-hidden">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={`${student.name}'s profile`}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <span>{student.name?.trim().charAt(0).toUpperCase() || "S"}</span>
                )}
              </div>
              <span className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-110">
                <Camera size={15} />
              </span>
            </label>

            <input
              id="modal-profile-image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />

            <p className="mt-2 text-[10px] text-muted-foreground">
              Click photo to upload or change
            </p>

            {profileImage && (
              <button
                type="button"
                onClick={handleRemoveImage}
                className="mt-1 text-[10px] text-destructive hover:underline"
              >
                Remove photo
              </button>
            )}

            {imageError && (
              <p role="alert" className="mt-2 text-center text-xs text-destructive">
                {imageError}
              </p>
            )}

            <h3 className="mt-3 font-display text-xl font-semibold">{student.name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">{student.branch} Student</p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded border border-primary/25 bg-accent px-2.5 py-0.5 text-[10px] font-medium text-primary">
                UNDERGRADUATE
              </span>
              {activeSubject && (
                <span className="rounded border border-border bg-secondary px-2.5 py-0.5 text-[10px] font-medium text-foreground">
                  {subjects[activeSubject].shortTitle}
                </span>
              )}
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <dt className="text-[10px] text-muted-foreground">Student mail</dt>
              <dd className="mt-1 break-all font-medium text-foreground">
                {student.rollNumber}@mbu.asia
              </dd>
            </div>
            <div>
              <dt className="text-[10px] text-muted-foreground">Roll Number</dt>
              <dd className="mt-1 font-medium text-foreground">{student.rollNumber}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-muted-foreground">Branch</dt>
              <dd className="mt-1 font-medium text-foreground">{student.branch}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-muted-foreground">Section</dt>
              <dd className="mt-1 font-medium text-foreground">{student.section}</dd>
            </div>
          </dl>

          <div className="border-t border-border pt-4">
            <p className="sidebar-label">Faculty Mentor</p>
            <p className="mt-2 text-xs font-medium text-foreground">{student.faculty.name}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {student.faculty.designation}
            </p>

            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  title="GitHub profile"
                  aria-label="GitHub profile"
                >
                  <a
                    href={student.github || "https://github.com/YOUR_GITHUB_USERNAME"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={17} />
                  </a>
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  title="LinkedIn profile"
                  aria-label="LinkedIn profile"
                >
                  <a
                    href={student.linkedin || "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin size={17} />
                  </a>
                </Button>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => setProfileDialogOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
