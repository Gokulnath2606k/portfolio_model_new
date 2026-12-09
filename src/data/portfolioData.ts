export type WorkshopId = 'outsystems' | 'web-sql' | 'ai-rag' | 'data-bi';

export interface WorkshopProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  repoLabel?: string;
  previewType:
    | 'helpdesk-sla'
    | 'odc-studio'
    | 'hostelguard'
    | 'leave-tracker'
    | 'rag-pipeline'
    | 'rest-integration'
    | 'analytics-suite'
    | 'etl-sql';
  year: string;
  roleContext: string;
}

export interface WorkshopData {
  id: WorkshopId;
  doorTitle: string;
  shortName: string;
  doorPlaque: string;
  tagline: string;
  summary: string;
  color: string;
  colorDark: string;
  glowColor: string;
  iconKey: 'layers' | 'code' | 'sparkles' | 'chart';
  skillGroups: {
    label: string;
    items: string[];
  }[];
  projects: WorkshopProject[];
}

export interface TimelineEntry {
  id: string;
  year: string;
  period: string;
  category: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  details: string[];
  skills: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  workshopId?: WorkshopId;
  items: string[];
}

export const PROFILE = {
  fullName: 'Gokulnath K',
  shortName: 'Gokul',
  initials: 'GK',
  kicker: 'OutSystems Developer · AI & Data Science',
  location: 'Chennai, Tamil Nadu',
  phone: '+91 7010299710',
  email: 'k.gokulnath26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gokulnath-k-b591462a1',
  github: 'https://github.com/Gokulnath2606k',
  resumePdf: '/assets/aistudio/Gokul_Outsystems_24e279df.pdf',
  portraitImage: '/assets/aistudio/WhatsApp_Image_2026-08-23_at_8.08.28_AM_5c89fbac.jpeg',
  bio: 'Entry-level OutSystems developer with hands-on experience building Reactive Web Apps on OutSystems 11 (O11), working knowledge of OutSystems Developer Cloud (ODC) and RAG workflows, plus a solid foundation in HTML, CSS, JavaScript, SQL, and REST APIs.',
  rotatingBuilds: [
    'OutSystems apps',
    'RAG & AI workflows',
    'SQL & Power BI dashboards',
    'Reactive web portals',
  ],
  education: {
    degree: 'Bachelor of Technology in Artificial Intelligence and Data Science',
    institution: 'Gnanamani College of Technology',
    location: 'Namakkal, Tamil Nadu',
    period: '2022 – 2026',
  },
} as const;

export const WORKSHOPS: WorkshopData[] = [
  {
    id: 'outsystems',
    doorTitle: 'OutSystems O11 & ODC',
    shortName: 'OutSystems',
    doorPlaque: 'OutSystems',
    tagline: 'Enterprise low-code apps built with Service Studio, Entities, Aggregates, and ODC.',
    summary:
      'Turning complex business requirements into scalable, maintainable low-code applications across OutSystems 11 Reactive Web and OutSystems Developer Cloud.',
    color: '#2563EB',
    colorDark: '#1D4ED8',
    glowColor: 'rgba(59, 130, 246, 0.35)',
    iconKey: 'layers',
    skillGroups: [
      {
        label: 'OutSystems O11 Core',
        items: [
          'Service Studio',
          'Reactive Web Apps',
          'Data Modeling (Entities)',
          'Aggregates',
          'Client & Server Actions',
          'Screen Logic',
        ],
      },
      {
        label: 'Architecture & Extensibility',
        items: [
          'Roles & Permissions',
          'Forge Components',
          'Debugging',
          'Integration Studio',
        ],
      },
      {
        label: 'OutSystems Developer Cloud (ODC)',
        items: [
          'ODC Fundamentals',
          'ODC Studio',
          'Cloud-Native Low-Code Concepts',
        ],
      },
    ],
    projects: [
      {
        id: 'smart-it-helpdesk',
        title: 'Smart IT Helpdesk SLA Tracker',
        subtitle: 'Role-based enterprise ticketing & SLA monitoring in OutSystems 11',
        description:
          'Developed a full role-based IT Helpdesk application using OutSystems 11 Reactive Web. Features end-to-end ticket lifecycle management, live interactive dashboards, and automated SLA compliance tracking tailored separately for Employees, Support Agents, and Administrators.',
        highlights: [
          'Structured relational Entities and optimized Aggregates for multi-priority ticket queues and SLA countdowns.',
          'Implemented granular Roles & Permissions separating Employee submission views, Agent resolution queues, and Admin oversight.',
          'Built modular Client & Server Actions for status transitions, priority escalation, and dashboard KPI summaries.',
        ],
        stack: [
          'OutSystems 11',
          'Service Studio',
          'Reactive Web Apps',
          'Entities & Aggregates',
          'Roles & Permissions',
          'Client/Server Actions',
        ],
        repoUrl: 'https://github.com/Gokulnath2606k/Smart-IT-Helpdesk-/tree/main',
        repoLabel: 'View on GitHub',
        previewType: 'helpdesk-sla',
        year: '2026',
        roleContext: 'Featured OutSystems 11 Build',
      },
      {
        id: 'odc-architecture-lab',
        title: 'ODC Cloud-Native & Forge Patterns',
        subtitle: 'Transitioning Service Studio fundamentals to OutSystems Developer Cloud',
        description:
          'Hands-on exploration of cloud-native low-code architecture using ODC Studio alongside O11 Integration Studio and Forge Components—focusing on clean data modeling, screen logic reuse, debugging flows, and Agile SDLC delivery.',
        highlights: [
          'Designed decoupled domain data models with reusable screen blocks and clean Client/Server action boundaries.',
          'Integrated Forge components and external REST services while practicing structured Service Studio debugging.',
          'Applied ODC Fundamentals and cloud-native low-code concepts for container-ready application scalability.',
        ],
        stack: [
          'ODC Fundamentals',
          'ODC Studio',
          'Cloud-Native Low-Code',
          'Forge Components',
          'Integration Studio',
          'Debugging',
        ],
        previewType: 'odc-studio',
        year: '2026',
        roleContext: 'Platform Engineering Track',
      },
    ],
  },
  {
    id: 'web-sql',
    doorTitle: 'Web & Databases',
    shortName: 'Web & SQL',
    doorPlaque: 'Web & SQL',
    tagline: 'Responsive front-end portals paired with structured relational SQL workflows.',
    summary:
      'Building clean, accessible web applications with HTML, CSS, JavaScript, and relational SQL—from hostel outpass approval systems to front-end leave trackers.',
    color: '#6366F1',
    colorDark: '#4F46E5',
    glowColor: 'rgba(99, 102, 241, 0.35)',
    iconKey: 'code',
    skillGroups: [
      {
        label: 'Front-End Foundations',
        items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive Layouts', 'Form Validation'],
      },
      {
        label: 'Database & SQL',
        items: ['SQL Joins', 'Common Table Expressions (CTEs)', 'Window Functions', 'Relational Modeling'],
      },
      {
        label: 'Engineering Practices',
        items: ['SDLC', 'Agile Basics', 'Git & GitHub Version Control'],
      },
    ],
    projects: [
      {
        id: 'hostelguard',
        title: 'HostelGuard — Smart Hostel Outpass System',
        subtitle: 'Dual-portal student outpass workflow with automated parent verification',
        description:
          'Built a comprehensive hostel outpass management web application featuring a dedicated Student Portal for submitting requests and a Warden Dashboard displaying real-time approval statistics and monthly trends.',
        highlights: [
          'Engineered real-time status tracking, a multi-criteria filterable request table, and one-click report export.',
          'Structured the approval workflow around automated parent verification before final warden sign-off.',
          'Surfaced live approval metrics and monthly trend visualizations so wardens can spot peak leave windows quickly.',
        ],
        stack: [
          'HTML / CSS / JavaScript',
          'Student & Warden Portals',
          'Automated Verification Flow',
          'Filterable Table & Export',
          'Git & GitHub',
        ],
        repoUrl: 'https://github.com/Gokulnath2606k/voice-pass-guard',
        repoLabel: 'View on GitHub',
        previewType: 'hostelguard',
        year: '2026',
        roleContext: 'Full Workflow Web Application',
      },
      {
        id: 'leave-request-tracker',
        title: 'Employee Leave Request Form & Tracker',
        subtitle: 'Front-end internship build at Nuture Tech, Erode',
        description:
          'Developed a clean, interactive leave request form and submission tracker during my Web Development Internship at Nuture Tech, translating business leave rules into intuitive browser interfaces.',
        highlights: [
          'Built structured date validation, leave type categorization, and instant request status rows using vanilla JavaScript.',
          'Focused on responsive CSS layout discipline and clear user feedback without heavy third-party frameworks.',
          'Delivered iterative front-end tasks within Agile sprint check-ins and Git version control workflows.',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SDLC', 'Agile Basics', 'Version Control'],
        previewType: 'leave-tracker',
        year: '2025',
        roleContext: 'Web Development Intern · Nuture Tech',
      },
    ],
  },
  {
    id: 'ai-rag',
    doorTitle: 'AI & Integration',
    shortName: 'AI & RAG',
    doorPlaque: 'AI & RAG',
    tagline: 'Retrieval-Augmented Generation concepts, LLM workflows, and REST API pipelines.',
    summary:
      'Bridging AI & Data Science coursework with practical application engineering through RAG architectures, LLM-assisted workflows, JSON payload contracts, and REST API consumption.',
    color: '#469B89',
    colorDark: '#357E6F',
    glowColor: 'rgba(70, 155, 137, 0.35)',
    iconKey: 'sparkles',
    skillGroups: [
      {
        label: 'AI & LLM Workflows',
        items: [
          'Retrieval-Augmented Generation (RAG) Concepts',
          'LLM-based Application Workflows',
          'Prompt & Context Grounding',
          'B.Tech AI & Data Science Core',
        ],
      },
      {
        label: 'API & Data Integration',
        items: [
          'REST API Consumption',
          'JSON Schema & Parsing',
          'Python Requests Library',
          'Service Integration Patterns',
        ],
      },
    ],
    projects: [
      {
        id: 'rag-llm-workflows',
        title: 'RAG & LLM Application Workflows',
        subtitle: 'Grounding large language model responses with structured domain knowledge',
        description:
          'Designed end-to-end Retrieval-Augmented Generation conceptual flows combining document chunking, relevance retrieval, and structured context injection to reduce hallucinations in enterprise Q&A and helpdesk workflows.',
        highlights: [
          'Mapped retrieval pipelines connecting domain knowledge bases to LLM inference endpoints via clean JSON contracts.',
          'Explored low-code + AI integration patterns—consuming LLM responses inside reactive front-end and OutSystems screens.',
          'Applied foundational AI and Data Science coursework from Gnanamani College of Technology to real workflow automation.',
        ],
        stack: [
          'RAG Concepts',
          'LLM Workflows',
          'JSON',
          'REST API Consumption',
          'Python Requests',
        ],
        previewType: 'rag-pipeline',
        year: '2026',
        roleContext: 'AI & Integration Focus',
      },
      {
        id: 'rest-api-pipelines',
        title: 'REST API & Python Requests Integration Suite',
        subtitle: 'Consuming live API datasets into structured JSON and analytics workflows',
        description:
          'Built repeatable API ingestion scripts using Python Requests to pull, validate, normalize, and store nested JSON responses from external endpoints for both web applications and downstream analytics.',
        highlights: [
          'Handled authentication headers, pagination, error retries, and JSON-to-tabular transformation cleanly.',
          'Connected API-based datasets directly into SQL tables and Power BI reporting models during Labmentix training.',
          'Practiced OutSystems REST API consumption patterns for seamless low-code service integration.',
        ],
        stack: [
          'REST API Consumption',
          'JSON',
          'Python Requests Library',
          'API Datasets',
          'Integration Studio',
        ],
        previewType: 'rest-integration',
        year: '2026',
        roleContext: 'Backend & API Integration',
      },
    ],
  },
  {
    id: 'data-bi',
    doorTitle: 'Data & Analytics',
    shortName: 'Data & BI',
    doorPlaque: 'Data & BI',
    tagline: '8+ end-to-end analytics projects across retail, aviation, healthcare, and e-commerce.',
    summary:
      'Transforming raw multi-domain datasets into decision-ready insights using SQL (Joins, CTEs, Window Functions), Python (Pandas), EDA, ETL pipelines, Power BI, and Advanced Excel.',
    color: '#EA6A3D',
    colorDark: '#D35428',
    glowColor: 'rgba(234, 106, 61, 0.35)',
    iconKey: 'chart',
    skillGroups: [
      {
        label: 'Analytics & Engineering',
        items: ['SQL (Joins, CTEs, Window Functions)', 'Python (Pandas)', 'EDA (Exploratory Data Analysis)', 'ETL Pipelines'],
      },
      {
        label: 'Business Intelligence',
        items: ['Power BI Dashboards', 'Advanced Excel', 'KPI Modeling', 'API-based Datasets'],
      },
      {
        label: 'Industry Domains Covered',
        items: ['Retail', 'Aviation', 'Healthcare', 'E-Commerce', 'API Datasets'],
      },
    ],
    projects: [
      {
        id: 'labmentix-analytics-suite',
        title: '8+ End-to-End Industry Analytics Projects',
        subtitle: 'Data Analyst Trainee program at Labmentix, Bangalore',
        description:
          'Completed an intensive project-based Data Analytics Training Program delivering 8+ complete analytics solutions spanning retail sales, aviation operations, healthcare metrics, e-commerce funnels, and live API datasets.',
        highlights: [
          'Performed thorough EDA and ETL cleaning in Python (Pandas) before loading curated schemas for BI reporting.',
          'Built executive Power BI dashboards tracking revenue trends, operational efficiency, and cohort retention.',
          'Complemented visual BI storytelling with Advanced Excel modeling and pivot diagnostics.',
        ],
        stack: [
          'Python (Pandas)',
          'Power BI',
          'SQL',
          'EDA & ETL',
          'Advanced Excel',
          '8+ Domain Projects',
        ],
        repoUrl: 'https://github.com/Gokulnath2606k',
        repoLabel: 'Explore GitHub Repos',
        previewType: 'analytics-suite',
        year: '2026',
        roleContext: 'Labmentix · Feb 2026 – Jul 2026',
      },
      {
        id: 'sql-window-pipelines',
        title: 'Advanced SQL Analytical Querying',
        subtitle: 'Multi-table Joins, CTEs, and Window Functions for business KPIs',
        description:
          'Authored modular SQL analytical scripts leveraging layered Common Table Expressions (CTEs), complex Joins, and Window Functions (RANK, rolling averages, MoM deltas) to power clean dashboard datasets.',
        highlights: [
          'Structured readable CTE layers separating raw cleansing, business rule aggregation, and final ranking metrics.',
          'Applied Window Functions for running totals, period-over-period comparisons, and top-N segmentation.',
          'Validated output consistency between SQL query results, Pandas DataFrames, and Power BI visuals.',
        ],
        stack: ['SQL Joins', 'CTEs', 'Window Functions', 'Data Modeling', 'KPI Validation'],
        previewType: 'etl-sql',
        year: '2026',
        roleContext: 'Data Engineering Practice',
      },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'labmentix-2026',
    year: '2026',
    period: 'Feb 2026 – Jul 2026',
    category: 'Work Experience',
    title: 'Data Analyst Trainee',
    organization: 'Labmentix',
    location: 'Bangalore',
    summary:
      'Completed a project-based Data Analytics Training Program covering SQL, Python, Power BI, EDA, ETL, and dashboard development.',
    details: [
      'Built 8+ end-to-end analytics projects across retail, aviation, healthcare, e-commerce, and API-based datasets.',
      'Combined SQL (Joins, CTEs, Window Functions), Python (Pandas), and Power BI to turn raw tables into executive dashboards.',
    ],
    skills: ['SQL', 'Python (Pandas)', 'Power BI', 'EDA', 'ETL', 'Advanced Excel'],
  },
  {
    id: 'outsystems-projects-2026',
    year: '2026',
    period: '2025 – 2026',
    category: 'Key Builds',
    title: 'OutSystems 11, ODC & Smart Campus Apps',
    organization: 'Independent Engineering Builds',
    location: 'Chennai, Tamil Nadu',
    summary:
      'Shipped Smart IT Helpdesk SLA Tracker on OutSystems 11 Reactive Web and HostelGuard Smart Hostel Outpass Management System.',
    details: [
      'Mastered OutSystems O11 Service Studio, Entities, Aggregates, Client/Server Actions, Roles & Permissions, Forge Components, Debugging, and Integration Studio.',
      'Expanded into OutSystems Developer Cloud (ODC) concepts alongside Retrieval-Augmented Generation (RAG) and LLM workflow integration.',
    ],
    skills: ['OutSystems O11', 'ODC Studio', 'Reactive Web', 'RAG & LLMs', 'REST APIs'],
  },
  {
    id: 'nuture-tech-2025',
    year: '2025',
    period: 'Jul 2025 – Aug 2025',
    category: 'Work Experience',
    title: 'Web Development Intern',
    organization: 'Nuture Tech',
    location: 'Erode',
    summary:
      'Worked on front-end web development tasks using HTML, CSS, and JavaScript in a collaborative delivery environment.',
    details: [
      'Developed a leave request form and status tracker as a front-end practice project using HTML, CSS, and JavaScript.',
      'Strengthened foundational SDLC, Agile basics, and Git/GitHub version control habits.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'SDLC', 'Agile', 'Git & GitHub'],
  },
  {
    id: 'btech-2022',
    year: '2022',
    period: '2022 – 2026',
    category: 'Education',
    title: 'B.Tech in Artificial Intelligence & Data Science',
    organization: 'Gnanamani College of Technology',
    location: 'Namakkal, Tamil Nadu',
    summary:
      'Four-year undergraduate engineering degree focused on artificial intelligence, data science, software design, and relational systems.',
    details: [
      'Built strong engineering fundamentals across Python programming, database systems, AI workflows, and web technologies.',
      'Applied classroom theory directly into low-code enterprise applications, campus workflow tools, and multi-domain analytics.',
    ],
    skills: ['AI & Data Science', 'Python', 'SQL', 'Web Technologies', 'Problem Solving'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'o11',
    title: 'OutSystems O11',
    workshopId: 'outsystems',
    items: [
      'Service Studio',
      'Reactive Web Apps',
      'Data Modeling (Entities)',
      'Aggregates',
      'Client & Server Actions',
      'Screen Logic',
      'Roles & Permissions',
      'Forge Components',
      'Debugging',
      'Integration Studio',
    ],
  },
  {
    id: 'odc',
    title: 'OutSystems Developer Cloud (ODC)',
    workshopId: 'outsystems',
    items: ['ODC Fundamentals', 'ODC Studio', 'Cloud-Native Low-Code Concepts'],
  },
  {
    id: 'ai',
    title: 'AI & Integration',
    workshopId: 'ai-rag',
    items: [
      'Retrieval-Augmented Generation (RAG) Concepts',
      'LLM-based Application Workflows',
      'REST API Consumption',
      'JSON',
      'Python Requests Library',
    ],
  },
  {
    id: 'web-db',
    title: 'Web & Database',
    workshopId: 'web-sql',
    items: ['HTML', 'CSS', 'JavaScript', 'SQL (Joins, CTEs, Window Functions)'],
  },
  {
    id: 'practices',
    title: 'Engineering Practices',
    workshopId: 'web-sql',
    items: ['SDLC', 'Agile Basics', 'Version Control (Git, GitHub)'],
  },
  {
    id: 'additional',
    title: 'Analytics & BI',
    workshopId: 'data-bi',
    items: ['Python (Pandas)', 'Power BI', 'Advanced Excel', 'EDA & ETL', 'Dashboard Development'],
  },
];
