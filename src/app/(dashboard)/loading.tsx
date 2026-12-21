import { LoadingState } from "@/components/design/loading-states";

/** Route-level pending UI for the dashboard group. */
export default function DashboardLoading() {
  return <LoadingState label="Loading workspace…" />;
}
