import type { Product, Service, Course, Event, Post, Pair } from './site';

/* ─── products ─────────────────────────────────────────────────────────────── */

export const products: Product[] = [
  {
    slug: 'jana',
    name: 'Jana',
    fa: 'AI-powered business intelligence',
    tagline: 'From organizational data to dependable decisions — Persian questions, verifiable queries, dashboards, and KPI monitoring',
    summary: 'Jana is ISDS Sharif\'s AI-powered business intelligence platform that turns scattered organizational data into a Semantic Model, Persian questions over data, verifiable structured queries (SQL), dashboards, and KPI monitoring through to action; Cloud Native and deployable in the organizational environment.',
    icon: 'chart-column-increasing',
    tags: ['Business Intelligence', 'Persian data questions', 'KPI monitoring', 'Cloud Native'],
    shots: [
      ['/images/products/jana/jana-dashboard.webp', 'Jana analytical dashboard with key sales cards, trend chart, and indicators', 'Analytical dashboard with KPIs and sales trend chart'],
      ['/images/products/jana/jana-home.webp', 'Jana Persian data question page and monitoring alerts', 'Simple-language questions and KPI monitoring alerts'],
      ['/images/products/jana/jana-kpis.webp', 'Jana KPI repository with definitions, targets, and status', 'Define and monitor KPIs with targets and status'],
      ['/images/products/jana/jana-datasets.webp', 'Data source list and connections in Jana', 'Connect data sources; from files and databases to Model Context Protocol (MCP)'],
    ],
    mark: '/images/products/jana/jana-wordmark.svg',
    features: [
      ['Natural language questions from data', 'Users ask questions in plain language; answers are delivered as explanations, tables, charts, and verifiable structured queries (SQL).'],
      ['Answers grounded in structured queries (SQL)', 'Numbers come from read-only queries executed on the analytics engine, not guesses from the language model (LLM); the query text is shown for verification.'],
      ['Dashboards and visual exploration', 'Build and edit dashboards with AI assistance, a widget library, Visual Explorer, and Spreadsheet for fast analysis.'],
      ['KPI repository and target monitoring', 'Define, set targets for, and monitor key performance indicators (KPI); detect deviations, alerting rules, and an executive command center view.'],
      ['From insight to action', 'Root Cause Analysis, insights, management reports, and an action center for tracking decisions in one unified chain.'],
      ['Semantic model and data governance', 'Semantic Model, Glossary, and organizational Context, data preparation, and Row/Column Security to establish a single definition of metrics.'],
      ['Data team tools', 'SQL Studio, Schema Explorer, Model Context Protocol (MCP) connections, Agents, and Analysts for building and extending specialized analyses.'],
      ['Connection to organizational data sources', 'Ingest all file types and connect to organizational databases; with Model Context Protocol (MCP) and an on-premises data agent for controlled access to data.'],
    ],
    specs: [
      ['User interface', 'Persian by default and right-to-left (RTL); supports English questions and UI'],
      ['Data sources', '10 file and database types; Model Context Protocol (MCP) and on-premises data agent'],
      ['Security', 'Token authentication (JWT), organizational roles, read-only connections, credential encryption, and SELECT-only query validation'],
      ['Deployment', 'Cloud Native and deployable on-premises; configurable LLM layer with a local model option'],
      ['Single sign-on (SSO) status', 'Single sign-on (SSO/OIDC/SAML) is not implemented in the current version'],
    ],
    steps: [
      ['Connect and profile data sources', 'Connect files, databases, Model Context Protocol (MCP), or an on-premises data agent, and understand data structure and quality.'],
      ['Semantic modeling and KPI definition', 'Build the organizational Glossary, Context, and Semantic Model, and define KPIs with unified definitions and targets.'],
      ['Questions, dashboarding, and KPI monitoring', 'Reach structured query (SQL)-grounded answers with Persian questions, build dashboards, and monitor KPI deviations.'],
      ['Deployment, governance, and operational improvement', 'Deploy Cloud Native in the organizational environment, define access, track Audit, and operationalize reports and actions.'],
    ],
    faq: [
      ['What is Jana and which organizations is it suitable for?', 'Jana is an AI-powered business intelligence platform from ISDS Sharif for organizations seeking to move from scattered data to Persian questions, dashboards, KPI monitoring, and action; especially mid-sized and large organizations with multiple data sources and on-premises deployment needs.'],
      ['How is Jana different from traditional BI?', 'Jana combines natural language questions, verifiable structured queries (SQL), AI-assisted dashboard building, and KPI monitoring through to action in one chain, while keeping SQL Studio, Visual Explorer, and Semantic Model for the technical team.'],
      ['Is on-premises deployment supported?', 'Yes; Jana is Cloud Native and deployable in the organizational environment; the LLM layer is configurable and a local model option is supported. Confirm full air-gap status and specific security requirements in the technical session.'],
      ['How are data security and access managed?', 'Token authentication (JWT), organizational roles, read-only connections, credential encryption, SELECT-only query validation, row and column access policies, and an Audit Log report are available; single sign-on (SSO/OIDC/SAML) is not implemented in the current version.'],
      ['Which data sources are supported?', 'File ingestion for text and spreadsheet formats (CSV, Excel), documents (PDF), web pages (HTML), plain text (TXT), structured data (JSON), lightweight databases (SQLite), and enterprise databases (PostgreSQL, MySQL, SQL Server); plus Model Context Protocol (MCP) and an on-premises data agent. Other databases and versions require review.'],
      ['Is the Persian question and UI experience real?', 'Yes; the default UI is Persian and right-to-left (RTL) and Persian questions are processed; an English UI and questions are also available. Full Jalali calendar coverage and text details can be seen in the product demo.'],
      ['Can the language model make mistakes?', 'Jana obtains numbers from verified structured queries (SQL) and the analytics engine and shows the query text; however, a "zero error" guarantee does not exist and sensitive results should be reviewed.'],
      ['Do you have single sign-on (SSO)?', 'The current version provides token authentication (JWT), organizational roles, API keys, and access policies; single sign-on (SSO/OIDC/SAML/SCIM) is not yet implemented and must be reviewed with ISDS.'],
      ['What are the deployment prerequisites?', 'A dedicated Cloud Native deployment with documented services; transport layer security (TLS) at the organizational edge and resources sized to data volume and pilot are determined. High availability (HA) and multi-region are not confirmed.'],
      ['What about pricing, licensing, and support?', 'Pricing, sales model, and support levels are announced through ISDS; no fixed number or commercial commitment is recorded in the product report.'],
    ],
  },
  {
    slug: 'axon',
    name: 'Development and Processing Environment',
    fa: 'Integrated AI development and engineering environment',
    tagline: 'Notebooks, code, and compute resources in one web-based environment',
    summary: 'The development and processing environment of the Sharif AI platform provides model development and experimentation, notebook execution, access to allocated compute resources, and calling models deployed on the platform in one integrated web-based environment.',
    icon: 'workflow',
    tags: ['JupyterLab', 'VS Code', 'GPU / CPU'],
    features: [
      ['Integrated web-based programming environment', 'Access JupyterLab- and VS Code-based development environments through the browser without dealing with infrastructure setup.'],
      ['Compute resource management', 'Allocate CPU, GPU, memory, and storage resources suited to project needs with the goal of controlling consumption.'],
      ['Development environment persistence and recovery', 'Save the development environment state on shutdown and restore it on restart.'],
      ['Connection to platform models and services', 'Call AI models deployed on the platform from inside code and notebooks with minimal integration work.'],
    ],
    specs: [
      ['Delivery type', 'Cloud/on-premises infrastructure and development environment'],
      ['Resources', 'Allocated CPU, GPU, memory, and storage'],
      ['Use case', 'Development, experimentation, and applied AI research'],
    ],
    steps: [
      ['01', 'Define the project and team access level'],
      ['02', 'Allocate compute resources and workspace'],
      ['03', 'Develop and test models and notebooks'],
      ['04', 'Connect to services and the application studio'],
    ],
    faq: [
      ['Is the development environment deployed on the organization\'s own infrastructure?', 'Yes; the platform is designed for deployment on the organization\'s internal infrastructure with configurable data storage and processing locations.'],
      ['How is access to compute resources managed?', 'Compute resources are allocated according to project needs and their consumption can be controlled within organizational policies.'],
    ],
  },
  {
    slug: 'nexus-studio',
    name: 'Intelligent Application Studio',
    fa: 'Visual design of intelligent applications and workflows',
    tagline: 'From idea to application development and publishing, without code',
    summary: 'The Intelligent Application Studio is an integrated, visual, no-code environment that enables designing, developing, testing, and publishing intelligent applications and processes; from building conversational assistants to connecting to organizational knowledge and integrating with systems.',
    icon: 'bot',
    tags: ['No-Code', 'RAG', 'Workflow'],
    features: [
      ['Building conversational applications', 'Design chatbots and intelligent assistants based on large language models with configurable behavioral instructions.'],
      ['Intelligent workflows', 'Design conversational flows and multi-step processes to automate organizational interactions.'],
      ['Connection to organizational knowledge (RAG)', 'Use dedicated knowledge bases and retrieval-augmented generation (RAG) answers grounded in documents and guidelines.'],
      ['Testing, evaluation, and publishing', 'Run applications in the development environment and publish them as a standalone user interface or a chat widget embeddable in systems.'],
    ],
    specs: [
      ['Build method', 'Visual and no-code'],
      ['Key capability', 'Dedicated knowledge base and RAG'],
      ['Publishing channel', 'Standalone interface or embedded in organizational systems'],
    ],
    steps: [
      ['01', 'Define the application goal and required knowledge'],
      ['02', 'Design the conversation flow and configure assistant behavior'],
      ['03', 'Connect to the knowledge base and organizational services'],
      ['04', 'Test, evaluate, and publish the final version'],
    ],
    faq: [
      ['Do I need programming knowledge to build an assistant?', 'No; the studio provides a no-code approach for visually designing applications and workflows.'],
      ['What does the assistant base its answers on?', 'The assistant can rely on the organization\'s dedicated knowledge base and retrieval-augmented generation (RAG) technology.'],
    ],
  },
  {
    slug: 'enterprise-ai-platform',
    name: 'Unified Enterprise AI Platform',
    fa: 'ISDS Sharif AI platform — from infrastructure and data to development and deployment',
    tagline: 'An integrated, extensible platform under organizational control',
    summary: 'The Unified Enterprise AI Platform is a single infrastructure for designing, developing, running, and operating AI solutions; focused on data integration, compute resource management, access to AI models, and building intelligent applications. The platform is offered with a modular architecture based on Sharif University of Technology expertise.',
    icon: 'layers',
    tags: ['Modular architecture', 'On-premises deployment', 'Data governance'],
    features: [
      ['Data and storage management', 'Centralized management of files and datasets, ingestion, organization, sharing, and storage capacity control.'],
      ['Unified compute resource management', 'Allocate compute resources (CPU/GPU), memory, and storage suited to project needs and control resource consumption.'],
      ['AI models and services', 'Access ready-made models through APIs and integrated tools, with the ability to deploy models independently.'],
      ['Intelligent Application Studio', 'No-code design, testing, and publishing of assistants, workflows, and intelligent applications connected to organizational knowledge.'],
      ['Data and infrastructure control', 'Deploy on the organization\'s internal infrastructure and determine data storage and processing locations according to security policies.'],
    ],
    specs: [
      ['Architecture', 'Integrated, extensible, and modular'],
      ['Deployment', 'On the organization\'s internal infrastructure'],
      ['Modules', 'Data management, development environment, models and services, application studio'],
    ],
    steps: [
      ['01', 'Needs assessment and feasibility study'],
      ['02', 'Solution architecture design'],
      ['03', 'Implementation and deployment in the organization'],
      ['04', 'Training, technical knowledge transfer, and continuous improvement'],
    ],
    faq: [
      ['Can the platform be deployed on the organization\'s internal infrastructure?', 'Yes; deployment on internal infrastructure and determining data storage and processing locations according to security policies is supported.'],
      ['Is the platform extensible?', 'Yes; the platform architecture is extensible and modular, enabling integration with systems and adding new capabilities.'],
    ],
  },
  {
    slug: 'ceo-ai-assistant',
    name: 'Intelligent Assistants and Agents',
    fa: 'Conversational assistants connected to organizational knowledge and systems',
    tagline: 'Answers grounded in organizational knowledge with source citations',
    summary: 'Enterprise intelligent assistants enable conversation with organizational knowledge, guidelines, and documents; answers are generated using a dedicated knowledge base and retrieval-augmented generation (RAG) technology and can be published on the web, in an app, or across organizational channels.',
    icon: 'sparkles',
    tags: ['Enterprise assistant', 'RAG', 'Omnichannel'],
    features: [
      ['Answers based on organizational knowledge', 'Connect to dedicated knowledge bases and generate answers based on organizational documents, guidelines, and information.'],
      ['Assistant behavior configuration', 'Define behavioral instructions and access levels appropriate to organizational user roles.'],
      ['Targeted conversational flows', 'Design conversation flows for answering questions, guiding employees, and supporting organizational processes.'],
      ['Publishing and integration', 'Publish as a chat widget embeddable in systems or as a standalone application, and connect to internal services.'],
    ],
    specs: [
      ['Answering method', 'Retrieval-augmented generation from dedicated knowledge (RAG)'],
      ['Delivery channel', 'Web, application, or organizational systems'],
      ['Control', 'Configurable behavioral instructions and access policy'],
    ],
    steps: [
      ['01', 'Identify knowledge sources and frequent questions'],
      ['02', 'Create the knowledge base and configure the assistant'],
      ['03', 'Test and evaluate answers'],
      ['04', 'Publish and connect to organizational systems'],
    ],
    faq: [
      ['Can the assistant use the organization\'s internal documents?', 'Yes; connecting to dedicated knowledge bases and generating answers through retrieval-augmented generation from documents and guidelines is a core capability of this solution.'],
      ['Where can the assistant be published?', 'Applications developed in the studio can be published and integrated as a standalone user interface or as a chat widget embeddable in systems.'],
    ],
  },
];

/* ─── services ─────────────────────────────────────────────────────────────── */

export const services: Service[] = [
  {
    slug: 'deployment',
    title: 'Implementation and Deployment',
    summary: 'Deploying the ISDS Sharif AI platform on organizational infrastructure with appropriate security and operational configurations.',
    meta: 'Partnership model — from needs assessment to operation',
    lead: 'We implement the unified platform in your organizational environment; from deployment architecture design to service setup and handover of the operational environment.',
    deliverables: [
      'Architecture document and deployment architecture suited to organizational infrastructure',
      'Setup of the unified platform and required modules',
      'Configuration of storage, access, and compute resource policies',
      'Acceptance testing and handover of technical documentation',
    ],
    process: [
      ['Needs assessment and feasibility study', 'Review infrastructure, data, and organizational security requirements'],
      ['Architecture design', 'Determine deployment architecture and scope of platform modules'],
      ['Implementation and deployment', 'Install, configure, and set up in the organizational environment'],
      ['Handover and operation', 'Acceptance testing, training, and start of operation'],
    ],
    sla: [
      ['Scope', 'Based on needs assessment and project agreement'],
      ['Deployment location', 'Organization internal infrastructure'],
      ['Output', 'Documented operational environment'],
    ],
    faq: [
      ['How long does deployment take?', 'Deployment time depends on the scope of modules and the state of organizational infrastructure and is determined during needs assessment and architecture design.'],
      ['Is deployment on internal infrastructure possible?', 'Yes; the platform is designed for deployment on organizational internal infrastructure with configurable data storage and processing locations.'],
    ],
  },
  {
    slug: 'integration',
    title: 'Data and Systems Integration',
    summary: 'Integrated connection of organizational data, systems, and sources to the platform and intelligent solutions.',
    meta: 'Data and systems integration',
    lead: 'We organize data scattered across databases, files, and various systems and connect it to the AI platform layers.',
    deliverables: [
      'Analysis of data sources and source systems',
      'Design of integration and data access patterns',
      'Implementation of connectors and data exchange flows',
      'Documentation of services and access policies',
    ],
    process: [
      ['Source identification', 'Inventory data, systems, and access constraints'],
      ['Integration design', 'Determine connection methods and data exchange formats'],
      ['Implementation', 'Establish connections and test data integrity'],
      ['Monitoring and improvement', 'Monitor flows and update integrations'],
    ],
    sla: [
      ['Scope', 'Agreed data sources and systems'],
      ['Approach', 'Incremental and based on organizational priorities'],
      ['Output', 'Documented and reliable data flows'],
    ],
    faq: [
      ['What happens with data scattered across multiple systems?', 'Data sources are identified during needs assessment, and then integrated access is provided through integration design.'],
      ['Are data access policies respected?', 'Yes; access control and data governance are considered in integration design.'],
    ],
  },
  {
    slug: 'assistant-build',
    title: 'Architecture Design and Custom Solution Development',
    summary: 'Problem analysis and development of a custom intelligent solution using the application studio, models, and organizational knowledge.',
    meta: 'Custom solution development',
    lead: 'For real and complex organizational problems, we design and develop custom intelligent solutions; from conversational assistants and workflows to connection with internal knowledge and systems.',
    deliverables: [
      'Solution design document and application architecture',
      'Intelligent application or assistant based on organizational knowledge',
      'Workflows and connections to required services',
      'Testing, evaluation, and release of the initial version',
    ],
    process: [
      ['Problem definition', 'Analyze the need and translate it into solution capabilities'],
      ['Architecture design', 'Select platform components and design flows'],
      ['Solution development', 'Build the application, assistant, or workflow'],
      ['Testing and release', 'Evaluate quality and deploy the operational version'],
    ],
    sla: [
      ['Scope', 'Based on the agreed problem statement'],
      ['Approach', 'Incremental and based on user feedback'],
      ['Output', 'Operable and documented solution'],
    ],
    faq: [
      ['Is it possible to build a solution without code?', 'Yes; the Intelligent Application Studio provides a visual, no-code environment for designing, testing, and publishing intelligent applications and processes.'],
      ['Are solutions connected to organizational knowledge?', 'Yes; connection to dedicated knowledge bases and retrieval-augmented generation are key capabilities of the studio.'],
    ],
  },
  {
    slug: 'quality-assurance',
    title: 'Evaluation, Security, and Data Governance',
    summary: 'Evaluating the quality of intelligent solutions and designing security and data governance controls within organizational policies.',
    meta: 'Security, data governance, and evaluation',
    lead: 'We evaluate answer quality and data security from design through operation; focusing on data governance, information security, and access control.',
    deliverables: [
      'Information security and data governance checklist',
      'Evaluation of answer quality and model performance',
      'Design of access and data retention policies',
      'Findings report and improvement plan',
    ],
    process: [
      ['Scoping', 'Identify data, systems, and security requirements'],
      ['Assessment', 'Review controls, data quality, and solution performance'],
      ['Improvement', 'Close gaps and adjust policies'],
      ['Periodic monitoring', 'Continuously review security and quality status'],
    ],
    sla: [
      ['Scope', 'Agreed solution and data'],
      ['Framework', 'Organizational security policies and requirements'],
      ['Output', 'Assessment report and improvement plan'],
    ],
    faq: [
      ['How is data governance ensured?', 'By determining data storage and processing locations, access policies, and security controls appropriate to the organization.'],
      ['Is answer quality reviewed?', 'Yes; continuous evaluation and improvement of solution quality is part of the development cycle.'],
    ],
  },
  {
    slug: 'managed-support',
    title: 'Support and Technical Knowledge Transfer',
    summary: 'Supporting sustainable platform operation and transferring technical knowledge for independent capability development in the organization.',
    meta: 'Sustainable partnership and empowerment',
    lead: 'We stay alongside the organization to keep AI platform operation sustainable and to enable internal teams to develop technological capabilities independently and continuously.',
    deliverables: [
      'Technical support and troubleshooting for the deployed platform',
      'Documentation and transfer of technical knowledge to the internal team',
      'Continuous improvement and upgrade plan',
      'Periodic operation review sessions',
    ],
    process: [
      ['Knowledge handover', 'Documentation and training organizational teams'],
      ['Support', 'Respond to technical issues and monitor platform status'],
      ['Continuous improvement', 'Update and upgrade capabilities'],
      ['Empowerment', 'Gradual knowledge transfer for independent development'],
    ],
    sla: [
      ['Scope', 'Based on the collaboration agreement'],
      ['Goal', 'Establish a sustainable partnership and empower the organization'],
      ['Output', 'Sustainable operation and transferred knowledge'],
    ],
    faq: [
      ['Does support include knowledge transfer?', 'Yes; technical knowledge transfer and organizational empowerment for independent and continuous development are pillars of the center\'s collaboration model.'],
      ['Is continuous solution improvement possible?', 'Yes; continuous monitoring and improvement is included in the collaboration cycle.'],
    ],
  },
  {
    slug: 'training',
    title: 'Training and Organizational Empowerment',
    summary: 'Specialized courses and workshops for technical teams and organizational users in artificial intelligence and data science.',
    meta: 'Specialized training',
    lead: 'We design training for users and technical teams focusing on practical application of the AI platform, models, data, and security.',
    deliverables: [
      'Training needs assessment for organizational teams',
      'Training program and specialized workshops',
      'Hands-on exercises on organizational data and scenarios',
      'Learning evaluation and training documentation',
    ],
    process: [
      ['Needs assessment', 'Determine audience level and training objectives'],
      ['Course design', 'Prepare syllabi and organizational exercises'],
      ['Delivery', 'Conduct specialized workshops and courses'],
      ['Evaluation', 'Measure learning and user feedback'],
    ],
    sla: [
      ['Scope', 'Tailored to organizational audience and objectives'],
      ['Method', 'Workshop, course, or blended training'],
      ['Output', 'Empowerment of users and technical teams'],
    ],
    faq: [
      ['Which audiences are the courses suitable for?', 'Courses are designed for technical teams, experts, and organizational users at various levels.'],
      ['Can a custom course be held?', 'Yes; training content can be tailored to organizational needs.'],
    ],
  },
];

/* ─── courses ──────────────────────────────────────────────────────────────── */

export const courses: Course[] = [
  {
    slug: 'comprehensive-ai-applications',
    title: 'Comprehensive Course on AI Applications',
    titleEn: 'Comprehensive AI Applications',
    image: '/images/courses/ai-usecase.webp',
    summary: 'A complete path from AI fundamentals to implementing practical solutions in the organization; with hands-on work on real problems.',
    level: 'Comprehensive',
    duration: '18 hours',
    cost: '10,800,000 Toman',
    instructors: ['Khalaj', 'Mirnejati', 'Hakkak', 'Maghami', 'Khakpour', 'Farzin', 'Rajabian', 'Jafari', 'Amini', 'Seyed Salehi'],
    days: 'Sunday / Thursday',
    hours: '18–21',
    sessions: '7 sessions',
    start: '1 Bahman',
    end: '31 Khordad',
    tags: ['Artificial Intelligence', 'Applied', 'Project-based'],
    outcomes: [
      'Understand real, actionable AI applications in business',
      'Choose the right tools and models for organizational problems',
      'Design and present a practical AI solution by the end of the course',
    ],
    audience: [
      'Business managers and experts',
      'Information technology experts',
      'Those interested in entering the AI field professionally',
    ],
    syllabus: [
      ['Session 1', 'AI fundamentals and the learning roadmap.'],
      ['Session 2', 'Large language models and practical capabilities.'],
      ['Session 3', 'Prompt engineering and designing intelligent assistants.'],
      ['Session 4', 'Process automation and AI agents.'],
      ['Session 5', 'Content generation and analysis with AI tools.'],
      ['Session 6', 'Data, evaluation, and security considerations in deployment.'],
      ['Session 7', 'Presentation workshop and final project review.'],
    ],
  },
  {
    slug: 'intelligent-research-lab',
    title: 'Research Lab: Intelligent Research',
    titleEn: 'Research Lab: Intelligent Research',
    summary: 'A research workshop for the methodical use of AI in literature review, research design, data analysis, and scientific writing.',
    level: 'Research',
    duration: '21 hours',
    cost: '12,000,000 Toman',
    instructors: ['Khalaj', 'Maghami', 'Mirnejati', 'Kalantarioun', 'Farzin', 'Rajabian'],
    days: 'Tuesday / Thursday',
    hours: '18–21',
    sessions: '8 sessions',
    start: '1 Bahman',
    end: '31 Khordad',
    tags: ['Research', 'Artificial Intelligence', 'Scientific Writing'],
    outcomes: [
      'Systematic literature review with intelligent tools',
      'Design precise, actionable research questions and methods',
      'Analyze, synthesize, and write up research findings',
    ],
    audience: [
      'Researchers and graduate students',
      'Faculty members',
      'Analysts and organizational researchers',
    ],
    syllabus: [
      ['Session 1', 'From research question to an intelligent search map.'],
      ['Session 2', 'Literature review and reference management with AI tools.'],
      ['Session 3', 'Research method design and selecting appropriate data.'],
      ['Session 4', 'Qualitative and quantitative analysis with language models.'],
      ['Session 5', 'Validation, documentation, and preventing model errors.'],
      ['Session 6', 'Structuring and editing scientific writing.'],
      ['Session 7', 'Presenting and critiquing research findings.'],
      ['Session 8', 'Research project workshop and feedback.'],
    ],
  },
  {
    slug: 'ai-visual-content-creation',
    title: 'Creating Visual Content with AI',
    titleEn: 'AI Visual Content Creation',
    summary: 'Designing and producing professional images, video, and visual content with generative AI tools in an intensive workshop.',
    level: 'Applied',
    duration: '13 hours',
    cost: '7,200,000 Toman',
    instructors: ['Khalaj', 'Khakpour', 'Mirnejati'],
    days: 'Thursday',
    hours: '08–14',
    sessions: '2 sessions',
    start: '1 Bahman',
    end: '31 Khordad',
    tags: ['Visual Content', 'Image Generation', 'AI Tools'],
    outcomes: [
      'Write effective prompts for image and video generation',
      'Create and edit visual content with AI tools',
      'Produce a ready-to-publish visual content package',
    ],
    audience: [
      'Graphic and digital content designers',
      'Social media managers',
      'Marketing and advertising experts',
    ],
    syllabus: [
      ['Session 1', 'Visual prompting fundamentals and professional image generation.'],
      ['Session 2', 'Workshop for creating and editing the visual content package.'],
    ],
  },
];

/* ─── events ───────────────────────────────────────────────────────────────── */

export const events: Event[] = [
  {
    slug: 'enterprise-ai-forum',
    title: 'Annual Enterprise AI Forum',
    summary: 'A day about what has actually worked in Iranian organizations.',
    date: '25 Dey 1405',
    iso: '2027-01-15',
    time: '9:00 to 17:00',
    place: 'Sharif University of Technology, Department of Electrical Engineering',
    format: 'In-person',
    status: 'upcoming',
    seats: '240 attendees',
    agenda: [
      ['9:00', 'Registration and refreshments.'],
      ['9:30', 'Year in review: what actually worked.'],
      ['11:00', 'Panel: security boundaries for on-premises deployment.'],
      ['13:30', 'Parallel workshop: build an assistant in 90 minutes.'],
      ['16:00', 'Presentation of quality evaluation results.'],
    ],
    speakers: [
      ['Dr. Sara Mohammadi', 'Platform architecture, ISDS'],
      ['Eng. Amir Rezaei', 'Data governance, ISDS'],
      ['Dr. Negin Farahani', 'Data science, Sharif University'],
    ],
  },
  {
    slug: 'rag-workshop-tehran',
    title: 'Hands-on RAG Workshop for Organizational Documents',
    summary: 'A day working on real documents; from chunking to answer evaluation.',
    date: '9 Bahman 1405',
    iso: '2027-01-29',
    time: '9:00 to 16:00',
    place: 'ISDS Center, Sharif University of Technology',
    format: 'In-person, limited capacity',
    status: 'upcoming',
    seats: '30 attendees',
    agenda: [
      ['9:00', 'Introduction to architecture and tools.'],
      ['10:30', 'Chunking and Persian data preparation.'],
      ['12:00', 'Building the retrieval pipeline.'],
      ['14:00', 'Evaluating and judging answers.'],
    ],
    speakers: [
      ['Eng. Hossein Karimi', 'AI platform team'],
      ['Eng. Maryam Sadeghi', 'ISDS quality team'],
    ],
  },
  {
    slug: 'data-governance-roundtable',
    title: 'Data and Model Governance Roundtable',
    summary: 'A closed conversation with data managers about access boundaries and model auditing.',
    date: '21 Bahman 1405',
    iso: '2027-02-10',
    time: '15:00 to 18:00',
    place: 'Online',
    format: 'Online, invitation-only',
    status: 'upcoming',
    seats: '40 attendees',
    agenda: [
      ['15:00', 'Three decisions before the pilot.'],
      ['16:00', 'Experience of participating organizations.'],
      ['17:00', 'Summary and next steps.'],
    ],
    speakers: [
      ['Eng. Amir Rezaei', 'Data governance, ISDS'],
      ['Dr. Behnam Nikpour', 'Technology law'],
    ],
  },
  {
    slug: 'enterprise-ai-forum-1404',
    title: 'Enterprise AI Forum 1404',
    summary: 'The past edition of the annual forum; report, slides, and session videos.',
    date: '25 Dey 1404',
    iso: '2026-01-15',
    time: '9:00 to 17:00',
    place: 'Sharif University of Technology',
    format: 'In-person',
    status: 'past',
    seats: '210 attendees',
    agenda: [
      ['9:30', 'Last year\'s report.'],
      ['11:00', 'On-premises deployment panel.'],
      ['14:00', 'Quality evaluation workshop.'],
    ],
    speakers: [
      ['Dr. Sara Mohammadi', 'ISDS'],
      ['Eng. Amir Rezaei', 'ISDS'],
    ],
  },
];

/* ─── posts ────────────────────────────────────────────────────────────────── */

export const posts: Post[] = [
  {
    slug: 'rag-persian-documents',
    title: 'RAG for Persian Documents: From Chunking to Precise Citations',
    summary: 'Why unsourced answers are not enough in the enterprise and how Persian document structure determines retrieval quality.',
    tag: 'Architecture',
    date: 'Azar 1405',
    read: '9 min read',
    author: 'ISDS Architecture Team',
    body: [
      {
        h: 'An answer without a citation is not an answer',
        p: [
          'In an organization, a correct answer without a verifiable source has no operational value. An expert who accepts an answer must be able to see the clause in the regulation.',
          'For this reason we treat citation as part of the architecture, not a UI add-on. Every knowledge chunk must have an identifier, version, and traceable path.',
        ],
      },
      {
        h: 'Persian document structure determines quality',
        p: [
          'Many Persian documents do not have consistent heading and subheading structure; simple length-based chunking breaks semantic boundaries.',
          'Our approach combines structural boundaries (clause, article, table) with semantic boundaries so each chunk is a complete answer unit.',
        ],
      },
      {
        h: 'Hybrid retrieval',
        p: [
          'Vector search alone is weak for organizational terminology; combining it with keyword search and result reranking provides more stability.',
        ],
      },
      {
        h: 'Measuring citability',
        p: [
          'We measure three metrics separately: answer correctness, source correctness, and refusal rate. An assistant that does not know must say it does not know.',
        ],
      },
    ],
  },
  {
    slug: 'assistant-quality-metrics',
    title: 'How Do We Evaluate Enterprise Assistant Quality?',
    summary: 'A test suite, human review, and metrics that make the go/no-go decision defensible.',
    tag: 'Evaluation',
    date: 'Aban 1405',
    read: '7 min read',
    author: 'ISDS Quality Team',
    body: [
      {
        h: 'Base metrics',
        p: [
          'Answer accuracy, citability, refusal rate, and user satisfaction are the four base metrics. Each has a different release threshold.',
        ],
      },
      {
        h: 'Sampling edge cases',
        p: [
          'Most errors occur in edge queries: a question that combines two different clauses or refers to another user\'s data.',
        ],
      },
      {
        h: 'Human review',
        p: [
          'Automated evaluation is good for trend monitoring, but the final release decision is made through sampled review by domain experts.',
        ],
      },
    ],
  },
  {
    slug: 'data-governance-before-pilot',
    title: 'Data Governance in Enterprise AI Projects',
    summary: 'Access boundaries, data retention, and model auditing; three decisions that must be made before the pilot.',
    tag: 'Governance',
    date: 'Mehr 1405',
    read: '11 min read',
    author: 'ISDS Governance Team',
    body: [
      {
        h: 'Access boundaries',
        p: [
          'Before any pilot, it must be clear which role has access to which level of data and where this policy is enforced.',
        ],
      },
      {
        h: 'Data retention',
        p: [
          'User questions, model answers, and source citations generate data. Retention period and deletion path must be defined from day one.',
        ],
      },
      {
        h: 'Model auditing',
        p: [
          'Logs must record user identifier, model version, and knowledge source; without these three, reconstructing a decision is impossible.',
        ],
      },
    ],
  },
  {
    slug: 'pilot-to-service',
    title: 'From Pilot Assistant to Sustainable Service',
    summary: 'The difference between a pilot and an operational service: monitoring, versioning, user feedback, and the improvement cycle.',
    tag: 'Product',
    date: 'Shahrivar 1405',
    read: '8 min read',
    author: 'ISDS Product Team',
    body: [
      {
        h: 'What a pilot proves',
        p: [
          'A pilot demonstrates feasibility, not sustainability. A service stays alive through monitoring and the improvement cycle.',
        ],
      },
      {
        h: 'Versioning',
        p: [
          'Every model or knowledge change must be versioned so quality regressions can be traced.',
        ],
      },
    ],
  },
  {
    slug: 'data-quality-before-model',
    title: 'Data Quality Before the Model: Five Essential Checks',
    summary: 'Evaluation steps that must be done before any AI project so expectations and reality align.',
    tag: 'Data',
    date: 'Mordad 1405',
    read: '6 min read',
    author: 'ISDS Data Team',
    body: [
      {
        h: 'Five checks',
        p: [
          'Completeness, consistency, freshness, ownership, and accessibility; all five before modeling begins.',
        ],
      },
      {
        h: 'The cost of finding out late',
        p: [
          'Discovering data defects after building the model is usually the most expensive scenario.',
        ],
      },
    ],
  },
  {
    slug: 'llm-inside-org-network',
    title: 'Language Models at the Organizational Network Boundary',
    summary: 'On-premises deployment, output control, and access separation; three common patterns for sensitive organizations.',
    tag: 'Security',
    date: 'Tir 1405',
    read: '10 min read',
    author: 'ISDS Security Team',
    body: [
      {
        h: 'On-premises deployment',
        p: [
          'The model and data stay within the network boundary; only scheduled updates come from outside.',
        ],
      },
      {
        h: 'Output control',
        p: [
          'Every answer passes through an organizational policy filter before display.',
        ],
      },
      {
        h: 'Access separation',
        p: [
          'Users only access knowledge their role permits; no more.',
        ],
      },
    ],
  },
];

/* ─── units ────────────────────────────────────────────────────────────────── */

export const units: Pair[] = [
  ['Electronics Research Institute', 'Embedded systems, signal processing, and hardware'],
  ['Department of Electrical Engineering', 'Machine learning, vision, and language processing'],
  ['Department of Mathematical Sciences', 'Statistical learning, optimization, and data theory'],
  ['Department of Computer Engineering', 'Software engineering, data, and intelligent systems'],
  ['Information Technology Center', 'Infrastructure, network, and information security'],
];

/* ─── coreValues ───────────────────────────────────────────────────────────── */

export const coreValues: [string, string, string][] = [
  ['Interdisciplinary Integration', 'Interdisciplinary Integration', 'Combining engineering, basic sciences, and humanities knowledge to solve complex, real-world problems.'],
  ['Applied Impact', 'Applied Impact', 'Focus on execution and results, not just knowledge production.'],
  ['Security & Integrity', 'Security & Integrity', 'Safeguarding data trust and organizational confidence in all projects and collaborations.'],
  ['Excellence', 'Excellence', 'Commitment to quality and global standards in all outputs.'],
  ['Respect', 'Respect', 'Upholding human dignity in all internal and external interactions.'],
];

/* ─── audiences ────────────────────────────────────────────────────────────── */

export const audiences: [string, string, string][] = [
  ['Researchers and Top Talent', 'Destination for Top Talent', 'Research at the technology frontier and in interdisciplinary fields with a focus on national impact.'],
  ['Industry and Businesses', 'Two-Way Partner', 'Solving complex industry challenges by combining infrastructure, data, AI, and organizational services and sustainable collaboration.'],
  ['Government and Governance Institutions', 'National Strategic Partner', 'A national strategic partner for policymaking and infrastructure development; with deep, up-to-date knowledge and diversity of foundational knowledge.'],
  ['Investment Institutions', 'Specialized Investment Gateway', 'Reducing AI investment risk through access to top talent flow and validated industrial projects.'],
  ['Stakeholders Outside Iran', 'Trusted Scientific Counterpart', 'Joint knowledge production, joint reports and Policy Briefs, and joint commercialization paths in the regional market.'],
  ['University and Academic Community', 'Interdisciplinary Bridge', 'A pioneer in data science and a bridge from industry technology challenges to the university.'],
];

/* ─── team ─────────────────────────────────────────────────────────────────── */

export const team = [
  { role: 'Center Director', focus: 'Scientific and technological leadership', tags: ['Product strategy', 'Team leadership'], avatar: 'm1' },
  { role: 'Technical Director', focus: 'Solution architecture and infrastructure', tags: ['Software architecture', 'Cloud infrastructure'], avatar: 'm2' },
  { role: 'Senior AI Researcher', focus: 'Machine learning and language models', tags: ['Deep learning', 'Language models'], avatar: 'm3' },
  { role: 'Senior Software Engineer', focus: 'Distributed systems', tags: ['Backend', 'DevOps'], avatar: 'm4' },
  { role: 'Data Science Specialist', focus: 'Data analysis and visualization', tags: ['Data analysis', 'Dashboard'], avatar: 'm5' },
  { role: 'Security Specialist', focus: 'Intelligent systems security', tags: ['Security', 'Data governance'], avatar: 'm6' },
  { role: 'Development Engineer', focus: 'Web and application development', tags: ['Frontend', 'User experience'], avatar: 'm7' },
  { role: 'Project Coordination', focus: 'Customer relationship management', tags: ['Project management', 'Customer communication'], avatar: 'm8' },
];

/* ─── milestones ───────────────────────────────────────────────────────────── */

export const milestones: Pair[] = [
  ['Research', 'Scientific and research backing of Sharif University of Technology in data science and artificial intelligence.'],
  ['Platform', 'Development of the unified enterprise AI platform and specialized modules.'],
  ['Collaboration', 'Accompanying organizations from needs assessment and architecture design to deployment on internal infrastructure.'],
  ['Empowerment', 'Training, technical knowledge transfer, and support for continuous improvement and independent development.'],
];
