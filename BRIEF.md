# AIpolicyGenerator.com — Project Brief

## What
A free, interactive AI Policy Generator that helps organizations create customized AI Acceptable Use Policies. Enter your org details, answer questions → get a professional, downloadable policy document. Drives SEO traffic and captures leads for [Aona AI](https://aona.ai).

## Tech Stack
- **Next.js 14** (App Router, static export)
- **Tailwind CSS** + **TypeScript**
- **Firebase Hosting** (static export, `output: "export"`, `distDir: "out"`)

## Brand
- **Powered by Aona AI** — prominent but not overwhelming
- Brand colors: Dark purple `#11021d` / `#1a0533` / `#2d1054`, accent purple `#6412A6`
- Font: Manrope (Google Fonts)
- Professional, enterprise-grade look

## Pages & Features

### 1. Landing Page (`/`)
- Hero: "Generate Your AI Acceptable Use Policy in Minutes"
- Explain why every org needs an AI policy (stats, risks)
- CTA: "Start Building Your Policy" → leads to the questionnaire
- Social proof: "Used by 500+ organizations" (aspirational)
- Footer with Aona AI branding

### 2. Questionnaire (`/generate` — multi-step form)
- **10-15 questions** in a smooth multi-step flow with progress bar:
  1. Organization name
  2. Industry (Financial, Healthcare, Tech, Government, Education, Manufacturing, Legal, Other)
  3. Company size (1-50, 51-200, 201-1000, 1001-5000, 5000+)
  4. Which AI tools do employees currently use? (checkboxes: ChatGPT, Copilot, Gemini, Claude, Midjourney, Custom/Internal, Other)
  5. What data sensitivity level does your org handle? (Public, Internal, Confidential, Highly Regulated)
  6. Do you want to allow AI for code generation? (Yes/With restrictions/No)
  7. Do you want to allow AI for content creation? (Yes/With restrictions/No)
  8. Do you want to allow AI for data analysis? (Yes/With restrictions/No)
  9. What's your stance on uploading company data to AI tools? (Prohibited/Allowed with approval/Allowed for non-sensitive)
  10. Do you need compliance with specific frameworks? (checkboxes: GDPR, HIPAA, SOC 2, ISO 27001, EU AI Act, NIST AI RMF, None)
  11. Who should approve new AI tool usage? (IT, Manager, CISO, No approval needed)
  12. Email address (for the policy delivery + lead capture)

### 3. Results/Preview Page (`/policy`)
- Shows a beautifully formatted policy document preview
- Sections generated based on answers:
  - Purpose & Scope
  - Approved AI Tools
  - Prohibited Uses
  - Data Handling Requirements
  - Approval Process
  - Training Requirements
  - Monitoring & Compliance
  - Incident Reporting
  - Review & Updates
- "Download as PDF" button (email-gated)
- "Get Expert Help from Aona AI" CTA
- Edit/regenerate option

### 4. About Page (`/about`)
- Why AI policies matter
- How the generator works
- Link to Aona AI

## Policy Generation Logic
Build comprehensive policy templates in `src/lib/policyGenerator.ts`:
- Use the answers to customize each section
- Industry-specific clauses (healthcare → HIPAA language, finance → data protection)
- Data sensitivity drives restriction levels
- Compliance frameworks add specific requirements
- Output as structured HTML that can be rendered and converted to PDF

## SEO
- Meta title: "Free AI Policy Generator — Create Your AI Acceptable Use Policy"
- Meta description: "Generate a customized AI Acceptable Use Policy for your organization in minutes. Free tool by Aona AI."
- Target keywords: "AI policy template", "AI acceptable use policy", "AI governance policy generator"
- Open Graph + Schema.org markup

## Firebase
- `firebase.json` with hosting config pointing to `out/`
- `.firebaserc` with project `aona-ai-policy-generator`
