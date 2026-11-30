import { AudioLines, ChartNoAxesCombined, ClipboardCheck, Globe2, HeartPulse, Headset, Laptop, UsersRound } from "lucide-react";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vmh-group-tawny.vercel.app";
export const description = "VMH Group helps organisations understand their markets through audience recruitment, qualitative and quantitative fieldwork, and research analytics.";

export const services = [
  {
    slug: "qualitative-research", name: "Qualitative Research", icon: AudioLines,
    summary: "Understand what drives the choices behind the numbers.",
    intro: "Hear how people describe their needs, trade-offs and experiences in their own words. Use that context to refine a product, rethink messaging or decide what to test at scale.",
    methods: ["Moderated focus groups and in-depth interviews", "Concept and message testing", "Consumer behaviour and brand perception studies"],
  },
  {
    slug: "panel-research", name: "Panel Research", icon: UsersRound,
    summary: "Reach the people whose answers matter to your study.",
    intro: "Build a sample around the people your decision depends on, from broad consumer audiences to specialist B2B groups. Set screening criteria and quotas before recruitment begins.",
    methods: ["Consumer and B2B audience profiling", "Multi-market recruitment and quota management", "Respondent and response quality checks"],
  },
  {
    slug: "online-research", name: "Online Research", icon: Globe2,
    summary: "Run digital studies across audiences, languages and markets.",
    intro: "Take an online study from questionnaire to usable data. We plan survey logic, language versions and reporting around the decisions the study needs to support.",
    methods: ["Questionnaire design and survey programming", "Multilingual survey hosting and fieldwork", "Progress reporting and data handoff"],
  },
  {
    slug: "cati-market-research", name: "CATI Market Research", icon: Headset,
    summary: "Collect structured responses through interviewer-led phone surveys.",
    intro: "Computer-assisted telephone interviewing gives respondents an interviewer to explain the questions and record answers consistently. It is particularly useful when an online sample would miss part of your target audience.",
    methods: ["Structured telephone interviewing", "Interviewer training and fieldwork supervision", "Multilingual calling and quality review"],
  },
  {
    slug: "cawi-market-research", name: "CAWI Market Research", icon: Laptop,
    summary: "Collect comparable survey data at scale through the web.",
    intro: "Computer-assisted web interviewing lets participants answer at a time and on a device that works for them. Build in survey routing and data checks so the answers can be compared across groups.",
    methods: ["Responsive survey design and routing", "Secure data capture and quota tracking", "Multi-market deployment and response validation"],
  },
  {
    slug: "healthcare-research-services", name: "Healthcare Research", icon: HeartPulse,
    summary: "Learn from patients, healthcare professionals and industry stakeholders.",
    intro: "Explore patient experiences, professional perspectives and market trends with research designed for healthcare audiences. Establish eligibility, consent and confidentiality requirements before fieldwork.",
    methods: ["Patient experience and satisfaction research", "Healthcare professional interviews and surveys", "Pharmaceutical and medical device market studies"],
  },
  {
    slug: "mystery-audit-services", name: "Mystery Audits", icon: ClipboardCheck,
    summary: "See what customers experience across locations and channels.",
    intro: "Observe service as customers encounter it. Use a consistent scenario and scorecard to compare performance across sites and identify which changes would make the biggest difference.",
    methods: ["Retail and service mystery shopping", "Customer journey and service standards evaluation", "Location benchmarking and improvement reports"],
  },
  {
    slug: "analytical-services", name: "Analytical Services", icon: ChartNoAxesCombined,
    summary: "Turn fieldwork data into findings your team can use.",
    intro: "Connect the data back to the business question. Compare audiences, surface the patterns that matter and explain where the evidence supports a firm decision.",
    methods: ["Data cleaning, tabulation and cross-analysis", "Segmentation and trend interpretation", "Visual reporting and decision-focused summaries"],
  },
];

export const researchProcess = [
  { name: "Frame the decision", text: "Agree what the team needs to decide, which audience can answer it and what evidence will be useful." },
  { name: "Design the study", text: "Choose the method, build the instrument and agree screening, quotas and quality checks." },
  { name: "Run the fieldwork", text: "Recruit participants, monitor progress and validate responses while the study is live." },
  { name: "Explain the findings", text: "Connect the results to the original decision and document any limitations that affect interpretation." },
];

export const industries = [
  { name: "Consumer & retail", text: "Explore buying behaviour, test concepts and measure what customers experience across stores and channels." },
  { name: "Business-to-business", text: "Interview decision-makers, map buying criteria and find out where sales journeys become difficult." },
  { name: "Healthcare & life sciences", text: "Study patient experiences and professional perspectives with study-specific screening and confidentiality." },
  { name: "Technology & digital services", text: "Understand adoption barriers, compare alternatives and test how people respond to new digital products." },
];

export const articles = [
  { slug: "sample-quality-is-a-strategic-decision", name: "Sample quality is a strategic decision", category: "Audience & sampling", text: "A clear definition of who belongs in a study is the first step toward useful results.", paragraphs: ["Start with the decision and work backwards to the people who can inform it. Define eligibility in terms that can be observed or verified, such as a recent purchase or direct responsibility for a budget.", "Review the mix of participants during recruitment. If a subgroup is underrepresented, decide whether to extend fieldwork or report a narrower result. Document the choice so readers can judge how far the findings apply."] },
  { slug: "the-value-of-qualitative-depth", name: "When qualitative depth changes the answer", category: "Qualitative research", text: "Interviews can reveal the reasons behind a pattern before a survey measures its prevalence.", paragraphs: ["Ask for a recent example instead of relying on abstract preferences. A walkthrough of an actual decision exposes context, competing priorities and the language people use.", "Look for contrasts across participants and follow up on exceptions. Use the findings to shape concepts or survey questions, then measure how widespread the patterns are if the decision requires it."] },
  { slug: "designing-surveys-people-finish", name: "Designing surveys people finish", category: "Study design", text: "A short pilot helps uncover friction while there is still time to fix it.", paragraphs: ["Define what each question will be used for. Write one idea per question and keep answer choices distinct. Preview on a phone as well as a desktop.", "Pilot routing, completion time and open-ended questions before expanding fieldwork. Review early drop-off alongside response quality so improvements address the experience as well as the numbers."] },
  { slug: "cati-and-the-audiences-panels-miss", name: "CATI and the audiences panels miss", category: "Fieldwork", text: "Telephone interviewing can help when the people you need are difficult to reach online.", paragraphs: ["Choose CATI when an interviewer can improve reach, clarify participation or help a respondent complete a structured questionnaire. Agree the contact approach and fieldwork window before launch.", "Train interviewers on neutral probing and consistent recording. When combining telephone and web interviews, account for differences in how questions are heard or read when interpreting the results."] },
];
