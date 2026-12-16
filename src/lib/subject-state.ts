import { useCallback, useEffect, useState } from "react";

export type SubjectId = "data-science" | "cloud-computing";

const SUBJECT_STORAGE_KEY = "mbu-active-subject";
const SUBJECT_CHANGE_EVENT = "mbu-subject-change";

export const subjects: Record<
  SubjectId,
  {
    id: SubjectId;
    title: string;
    shortTitle: string;
    basePath: string;
    description: string;
  }
> = {
  "data-science": {
    id: "data-science",
    title: "DATA SCIENCE",
    shortTitle: "Data Science",
    basePath: "/data-science",
    description: "Explore data analysis, Python programming, visualization, and machine learning.",
  },
  "cloud-computing": {
    id: "cloud-computing",
    title: "CLOUD COMPUTING",
    shortTitle: "Cloud Computing",
    basePath: "/cloud-computing",
    description: "Learn cloud technologies, virtualization, cloud services, and infrastructure.",
  },
};

export function subjectFromPathname(pathname: string): SubjectId | null {
  if (pathname.startsWith("/cloud-computing")) return "cloud-computing";
  if (
    pathname.startsWith("/data-science") ||
    pathname === "/modules" ||
    pathname === "/experiments" ||
    pathname.startsWith("/experiments/") ||
    pathname === "/tools" ||
    pathname === "/materials"
  ) {
    return "data-science";
  }
  return null;
}

export function getStoredSubject(): SubjectId | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(SUBJECT_STORAGE_KEY);
    if (value === "data-science" || value === "cloud-computing") return value;
    return null;
  } catch {
    return null;
  }
}

export function saveActiveSubject(subject: SubjectId | null): void {
  if (typeof window === "undefined") return;
  try {
    if (subject === null) {
      window.localStorage.removeItem(SUBJECT_STORAGE_KEY);
    } else {
      window.localStorage.setItem(SUBJECT_STORAGE_KEY, subject);
    }
    window.dispatchEvent(new CustomEvent(SUBJECT_CHANGE_EVENT, { detail: subject }));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function useActiveSubject(pathname?: string) {
  const urlSubject = pathname ? subjectFromPathname(pathname) : null;
  const [storedSubject, setStoredSubject] = useState<SubjectId | null>(null);

  useEffect(() => {
    setStoredSubject(getStoredSubject());

    const onSubjectChange = (event: Event) => {
      const detail = (event as CustomEvent<SubjectId | null>).detail;
      setStoredSubject(detail ?? null);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === SUBJECT_STORAGE_KEY) {
        setStoredSubject(getStoredSubject());
      }
    };

    window.addEventListener(SUBJECT_CHANGE_EVENT, onSubjectChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(SUBJECT_CHANGE_EVENT, onSubjectChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (urlSubject) {
      saveActiveSubject(urlSubject);
      setStoredSubject(urlSubject);
    }
  }, [urlSubject]);

  const setActiveSubject = useCallback((subject: SubjectId | null) => {
    saveActiveSubject(subject);
    setStoredSubject(subject);
  }, []);

  return {
    activeSubject: urlSubject ?? storedSubject,
    urlSubject,
    setActiveSubject,
  };
}
