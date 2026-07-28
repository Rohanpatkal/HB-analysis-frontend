"use client";

import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useDashboard } from "@/context/DashboardProvider";
import { isoFor } from "@/lib/analytics";
import styles from "./ContributionCalendar.module.css";

// ─── status styles ───────────────────────────────────────────────────────────
const statusClasses = {
  green:  "green",
  yellow: "yellow",
  red:    "red",
  future: "future",
  empty:  "empty",
};

export default function ContributionCalendar() {
  const { period, selectPeriod, data } = useDashboard();
  const { month, year } = period;
  const calendarData  = data.calendar;
  const countsData    = data.dayCounts ?? {};

  // ─── today snapshot ──────────────────────────────────────────────────────
  const todayISO = useMemo(() => {
    const t = new Date();
    return isoFor(t.getFullYear(), t.getMonth(), t.getDate());
  }, []);

  const monthName = useMemo(
    () =>
      new Date(year, month, 1).toLocaleString("default", {
        month: "long",
        year: "numeric",
      }),
    [year, month]
  );

  // ─── build day objects ────────────────────────────────────────────────────
  const days = useMemo(() => {
    const startDay  = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const calendar = [];

    // leading blank spacers
    for (let i = 0; i < startDay; i++) calendar.push(null);

    for (let day = 1; day <= totalDays; day++) {
      const fullDate = isoFor(year, month, day);
      const isFuture = fullDate > todayISO;
      const isToday  = fullDate === todayISO;

      calendar.push({
        day,
        fullDate,
        isToday,
        isFuture,
        // future days are always blank — no status, no counts
        status:  isFuture ? "future" : (calendarData[fullDate] || "empty"),
        count:   isFuture ? 0 : (countsData[fullDate]?.count   ?? 0),
        hbCount: isFuture ? 0 : (countsData[fullDate]?.hbCount ?? 0),
      });
    }

    return calendar;
  }, [year, month, todayISO, calendarData, countsData]);

  // ─── navigation ──────────────────────────────────────────────────────────
  const previousMonth = () =>
    selectPeriod(month === 0 ? { month: 11, year: year - 1 } : { month: month - 1, year });

  const nextMonth = () =>
    selectPeriod(month === 11 ? { month: 0, year: year + 1 } : { month: month + 1, year });

  // ─── render ───────────────────────────────────────────────────────────────
  return (
    <div className={styles.card}>

      {/* ── Header ── */}
      <div className={styles.header}>
        <button onClick={previousMonth} className={styles.navBtn}>
          <ChevronLeft />
        </button>
        <h2 className={styles.monthTitle}>{monthName}</h2>
        <button onClick={nextMonth} className={styles.navBtn}>
          <ChevronRight />
        </button>
      </div>

      {/* ── Weekday headers ── */}
      <div className={styles.weekdays}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* ── Day grid ── */}
      <div className={styles.grid}>
        {days.map((item, index) => {
          if (!item) return <div key={index} />;

          const statusClass = styles[statusClasses[item.status]] || styles.empty;
          const showCount  = !item.isFuture && item.count > 0;
          const showHbCount = !item.isFuture && item.hbCount >= 1;

          return (
            <button
              key={index}
              disabled={item.isFuture}
              onClick={() => {
                if (!item.isFuture) {
                  console.log("Day selected:", item.fullDate, item);
                }
              }}
              title={item.isToday ? "Today" : item.fullDate}
              className={`${styles.cell} ${statusClass} ${item.isToday ? styles.today : ""} ${item.isFuture ? "" : styles.interactive}`}
            >
              {/* ── today pulsing ring ── */}
              {item.isToday && (
                <span className={styles.todayRing} />
              )}

              {/* ── day number row ── */}
              <span className={styles.dayRow}>
                <span className={`${styles.dayNum} ${item.isToday ? styles.todayNum : ""}`}>
                  {item.day}
                </span>

                {/* blue dot for today, normal status dot otherwise */}
                <span
                  className={`${styles.dot} ${item.isToday ? styles.todayDot : ""} ${item.isFuture ? styles.hidden : ""}`}
                />
              </span>

              {/* ── count chips (past days only) ── */}
              {(showCount || showHbCount) && (
                <span className={styles.chips}>
                  {showCount && (
                    <span className={`${styles.chip} ${styles.countChip}`}>
                      🚬 {item.count}
                    </span>
                  )}
                  {showHbCount && (
                    <span className={`${styles.chip} ${styles.hbChip}`}>
                      🔥 {item.hbCount}
                    </span>
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── Legend ── */}
      <div className={styles.legend}>
        <Legend color="var(--clr-today)" text="Today" ring />
        <Legend color="var(--clr-green)" text="Smoke Free" />
        <Legend color="var(--clr-amber)" text="Reduced" />
        <Legend color="var(--clr-red)"   text="Smoked" />
        <Legend color="var(--clr-slate)" text="Future" />

        <span className={styles.legendMeta}>
          <span className={styles.legendMetaItem}>🚬 cigarettes</span>
          <span className={styles.legendMetaItem}>🔥 HB count</span>
        </span>
      </div>

    </div>
  );
}

function Legend({ color, text, ring }) {
  return (
    <div className={styles.legendItem}>
      <div className={styles.legendDot} style={{ background: color }}>
        {ring && (
          <span className={styles.legendRing} />
        )}
      </div>
      <span className={styles.legendText}>{text}</span>
    </div>
  );
}
