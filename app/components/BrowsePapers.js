"use client";

import { useEffect, useMemo, useState } from "react";
import PaperCard from "./PaperCard";
import Pagination from "./Pagination";
import { loadPapers } from "./clientData";

const pageSize = 20;

export default function BrowsePapers() {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [term, setTerm] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    loadPapers()
      .then((data) => {
        if (active) setPapers(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const years = useMemo(
    () => Array.from(new Set(papers.map((paper) => paper.year).filter(Boolean))).sort((a, b) => b - a),
    [papers],
  );

  const searchablePapers = useMemo(
    () =>
      papers.map((paper) => ({
        ...paper,
        searchText: [paper.title, paper.abstract, ...(paper.author_names || [])]
          .join(" ")
          .toLowerCase(),
      })),
    [papers],
  );

  const filtered = useMemo(() => {
    const cleanTerm = term.trim().toLowerCase();

    return searchablePapers.filter((paper) => {
      return (
        (!year || Number(paper.year) === Number(year)) &&
        (!cleanTerm || paper.searchText.includes(cleanTerm))
      );
    });
  }, [searchablePapers, term, year]);

  const totalPages = Math.max(Math.ceil(filtered.length / pageSize), 1);
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function updateTerm(value) {
    setTerm(value);
    setPage(1);
  }

  function updateYear(value) {
    setYear(value);
    setPage(1);
  }

  function reset() {
    setTerm("");
    setYear("");
    setPage(1);
  }

  return (
    <main className="bg-[var(--background)] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#9b4f2d]">Browse</p>
            <h1 className="mt-2 text-4xl font-semibold text-[#191713]">Papers</h1>
            <p className="mt-3 max-w-2xl text-[#514b43]">
              Search title, abstract, and author names while refining by year.
            </p>
          </div>
          <p className="text-sm text-[#6f675d]">
            {loading
              ? "Loading papers..."
              : `${filtered.length.toLocaleString()} papers · page ${safePage} of ${totalPages}`}
          </p>
        </div>

        <div className="mb-6 grid gap-3  border hairline paper-surface p-3  md:grid-cols-[1fr_150px_auto]">
          <input
            value={term}
            onChange={(event) => updateTerm(event.target.value)}
            placeholder="Search title, abstract, or author..."
            className=" border hairline bg-[#fbf8f0] px-3 py-3 text-sm outline-none focus:border-[#245463]"
          />
          <select
            value={year}
            onChange={(event) => updateYear(event.target.value)}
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

        <div className="overflow-hidden  border hairline paper-surface ">
          {loading ? (
            <p className="px-4 py-10 text-sm text-[#6f675d]">Loading paper data...</p>
          ) : null}
          {!loading && visible.map((paper, index) => (
            <PaperCard
              key={paper.paper_id}
              paper={paper}
              rank={(safePage - 1) * pageSize + index + 1}
            />
          ))}
          {!loading && !visible.length ? (
            <p className="px-4 py-10 text-sm text-[#6f675d]">No papers found.</p>
          ) : null}
        </div>

        <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </main>
  );
}
