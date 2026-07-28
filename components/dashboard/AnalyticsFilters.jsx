"use client";

import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { useDashboard } from "@/context/DashboardProvider";
import { MONTHS } from "@/lib/analytics";
import styles from "./AnalyticsFilters.module.css";

export default function AnalyticsFilters({ startYear = 2020 }) {
  const { period, selectPeriod } = useDashboard();
  const { month, year } = period;

  // Build the year dropdown list from startYear up to 5 years from now.
  const maxYear = new Date().getFullYear() + 5;
  const years = Array.from(
    { length: maxYear - startYear + 1 },
    (_, i) => maxYear - i
  );

  const goToPreviousMonth = () => {
    selectPeriod(month === 0 ? { month: 11, year: year - 1 } : { month: month - 1, year });
  };

  const goToNextMonth = () => {
    selectPeriod(month === 11 ? { month: 0, year: year + 1 } : { month: month + 1, year });
  };

  const goToToday = () => {
    const now = new Date();
    selectPeriod({ month: now.getMonth(), year: now.getFullYear() });
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>

        {/* Title */}
        <div className={styles.titleGroup}>
          <div className={styles.iconWrap}>
            <CalendarDays className={styles.calIcon} size={22} />
          </div>
          <div>
            <h2 className={styles.heading}>Analytics Period</h2>
            <p className={styles.sub}>Select any month and year</p>
          </div>
        </div>

        {/* Controls */}
        <div className={styles.controls}>

          <button
            onClick={goToPreviousMonth}
            className={styles.arrowBtn}
            aria-label="Previous month"
          >
            <ChevronLeft size={18} />
          </button>

          <select
            value={month}
            onChange={(e) => selectPeriod({ month: Number(e.target.value), year })}
            className={styles.select}
          >
            {MONTHS.map((name, index) => (
              <option key={name} value={index}>{name}</option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => selectPeriod({ month, year: Number(e.target.value) })}
            className={styles.select}
          >
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>

          <button
            onClick={goToToday}
            className={styles.todayBtn}
          >
            Today
          </button>

          <button
            onClick={goToNextMonth}
            className={styles.arrowBtn}
            aria-label="Next month"
          >
            <ChevronRight size={18} />
          </button>

        </div>
      </div>
    </div>
  );
}
