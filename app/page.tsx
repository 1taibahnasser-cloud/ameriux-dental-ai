import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { OverviewSection } from "@/components/dashboard/dashboard-sections";

export default function Home() {
  return (
    <DashboardShell>
      <OverviewSection />
    </DashboardShell>
  );
}
