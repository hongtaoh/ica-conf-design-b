"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

const citation = `@misc{hao2026icaconfpubs,
  title = {[Data Demo] ICAConfPubs: Dataset of and Website for Past ICA Conference Papers (2003-2018)},
  author = {Hao, Hongtao and Chen, Xinyue and Zhao, Yanling and Zhang, Jing},
  year = {2026},
  note = {Dataset and website for ICA conference papers},
  url = {https://icaconf.vercel.app/}
}`;

export default function CitationBlock() {
  const [copied, setCopied] = useState(false);

  async function copyCitation() {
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

  return (
    <div className="rounded-lg border border-stone-200 bg-white/70 p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-stone-950">
        <div className="flex items-center gap-2">
          <Copy size={16} />
          BibTeX
        </div>
        <button
          type="button"
          onClick={copyCitation}
          className="rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition hover:border-amber-300"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-auto rounded-md bg-stone-950 p-4 text-sm leading-6 text-amber-100">
        {citation}
      </pre>
    </div>
  );
}
