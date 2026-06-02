"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Search } from "lucide-react";
import PaperCard from "./PaperCard";

const exampleQueries = [
  "I am interested in how social media misinformation circulates during elections, how people correct false claims, and whether partisan identity shapes what audiences believe.",
  "health communication and patient participation",
  "artificial intelligence and communication work",
  "online communities and social support",
  "I want to find papers about video games, media effects, youth, and how interactive entertainment changes social behavior over time.",
];

function TypewriterPlaceholder({ hidden }) {
  const [exampleIndex, setExampleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (hidden) return undefined;

    const current = exampleQueries[exampleIndex];
    const doneTyping = charCount >= current.length;
    const timeout = window.setTimeout(
      () => {
        if (doneTyping) {
          setCharCount(0);
          setExampleIndex((value) => (value + 1) % exampleQueries.length);
        } else {
          setCharCount((value) => value + 1);
        }
      },
      doneTyping ? 1400 : 34,
    );

    return () => window.clearTimeout(timeout);
  }, [charCount, exampleIndex, hidden]);

  if (hidden) return null;

  return (
    <div className="pointer-events-none absolute inset-x-4 top-4 text-base leading-7 text-[#8a8175]">
      {exampleQueries[exampleIndex].slice(0, charCount)}
      <span className="ml-0.5 inline-block h-5 w-px translate-y-1 bg-[#245463]" />
    </div>
  );
}

export default function SearchExperience() {
  const [query, setQuery] = useState("");
  const [topK, setTopK] = useState(10);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const queryLabel = useMemo(
    () => (searched ? `Top ${topK} semantic matches` : "Search results"),
    [searched, topK],
  );

  async function runSearch(nextQuery = query) {
    const cleanQuery = nextQuery.trim();
    if (!cleanQuery) return;

    setQuery(cleanQuery);
    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(cleanQuery)}&k=${topK}`,
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Search failed");
      setResults(data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <section className="border-b hairline">
        <div className="mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl gap-8 px-5 py-8 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="flex flex-col justify-center">
            <p className="mb-5 w-fit border-y hairline py-2 text-xs uppercase tracking-[0.18em] text-[#6f675d]">
              2003-2018 · 27,466 papers · 21,038 authors · 4,935 sessions
            </p>
            <h1 className="display-serif max-w-4xl text-5xl font-semibold leading-[0.98] text-[#191713] md:text-7xl">
              Search the ICA conference archive.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#514b43]">
              Enter a keyword, sentence, pasted abstract, or long paragraph. The
              system embeds your text and returns the most relevant papers from
              ICA annual conferences between 2003 and 2018.
            </p>

            <form
              className="archive-shadow mt-8 border hairline paper-surface"
              onSubmit={(event) => {
                event.preventDefault();
                runSearch();
              }}
            >
              <div className="border-b hairline px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#6f675d]">
                Semantic query
              </div>
              <div className="p-3">
                <div className="relative">
                  <TypewriterPlaceholder hidden={Boolean(query)} />
                  <textarea
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    aria-label="Research interest"
                    rows={4}
                    className="min-h-36 w-full resize-none border hairline bg-[#fffdf8] px-4 py-4 text-base leading-7 text-[#191713] outline-none transition focus:border-[#245463]"
                  />
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-[140px_1fr]">
                  <select
                    value={topK}
                    onChange={(event) => setTopK(Number(event.target.value))}
                    className="border hairline bg-[#fffdf8] px-3 py-3 text-sm text-[#514b43] outline-none focus:border-[#245463]"
                  >
                    {[5, 10, 15, 20, 25].map((value) => (
                      <option key={value} value={value}>
                        top {value}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#245463] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1c414c]"
                  >
                    {loading ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <Search size={17} />
                    )}
                    Search papers
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-5 grid gap-2">
              {exampleQueries.slice(0, 3).map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => runSearch(example)}
                  className="border-l-2 border-[#d9d0c2] px-3 py-1 text-left text-xs leading-5 text-[#6f675d] transition hover:border-[#245463] hover:text-[#191713]"
                >
                  {example.length > 105 ? `${example.slice(0, 105)}...` : example}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-[620px] flex-col justify-center">
            <div className="archive-shadow overflow-hidden border hairline paper-surface">
              <div className="border-b hairline px-5 py-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[#6f675d]">
                  Retrieval
                </p>
                <h2 className="mt-1 text-xl font-semibold text-[#191713]">
                  {queryLabel}
                </h2>
                <p className="mt-1 text-sm leading-6 text-[#6f675d]">
                  {searched
                    ? `Showing only the top ${topK} Pinecone matches for "${query}"`
                    : "Run a semantic search; matched papers will stay visible here."}
                </p>
              </div>
              {error ? (
                <p className="border-b border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
                  {error}
                </p>
              ) : null}
              <div className="max-h-[590px] overflow-auto">
                {results?.length ? (
                  results.map((paper, index) => (
                    <PaperCard
                      key={paper.paper_id}
                      paper={paper}
                      rank={index + 1}
                      openPaperInNewTab={searched}
                    />
                  ))
                ) : (
                  <div className="px-5 py-16 text-sm leading-6 text-[#6f675d]">
                    <p className="font-medium text-[#191713]">
                      Search results will appear here.
                    </p>
                    <p className="mt-2">
                      Try a paragraph-length interest statement, not just a
                      keyword. The query is matched semantically against paper
                      titles and abstracts.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b hairline px-5 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#9b4f2d]">
              About the data
            </p>
            <h2 className="display-serif mt-3 text-4xl font-semibold leading-tight text-[#191713]">
              A browsable record of conference work before it becomes hard to find.
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#514b43]">
              ICAConfPubs organizes paper, author, and session records from the
              International Communication Association annual conferences from
              2003 to 2018. It is designed for discovery, topic tracing, and
              larger scientometric work in communication.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              ["Read About", "/about"],
              ["API Docs", "/api-docs"],
              ["GitHub", "https://github.com/hongtaoh/ica-conf-app-new"],
              [
                "Download data",
                "https://docs.google.com/spreadsheets/d/1ZaMCJHQGvDqeY8k_WOPg6n0HlQJffiQFOMvKGRJnzLI/edit?usp=sharing",
              ],
              ["Paper PDF", "/paper.pdf"],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="group border hairline paper-surface p-4 text-sm font-medium text-[#191713] transition hover:border-[#245463]"
              >
                {label}
                <ArrowRight
                  size={15}
                  className="mt-4 text-[#9b4f2d] transition group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
