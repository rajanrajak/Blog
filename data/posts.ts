export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  category: string;
}

export const posts: BlogPost[] = [
  {
    id: 1,
    title: "Getting Started with Next.js 15 App Router",
    slug: "getting-started-nextjs-15-app-router",
    description:
      "Learn how the App Router in Next.js 15 simplifies routing, layouts, and server components for modern React applications.",
    image: "https://picsum.photos/seed/nextjs15/800/500",
    category: "web-development",
  },
  {
    id: 2,
    title: "Building Responsive Layouts with Tailwind CSS",
    slug: "building-responsive-layouts-tailwind",
    description:
      "Master mobile-first design with Tailwind CSS utility classes to create layouts that look great on every screen size.",
    image: "https://picsum.photos/seed/tailwind/800/500",
    category: "web-development",
  },
  {
    id: 3,
    title: "Understanding React Server Components",
    slug: "understanding-react-server-components",
    description:
      "Dive deep into React Server Components and discover how they reduce bundle size and improve page load performance.",
    image: "https://picsum.photos/seed/rsc/800/500",
    category: "web-development",
  },
  {
    id: 4,
    title: "TypeScript Best Practices for React Projects",
    slug: "typescript-best-practices-react",
    description:
      "Write safer React code with TypeScript by following proven patterns for props, hooks, and component typing.",
    image: "https://picsum.photos/seed/typescript/800/500",
    category: "web-development",
  },
  {
    id: 5,
    title: "The Principles of Minimalist UI Design",
    slug: "principles-minimalist-ui-design",
    description:
      "Discover how less can be more in interface design by embracing whitespace, simplicity, and intentional visual hierarchy.",
    image: "https://picsum.photos/seed/minimal/800/500",
    category: "design",
  },
  {
    id: 6,
    title: "Choosing a Color Palette for Your Website",
    slug: "choosing-color-palette-website",
    description:
      "A practical guide to selecting harmonious colors that reinforce your brand identity and improve readability.",
    image: "https://picsum.photos/seed/colors/800/500",
    category: "design",
  },
  {
    id: 7,
    title: "Typography That Enhances Readability",
    slug: "typography-enhances-readability",
    description:
      "Learn how font pairing, line height, and letter spacing work together to make your content effortless to read.",
    image: "https://picsum.photos/seed/typography/800/500",
    category: "design",
  },
  {
    id: 8,
    title: "Designing Accessible Forms",
    slug: "designing-accessible-forms",
    description:
      "Build forms that everyone can use by following WCAG guidelines for labels, focus states, and error messaging.",
    image: "https://picsum.photos/seed/forms/800/500",
    category: "design",
  },
  {
    id: 9,
    title: "The Pomodoro Technique for Developers",
    slug: "pomodoro-technique-developers",
    description:
      "Boost your focus during coding sessions with timed work intervals and structured breaks using the Pomodoro method.",
    image: "https://picsum.photos/seed/pomodoro/800/500",
    category: "productivity",
  },
  {
    id: 10,
    title: "Organizing Your Development Environment",
    slug: "organizing-development-environment",
    description:
      "Set up your IDE, terminal, and project structure for maximum efficiency and a distraction-free workflow.",
    image: "https://picsum.photos/seed/devsetup/800/500",
    category: "productivity",
  },
  {
    id: 11,
    title: "Managing Technical Debt Effectively",
    slug: "managing-technical-debt",
    description:
      "Balance shipping features with code quality by identifying, prioritizing, and paying down technical debt strategically.",
    image: "https://picsum.photos/seed/techdebt/800/500",
    category: "productivity",
  },
  {
    id: 12,
    title: "Deep Work Strategies for Programmers",
    slug: "deep-work-strategies-programmers",
    description:
      "Protect your concentration and produce higher-quality code by scheduling uninterrupted blocks of focused work.",
    image: "https://picsum.photos/seed/deepwork/800/500",
    category: "productivity",
  },
  {
    id: 13,
    title: "Introduction to Docker for Web Developers",
    slug: "introduction-docker-web-developers",
    description:
      "Containerize your applications with Docker to ensure consistent environments from development through production.",
    image: "https://picsum.photos/seed/docker/800/500",
    category: "devops",
  },
  {
    id: 14,
    title: "Setting Up CI/CD with GitHub Actions",
    slug: "setting-up-cicd-github-actions",
    description:
      "Automate testing and deployment pipelines using GitHub Actions to ship code faster and with greater confidence.",
    image: "https://picsum.photos/seed/cicd/800/500",
    category: "devops",
  },
  {
    id: 15,
    title: "Deploying Next.js Apps to Vercel",
    slug: "deploying-nextjs-vercel",
    description:
      "A step-by-step walkthrough of deploying your Next.js application to Vercel with custom domains and environment variables.",
    image: "https://picsum.photos/seed/vercel/800/500",
    category: "devops",
  },
  {
    id: 16,
    title: "Monitoring Application Performance",
    slug: "monitoring-application-performance",
    description:
      "Keep your apps healthy with logging, error tracking, and performance monitoring tools that catch issues before users do.",
    image: "https://picsum.photos/seed/monitoring/800/500",
    category: "devops",
  },
  {
    id: 17,
    title: "Preparing for Your First Tech Interview",
    slug: "preparing-first-tech-interview",
    description:
      "Ace your coding interview with preparation strategies covering algorithms, system design, and behavioral questions.",
    image: "https://picsum.photos/seed/interview/800/500",
    category: "career",
  },
  {
    id: 18,
    title: "Building a Strong Developer Portfolio",
    slug: "building-strong-developer-portfolio",
    description:
      "Showcase your skills with a portfolio that highlights real projects, clear case studies, and measurable impact.",
    image: "https://picsum.photos/seed/portfolio/800/500",
    category: "career",
  },
  {
    id: 19,
    title: "Negotiating Your First Developer Salary",
    slug: "negotiating-first-developer-salary",
    description:
      "Learn how to research market rates, communicate your value, and negotiate compensation with confidence.",
    image: "https://picsum.photos/seed/salary/800/500",
    category: "career",
  },
  {
    id: 20,
    title: "Growing from Junior to Senior Developer",
    slug: "growing-junior-to-senior-developer",
    description:
      "Understand the skills, mindset, and leadership habits that help developers advance from junior roles to senior impact.",
    image: "https://picsum.photos/seed/senior/800/500",
    category: "career",
  },
];
