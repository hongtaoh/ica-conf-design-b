"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import PaperCard from "./PaperCard";
import { loadAuthorByName, loadPapersForAuthor } from "./clientData";

export default function AuthorDetailClient({ authorName }) {
  const [author, setAuthor] = useState(null);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([loadAuthorByName(authorName), loadPapersForAuthor(authorName)])
      .then(([authorData, paperData]) => {
        if (!active) return;
        setAuthor(authorData);
        setPapers(
          paperData.slice().sort((a, b) => Number(b.year) - Number(a.year)),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authorName]);

  if (loading) {
    return (
      <main className="bg-[var(--background)] px-5 py-10">
        <div className="mx-auto max-w-5xl  border hairline paper-surface p-6 text-sm text-[#6f675d]">
          Loading author...
        </div>
      </main>
    );
  }

  if (!author) {
    return (
      <main className="bg-[var(--background)] px-5 py-10">
        <div className="mx-auto max-w-5xl  border hairline paper-surface p-6 text-sm text-[#6f675d]">
          Author not found.
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[var(--background)] px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/authors"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#514b43] transition hover:text-[#191713]"
        >
          <ArrowLeft size={16} />
          Back to authors
        </Link>
        <section className="mb-6  border hairline bg-white/80 p-6 ">
          <h1 className="text-4xl font-semibold text-[#191713]">{author.author_name}</h1>
          <p className="mt-3 text-[#514b43]">
            {author.paper_count} papers across {author.attend_count} conference years
          </p>
          {author.affiliation_history ? (
            <p className="mt-4 text-sm leading-6 text-[#6f675d]">
              {author.affiliation_history}
            </p>
          ) : null}
        </section>
        <div className="overflow-hidden  border hairline paper-surface ">
          {papers.map((paper, index) => (
            <PaperCard key={paper.paper_id} paper={paper} rank={index + 1} />
          ))}
        </div>
      </div>
    </main>
  );
}
