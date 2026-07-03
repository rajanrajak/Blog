export interface Category {
  id: number;
  title: string;
  slug: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: 1,
    title: "Web Development",
    slug: "web-development",
    description:
      "Tutorials, guides, and insights on building modern web applications with JavaScript, React, and Next.js.",
  },
  {
    id: 2,
    title: "Design",
    slug: "design",
    description:
      "Explore UI/UX principles, typography, color theory, and design systems for creating beautiful digital experiences.",
  },
  {
    id: 3,
    title: "Productivity",
    slug: "productivity",
    description:
      "Tips and tools to help developers work smarter, manage time effectively, and maintain a healthy work-life balance.",
  },
  {
    id: 4,
    title: "DevOps",
    slug: "devops",
    description:
      "Learn about CI/CD pipelines, cloud infrastructure, containerization, and deployment strategies for modern apps.",
  },
  {
    id: 5,
    title: "Career",
    slug: "career",
    description:
      "Advice on growing your tech career, interviewing, networking, and navigating the ever-changing software industry.",
  },
];
