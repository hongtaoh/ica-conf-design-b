"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Pagination from "./Pagination";
import { loadAuthors } from "./clientData";

const pageSize = 30;

export default function BrowseAuthors() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [term, setTerm] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    loadAuthors()
      .then((data) => {
        if (active) setAuthors(data);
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
      Array.from(
        new Set(authors.flatMap((author) => author.years_attended || []).filter(Boolean)),
      ).sort((a, b) => b - a),
    [authors],
  );

  const searchableAuthors = useMemo(
    () =>
      authors.map((author) => ({
        ...author,
        searchText: [author.author_name, ...(author.affiliations || [])]
          .join(" ")
          .toLowerCase(),
      })),
    [authors],
  );

  const filtered = useMemo(() => {
    const cleanTerm = term.trim().toLowerCase();

    return searchableAuthors.filter((author) => {
      return (
        (!year || (author.years_attended || []).includes(Number(year))) &&
        (!cleanTerm || author.searchText.includes(cleanTerm))
      );
    });
  }, [searchableAuthors, term, year]);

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
            <h1 className="mt-2 text-4xl font-semibold text-[#191713]">Authors</h1>
            <p className="mt-3 max-w-2xl text-[#514b43]">
              Search author names and affiliations while refining by conference year.
            </p>
          </div>
          <p className="text-sm text-[#6f675d]">
            {loading
              ? "Loading authors..."
              : `${filtered.length.toLocaleString()} authors · page ${safePage} of ${totalPages}`}
          </p>
        </div>

        <div className="mb-6 grid gap-3  border hairline paper-surface p-3  md:grid-cols-[1fr_150px_auto]">
          <input
            value={term}
            onChange={(event) => {
              setTerm(event.target.value);
              setPage(1);
            }}
            placeholder="Search author or affiliation..."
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

        <div className="grid gap-3 md:grid-cols-2">
          {loading ? (
            <p className=" border hairline paper-surface p-4 text-sm text-[#6f675d]">
              Loading author data...
            </p>
          ) : null}
          {!loading && visible.map((author) => (
            <Link
              key={author.author_name}
              href={`/authors/${encodeURIComponent(author.author_name)}`}
              className=" border hairline paper-surface p-4  transition hover:bg-white"
            >
              <h2 className="text-lg font-semibold text-[#191713]">
                {author.author_name}
              </h2>
              <p className="mt-2 text-sm text-[#514b43]">
                {author.paper_count} papers · {author.attend_count} years attended
              </p>
              {author.affiliation_history ? (
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#6f675d]">
                  {author.affiliation_history}
                </p>
              ) : null}
            </Link>
          ))}
        </div>

        <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </main>
  );
}
