import {
  AudioLines,
  ChartNoAxesCombined,
  ClipboardCheck,
  Globe2,
  HeartPulse,
  Headset,
  Laptop,
  UsersRound,
} from "lucide-react";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vmhgroupsmr.com";
export const description =
  "VMH Groups Market Research provides global participant recruitment, primary data collection and AI-enabled research support across B2B, B2C and healthcare audiences.";

export const services = [
  {
    slug: "qualitative-research",
    name: "Qualitative Research",
    icon: AudioLines,
    summary: "Understand customer motivations, perceptions and unmet needs.",
    intro:
      "We recruit respondents for in-depth interviews, focus groups, video interviews and audio responses. Our qualitative recruitment supports conventional and AI-assisted research workflows, with screening matched to each study’s audience and eligibility criteria.",
    methods: [
      "Respondent recruitment for focus groups and IDIs",
      "Participants for recorded video and audio research",
      "Recruitment for AI-assisted qualitative studies",
    ],
  },
  {
    slug: "panel-research",
    name: "Panel Research",
    icon: UsersRound,
    summary: "Recruit profiled audiences for surveys and tracking studies.",
    intro:
      "We connect research organisations and businesses with consumers, healthcare professionals and B2B decision-makers. Recruitment covers C-suite executives, business owners, senior management, department heads, procurement professionals and industry specialists, based on the brief.",
    methods: [
      "Audience profiling, screening and quota design",
      "Cross-sectional and longitudinal panel surveys",
      "Response validation, weighting and cross-tabulation",
    ],
  },
  {
    slug: "online-research",
    name: "Online Research",
    icon: Globe2,
    summary: "Design and run online studies across markets and languages.",
    intro:
      "We recruit participants for online surveys, interactive studies, video interviews and audio-response research. Study requirements guide audience sourcing, screening and primary data collection across B2B, B2C and healthcare audiences.",
    methods: [
      "Survey programming and multilingual questionnaire design",
      "Digital fieldwork and response monitoring",
      "Data validation and research reporting",
    ],
  },
  {
    slug: "cati-market-research",
    name: "CATI Market Research",
    icon: Headset,
    summary: "Reach respondents through structured telephone interviews.",
    intro:
      "Computer-assisted telephone interviewing combines a programmed questionnaire with trained interviewers. It supports direct respondent engagement, consistent recording and supervised collection for studies requiring a telephone approach.",
    methods: [
      "Telephone questionnaire programming and interviewer briefings",
      "Multilingual interviews with fieldwork supervision",
      "Quality review, data processing and reporting",
    ],
  },
  {
    slug: "cawi-market-research",
    name: "CAWI Market Research",
    icon: Laptop,
    summary: "Collect structured responses using web-based questionnaires.",
    intro:
      "Computer-assisted web interviewing lets respondents complete a programmed survey online. Routing, quotas and automated checks help manage collection across audiences and markets, followed by validation and analysis.",
    methods: [
      "Web questionnaire programming and survey routing",
      "Sample quotas and automated data collection",
      "Response checks and analysis-ready datasets",
    ],
  },
  {
    slug: "healthcare-research-services",
    name: "Healthcare Research",
    icon: HeartPulse,
    summary: "Understand patients, practitioners and healthcare markets.",
    intro:
      "We recruit doctors, specialists, nurses, pharmacists, allied healthcare professionals and other medical decision-makers for research. Screening and validation reflect professional roles, study-specific eligibility and the audience expertise required.",
    methods: [
      "Recruitment of doctors, specialists, nurses and pharmacists",
      "Access to allied healthcare professionals and medical decision-makers",
      "Study-specific screening and professional audience verification",
    ],
  },
  {
    slug: "mystery-audit-services",
    name: "Mystery Audits",
    icon: ClipboardCheck,
    summary: "Evaluate service standards through real customer experiences.",
    intro:
      "Mystery audits use planned customer scenarios and consistent assessment criteria to examine service delivery. Compare locations or channels and identify opportunities to improve customer experience and operational performance.",
    methods: [
      "Retail mystery shopping and service quality audits",
      "Customer experience and compliance assessment",
      "Performance comparisons and improvement reporting",
    ],
  },
  {
    slug: "analytical-services",
    name: "Analytical Services",
    icon: ChartNoAxesCombined,
    summary: "Translate research data into practical business intelligence.",
    intro:
      "Analytical services turn collected data into findings that explain market patterns and business performance. Data preparation, statistical comparisons and segmentation support reports that connect the evidence to the research objectives.",
    methods: [
      "Data cleaning, validation and cross-tabulation",
      "Statistical analysis, segmentation and trend assessment",
      "Executive reporting and interpretation of findings",
    ],
  },
];

export const researchProcess = [
  {
    name: "Frame the decision",
    text: "Agree what the team needs to decide, which audience can answer it and what evidence will be useful.",
  },
  {
    name: "Design the study",
    text: "Choose the method, build the instrument and agree screening, quotas and quality checks.",
  },
  {
    name: "Run the fieldwork",
    text: "Recruit participants, monitor progress and validate responses while the study is live.",
  },
  {
    name: "Explain the findings",
    text: "Connect the results to the original decision and document any limitations that affect interpretation.",
  },
];

export const industries = [
  {
    name: "Consumer & retail",
    text: "Explore buying behaviour, test concepts and measure what customers experience across stores and channels.",
  },
  {
    name: "Business-to-business",
    text: "Recruit C-suite executives, business owners, senior managers, department heads, procurement professionals and industry-specific experts.",
  },
  {
    name: "Healthcare & life sciences",
    text: "Recruit doctors, specialists, nurses, pharmacists, allied healthcare professionals and medical decision-makers, with study-specific screening.",
  },
  {
    name: "Technology & digital services",
    text: "Understand adoption barriers, compare alternatives and test how people respond to new digital products.",
  },
];

export const articles = [
  {
    slug: "sample-quality-is-a-strategic-decision",
    name: "Research panels for tracking and feedback",
    category: "Panel Research",
    text: "Profiled panels support repeated surveys, product feedback and audience segmentation.",
    paragraphs: [
      "Panel studies recruit participants against defined audience criteria. Consumer, professional or specialist panels can support a single survey or repeated research waves. Demographic quotas and screening help match the sample to the intended audience.",
      "Tracking work requires attention to participant fatigue, sample refresh and consistent measurement. Response checks, duplicate prevention and appropriate weighting support analysis. Deliverables can include cleaned data, cross-tabulations, trend reports and methodology notes.",
    ],
  },
  {
    slug: "the-value-of-qualitative-depth",
    name: "Understanding behaviour through qualitative research",
    category: "Qualitative Research",
    text: "Interviews, group discussions and observation explore motivations and unmet needs.",
    paragraphs: [
      "Qualitative research supports product discovery, brand positioning and customer experience studies. Focus groups explore shared perspectives, while individual interviews provide room to examine personal experiences and sensitive subjects.",
      "Observation and diary studies can show how behaviour develops in everyday settings. Recruitment follows the study criteria, with moderation and consent considered during planning. The analysis brings together recurring themes, customer journeys and implications for the business question.",
    ],
  },
  {
    slug: "designing-surveys-people-finish",
    name: "Planning online research across markets",
    category: "Online Research",
    text: "Questionnaire design, digital fieldwork and validation connect an online study from planning to reporting.",
    paragraphs: [
      "An online study begins with research objectives, audience criteria and questionnaire design. Survey programming translates the questionnaire into a usable digital instrument, including routing and language versions appropriate to the target markets.",
      "Testing before fieldwork helps identify problems with wording, logic and completion. During collection, response patterns and quotas need monitoring. Data cleaning and analysis then turn survey responses into findings for the original business objective.",
    ],
  },
  {
    slug: "cati-and-the-audiences-panels-miss",
    name: "How telephone research supports data collection",
    category: "CATI Research",
    text: "Trained interviewers use programmed questionnaires to collect structured survey responses.",
    paragraphs: [
      "Computer-assisted telephone interviewing combines interviewer-led conversations with survey software. A consistent questionnaire and interviewer briefing support structured collection while allowing participants to ask for clarification.",
      "Fieldwork planning covers the audience, languages, calling arrangements and supervision. Monitoring and review help identify incomplete or inconsistent responses. The final dataset is processed and analysed against the research objectives.",
    ],
  },
];

export const recruitmentCapabilities = [
  {
    id: "healthcare-professionals",
    title: "Healthcare Professionals",
    text: "Recruitment of doctors, specialists, nurses, pharmacists, allied healthcare professionals and other medical decision-makers.",
    details: [
      "Professional audiences matched to the study brief",
      "Screening against relevant roles and eligibility",
    ],
  },
  {
    id: "b2b-decision-makers",
    title: "B2B Decision-Makers",
    text: "Access to C-suite executives, business owners, senior management, department heads, procurement professionals and industry-specific experts.",
    details: [
      "Recruitment by professional role and responsibilities",
      "Industry experience aligned with the research objective",
    ],
  },
  {
    id: "ai-enabled-research",
    title: "AI-Enabled Research Support",
    text: "Participant recruitment for AI-moderated interviews, conversational research, interactive studies and AI-assisted qualitative research.",
    details: [
      "Real-world participants for AI-driven human behaviour studies",
      "Recruitment support for your chosen research workflow",
    ],
  },
  {
    id: "recorded-research",
    title: "Recorded Quantitative & Qualitative Research",
    text: "Respondent recruitment for online surveys, video interviews, audio responses, in-depth interviews, focus groups and other research formats.",
    details: [
      "Participants sourced around the selected research format",
      "Primary data collection support across audiences and markets",
    ],
  },
  {
    id: "audience-verification",
    title: "Specialist Audience Verification",
    text: "Screening and validation based on professional roles, industry experience, job responsibilities and study-specific eligibility criteria.",
    details: [
      "Audience suitability reviewed against the agreed criteria",
      "Specialist recruitment aligned with project requirements",
    ],
  },
];
export const globalCoverage =
  "We support studies across North America, Europe, APAC, the Middle East and LATAM through our panel resources and established international partner network.";
