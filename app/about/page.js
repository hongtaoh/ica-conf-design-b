import Link from "next/link";
import { ArrowUpRight, Code2, Database, FileText, Sheet } from "lucide-react";
import CitationBlock from "../components/CitationBlock";

const googleSheetUrl =
  "https://docs.google.com/spreadsheets/d/1ZaMCJHQGvDqeY8k_WOPg6n0HlQJffiQFOMvKGRJnzLI/edit?usp=sharing";

const accessLinks = [
  {
    label: "Project GitHub",
    href: "https://github.com/hongtaoh/ica-conf-app-new",
    icon: Code2,
    note: "Current app workspace and rebuild.",
  },
  {
    label: "Download data",
    href: googleSheetUrl,
    icon: Sheet,
    note: "Public Google Sheet for the ICA conference dataset.",
  },
  {
    label: "Paper PDF",
    href: "/paper.pdf",
    icon: FileText,
    note: "Data demo paper and API overview.",
  },
  {
    label: "API Docs",
    href: "/api-docs",
    icon: Database,
    note: "Endpoints, parameters, and examples.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[var(--background)] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <section className="border-b hairline pb-10">
          <p className="text-sm font-medium text-[#9b4f2d]">About ICAConfPubs</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-semibold leading-tight text-[#191713]">
            A searchable record of ICA conference papers from 2003 to 2018.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-700">
            ICAConfPubs organizes paper, author, and session records from past
            International Communication Association annual conferences. The
            dataset currently covers online conference programs from 2003 to
            2018, with 27,466 papers, 21,038 authors, and 4,935 sessions.
          </p>
        </section>

        <section className="grid gap-8 border-b hairline py-10 md:grid-cols-[0.85fr_1.15fr]">
          <h2 className="text-2xl font-semibold text-[#191713]">Why it matters</h2>
          <div className="space-y-5 text-base leading-7 text-stone-700">
            <p>
              Conference papers can surface new research directions before they
              appear in journals. They also help researchers inspect work that
              may never become a publication, which matters for understanding
              publication bias and the broader shape of communication research.
            </p>
            <p>
              A structured conference dataset also supports scientometric
              analysis: topic evolution, collaboration patterns, author mobility,
              and comparisons across divisions, years, and research communities.
            </p>
          </div>
        </section>

        <section className="grid gap-8 border-b hairline py-10 md:grid-cols-[0.85fr_1.15fr]">
          <h2 className="text-2xl font-semibold text-[#191713]">How to use the site</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Semantic search", "Paste keywords, sentences, abstracts, or a paragraph to find related papers.", "/"],
              ["Browse papers", "Filter paper records by title, abstract, author name, and year.", "/papers"],
              ["Browse authors", "Find authors by name, affiliation, and conference year.", "/authors"],
              ["Browse sessions", "Explore sessions by title, chair, division, and year.", "/sessions"],
            ].map(([title, body, href]) => (
              <Link
                key={title}
                href={href}
                className="group  border hairline paper-surface p-4 transition hover:border-[#245463] hover:bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-[#191713]">{title}</h3>
                  <ArrowUpRight
                    size={16}
                    className="text-stone-300 transition group-hover:text-stone-900"
                  />
                </div>
                <p className="mt-2 text-sm leading-6 text-[#514b43]">{body}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-b hairline py-10 md:grid-cols-[0.85fr_1.15fr]">
          <h2 className="text-2xl font-semibold text-[#191713]">Access</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {accessLinks.map(({ label, href, icon: Icon, note }) => (
              <Link
                key={label}
                href={href}
                className="group  border hairline paper-surface p-4  transition hover:border-[#245463] hover:bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon size={20} className="text-[#9b4f2d]" />
                  <ArrowUpRight
                    size={17}
                    className="text-stone-300 transition group-hover:text-stone-900"
                  />
                </div>
                <h3 className="mt-4 font-semibold text-[#191713]">{label}</h3>
                <p className="mt-2 text-sm leading-6 text-[#514b43]">{note}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-b hairline py-10 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-2xl font-semibold text-[#191713]">Cite this paper</h2>
            <p className="mt-3 text-sm leading-6 text-[#514b43]">
              Use this BibTeX entry when citing the dataset, paper, or website.
            </p>
          </div>
          <CitationBlock />
        </section>

        <section className="grid gap-8 py-10 md:grid-cols-[0.85fr_1.15fr]">
          <h2 className="text-2xl font-semibold text-[#191713]">Limitations</h2>
          <div className="space-y-4 text-base leading-7 text-stone-700">
            <p>
              The current dataset covers 2003 to 2018. Conference programs after
              2018 are harder to parse because many are distributed as PDFs, and
              earlier years are not available in the same online program format.
            </p>
            <p>
              Author names and affiliations are not fully deduplicated. Two
              scholars may share a name, and the same scholar may appear under
              slightly different affiliations across years.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
