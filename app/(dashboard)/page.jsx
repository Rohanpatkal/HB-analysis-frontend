"use client";

import { useDashboard } from "@/context/DashboardProvider";

import LoadingScreen from "@/components/ui/LoadingScreen";
import ErrorScreen from "@/components/ui/ErrorScreen";
import RecoveryHighlights from "@/components/dashboard/RecoveryHighlights";
import AnalyticsFilters from "@/components/dashboard/AnalyticsFilters";
import MonthSummary from "@/components/dashboard/MonthSummary";
import ContributionCalendar from "@/components/dashboard/ContributionCalendar";
import Details from "@/components/dashboard/Details";

import styles from "./dashboard.module.css";

export default function DashboardPage() {
  const { loading, error, refresh } = useDashboard();

  if (loading) return <LoadingScreen message="Loading your recovery data…" />;
  if (error)   return <ErrorScreen message={error} onRetry={refresh} />;

  return (
    <>
      <RecoveryHighlights />
      <AnalyticsFilters />

      <div className={styles.analyticsLayout}>
        <div className={styles.stickyCol}>
          <MonthSummary />
        </div>
        <ContributionCalendar />
      </div>

      <Details />
    </>
  );
}
