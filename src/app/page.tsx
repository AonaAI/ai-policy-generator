import Link from "next/link";

const features = [
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Tailored to Your Industry",
    description:
      "Industry-specific clauses for healthcare, finance, government, and more. Your policy speaks your language.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Compliance-Ready",
    description:
      "Built-in support for GDPR, HIPAA, SOC 2, ISO 27001, EU AI Act, and NIST AI RMF frameworks.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Ready in Minutes",
    description:
      "Answer a few questions and get a comprehensive, professional-grade AI policy document instantly.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: "Comprehensive Coverage",
    description:
      "Covers data handling, approved tools, training requirements, incident reporting, and more.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "For Any Organization Size",
    description:
      "From startups to enterprises, generate policies that scale with your team and complexity.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
    title: "100% Free",
    description:
      "No hidden costs, no paywalls. Generate unlimited AI policies for your organization at no charge.",
  },
];

const stats = [
  { value: "500+", label: "Organizations served" },
  { value: "12", label: "Industry templates" },
  { value: "6", label: "Compliance frameworks" },
  { value: "< 5 min", label: "Time to generate" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-accent/10 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-accent/20 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-purple-200">
                Free AI Policy Generator
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-gradient">
                Generate Your AI Acceptable Use Policy
              </span>
              <br />
              <span className="text-white">in Minutes</span>
            </h1>

            <p className="text-lg sm:text-xl text-purple-200/80 max-w-2xl mx-auto mb-10">
              Every organization using AI needs a clear policy. Answer a few
              questions and get a professional, customized AI policy document —
              tailored to your industry, size, and compliance needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/generate"
                className="btn-primary text-lg !py-4 !px-10 inline-flex items-center justify-center gap-2"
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
              <Link
                href="/about"
                className="btn-secondary text-lg !py-4 !px-10 inline-flex items-center justify-center"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-purple-300/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why you need an AI policy */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Your Organization Needs an AI Policy
            </h2>
            <p className="text-purple-200/70 max-w-2xl mx-auto">
              AI adoption is accelerating — but without clear guidelines, you
              risk data breaches, compliance violations, and reputational damage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                stat: "78%",
                text: "of organizations have employees using AI tools without formal policies in place",
              },
              {
                stat: "65%",
                text: "of data breaches involving AI stem from employees sharing sensitive data with external tools",
              },
              {
                stat: "$4.5M",
                text: "is the average cost of a data breach, with AI-related incidents growing 30% year over year",
              },
            ].map((item) => (
              <div key={item.stat} className="glass-card p-8 text-center">
                <div className="text-4xl font-extrabold text-brand-accent mb-3">
                  {item.stat}
                </div>
                <p className="text-purple-200/70 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-brand-mid/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need in an AI Policy
            </h2>
            <p className="text-purple-200/70 max-w-2xl mx-auto">
              Our generator creates comprehensive, professional-grade policies
              covering all critical aspects of AI governance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glass-card p-6 hover:bg-white/[0.08] transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-purple-200/60">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-purple-200/70 max-w-2xl mx-auto">
              Three simple steps to a professional AI policy for your
              organization.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Answer Questions",
                description:
                  "Tell us about your organization, industry, AI tool usage, and compliance requirements.",
              },
              {
                step: "02",
                title: "Generate Policy",
                description:
                  "Our engine creates a comprehensive, customized AI policy based on your specific needs.",
              },
              {
                step: "03",
                title: "Download & Implement",
                description:
                  "Review your policy, download it, and implement it across your organization.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-extrabold text-brand-accent/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-purple-200/60">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-transparent" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Secure Your AI Usage?
              </h2>
              <p className="text-purple-200/70 max-w-xl mx-auto mb-8">
                Join 500+ organizations that have already created their AI
                policies. It&apos;s free, fast, and built for your industry.
              </p>
              <Link
                href="/generate"
                className="btn-primary text-lg !py-4 !px-10 inline-flex items-center gap-2"
              >
                Generate Your Policy Now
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
        </div>
      </section>
    </div>
  );
}
