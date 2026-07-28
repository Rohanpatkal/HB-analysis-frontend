"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useUser } from "@/context/UserContext";
import { DashboardProvider } from "@/context/DashboardProvider";
import { fetchAnalyticsData } from "@/lib/api-client";

import TopNav from "@/components/layout/TopNav";
import LoadingScreen from "@/components/ui/LoadingScreen";
import LogHabitDrawer from "@/components/log-habit/LogHabitDrawer";

import layoutStyles from "@/components/layout/layout.module.css";
import fabStyles from "@/components/log-habit/log-habit.module.css";

/**
 * Dashboard layout — wraps all dashboard pages with:
 * 1. Auth guard (redirects to /login if no userId)
 * 2. DashboardProvider (fetches analytics data)
 * 3. TopNav header
 * 4. LogHabit FAB + drawer
 */
export default function DashboardLayout({ children }) {
  const { userId, ready } = useUser();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Wait for localStorage read before redirecting.
  if (!ready) return <LoadingScreen message="Starting up…" />;

  if (!userId) {
    router.replace("/login");
    return null;
  }

  return (
    <DashboardProvider fetcher={fetchAnalyticsData} userId={userId}>
      <div style={{ minHeight: "100vh", background: "#f0f2f8" }}>

        <TopNav onLogHabit={() => setDrawerOpen(true)} />

        <main className={layoutStyles.pageContent}>
          {children}
        </main>

        {/* FAB — visible on mobile as an alternative to nav button */}
        <button
          className={fabStyles.fab}
          onClick={() => setDrawerOpen(true)}
          aria-label="Log a habit"
          title="Log Habit"
        >
          ✚
        </button>

        {drawerOpen && (
          <LogHabitDrawer onClose={() => setDrawerOpen(false)} />
        )}

      </div>
    </DashboardProvider>
  );
}
