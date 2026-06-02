import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PaperCard({ paper, rank, openPaperInNewTab = false }) {
  const abstract = paper.abstract || "No abstract available.";
  const authors = paper.author_names || [];
  const score =
    typeof paper.score === "number" ? `${Math.round(paper.score * 100)}%` : null;
  const paperHref = `/papers/${encodeURIComponent(paper.paper_id)}`;
  const paperTarget = openPaperInNewTab ? "_blank" : undefined;
  const paperRel = openPaperInNewTab ? "noopener noreferrer" : undefined;

  return (
    <article className="group border-b hairline px-5 py-5 transition hover:bg-[#fffdf8]">
      <div className="grid gap-4 md:grid-cols-[52px_1fr_24px]">
        <div className="font-mono text-xs text-[#8a8175]">
          {rank ? String(rank).padStart(2, "0") : "--"}
        </div>
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.12em] text-[#8a8175]">
            <span>{paper.year || "Year unknown"}</span>
            {paper.division ? <span>{paper.division}</span> : null}
            {score ? <span>match {score}</span> : null}
          </div>
          <Link
            href={paperHref}
            target={paperTarget}
            rel={paperRel}
            className="block"
          >
            <h3 className="text-xl font-semibold leading-snug text-[#191713] transition hover:text-[#245463]">
              {paper.title}
            </h3>
          </Link>
          <p className="mt-2 text-sm leading-6 text-[#514b43]">
            {authors.length
              ? authors.map((author, index) => (
                  <span key={author}>
                    <Link
                      href={`/authors/${encodeURIComponent(author)}`}
                      className="transition hover:text-[#245463] hover:underline"
                    >
                      {author}
                    </Link>
                    {index < authors.length - 1 ? ", " : ""}
                  </span>
                ))
              : "Unknown authors"}
          </p>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#6f675d]">
            {abstract}
          </p>
        </div>
        <Link
          href={paperHref}
          target={paperTarget}
          rel={paperRel}
          aria-label={`Open ${paper.title}`}
          className="text-[#b7aa99] transition group-hover:text-[#245463]"
        >
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}
