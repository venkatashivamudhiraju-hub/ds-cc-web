import { createFileRoute } from "@tanstack/react-router";
import { ExperimentDetailView } from "@/components/experiment-detail";
import { experiments, pageHead } from "@/lib/learning-data";

export const Route = createFileRoute("/data-science/experiments/$experimentId")({
  head: ({ params }) =>
    pageHead(
      experiments.find((e) => e.id === params.experimentId)?.title ?? "Experiment",
      "Explore the aims, practical workflow, and Python code for this data science experiment.",
    ),
  component: DataScienceExperimentPage,
});

function DataScienceExperimentPage() {
  const { experimentId } = Route.useParams();
  return <ExperimentDetailView experimentId={experimentId} backTo="/data-science/experiments" />;
}
