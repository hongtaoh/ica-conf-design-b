const endpoints = [
  {
    method: "GET",
    path: "/api/search",
    description: "Semantic search over ICA paper title and abstract embeddings.",
    params: [
      ["q", "Required. Keyword, sentence, abstract, or paragraph."],
      ["k", "Optional. Number of results, 1-25. Default: 10."],
    ],
    example:
      "/api/search?q=social%20media%20misinformation%20and%20political%20polarization&k=5",
  },
  {
    method: "GET",
    path: "/api/papers",
    description: "Paginated paper records with optional filters.",
    params: [
      ["page", "Optional. Page number. Default: 1."],
      ["limit", "Optional. Items per page, max 100. Default: 25."],
      ["title_contains", "Optional. Case-insensitive title match."],
      ["abstract_contains", "Optional. Case-insensitive abstract match."],
      ["has_author", "Optional. Case-insensitive author name match."],
      ["year", "Optional. Exact conference year."],
      ["paper_type", "Optional. Exact paper type."],
      ["session_contains", "Optional. Case-insensitive session title match."],
      ["session_id", "Optional. Exact session ID."],
    ],
    example: "/api/papers?title_contains=communication&year=2003&limit=10",
  },
  {
    method: "GET",
    path: "/api/papers/[paper_id]",
    description: "Detailed record for one paper.",
    params: [["paper_id", "Required in path. Example: 2003-8726c2764aa326c8."]],
    example: "/api/papers/2003-8726c2764aa326c8",
  },
  {
    method: "GET",
    path: "/api/authors",
    description: "Paginated author records with optional filters.",
    params: [
      ["page", "Optional. Page number. Default: 1."],
      ["limit", "Optional. Items per page, max 100. Default: 25."],
      ["author_name", "Optional. Case-insensitive author name match."],
      ["affiliation_contains", "Optional. Case-insensitive affiliation match."],
      ["year_attended", "Optional. Exact conference year."],
      ["min_attend_count", "Optional. Minimum attended-year count."],
      ["min_paper_count", "Optional. Minimum paper count."],
    ],
    example: "/api/authors?author_name=Claes&limit=5",
  },
  {
    method: "GET",
    path: "/api/sessions",
    description: "Paginated session records with optional filters.",
    params: [
      ["page", "Optional. Page number. Default: 1."],
      ["limit", "Optional. Items per page, max 100. Default: 25."],
      ["session", "Optional. Case-insensitive session title match."],
      ["chair_name", "Optional. Case-insensitive chair name match."],
      ["division", "Optional. Case-insensitive division match."],
      ["year", "Optional. Exact conference year."],
      ["paper_count", "Optional. Exact paper count."],
    ],
    example: "/api/sessions?division=Game%20Studies&limit=5",
  },
];

function CodeBlock({ children }) {
  return (
    <pre className="overflow-auto  bg-stone-950 p-4 text-sm leading-6 text-amber-100">
      {children}
    </pre>
  );
}

export default function ApiDocsPage() {
  return (
    <main className="bg-[var(--background)] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <section className="border-b hairline pb-10">
          <p className="text-sm font-medium text-[#9b4f2d]">API Documentation</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-semibold leading-tight text-[#191713]">
            Programmatic access to ICA conference paper data.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-700">
            These endpoints serve the same 2003-2018 paper, author, and session
            data used by the web interface. JSON responses are paginated where
            records can be large.
          </p>
        </section>

        <section className="grid gap-5 py-8">
          {endpoints.map((endpoint) => (
            <article
              key={endpoint.path}
              className=" border hairline bg-white/75 p-5 "
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded bg-stone-950 px-2 py-1 text-xs font-semibold text-amber-100">
                  {endpoint.method}
                </span>
                <code className="text-base font-semibold text-[#191713]">
                  {endpoint.path}
                </code>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#514b43]">
                {endpoint.description}
              </p>
              <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-[#6f675d]">
                    Parameters
                  </h2>
                  <dl className="mt-3 grid gap-3 text-sm">
                    {endpoint.params.map(([name, body]) => (
                      <div key={name} className=" bg-amber-50 p-3">
                        <dt className="font-mono font-semibold text-[#191713]">
                          {name}
                        </dt>
                        <dd className="mt-1 leading-6 text-[#514b43]">{body}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-[#6f675d]">
                    Example
                  </h2>
                  <div className="mt-3">
                    <CodeBlock>{endpoint.example}</CodeBlock>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className=" border hairline bg-white/75 p-5 ">
          <h2 className="text-lg font-semibold text-[#191713]">Response shape</h2>
          <p className="mt-2 text-sm leading-6 text-[#514b43]">
            List endpoints return pagination metadata plus an `items` array.
            Semantic search returns `query`, `count`, and `results`.
          </p>
          <div className="mt-4">
            <CodeBlock>{`{
  "page": 1,
  "limit": 10,
  "total": 124,
  "totalPages": 13,
  "items": [
    {
      "paper_id": "2003-...",
      "title": "...",
      "abstract": "...",
      "year": 2003,
      "author_names": ["..."],
      "session_info": { "...": "..." }
    }
  ]
}`}</CodeBlock>
          </div>
        </section>
      </div>
    </main>
  );
}
