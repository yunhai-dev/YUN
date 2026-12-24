"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styled from "styled-components";

type Issue = { date: string; title: string; excerpt?: string };

const WEEKDAYS = ["一", "二", "三", "四", "五", "六", "日"];
const MONTH_FORMAT = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "long",
  timeZone: "UTC",
});

const CalendarTable = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 4px;

  th {
    height: 1.75rem;
    color: var(--muted-foreground);
    font-size: 0.75rem;
    font-weight: 500;
  }

  td {
    position: relative;
    padding: 0;
    color: var(--muted-foreground);
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  td > :is(a, span) {
    display: grid;
    min-height: 2.25rem;
    place-items: center;
    border-radius: 0.625rem;
  }

  td > a {
    background: color-mix(in srgb, var(--primary) 10%, var(--card));
    color: var(--primary);
    font-weight: 650;
    outline-offset: 2px;
  }

  td > a:is(:hover, :focus-visible) {
    background: var(--primary);
    color: var(--primary-foreground);
  }

  [role="tooltip"] {
    position: absolute;
    z-index: 2;
    bottom: 100%;
    left: 50%;
    width: min(12rem, 52vw);
    transform: translateX(-50%);
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    background: var(--card);
    color: var(--foreground);
    box-shadow: 0 12px 30px rgb(29 36 60 / 14%);
    padding: 0.75rem;
    text-align: start;
    font-size: 0.875rem;
    font-weight: 400;
    visibility: hidden;
  }

  td:nth-child(-n + 3) [role="tooltip"] {
    left: 0;
    transform: none;
  }

  td:nth-child(n + 5) [role="tooltip"] {
    right: 0;
    left: auto;
    transform: none;
  }

  a:is(:hover, :focus-visible) [role="tooltip"] {
    visibility: visible;
  }
`;

export function getMonthLayout(month: string) {
  const [year, number] = month.split("-").map(Number);
  const firstDay = new Date(Date.UTC(year, number - 1, 1));
  const startOffset = (firstDay.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, number, 0)).getUTCDate();
  return { firstDay, startOffset, daysInMonth };
}

export function DailyCalendar({ issues }: { issues: Issue[] }) {
  const months = useMemo(() => {
    const result = new Map<string, Map<string, Issue>>();
    for (const issue of issues) {
      const month = issue.date.slice(0, 7);
      let days = result.get(month);
      if (!days) {
        days = new Map();
        result.set(month, days);
      }
      days.set(issue.date, issue);
    }
    return Array.from(result).toSorted(([a], [b]) => b.localeCompare(a));
  }, [issues]);

  const [monthIndex, setMonthIndex] = useState(0);
  const selected = months[monthIndex];
  if (!selected) return null;

  const [month, days] = selected;
  const { firstDay, startOffset, daysInMonth } = getMonthLayout(month);
  const weekCount = Math.ceil((startOffset + daysInMonth) / WEEKDAYS.length);

  return (
    <section
      aria-labelledby="daily-history"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-sm xl:p-6"
    >
      <h2 id="daily-history" className="mb-4 font-serif-sc text-xl font-semibold">
        往期早报
      </h2>
      <div>
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <select
            aria-label="归档月份"
            value={monthIndex}
            onChange={(event) => setMonthIndex(Number(event.target.value))}
            className="min-h-9 min-w-0 rounded-lg border border-border bg-card px-2 text-sm font-medium"
          >
            {months.map(([value], index) => (
              <option key={value} value={index}>
                {MONTH_FORMAT.format(getMonthLayout(value).firstDay)}
              </option>
            ))}
          </select>
          <div className="flex gap-1">
            <button
              type="button"
              aria-label="查看较早的月份"
              onClick={() => setMonthIndex(monthIndex + 1)}
              disabled={monthIndex === months.length - 1}
              className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
            >
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="查看较新的月份"
              onClick={() => setMonthIndex(monthIndex - 1)}
              disabled={monthIndex === 0}
              className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
            >
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
        <CalendarTable>
          <caption className="sr-only">{MONTH_FORMAT.format(firstDay)}早报</caption>
          <thead>
            <tr>
              {WEEKDAYS.map((day) => (
                <th key={day} scope="col">
                  周{day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: weekCount }, (_, week) => (
              <tr key={week}>
                {WEEKDAYS.map((weekday, column) => {
                  const day = week * WEEKDAYS.length + column - startOffset + 1;
                  if (day < 1 || day > daysInMonth) return <td key={weekday} aria-hidden="true" />;

                  const date = `${month}-${String(day).padStart(2, "0")}`;
                  const issue = days.get(date);
                  const tooltipId = `daily-summary-${date}`;
                  return (
                    <td key={weekday}>
                      {issue ? (
                        <Link
                          href={`/daily/${date}`}
                          prefetch={false}
                          aria-label={issue.title}
                          aria-describedby={issue.excerpt ? tooltipId : undefined}
                        >
                          <time dateTime={date}>{day}</time>
                          <span role="tooltip" id={tooltipId}>
                            <strong className="block font-semibold">{issue.title}</strong>
                            {issue.excerpt && (
                              <span className="mt-1 block text-muted-foreground">
                                {issue.excerpt}
                              </span>
                            )}
                          </span>
                        </Link>
                      ) : (
                        <span>
                          <time dateTime={date}>{day}</time>
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </CalendarTable>
      </div>
    </section>
  );
}
