"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Pagination from "./Pagination";
import { loadSessions } from "./clientData";

const pageSize = 30;

export default function BrowseSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [term, setTerm] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    loadSessions()
      .then((data) => {
        if (active) setSessions(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const years = useMemo(
    () =>
      Array.from(new Set(sessions.flatMap((session) => session.years || []).filter(Boolean))).sort(
        (a, b) => b - a,
      ),
    [sessions],
  );

  const searchableSessions = useMemo(
    () =>
      sessions.map((session) => ({
        ...session,
        searchText: [session.session, session.chair_name, session.division]
          .join(" ")
          .toLowerCase(),
      })),
    [sessions],
  );

  const filtered = useMemo(() => {
    const cleanTerm = term.trim().toLowerCase();

    return searchableSessions.filter((session) => {
      return (
        (!year || (session.years || []).includes(Number(year))) &&
        (!cleanTerm || session.searchText.includes(cleanTerm))
      );
    });
  }, [searchableSessions, term, year]);

  const totalPages = Math.max(Math.ceil(filtered.length / pageSize), 1);
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function reset() {
    setTerm("");
    setYear("");
    setPage(1);
  }

  return (
    <main className="bg-[var(--background)] px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#9b4f2d]">Browse</p>
            <h1 className="mt-2 text-4xl font-semibold text-[#191713]">Sessions</h1>
            <p className="mt-3 max-w-2xl text-[#514b43]">
              Search session title, chair name, and division while refining by year.
            </p>
          </div>
          <p className="text-sm text-[#6f675d]">
            {loading
              ? "Loading sessions..."
              : `${filtered.length.toLocaleString()} sessions · page ${safePage} of ${totalPages}`}
          </p>
        </div>

        <div className="mb-6 grid gap-3  border hairline paper-surface p-3  md:grid-cols-[1fr_150px_auto]">
          <input
            value={term}
            onChange={(event) => {
              setTerm(event.target.value);
              setPage(1);
            }}
            placeholder="Search session, chair, or division..."
            className=" border hairline bg-[#fbf8f0] px-3 py-3 text-sm outline-none focus:border-[#245463]"
          />
          <select
            value={year}
            onChange={(event) => {
              setYear(event.target.value);
              setPage(1);
            }}
            className=" border hairline bg-[#fbf8f0] px-3 py-3 text-sm outline-none focus:border-[#245463]"
          >
            <option value="">All years</option>
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={reset}
            className=" border border-stone-300 bg-[#fbf8f0] px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-[#245463]"
          >
            Reset
          </button>
        </div>

        <div className="grid gap-3">
          {loading ? (
            <p className=" border hairline paper-surface p-4 text-sm text-[#6f675d]">
              Loading session data...
            </p>
          ) : null}
          {!loading && visible.map((session) => (
            <Link
              key={session.session_id}
              href={`/sessions/${encodeURIComponent(session.session_id)}`}
              className=" border hairline paper-surface p-4  transition hover:bg-white"
            >
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <div>
                  <h2 className="text-lg font-semibold text-[#191713]">
                    {session.session}
                  </h2>
                  <p className="mt-2 text-sm text-[#514b43]">
                    {session.division || "Division unknown"}
                  </p>
                  {session.chair_name ? (
                    <p className="mt-2 text-sm text-[#6f675d]">
                      Chaired by {session.chair_name}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 rounded bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800">
                  {session.paper_count} papers
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </main>
  );
}
