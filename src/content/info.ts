export const info = {
  academic: {
    degrees: [
      {
        name: "The official react query course",
        location: "Query.gg",
        date: "Nov 2024",
        description:
          "Official TanStack Query course covering advanced React server-state management, data caching, synchronization, and performance optimization techniques.",
      },
      {
        name: "First Certificate in English",
        location: "Cambridge Assessment English",
        date: "Jul 21",
      },
      {
        name: "Master's Degree in Frontend Development and UX",
        location: "Lemoncode",
        date: "Sept 2021 - Jun 2022",
        description:
          "Lemoncode Frontend Master’s Program focused on modern JavaScript frameworks, frontend architecture, testing, deployment, and full project development using industry-standard tools and collaborative workflows.",
      },
      {
        name: "Bachelor's Degree in Health Engineering",
        location: "University of Málaga",
        date: "Sept 2013 - Sept 2017",
        description: "Specialization in Bioinformatics",
      },
    ],
    languages: [
      {
        name: "Spanish",
        description: "Native language",
      },
      {
        name: "English",
        description: "B2 First (Score 177) Cambridge Assessment English",
      },
    ],
    projects: [
      {
        name: "Optimization Seminar for Gene Network Reconstruction",
        date: "2015",
        location: "University of Málaga",
        description:
          "Attended a three-month seminar at the University of Málaga focused on optimization techniques for gene network reconstruction using metaheuristic approaches.",
      },
      {
        name: "Android Application Development for COPD Patients",
        date: "2016",
        location: "University of Málaga",
        description:
          "Participated in the development of an Android application designed to improve treatment adherence for patients with Chronic Obstructive Pulmonary Disease (COPD) over a four-month period. The application was subsequently presented at the Andalusian Health Challenge.",
      },
      {
        name: "Educational Innovation Project in Biology and Omics Sciences",
        date: "2016",
        location: "University of Málaga",
        description:
          "Conducted a study on phylogenetic inference problems as part of a research project at the University of Málaga.",
      },
      {
        name: "Heatmap Generation Application",
        date: "2017-2018",
        location: "University of Málaga",
        description:
          "Designed, developed, and maintained an application for generating heatmaps from gene expression data, enabling subsequent clinical analysis. This project originated from a research grant.",
      },
    ],
  },
  experience: {
    jobs: [
      {
        role: "Senior Frontend Engineer",
        date: "June 2026 - Present",
        company: "Abacum",
        keyContributions: [
          "Develop and maintain a React/TypeScript SPA, using an AI-native workflow built on Claude Code.",
          "Built custom skills, subagents and hooks, and integrated MCP servers (e.g. Notion, Figma, Sentry, Atlassian) into daily workflows to automate code review, testing, refactors and documentation.",
          "Set up conventions for AI-assisted development (CLAUDE.md, reusable skills, quality guardrails) so generated code stays consistent and well tested.",
        ],
      },
      {
        role: "Senior Frontend Engineer",
        date: "May 2022 - Present",
        company: "IriusRisk",
        keyContributions: [
          "Led the migration of a legacy app to React while maintaining production releases, ensuring uninterrupted client service.",
          "Implemented automated testing (unit, component, e2e), accelerating release cycles.",
          "Acted as Frontend Tech Lead, making architectural decisions and mentoring junior developers.",
          "Collaborated with product, UX/UI, and backend teams to deliver user-focused solutions.",
          "Optimized performance and UI responsiveness, while applying frontend security best practices.",
        ],
      },
      {
        role: "Frontend Engineer",
        date: "Apr 2020 - May 2022",
        company: "Itrs Group",
        keyContributions: [
          "Developed real-time dashboards to monitor server status and ensure high-availability, handling large volumes of data for continuous updates.",
          "Contributed to micro-frontend architecture using Webpack Module Federation.",
          "Built scalable React applications with state management and routing, collaborating closely with design, QA, and product.",
        ],
      },
      {
        role: "FullStack Engineer",
        date: "Jan 2018 - Apr 2020",
        company: "GSL",
        keyContributions: [
          "Built internal company tools using React (frontend) and Java/MySQL (backend).",
          "Implemented CI/CD pipelines for automated releases.",
        ],
      },
      {
        role: "Junior FullStack Developer",
        date: "Sept 2016 - Jan 2018",
        company: "University of Málaga",
        keyContributions: [
          "Worked in a Big Data research team, developing internal tools with React, Java, and MongoDB.",
          "Gained early experience in frontend development while completing degree studies",
        ],
      },
    ],
  },
  technicalSkills: [
    {
      category: "Frontend",
      values: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "React router", icon: "react-router" },
        { name: "Tanstack Query", icon: "tanstack-query" },
      ],
      description: "",
    },
    {
      category: "Architecture & Patterns",
      values: [
        { name: "Feature-based architecture", icon: "stack" },
        { name: "State management patterns", icon: "gear" },
        { name: "Clean Architecture", icon: "tree-structure" },
        { name: "React design patterns", icon: "puzzle" },
        { name: "Performance optimization", icon: "lightning" },
      ],
      description: "",
    },
    {
      category: "Languages",
      values: [
        { name: "Typescript", icon: "typescript" },
        { name: "JavaScript (ES6+)", icon: "javascript" },
      ],
      description: "",
    },
    {
      category: "Styling/UI",
      values: [
        { name: "CSS", icon: "css" },
        { name: "SCSS", icon: "sass" },
        { name: "BEM", icon: "" },
        { name: "styled-components", icon: "styled-components" },
        { name: "responsive design", icon: "" },
        { name: "accesibility (WCAG/ARIA)", icon: ""}
      ],
      description: "",
    },
    {
      category: "Testing",
      values: [
        { name: "Unit (Jest, Vitest)", icon: "jest" },
        { name: "Component (Cypress)", icon: "cypress" },
        { name: "End-to-End (Cypress, Playwright)", icon: "" },
      ],
      description: "",
    },
    {
      category: "Build Tools & Tooling",
      values: [
        { name: "Webpack", icon: "webpack" },
        { name: "Vite", icon: "vite" },
        { name: "Parcel", icon: "" },
        { name: "Rspack", icon: "" },
      ],
      description: "",
    },
    {
      category: "AI-assisted development",
      values: [
        { name: "Claude code", icon: "claude" },
        { name: "agent skills", icon: "" },
        { name: "subagents", icon: "" },
        { name: "MCP", icon: "" },
        { name: "prompt engineering", icon: "" },
        { name: "workflow automation", icon: "" },
      ],
      description: "",
    },
    {
      category: "Other tools",
      values: [
        { name: "Git", icon: "git" },
        { name: "CI/CD pipelines", icon: "" },
        { name: "Figma", icon: "figma" },
        { name: "Micro-Frontend (Webpack Module Federation)", icon: "" },
        { name: "Sentry", icon: "sentry" },
      ],
      description: "",
    },
  ],
  personalInfo: {
    name: "Alicia Fernández",
    role: "Senior Frontend Developer",
    description:
      "Senior Frontend Developer with 9+ years of experience building scalable, high-quality web applications using React, TypeScript, and Next.js. Skilled in unit, component, and end-to-end testing (Jest, Vitest, Cypress, Playwright) and modern frontend tooling (Webpack, Vite, Parcel, Rspack). Experienced in working closely with product, UX/UI, and backend teams to deliver solutions that are not only technically solid but genuinely meet user needs, ensuring an optimal user experience.",
    socialMedia: [
      {
        media: "LinkedIn",
        link: "https://www.linkedin.com/in/alicia-fern%C3%A1ndez-rovira-70885811a",
        icon: "linkedin",
      },
      {
        media: "Email",
        link: "mailto:aliciafdezrov@gmail.com",
        icon: "email",
      },
      {
        media: "Github",
        link: "https://github.com/aliciafdezrov",
        icon: "github",
      },
    ],
  },
};
