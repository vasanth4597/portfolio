export type VerificationStatus = 'verified' | 'partially_verified' | 'unverified';

export type CertificationCategory =
  | 'AI & Generative AI'
  | 'Cloud & Cybersecurity'
  | 'Data Analytics'
  | 'Software Development'
  | 'Professional Development';

export interface CertificationRecord {
  id: string;
  index: string;
  title: string;
  issuer: string;
  platform: string;
  category: CertificationCategory;
  recipient: string;
  issueDate: string;
  expiryDate: string | null;
  credentialId: string | null;
  userVerificationCode?: string;
  credentialUrl: string | null;
  certificateFile: string | null;
  previewImage: string;
  previewKind: 'document' | 'badge';
  verificationStatus: VerificationStatus;
  verifiedSource: string;
  summary: string;
  completedItemsLabel: string;
  completedItems: string[];
  skills: string[];
  featuredTop?: boolean;
}

export const CERTIFICATION_CATEGORIES: Array<'All' | CertificationCategory> = [
  'All',
  'AI & Generative AI',
  'Cloud & Cybersecurity',
  'Data Analytics',
  'Software Development',
  'Professional Development',
];

/**
 * Nine verified formal certifications — zero placeholders.
 * Sources:
 * - Uploaded original certificates (NVIDIA, Yuva AI for All / NIELIT, Mastercard, HP LIFE)
 * - Official Credly badge page (Google Cloud)
 * - Official Forage completion PDFs (Tata, Vista Equity Partners, Deloitte, Wells Fargo)
 */
export const CERTIFICATIONS: CertificationRecord[] = [
  {
    id: 'nvidia-ai-for-all',
    index: '01',
    title: 'AI for All: From Basics to GenAI Practice',
    issuer: 'NVIDIA',
    platform: 'Certificate of Completion',
    category: 'AI & Generative AI',
    recipient: 'Vasantharaj S',
    issueDate: 'December 28, 2026',
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
    certificateFile: '/certificates/nvidia-ai-for-all.png',
    previewImage: '/certificates/nvidia-ai-for-all.png',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Original NVIDIA Certificate (owner uploaded)',
    summary:
      'Certificate of Completion awarded to Vasantharaj S by NVIDIA (signed by Heidi Castagna, VP, Global Education Services and Field Enablement) for completing AI for All: From Basics to GenAI Practice.',
    completedItemsLabel: 'Verified Certificate Details',
    completedItems: [
      'Course: AI for All: From Basics to GenAI Practice',
      'Signatory: Heidi Castagna, VP, Global Education Services and Field Enablement',
      'Issue Date: Dec 28, 2026',
    ],
    skills: ['Artificial Intelligence', 'Generative AI'],
    featuredTop: true,
  },
  {
    id: 'google-cloud-cybersecurity',
    index: '02',
    title: 'Google Cloud Cybersecurity Certificate',
    issuer: 'Google Cloud',
    platform: 'Credly',
    category: 'Cloud & Cybersecurity',
    recipient: 'Vasantharaj S',
    issueDate: 'June 26, 2026',
    expiryDate: null,
    credentialId: '4d98cd5c-104b-419e-8393-d0fe2710e63b',
    credentialUrl:
      'https://www.credly.com/badges/4d98cd5c-104b-419e-8393-d0fe2710e63b',
    certificateFile: null,
    previewImage: '/certificates/google-cloud-cybersecurity-badge.png',
    previewKind: 'badge',
    verificationStatus: 'verified',
    verifiedSource: 'Official Credly badge page',
    summary:
      'Foundational five-course certificate program covering cloud security principles, risk management, threat detection, incident response, and preparing for cloud security analyst roles (ACE recommended for 9 college credits).',
    completedItemsLabel: 'Verified Earning Criteria',
    completedItems: [
      'Introduction to Security Principles in Cloud Computing',
      'Strategies for Cloud Security Risk Management',
      'Cloud Security Risks: Identify and Protect Against Threats',
      'Detect, Respond, and Recover from Cloud Cybersecurity Attacks',
      'Put It All Together: Prepare for a Cloud Security Analyst Job',
    ],
    skills: [
      'Cloud Security',
      'Network Security',
      'Identity And Access Management (IAM)',
      'Threat Detection',
      'Cyber Threat Intelligence',
      'Data Protection',
      'Disaster Recovery',
      'Compliance Lifecycle',
    ],
    featuredTop: true,
  },
  {
    id: 'yuva-ai-for-all',
    index: '03',
    title: 'Yuva AI for All — Certificate for Skill Competency',
    issuer: 'NIELIT · NCVET · Skill India',
    platform: 'NSQF Level 2',
    category: 'AI & Generative AI',
    recipient: 'Vasantharaj S',
    issueDate: 'December 11, 2026',
    expiryDate: null,
    credentialId: '2026121173706599-113151',
    credentialUrl: null,
    certificateFile: '/certificates/yuva-ai-for-all.jpg',
    previewImage: '/certificates/yuva-ai-for-all.jpg',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Original NIELIT / NCVET Certificate (owner uploaded)',
    summary:
      'Digitally generated Certificate for Skill Competency issued by the National Institute of Electronics and Information Technology (NIELIT), recognised by NCVET under Skill India, signed by Dr Alok Tripathi (Director, Scheme & Skill).',
    completedItemsLabel: 'Verified Certificate Details',
    completedItems: [
      'Qualification: Yuva AI for All (NSQF Level 2)',
      'Assessment: Embedded Assessment (Online)',
      'Duration: 4 Hours 30 Minutes · 0.15 Credits Earned',
      'Place & Date of Issue: New Delhi · 11/12/2026',
    ],
    skills: ['AI Literacy', 'Generative AI', 'NSQF Level 2'],
    featuredTop: true,
  },
  {
    id: 'mastercard-cybersecurity',
    index: '04',
    title: 'Cybersecurity Job Simulation',
    issuer: 'Mastercard',
    platform: 'Forage',
    category: 'Cloud & Cybersecurity',
    recipient: 'Vasanth Raj',
    issueDate: 'December 18, 2026',
    expiryDate: null,
    credentialId: '6b24ab9970af8b131eaa1c4a',
    userVerificationCode: '6a3a4f1704912554641a41f2',
    credentialUrl: null,
    certificateFile: '/certificates/mastercard-cybersecurity.png',
    previewImage: '/certificates/mastercard-cybersecurity.png',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Original Mastercard / Forage Certificate (owner uploaded)',
    summary:
      'Completed practical job simulation tasks issued by Forage in partnership with Mastercard (signed by Tom Brunskill, Co-Founder of Forage) focused on phishing simulation design and result interpretation.',
    completedItemsLabel: 'Completed Practical Tasks (from certificate)',
    completedItems: [
      'Design a phishing email simulation',
      'Interpret phishing simulation results',
    ],
    skills: ['Cybersecurity', 'Phishing Simulation', 'Security Awareness'],
    featuredTop: true,
  },
  {
    id: 'hp-life-professional-networking',
    index: '05',
    title: 'Professional Networking for Career Growth',
    issuer: 'HP LIFE',
    platform: 'HP Foundation',
    category: 'Professional Development',
    recipient: 'Vasanth Raj',
    issueDate: 'December 17, 2025',
    expiryDate: null,
    credentialId: 'b22c28b0-117c-4520-8e98-8a7274fb9e0d',
    credentialUrl: null,
    certificateFile: '/certificates/hp-life-professional-networking.png',
    previewImage: '/certificates/hp-life-professional-networking.png',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Original HP LIFE / HP Foundation Certificate (owner uploaded)',
    summary:
      'HP LIFE online course completed with HP Foundation (signed by Stephanie Bormann, Deputy Director, HP Foundation), covering practical networking strategies, personal branding, and digital networking tools.',
    completedItemsLabel: 'Verified Certificate Details',
    completedItems: [
      'Practical networking strategies for career growth',
      'Role of personal branding in professional outreach',
      'Using digital tools to grow a professional network',
    ],
    skills: ['Professional Networking', 'Personal Branding', 'Digital Tools'],
    featuredTop: true,
  },
  {
    id: 'tata-genai-data-analytics',
    index: '06',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata',
    platform: 'Forage',
    category: 'AI & Generative AI',
    recipient: 'Vasanth Raj',
    issueDate: 'June 23, 2026',
    expiryDate: null,
    credentialId: 'mmygMCgD8GX82abQf',
    userVerificationCode: '6a3a4f1704912554641a41f2',
    credentialUrl:
      'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6a3a4f1704912554641a41f2_1782214573381_completion_certificate.pdf',
    certificateFile: '/certificates/tata-genai-data-analytics.pdf',
    previewImage: '/certificates/tata-genai-data-analytics.png',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Official Forage completion PDF',
    summary:
      'Completed practical job simulation tasks issued by Forage in partnership with Tata covering exploratory analytics, AI-assisted delinquency prediction, executive storytelling, and AI-driven collections strategy.',
    completedItemsLabel: 'Completed Practical Tasks (from certificate)',
    completedItems: [
      'Exploratory data analysis and risk profiling',
      'Predicting delinquency with AI',
      'Business report and data storytelling for collections strategy',
      'Implementing an AI-driven collections strategy',
    ],
    skills: [
      'Exploratory Data Analysis',
      'Risk Profiling',
      'AI Prediction',
      'Data Storytelling',
    ],
  },
  {
    id: 'vista-ai-in-action',
    index: '07',
    title: 'AI in Action Job Simulation',
    issuer: 'Vista Equity Partners',
    platform: 'Forage',
    category: 'AI & Generative AI',
    recipient: 'Vasanth Raj',
    issueDate: 'June 25, 2026',
    expiryDate: null,
    credentialId: 'zLwRBDn3rR2qAg532',
    userVerificationCode: '6a3a4f1704912554641a41f2',
    credentialUrl:
      'https://www.theforage.com/completion-certificates/BotenCEjm3LFxtq9A/EregFenDKXDDeTGR2_BotenCEjm3LFxtq9A_6a3a4f1704912554641a41f2_1782380353316_completion_certificate.pdf',
    certificateFile: '/certificates/vista-ai-in-action.pdf',
    previewImage: '/certificates/vista-ai-in-action.png',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Official Forage completion PDF',
    summary:
      'Completed practical job simulation tasks issued by Forage in partnership with Vista Equity Partners focused on prompt engineering, contextual framing, and workflow automation.',
    completedItemsLabel: 'Completed Practical Tasks (from certificate)',
    completedItems: [
      'Build Fluency in Prompt & Contextual Engineering',
      'Apply Prompt Skills to Automate a Professional Workflow',
    ],
    skills: ['Prompt Engineering', 'Contextual Engineering', 'Workflow Automation'],
  },
  {
    id: 'deloitte-data-analytics',
    index: '08',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    platform: 'Forage',
    category: 'Data Analytics',
    recipient: 'Vasanth Raj',
    issueDate: 'June 25, 2026',
    expiryDate: null,
    credentialId: 'a8E9iZrHrKoDLujZy',
    userVerificationCode: '6a3a4f1704912554641a41f2',
    credentialUrl:
      'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a3a4f1704912554641a41f2_1782379335863_completion_certificate.pdf',
    certificateFile: '/certificates/deloitte-data-analytics.pdf',
    previewImage: '/certificates/deloitte-data-analytics.png',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Official Forage completion PDF',
    summary:
      'Completed practical job simulation tasks issued by Forage (signed by Deloitte Chief Human Resources Officer Tina McCreery) in data analysis and forensic technology.',
    completedItemsLabel: 'Completed Practical Tasks (from certificate)',
    completedItems: ['Data analysis', 'Forensic technology'],
    skills: ['Data Analysis', 'Forensic Technology'],
  },
  {
    id: 'wells-fargo-software-engineering',
    index: '09',
    title: 'Software Engineering Job Simulation',
    issuer: 'Wells Fargo',
    platform: 'Forage',
    category: 'Software Development',
    recipient: 'Vasanth Raj',
    issueDate: 'June 24, 2026',
    expiryDate: null,
    credentialId: 'hqy4vd8dfvPBZg4eh',
    userVerificationCode: '6a3a4f1704912554641a41f2',
    credentialUrl:
      'https://www.theforage.com/completion-certificates/nkmk7gJitYs4TBvoA/9Wvq4L2WCFQDyyPp3_nkmk7gJitYs4TBvoA_6a3a4f1704912554641a41f2_1782271349351_completion_certificate.pdf',
    certificateFile: '/certificates/wells-fargo-software-engineering.pdf',
    previewImage: '/certificates/wells-fargo-software-engineering.png',
    previewKind: 'document',
    verificationStatus: 'verified',
    verifiedSource: 'Official Forage completion PDF',
    summary:
      'Completed practical job simulation tasks issued by Forage in partnership with Wells Fargo focused on designing and implementing a relational data model.',
    completedItemsLabel: 'Completed Practical Tasks (from certificate)',
    completedItems: ['Creating a data model', 'Implement a data model'],
    skills: ['Data Modeling', 'Software Engineering'],
  },
];

/**
 * Verified coding milestone kept separate from formal certifications.
 * Verified directly via public GeeksforGeeks profile API (handle: vasanthqd3q).
 */
export const VERIFIED_CODING_MILESTONE = {
  platform: 'GeeksforGeeks',
  handle: '@vasanthqd3q',
  longestPotdStreak: 61,
  potdSubmissions: 63,
  problemsSolved: 97,
  profileUrl: 'https://www.geeksforgeeks.org/profile/vasanthqd3q',
};
