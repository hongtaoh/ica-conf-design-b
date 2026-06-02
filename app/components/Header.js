import Link from "next/link";
import { Search } from "lucide-react";

const links = [
  ["Papers", "/papers"],
  ["Authors", "/authors"],
  ["Sessions", "/sessions"],
  ["About", "/about"],
  ["API", "/api-docs"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b hairline bg-[#f6f1e7]/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link href="/" className="group flex items-baseline gap-3">
          <span className="display-serif text-2xl font-semibold leading-none text-[#191713]">
            ICAConfPubs
          </span>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-[#6f675d] sm:inline">
            2003-2018 archive
          </span>
        </Link>

        <nav className="order-3 flex w-full items-center gap-5 overflow-x-auto border-t hairline pt-3 text-sm text-[#5f584f] md:order-2 md:w-auto md:border-t-0 md:pt-0">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap transition hover:text-[#245463]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="order-2 inline-flex items-center gap-2 rounded-full border hairline bg-[#fbf8f0] px-4 py-2 text-sm font-medium text-[#191713] transition hover:border-[#245463] hover:text-[#245463] md:order-3"
        >
          <Search size={15} />
          Search
        </Link>
      </div>
    </header>
  );
}
