import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { experiments, modules, tools } from "@/lib/learning-data";
import { cloudExperiments, cloudModules, cloudToolCategories, cloudTools } from "@/lib/cloud-data";
import { subjectFromPathname } from "@/lib/subject-state";

describe("App routing", () => {
  it("matches all Digital Library, Data Science, and Cloud Computing routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const expectedRoutes = [
      "/",
      "/data-science",
      "/data-science/modules",
      "/data-science/experiments",
      "/data-science/experiments/1",
      "/data-science/tools",
      "/data-science/materials",
      "/cloud-computing",
      "/cloud-computing/modules",
      "/cloud-computing/modules/fundamental-cloud-computing-and-virtualization",
      "/cloud-computing/experiments",
      "/cloud-computing/tools",
      "/cloud-computing/materials",
      "/modules",
      "/experiments",
      "/experiments/1",
      "/tools",
      "/materials",
    ];

    for (const path of expectedRoutes) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId, `Expected route match for ${path}`).not.toBe(rootRouteId);
    }
  });

  it("preserves Data Science catalog counts without mixing subjects", () => {
    expect(modules).toHaveLength(5);
    expect(experiments).toHaveLength(15);
    expect(tools).toHaveLength(20);
  });

  it("provides exact Cloud Computing modules, Coming Soon experiments, and 51 unique tools", () => {
    expect(cloudModules).toHaveLength(5);
    expect(cloudModules.map((m) => m.title)).toEqual([
      "FUNDAMENTAL CLOUD COMPUTING AND VIRTUALIZATION",
      "UNDERSTANDING CLOUD MODELS AND ARCHITECTURES",
      "UNDERSTANDING CLOUD SERVICES, APPLICATIONS AND CAPACITY PLANNING",
      "EXPLORING PLATFORM AS A SERVICE (PaaS)",
      "EXPLORING INFRASTRUCTURE AS A SERVICE (IaaS)",
    ]);

    expect(cloudExperiments).toHaveLength(10);
    expect(cloudExperiments.every((e) => e.status === "COMING SOON")).toBe(true);

    expect(cloudToolCategories).toHaveLength(13);
    expect(cloudTools).toHaveLength(51);
    const uniqueNames = new Set(cloudTools.map((t) => t.name));
    expect(uniqueNames.size).toBe(51);
  });

  it("derives active subject context accurately from URL pathnames", () => {
    expect(subjectFromPathname("/")).toBeNull();
    expect(subjectFromPathname("/data-science")).toBe("data-science");
    expect(subjectFromPathname("/data-science/tools")).toBe("data-science");
    expect(subjectFromPathname("/cloud-computing")).toBe("cloud-computing");
    expect(subjectFromPathname("/cloud-computing/modules/exploring-paas")).toBe("cloud-computing");
  });
});
