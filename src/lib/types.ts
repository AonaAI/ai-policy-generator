export interface PolicyFormData {
  organizationName: string;
  industry: string;
  companySize: string;
  aiTools: string[];
  dataSensitivity: string;
  codeGeneration: string;
  contentCreation: string;
  dataAnalysis: string;
  dataUploadStance: string;
  complianceFrameworks: string[];
  approvalAuthority: string;
  email: string;
}

export const INITIAL_FORM_DATA: PolicyFormData = {
  organizationName: "",
  industry: "",
  companySize: "",
  aiTools: [],
  dataSensitivity: "",
  codeGeneration: "",
  contentCreation: "",
  dataAnalysis: "",
  dataUploadStance: "",
  complianceFrameworks: [],
  approvalAuthority: "",
  email: "",
};

export const INDUSTRIES = [
  "Financial Services",
  "Healthcare",
  "Technology",
  "Government",
  "Education",
  "Manufacturing",
  "Legal",
  "Other",
];

export const COMPANY_SIZES = [
  "1-50 employees",
  "51-200 employees",
  "201-1,000 employees",
  "1,001-5,000 employees",
  "5,000+ employees",
];

export const AI_TOOLS = [
  "ChatGPT",
  "GitHub Copilot",
  "Google Gemini",
  "Claude",
  "Midjourney",
  "Custom/Internal AI",
  "Other",
];

export const DATA_SENSITIVITY_LEVELS = [
  "Public",
  "Internal",
  "Confidential",
  "Highly Regulated",
];

export const USAGE_OPTIONS = ["Yes", "With restrictions", "No"];

export const DATA_UPLOAD_STANCES = [
  "Prohibited",
  "Allowed with approval",
  "Allowed for non-sensitive data",
];

export const COMPLIANCE_FRAMEWORKS = [
  "GDPR",
  "HIPAA",
  "SOC 2",
  "ISO 27001",
  "EU AI Act",
  "NIST AI RMF",
  "None",
];

export const APPROVAL_AUTHORITIES = [
  "IT Department",
  "Direct Manager",
  "CISO / Security Team",
  "No approval needed",
];
