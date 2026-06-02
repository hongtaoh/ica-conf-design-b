"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import PaperCard from "./PaperCard";
import { loadPapersForSession, loadSessionById } from "./clientData";

export default function SessionDetailClient({ sessionId }) {
  const [session, setSession] = useState(null);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([loadSessionById(sessionId), loadPapersForSession(sessionId)])
      .then(([sessionData, paperData]) => {
        if (!active) return;
        setSession(sessionData);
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
  }, [sessionId]);

  if (loading) {
    return (
      <main className="bg-[var(--background)] px-5 py-10">
        <div className="mx-auto max-w-5xl  border hairline paper-surface p-6 text-sm text-[#6f675d]">
          Loading session...
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="bg-[var(--background)] px-5 py-10">
        <div className="mx-auto max-w-5xl  border hairline paper-surface p-6 text-sm text-[#6f675d]">
          Session not found.
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[var(--background)] px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/sessions"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#514b43] transition hover:text-[#191713]"
        >
          <ArrowLeft size={16} />
          Back to sessions
        </Link>
        <section className="mb-6  border hairline bg-white/80 p-6 ">
          <div className="mb-4 flex flex-wrap gap-2 text-xs text-[#6f675d]">
            {session.session_type ? (
              <span className="rounded bg-amber-100 px-2 py-1 text-amber-800">
                {session.session_type}
              </span>
            ) : null}
            {(session.years || []).map((year) => (
              <span key={year} className="rounded bg-stone-100 px-2 py-1">
                {year}
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-[#191713]">
            {session.session}
          </h1>
          <dl className="mt-5 grid gap-4 text-sm md:grid-cols-3">
            <div>
              <dt className="font-medium text-[#191713]">Division</dt>
              <dd className="mt-1 text-[#514b43]">{session.division || "N/A"}</dd>
            </div>
            <div>
              <dt className="font-medium text-[#191713]">Chair</dt>
              <dd className="mt-1 text-[#514b43]">{session.chair_name || "N/A"}</dd>
            </div>
            <div>
              <dt className="font-medium text-[#191713]">Papers</dt>
              <dd className="mt-1 text-[#514b43]">{session.paper_count}</dd>
            </div>
          </dl>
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
