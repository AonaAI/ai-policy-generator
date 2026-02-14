"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { usePolicyContext } from "@/context/PolicyContext";

export default function PolicyPage() {
  const { generatedPolicy, formData, resetForm } = usePolicyContext();
  const router = useRouter();
  const policyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!generatedPolicy) {
      router.push("/generate");
    }
  }, [generatedPolicy, router]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyHTML = async () => {
    if (policyRef.current) {
      try {
        await navigator.clipboard.writeText(policyRef.current.innerText);
        alert("Policy text copied to clipboard!");
      } catch {
        const textArea = document.createElement("textarea");
        textArea.value = policyRef.current.innerText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        alert("Policy text copied to clipboard!");
      }
    }
  };

  const handleStartOver = () => {
    resetForm();
    router.push("/generate");
  };

  if (!generatedPolicy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-purple-300/60">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Actions bar */}
      <div className="no-print sticky top-16 z-40 bg-brand-dark/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-white">
              Your AI Policy is Ready
            </h1>
            <p className="text-xs text-purple-300/50">
              {formData.organizationName} — {formData.industry}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyHTML}
              className="flex items-center gap-2 text-sm text-purple-200 hover:text-white border border-white/10 rounded-lg px-3 py-2 hover:bg-white/5 transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 text-sm text-purple-200 hover:text-white border border-white/10 rounded-lg px-3 py-2 hover:bg-white/5 transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              Print / PDF
            </button>
            <button
              onClick={handleStartOver}
              className="flex items-center gap-2 text-sm text-purple-200 hover:text-white border border-white/10 rounded-lg px-3 py-2 hover:bg-white/5 transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
              </svg>
              Start Over
            </button>
          </div>
        </div>
      </div>

      {/* Policy document */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div
          ref={policyRef}
          className="bg-white text-gray-900 rounded-2xl shadow-2xl shadow-black/50 p-8 sm:p-12 md:p-16 policy-rendered"
          dangerouslySetInnerHTML={{ __html: generatedPolicy }}
        />

        {/* CTA */}
        <div className="no-print mt-10 glass-card p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-2">
            Need Expert Help?
          </h3>
          <p className="text-purple-200/60 mb-6 max-w-lg mx-auto">
            This generated policy is a great starting point. For enterprise-grade
            AI governance, compliance consulting, and implementation support,
            talk to Aona AI.
          </p>
          <a
            href="https://aona.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Get Expert Help from Aona AI
            <svg
              width="16"
              height="16"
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
        </div>
      </div>

      {/* Print-friendly styles for the policy content */}
      <style jsx global>{`
        .policy-rendered h1 {
          font-size: 1.75rem;
          font-weight: 800;
          color: #1a0533;
          margin-bottom: 0.25rem;
        }
        .policy-rendered h2 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #6412a6;
          margin-bottom: 1rem;
        }
        .policy-rendered h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: #1a0533;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #f0e6ff;
        }
        .policy-rendered h4 {
          font-size: 1rem;
          font-weight: 600;
          color: #2d1054;
          margin-top: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .policy-rendered p {
          margin-bottom: 0.75rem;
          line-height: 1.7;
          color: #374151;
        }
        .policy-rendered ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .policy-rendered ul li {
          margin-bottom: 0.5rem;
          line-height: 1.6;
          color: #374151;
        }
        .policy-rendered table {
          width: 100%;
          border-collapse: collapse;
          margin: 1rem 0;
          border-radius: 0.5rem;
          overflow: hidden;
        }
        .policy-rendered th {
          background-color: #1a0533;
          color: white;
          padding: 0.75rem 1rem;
          text-align: left;
          font-weight: 600;
        }
        .policy-rendered td {
          padding: 0.75rem 1rem;
          border-bottom: 1px solid #e5e7eb;
        }
        .policy-rendered tr:nth-child(even) td {
          background-color: #f9f5ff;
        }
        .policy-rendered .policy-header {
          text-align: center;
          padding-bottom: 1.5rem;
          margin-bottom: 1.5rem;
          border-bottom: 3px solid #6412a6;
        }
        .policy-rendered .policy-meta {
          color: #6b7280;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }
        .policy-rendered .policy-footer {
          margin-top: 2.5rem;
          padding-top: 1.5rem;
          border-top: 2px solid #f0e6ff;
        }
        .policy-rendered .policy-disclaimer {
          font-size: 0.8rem;
          color: #9ca3af;
          font-style: italic;
          margin-top: 1rem;
        }
        .policy-rendered .policy-disclaimer a {
          color: #6412a6;
          text-decoration: underline;
        }
        .policy-rendered strong {
          color: #111827;
        }
        .policy-rendered a {
          color: #6412a6;
        }

        @media print {
          .policy-rendered h1 {
            font-size: 1.5rem;
          }
          .policy-rendered {
            box-shadow: none !important;
            border-radius: 0 !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
