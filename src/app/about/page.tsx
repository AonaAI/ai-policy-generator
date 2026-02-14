import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — AI Policy Generator",
  description:
    "Learn why every organization needs an AI policy and how our free generator works.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          About AI Policy Generator
        </h1>
        <p className="text-purple-200/70 text-lg">
          A free tool by{" "}
          <a
            href="https://aona.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-accent hover:underline font-semibold"
          >
            Aona AI
          </a>{" "}
          to help organizations create comprehensive AI governance policies.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">
            Why AI Policies Matter
          </h2>
          <div className="glass-card p-8 space-y-4">
            <p className="text-purple-200/80 leading-relaxed">
              Artificial Intelligence is transforming how organizations operate.
              From content creation to data analysis, code generation to customer
              service — AI tools are being adopted faster than policies can keep
              up.
            </p>
            <p className="text-purple-200/80 leading-relaxed">
              Without a clear AI Acceptable Use Policy, organizations face
              significant risks:
            </p>
            <ul className="space-y-3 text-purple-200/70">
              <li className="flex gap-3">
                <span className="text-brand-accent font-bold">1.</span>
                <span>
                  <strong className="text-white">Data Breaches:</strong>{" "}
                  Employees may inadvertently share sensitive data with external
                  AI tools, exposing confidential information, trade secrets, or
                  customer data.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-accent font-bold">2.</span>
                <span>
                  <strong className="text-white">Compliance Violations:</strong>{" "}
                  Unregulated AI usage can violate GDPR, HIPAA, SOC 2, and other
                  regulatory frameworks, resulting in fines and legal liability.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-accent font-bold">3.</span>
                <span>
                  <strong className="text-white">Reputational Risk:</strong>{" "}
                  AI-generated misinformation, biased outputs, or intellectual
                  property violations can damage your brand and erode trust.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-accent font-bold">4.</span>
                <span>
                  <strong className="text-white">Shadow AI:</strong> Without
                  official guidance, employees adopt AI tools on their own,
                  creating ungoverned &quot;shadow AI&quot; usage across the
                  organization.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-accent font-bold">5.</span>
                <span>
                  <strong className="text-white">Legal Liability:</strong>{" "}
                  Organizations without AI policies may face increased liability
                  for AI-related incidents and intellectual property disputes.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">
            How the Generator Works
          </h2>
          <div className="glass-card p-8 space-y-4">
            <p className="text-purple-200/80 leading-relaxed">
              Our AI Policy Generator creates customized policy documents based
              on your specific organizational needs. Here&apos;s the process:
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mt-6">
              {[
                {
                  step: "1",
                  title: "Organization Profile",
                  text: "You provide basic information about your organization — name, industry, and size — so the policy reflects your context.",
                },
                {
                  step: "2",
                  title: "AI Usage Assessment",
                  text: "You tell us which AI tools your team uses and how you want to govern code generation, content creation, and data analysis.",
                },
                {
                  step: "3",
                  title: "Risk & Compliance",
                  text: "You select your data sensitivity level, data upload stance, and applicable compliance frameworks (GDPR, HIPAA, etc.).",
                },
                {
                  step: "4",
                  title: "Policy Generation",
                  text: "Our engine combines your answers with industry best practices and regulatory requirements to produce a comprehensive, professional policy.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-accent/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-brand-accent font-bold">
                      {item.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-purple-200/60">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">
            What&apos;s Included in Your Policy
          </h2>
          <div className="glass-card p-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Purpose & Scope",
                "Approved AI Tools",
                "Permitted & Restricted Uses",
                "Data Handling Requirements",
                "Approval Process",
                "Training Requirements",
                "Monitoring & Compliance",
                "Regulatory Compliance",
                "Industry-Specific Clauses",
                "Incident Reporting",
                "Policy Review & Updates",
                "Enforcement & Penalties",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6412A6"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-purple-200/70">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">
            Powered by Aona AI
          </h2>
          <div className="glass-card p-8">
            <p className="text-purple-200/80 leading-relaxed mb-4">
              This free policy generator is built and maintained by{" "}
              <a
                href="https://aona.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-accent hover:underline font-semibold"
              >
                Aona AI
              </a>
              , a company dedicated to helping organizations navigate AI
              governance and compliance.
            </p>
            <p className="text-purple-200/80 leading-relaxed mb-6">
              While this tool provides a solid foundation, enterprise
              organizations often need deeper support — custom policy
              development, compliance audits, employee training programs, and
              ongoing AI governance consulting.
            </p>
            <a
              href="https://aona.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Learn More About Aona AI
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
        </section>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">
          Ready to Create Your Policy?
        </h2>
        <p className="text-purple-200/60 mb-8">
          It takes less than 5 minutes and it&apos;s completely free.
        </p>
        <Link
          href="/generate"
          className="btn-primary text-lg !py-4 !px-10 inline-flex items-center gap-2"
        >
          Start Building Your Policy
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
