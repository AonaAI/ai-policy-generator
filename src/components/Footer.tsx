import Link from "next/link";

export default function Footer() {
  return (
    <footer className="no-print bg-brand-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-accent flex items-center justify-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">
                AI Policy Generator
              </span>
            </div>
            <p className="text-sm text-purple-300/70 max-w-xs">
              Generate customized AI Acceptable Use Policies for your
              organization in minutes.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-sm text-purple-300/70 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/generate"
                className="text-sm text-purple-300/70 hover:text-white transition-colors"
              >
                Generate Policy
              </Link>
              <Link
                href="/about"
                className="text-sm text-purple-300/70 hover:text-white transition-colors"
              >
                About
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Powered By
            </h3>
            <a
              href="https://aona.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-accent hover:text-purple-400 transition-colors font-semibold"
            >
              Aona AI
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
            <p className="text-sm text-purple-300/70 mt-2">
              AI governance and compliance solutions for enterprises.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-purple-300/50">
            &copy; {new Date().getFullYear()} AI Policy Generator. Powered by{" "}
            <a
              href="https://aona.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-accent hover:underline"
            >
              Aona AI
            </a>
            .
          </p>
          <p className="text-xs text-purple-300/50">
            This tool generates policy templates. Always review with legal
            counsel.
          </p>
        </div>
      </div>
    </footer>
  );
}
