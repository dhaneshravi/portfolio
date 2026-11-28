export const caseStudies = [
  {
    category: 'Database security', title: 'Protecting sensitive data without losing history',
    challenge: 'An existing enterprise application needed stronger protection for sensitive records while keeping everyday workflows operational.',
    approach: 'Implemented SQL Server Always Encrypted, redesigned queries around encryption constraints and migrated historical records. Documented key management and rotation procedures to support ongoing maintenance.',
    outcome: 'Added database-level protection while preserving historical data and application functionality.',
    tags: ['C#', 'SQL Server', 'Always Encrypted', 'EF Core', 'Data migration'],
  },
  {
    category: 'Azure automation', title: 'Making recurring audit work repeatable',
    challenge: 'Recurring compliance evidence collection depended on manual engineering effort and consistent documentation.',
    approach: 'Designed Azure Functions-based serverless orchestration with scheduled workflows, execution logging and controlled reruns. Added automated tests and operational documentation.',
    outcome: 'Automated recurring manual activities with traceable execution and more consistent operations.',
    tags: ['C#', 'Azure Functions', 'Serverless orchestration', 'Automated testing'],
  },
  {
    category: 'Backend performance', title: 'Moving dashboard work into the database',
    challenge: 'An administrative dashboard had slow search and aggregation operations as it processed data in memory.',
    approach: 'Moved search and activity aggregation into database-side queries, added server-side pagination and refined search ordering and request handling across the backend and React interface.',
    outcome: 'Improved dashboard responsiveness while preserving data accuracy and usability.',
    tags: ['ASP.NET Core', 'EF Core', 'SQL', 'React', 'TypeScript'],
  },
  {
    category: 'Workflow reliability', title: 'Keeping multi-user workflows consistent',
    challenge: 'Healthcare document and application workflows needed to handle coordinated updates from multiple users.',
    approach: 'Delivered document lifecycle and application preparation/submission functionality. Introduced version-based concurrency controls and validation to prevent conflicting updates.',
    outcome: 'Protected business workflows against unintended concurrent modifications.',
    tags: ['C#', 'ASP.NET Core', 'EF Core', 'React', 'Concurrency control'],
  },
  {
    category: 'Privacy & engineering quality', title: 'Building privacy into application monitoring',
    challenge: 'Application telemetry needed to respect the protection requirements of sensitive enterprise data.',
    approach: 'Reduced sensitive telemetry collection at source and introduced automated architecture tests to enforce privacy requirements as the application evolved.',
    outcome: 'Established a maintainable approach to privacy-conscious monitoring, supported by automated checks.',
    tags: ['.NET', 'React', 'Architecture testing', 'Application security'],
  },
];

export const skills = [
  { title: 'Backend engineering', items: ['C#', '.NET 8', 'ASP.NET Core', 'REST APIs', 'EF Core', 'LINQ'], description: 'API design, background processing and concurrency control in enterprise applications.' },
  { title: 'Database engineering', items: ['SQL Server', 'Azure SQL', 'PostgreSQL', 'Query optimisation', 'Data migration', 'Always Encrypted'], description: 'Relational modelling, server-side pagination, EF Core migrations and data integrity.' },
  { title: 'Azure applications', items: ['Azure Functions', 'App Service', 'Key Vault', 'Blob Storage', 'Application Insights', 'Azure DevOps'], description: 'Application development, serverless orchestration, monitoring and delivery.' },
  { title: 'Architecture & testing', items: ['Layered architecture', 'SOLID', 'Multi-tenant SaaS', 'xUnit', 'NUnit', 'Integration testing'], description: 'Technical solution design, architecture tests, code reviews and documentation.' },
  { title: 'Frontend development', items: ['React', 'TypeScript', 'Component-based UI', 'Form workflows', 'Pagination'], description: 'Professional full-stack contributions to enterprise interfaces, including state preservation.' },
  { title: 'Application security', items: ['Authentication', 'Authorisation', 'Privacy-by-design', 'API rate limiting', 'Secure telemetry'], description: 'Column-level encryption, vulnerability remediation, GDPR-regulated development and BSI C5 audit support.' },
];

export const career = [
  {
    role: 'Senior Software Engineer', company: 'Verbund Pflegehilfe', period: 'Feb 2023 — Present', place: 'Mainz, Germany',
    summary: 'Entlassmanager — a multi-tenant B2B healthcare SaaS platform supporting hospital discharge management and aftercare coordination. Layered .NET architecture, React, relational databases and Azure.',
    highlights: [
      'Develop backend and full-stack features with C#, ASP.NET Core, REST APIs, EF Core, Azure SQL, React and TypeScript.',
      'Deliver database security, performance improvements and Azure automation; selected contributions are detailed above.',
      'Investigate production data-integrity defects, correct business logic and repair historical records through targeted migrations.',
      'Contribute to hospital integrations through .NET gateway enhancements, configuration and HL7v2 / MLLP troubleshooting.',
      'Own and execute production releases, deployment validation, monitoring and incident investigation; support testing, code reviews and developer mentoring.',
    ],
  },
  {
    role: 'Senior Software Engineer', company: 'UST (US Technology)', period: 'Jul 2019 — Sep 2022', place: 'Trivandrum, India',
    summary: 'Enterprise application delivery, from requirements and technical solution design through implementation, UAT and production support.',
    highlights: [
      'Served as Team Lead and hands-on Developer for a financial-services trade portal: controlled trade entry, approvals, administration, dashboards and document exports.',
      'Built with ASP.NET Core Web API, React and PostgreSQL on AWS RDS; also developed applications using ASP.NET MVC, Entity Framework and SQL Server.',
      'Mentored developers and coordinated delivery with development, QA, release management and support teams.',
    ],
  },
  {
    role: 'Software Developer', company: 'Al Aadi General Trading LLC', period: 'Jul 2017 — Dec 2018', place: 'Dubai, UAE',
    summary: 'Enterprise inventory and stock-management applications using C#, ASP.NET MVC and SQL Server.',
    highlights: ['Delivered purchase and sales workflows, supplier and customer management, returns, notifications and reporting.', 'Worked directly with business users on requirements, enhancements and production support.'],
  },
  {
    role: 'Software Developer', company: 'Akshay Software Technologies', period: 'Mar 2013 — Jul 2017', place: 'Dubai, UAE',
    summary: 'Enterprise employee-information repository and system integrations using C#, ASP.NET and SQL Server.',
    highlights: ['Integrated Oracle Fusion HCM through web services, REST APIs, Windows Services and scheduled data synchronisation.', 'Developed WCF services for downstream applications and integrations with Active Directory, email and SMS; supported maintenance, testing and developer onboarding.'],
  },
];
