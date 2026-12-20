export const profile = {
  name: "Olena Savelieva",
  firstName: "Olena",
  lastName: "Savelieva",
  role: "Senior Frontend Developer",
  location: "Lviv, Ukraine",
  email: "osavelieva@pm.me",
  linkedIn: "https://www.linkedin.com/in/osavelieva",
  linkedInLabel: "linkedin.com/in/osavelieva",
  cvFile: "/Olena_Savelieva_Senior_Frontend_CV_20260920.pdf",
  summary:
    "Senior Frontend Developer with 10+ years of experience building web applications with Angular, React, and TypeScript. I've led frontend teams, worked on AI-integrated products, and built everything from ad platforms to geospatial visualizations. I care about clean code, good UX, and helping teammates grow.",
};

export type Experience = {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
  achievements: string[];
};

export const experiences: Experience[] = [
  {
    id: "trinetix",
    company: "Trinetix",
    position: "Senior Frontend Developer",
    period: "Mar 2025 — Mar 2026",
    description:
      "Global software development company specializing in AI, GenAI, ML, and cloud solutions.",
    technologies: [
      "Angular",
      "React",
      "TypeScript",
      "Copilot",
      "Tailwind CSS",
      "Azure DevOps",
      "Git",
      "Figma",
    ],
    achievements: [
      "Built GenAI-powered features for customer-facing products, including chats with GenAI via SSE, image generation from prompts, and complex data structure generation from prompts.",
      "Kept Angular and React apps clean, fast, and easy to maintain using good component structure.",
      "Used Copilot to make my code more succinct and maintainable.",
      "Created and maintained CI/CD jobs for the frontend apps in Azure DevOps.",
      "Did regular code reviews and shared knowledge with the team to keep everyone on the same page.",
      "Worked in agile sprints — helped plan work, manage the backlog, and ship features on time.",
    ],
  },
  {
    id: "mgid",
    company: "MGID",
    position: "Frontend Technical Lead",
    period: "Jan 2023 — Jan 2025",
    description:
      "Native advertising platform delivering billions of news stories globally.",
    technologies: [
      "Angular",
      "TypeScript",
      "Claude",
      "RxJS",
      "Elf",
      "Taiga UI",
      "Jest",
      "nx",
      "Figma",
    ],
    achievements: [
      "Maintained and extended multiple Angular apps for different categories of clients.",
      "Led development of important features by working with product managers and designers.",
      "Designed features with users in mind, balancing functionality with easy-to-use interfaces.",
      "Mentored frontend developers and taught best practices for code, testing, and architecture.",
      "Ran thorough code reviews and shared knowledge with the team.",
      "Used Claude to improve the codebase.",
    ],
  },
  {
    id: "swiss-re",
    company: "Swiss Re",
    position: "Frontend Technical Lead",
    period: "Jun 2020 — Oct 2022",
    description:
      "Global reinsurance leader with 70+ offices worldwide since 1863.",
    technologies: [
      "Angular",
      "TypeScript",
      "NgRx",
      "Mapbox GL",
      "Mapbox Vector Tiles",
      "Jest",
      "RxJS",
      "nx",
      "Azure DevOps",
      "Git",
      "Figma",
    ],
    achievements: [
      "Built and maintained a web app for showing geospatial data on interactive maps.",
      "Led the frontend team — coordinated work, made technical decisions, and kept feature delivery on track.",
      "Worked with geospatial experts to make map data easier for users to understand.",
      "Maintained map styles in Mapbox Studio and generated vector tiles from GeoJSON using CLI tools.",
      "Mentored junior developers and onboarded new team members through code reviews and pair programming.",
      "Designed and built complex map features, turning domain-specific requirements into usable UI components.",
      "Worked with other teams on shared features, aligning on APIs and implementation to keep things consistent.",
    ],
  },
  {
    id: "studytube",
    company: "Studytube",
    position: "Senior Frontend Developer",
    period: "Dec 2018 — Jun 2020",
    description:
      "Learning platform serving clients across Benelux, DACH, and Scandinavian regions.",
    technologies: [
      "TypeScript",
      "Angular",
      "Sass",
      "Node.js",
      "REST",
      "AWS",
      "InVision",
      "Jira",
      "Confluence",
      "Git",
      "GitHub",
      "Crowdin",
      "Sentry",
    ],
    achievements: [
      "Maintained and extended multiple web apps that made up a learning platform.",
      "Built features in Angular, working with designers and product managers to create user-friendly web apps.",
      "Ran regular code reviews and refactoring to improve code quality, readability, and maintainability across the codebase.",
      "Mentored junior developers through code reviews, technical guidance, and pair programming.",
      "Worked with a localization team using Crowdin to support multiple languages across the platform.",
    ],
  },
  {
    id: "fundedbyme",
    company: "FundedByMe",
    position: "Middle Frontend Developer",
    period: "Jul 2016 — Dec 2018",
    description:
      "Stockholm-based equity crowdfunding platform (now inactive); raised €52M+ across 25 countries.",
    technologies: [
      "Angular",
      "TypeScript",
      "Stylus",
      "Django",
      "AWS",
      "InVision",
      "Jira",
      "Confluence",
      "Git",
      "Gerrit",
      "Jenkins",
      "Transifex",
      "Zanata",
    ],
    achievements: [
      "Participated in a migration of a Django template-based website to an Angular app.",
      "Worked with designers and stakeholders to gather requirements and align features with business goals.",
      "Set up internationalization and localization with Transifex and Zanata to support multiple languages.",
      "Mentored junior developers, helping improve code quality and onboarding through code reviews and knowledge sharing.",
    ],
  },
  {
    id: "echostar",
    company: "EchoStar Corporation",
    position: "Frontend Developer",
    period: "Oct 2015 — Jun 2016",
    description:
      "Satellite communication solutions provider (NASDAQ: SATS).",
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "Backbone",
      "React",
      "Node.js",
      "Gulp",
      "Git",
      "SVN",
      "Gerrit",
    ],
    achievements: [
      "Built responsive web apps with React, Backbone.js, and jQuery.",
      "Created web apps for satellite set-top boxes, working within a custom browser engine with limited processing power.",
      "Worked with stakeholders to define features and specifications.",
      "Ran code reviews and debugging to keep quality high.",
    ],
  },
  {
    id: "mobidev",
    company: "MobiDev",
    position: "Frontend Developer",
    period: "Oct 2014 — May 2015",
    description:
      "Software development company serving clients in the US, Canada, and Europe.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "jQuery",
      "Adobe Photoshop",
    ],
    achievements: [
      "Built responsive, cross-browser websites from designs using semantic HTML5, CSS3, and JavaScript.",
      "Worked closely with designers and backend developers to build features that were both user-friendly and technically feasible.",
      "Used Adobe Photoshop to extract assets, adjust visuals, and collaborate with designers on layouts.",
    ],
  },
  {
    id: "xpann",
    company: "XPANN",
    position: "Frontend Developer · Freelancer",
    period: "Jan 2014 — Jun 2014",
    description: "B2B wholesale marketplace (now inactive).",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "Adobe Photoshop",
    ],
    achievements: [
      "Converted design mockups into responsive web pages with Bootstrap.",
      "Tested and fine-tuned sites to work consistently across browsers and devices.",
      "Used Adobe Photoshop to extract and optimize design assets.",
    ],
  },
];

export const skillGroups = [
  {
    name: "Languages",
    skills: ["CSS3", "HTML5", "JavaScript", "Sass", "Stylus", "TypeScript"],
  },
  {
    name: "Frameworks",
    skills: ["Angular", "React", "React Router"],
  },
  {
    name: "State management",
    skills: ["Elf", "NgRx"],
  },
  {
    name: "UI libraries",
    skills: [
      "Angular Material",
      "Bootstrap",
      "shadcn/ui",
      "Taiga UI",
      "Tailwind CSS",
    ],
  },
  {
    name: "Testing",
    skills: ["Jest", "Unit Testing"],
  },
  {
    name: "Geospatial",
    skills: ["Mapbox GL", "Mapbox Vector Tiles"],
  },
  {
    name: "Tooling & CI/CD",
    skills: [
      "Azure DevOps",
      "Gerrit",
      "Git",
      "GitHub",
      "Jenkins",
      "nx",
      "SVN",
    ],
  },
  {
    name: "Design & UX",
    skills: ["Adobe Photoshop", "Figma", "InVision", "Zeplin"],
  },
  {
    name: "Cloud & DevOps",
    skills: ["AWS", "Azure DevOps", "Sentry"],
  },
  {
    name: "Project tools",
    skills: ["Azure DevOps", "Confluence", "Jira", "Kanban", "Scrum"],
  },
  {
    name: "Localization",
    skills: ["Crowdin", "Transifex", "Zanata"],
  },
  {
    name: "AI",
    skills: ["Claude Code", "Codex", "Copilot"],
  },
];

export const education = {
  institution: "KSTUCA",
  degree: "Master in Ecology and Environment Protection",
  location: "Kharkiv, Ukraine",
  period: "Jan 2004 — Jan 2009",
};
