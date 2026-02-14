"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePolicyContext } from "@/context/PolicyContext";
import { generatePolicy } from "@/lib/policyGenerator";
import {
  INDUSTRIES,
  COMPANY_SIZES,
  AI_TOOLS,
  DATA_SENSITIVITY_LEVELS,
  USAGE_OPTIONS,
  DATA_UPLOAD_STANCES,
  COMPLIANCE_FRAMEWORKS,
  APPROVAL_AUTHORITIES,
} from "@/lib/types";

interface StepProps {
  onNext: () => void;
  onBack: () => void;
}

const TOTAL_STEPS = 12;

export default function GeneratePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const { formData, setFormData, setGeneratedPolicy } = usePolicyContext();
  const router = useRouter();

  const progress = ((currentStep + 1) / TOTAL_STEPS) * 100;

  const updateField = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: string, item: string) => {
    setFormData((prev) => {
      const arr = prev[field as keyof typeof prev] as string[];
      if (item === "None" && field === "complianceFrameworks") {
        return { ...prev, [field]: arr.includes(item) ? [] : [item] };
      }
      if (field === "complianceFrameworks" && item !== "None") {
        const filtered = arr.filter((i) => i !== "None");
        return {
          ...prev,
          [field]: filtered.includes(item)
            ? filtered.filter((i) => i !== item)
            : [...filtered, item],
        };
      }
      return {
        ...prev,
        [field]: arr.includes(item)
          ? arr.filter((i) => i !== item)
          : [...arr, item],
      };
    });
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  };

  const handleGenerate = () => {
    const policy = generatePolicy(formData);
    setGeneratedPolicy(policy);
    router.push("/policy");
  };

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 0:
        return formData.organizationName.trim().length > 0;
      case 1:
        return formData.industry.length > 0;
      case 2:
        return formData.companySize.length > 0;
      case 3:
        return formData.aiTools.length > 0;
      case 4:
        return formData.dataSensitivity.length > 0;
      case 5:
        return formData.codeGeneration.length > 0;
      case 6:
        return formData.contentCreation.length > 0;
      case 7:
        return formData.dataAnalysis.length > 0;
      case 8:
        return formData.dataUploadStance.length > 0;
      case 9:
        return formData.complianceFrameworks.length > 0;
      case 10:
        return formData.approvalAuthority.length > 0;
      case 11:
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
      default:
        return false;
    }
  };

  const renderStep = () => {
    const common: StepProps = { onNext: handleNext, onBack: handleBack };

    switch (currentStep) {
      case 0:
        return (
          <StepContainer
            title="What&apos;s your organization name?"
            subtitle="This will appear throughout your AI policy document."
            {...common}
          >
            <input
              type="text"
              value={formData.organizationName}
              onChange={(e) => updateField("organizationName", e.target.value)}
              placeholder="e.g., Acme Corporation"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-purple-300/40 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors text-lg"
              autoFocus
              onKeyDown={(e) => e.key === "Enter" && canProceed() && handleNext()}
            />
          </StepContainer>
        );

      case 1:
        return (
          <StepContainer
            title="What industry is your organization in?"
            subtitle="We&apos;ll include industry-specific clauses and requirements."
            {...common}
          >
            <OptionGrid
              options={INDUSTRIES}
              selected={formData.industry}
              onSelect={(v) => updateField("industry", v)}
            />
          </StepContainer>
        );

      case 2:
        return (
          <StepContainer
            title="How large is your organization?"
            subtitle="Company size affects policy complexity and approval workflows."
            {...common}
          >
            <OptionGrid
              options={COMPANY_SIZES}
              selected={formData.companySize}
              onSelect={(v) => updateField("companySize", v)}
            />
          </StepContainer>
        );

      case 3:
        return (
          <StepContainer
            title="Which AI tools do employees currently use?"
            subtitle="Select all that apply. These will be listed as approved tools."
            {...common}
          >
            <CheckboxGrid
              options={AI_TOOLS}
              selected={formData.aiTools}
              onToggle={(v) => toggleArrayItem("aiTools", v)}
            />
          </StepContainer>
        );

      case 4:
        return (
          <StepContainer
            title="What data sensitivity level does your organization handle?"
            subtitle="This drives restriction levels throughout your policy."
            {...common}
          >
            <OptionGrid
              options={DATA_SENSITIVITY_LEVELS}
              selected={formData.dataSensitivity}
              onSelect={(v) => updateField("dataSensitivity", v)}
              descriptions={{
                Public: "Publicly available information with no restrictions",
                Internal:
                  "Internal business information not meant for public disclosure",
                Confidential:
                  "Sensitive business data requiring strict access controls",
                "Highly Regulated":
                  "Data subject to legal/regulatory requirements (PHI, PII, etc.)",
              }}
            />
          </StepContainer>
        );

      case 5:
        return (
          <StepContainer
            title="Do you want to allow AI for code generation?"
            subtitle="AI coding assistants like GitHub Copilot and ChatGPT for code."
            {...common}
          >
            <OptionGrid
              options={USAGE_OPTIONS}
              selected={formData.codeGeneration}
              onSelect={(v) => updateField("codeGeneration", v)}
            />
          </StepContainer>
        );

      case 6:
        return (
          <StepContainer
            title="Do you want to allow AI for content creation?"
            subtitle="Using AI to draft emails, marketing copy, documentation, etc."
            {...common}
          >
            <OptionGrid
              options={USAGE_OPTIONS}
              selected={formData.contentCreation}
              onSelect={(v) => updateField("contentCreation", v)}
            />
          </StepContainer>
        );

      case 7:
        return (
          <StepContainer
            title="Do you want to allow AI for data analysis?"
            subtitle="Using AI to analyze datasets, generate reports, and extract insights."
            {...common}
          >
            <OptionGrid
              options={USAGE_OPTIONS}
              selected={formData.dataAnalysis}
              onSelect={(v) => updateField("dataAnalysis", v)}
            />
          </StepContainer>
        );

      case 8:
        return (
          <StepContainer
            title="What&apos;s your stance on uploading company data to AI tools?"
            subtitle="This determines how strictly data sharing is controlled."
            {...common}
          >
            <OptionGrid
              options={DATA_UPLOAD_STANCES}
              selected={formData.dataUploadStance}
              onSelect={(v) => updateField("dataUploadStance", v)}
            />
          </StepContainer>
        );

      case 9:
        return (
          <StepContainer
            title="Do you need compliance with specific frameworks?"
            subtitle="Select all applicable regulatory frameworks."
            {...common}
          >
            <CheckboxGrid
              options={COMPLIANCE_FRAMEWORKS}
              selected={formData.complianceFrameworks}
              onToggle={(v) => toggleArrayItem("complianceFrameworks", v)}
            />
          </StepContainer>
        );

      case 10:
        return (
          <StepContainer
            title="Who should approve new AI tool usage?"
            subtitle="Define the approval authority for introducing new AI tools."
            {...common}
          >
            <OptionGrid
              options={APPROVAL_AUTHORITIES}
              selected={formData.approvalAuthority}
              onSelect={(v) => updateField("approvalAuthority", v)}
            />
          </StepContainer>
        );

      case 11:
        return (
          <StepContainer
            title="Where should we send your policy?"
            subtitle="Enter your email to receive your customized AI policy."
            {...common}
          >
            <input
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@company.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-purple-300/40 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors text-lg"
              autoFocus
              onKeyDown={(e) =>
                e.key === "Enter" && canProceed() && handleGenerate()
              }
            />
            <p className="text-xs text-purple-300/40 mt-2">
              We&apos;ll only use this to deliver your policy. No spam, ever.
            </p>
          </StepContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Progress bar */}
      <div className="sticky top-16 z-40 bg-brand-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between text-sm text-purple-300/60 mb-2">
            <span>
              Step {currentStep + 1} of {TOTAL_STEPS}
            </span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-accent to-purple-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl animate-fade-in" key={currentStep}>
          {renderStep()}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              className={`flex items-center gap-2 text-purple-300/60 hover:text-white transition-colors ${currentStep === 0 ? "invisible" : ""}`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back
            </button>

            {currentStep < TOTAL_STEPS - 1 ? (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="btn-primary flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none"
              >
                Continue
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
              </button>
            ) : (
              <button
                onClick={handleGenerate}
                disabled={!canProceed()}
                className="btn-primary flex items-center gap-2 !bg-green-600 hover:!bg-green-700 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Generate My Policy
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepContainer({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div>
      <h2
        className="text-2xl sm:text-3xl font-bold text-white mb-2"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <p
        className="text-purple-200/60 mb-8"
        dangerouslySetInnerHTML={{ __html: subtitle }}
      />
      {children}
    </div>
  );
}

function OptionGrid({
  options,
  selected,
  onSelect,
  descriptions,
}: {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
  descriptions?: Record<string, string>;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`text-left p-4 rounded-xl border transition-all duration-200 ${
            selected === option
              ? "border-brand-accent bg-brand-accent/10 text-white"
              : "border-white/10 bg-white/5 text-purple-200/80 hover:border-white/20 hover:bg-white/[0.08]"
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                selected === option
                  ? "border-brand-accent"
                  : "border-white/20"
              }`}
            >
              {selected === option && (
                <div className="w-2.5 h-2.5 rounded-full bg-brand-accent" />
              )}
            </div>
            <div>
              <span className="font-medium">{option}</span>
              {descriptions?.[option] && (
                <p className="text-xs text-purple-300/40 mt-1">
                  {descriptions[option]}
                </p>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

function CheckboxGrid({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onToggle(option)}
          className={`text-left p-4 rounded-xl border transition-all duration-200 ${
            selected.includes(option)
              ? "border-brand-accent bg-brand-accent/10 text-white"
              : "border-white/10 bg-white/5 text-purple-200/80 hover:border-white/20 hover:bg-white/[0.08]"
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                selected.includes(option)
                  ? "border-brand-accent bg-brand-accent"
                  : "border-white/20"
              }`}
            >
              {selected.includes(option) && (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            <span className="font-medium">{option}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
