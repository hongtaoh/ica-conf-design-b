"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Copy } from "lucide-react";
import { loadPaperById } from "./clientData";

export default function PaperDetailClient({ paperId }) {
  const [paper, setPaper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    loadPaperById(paperId)
      .then((data) => {
        if (active) setPaper(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [paperId]);

  const citation = useMemo(() => {
    if (!paper) return "";
    const conferenceNumber = Number(paper.year) - 1950;
    const authors = paper.author_names?.join(" and ") || "";

    return `@article{ica-${paper.paper_id},
  title={${paper.title}},
  author={${authors}},
  journal={${conferenceNumber}th Annual Conference of the International Communication Association (ICA)},
  year={${paper.year}},
  publisher={ICA}
}`;
  }, [paper]);

  async function copyCitation() {
    if (!citation) return;
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(citation);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = citation;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  if (loading) {
    return (
      <main className="bg-[var(--background)] px-5 py-10">
        <div className="mx-auto max-w-4xl  border hairline paper-surface p-6 text-sm text-[#6f675d]">
          Loading paper...
        </div>
      </main>
    );
  }

  if (!paper) {
    return (
      <main className="bg-[var(--background)] px-5 py-10">
        <div className="mx-auto max-w-4xl  border hairline paper-surface p-6 text-sm text-[#6f675d]">
          Paper not found.
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[var(--background)] px-5 py-10">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/papers"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#514b43] transition hover:text-[#191713]"
        >
          <ArrowLeft size={16} />
          Back to papers
        </Link>

        <div className=" border hairline bg-white/80 p-6  md:p-9">
          <div className="mb-5 flex flex-wrap gap-2 text-xs text-[#6f675d]">
            <span className="rounded bg-amber-100 px-2 py-1 text-amber-800">
              {paper.year}
            </span>
            <span className="rounded bg-stone-100 px-2 py-1">{paper.paper_type}</span>
            {paper.division ? (
              <span className="rounded bg-stone-100 px-2 py-1">{paper.division}</span>
            ) : null}
          </div>
          <h1 className="text-3xl font-semibold leading-tight text-[#191713] md:text-5xl">
            {paper.title}
          </h1>

          <section className="mt-8 border-y hairline py-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#6f675d]">
              Authors
            </h2>
            <div className="mt-3 grid gap-3">
              {(paper.authorships || []).map((author) => (
                <p key={`${author.position}-${author.author_name}`} className="text-stone-700">
                  <Link
                    href={`/authors/${encodeURIComponent(author.author_name)}`}
                    className="font-medium text-[#191713] transition hover:text-[#9b4f2d] hover:underline"
                  >
                    {author.author_name}
                  </Link>
                  {author.author_affiliation ? ` · ${author.author_affiliation}` : ""}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#6f675d]">
              Abstract
            </h2>
            <p className="mt-3 text-lg leading-8 text-stone-700">
              {paper.abstract || "No abstract available."}
            </p>
          </section>

          <dl className="mt-8 grid gap-4  bg-amber-50 p-4 text-sm md:grid-cols-2">
            <div>
              <dt className="font-medium text-[#191713]">Session</dt>
              <dd className="mt-1 text-[#514b43]">
                {paper.session_info?.session_id ? (
                  <Link
                    href={`/sessions/${encodeURIComponent(paper.session_info.session_id)}`}
                    className="transition hover:text-[#9b4f2d] hover:underline"
                  >
                    {paper.session || paper.session_info.session}
                  </Link>
                ) : (
                  paper.session || "N/A"
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[#191713]">Division</dt>
              <dd className="mt-1 text-[#514b43]">{paper.division || "N/A"}</dd>
            </div>
          </dl>
        </div>

        <section className="mt-6  border hairline paper-surface p-5 ">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-[#191713]">
            <div className="flex items-center gap-2">
              <Copy size={16} />
              BibTeX
            </div>
            <button
              type="button"
              onClick={copyCitation}
              className=" border border-stone-300 bg-[#fbf8f0] px-3 py-2 text-xs font-semibold text-stone-700 transition hover:border-[#245463]"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-auto  bg-stone-950 p-4 text-sm leading-6 text-amber-100">
            {citation}
          </pre>
        </section>
      </article>
    </main>
  );
}
