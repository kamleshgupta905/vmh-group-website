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
  "VMH Groups Market Research provides market research, audience panels, telephone and online surveys, healthcare studies, mystery audits and data analysis.";

export const services = [
  {
    slug: "qualitative-research",
    name: "Qualitative Research",
    icon: AudioLines,
    summary: "Understand customer motivations, perceptions and unmet needs.",
    intro:
      "Qualitative studies explore how people think and why they make decisions. VMH Groups Market Research uses interviews, moderated discussions and observation to support concept development, brand strategy and customer experience research.",
    methods: [
      "Focus groups and individual depth interviews",
      "Ethnographic observation and diary studies",
      "Concept, messaging and brand perception research",
    ],
  },
  {
    slug: "panel-research",
    name: "Panel Research",
    icon: UsersRound,
    summary: "Recruit profiled audiences for surveys and tracking studies.",
    intro:
      "Panel research brings together respondents selected against the study criteria. Use consumer, B2B or specialist panels for product feedback, audience segmentation and repeated measurement across markets.",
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
      "Online research combines questionnaire development, digital survey hosting and fieldwork management. Define the sample, test the survey logic and monitor responses before cleaning and analysing the collected data.",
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
      "Healthcare research covers patient experiences, healthcare professional perspectives and pharmaceutical or medical device markets. Studies are designed around relevant participant criteria, consent and confidential handling of research information.",
    methods: [
      "Patient experience and satisfaction studies",
      "Healthcare professional interviews and surveys",
      "Pharmaceutical and medical device market research",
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
    text: "Interview decision-makers, map buying criteria and find out where sales journeys become difficult.",
  },
  {
    name: "Healthcare & life sciences",
    text: "Study patient experiences and professional perspectives with study-specific screening and confidentiality.",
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
