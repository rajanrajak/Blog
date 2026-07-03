export interface AuthorSeed {
  name: string;
  slug: string;
  bio: string;
  image: string | null;
}

export const authors: AuthorSeed[] = [
  {
    name: "Rajanrajak",
    slug: "rajanrajak",
    bio: "Full-stack developer and DevBlog creator focused on practical web development, AI tools, and developer productivity.",
    image: "https://placehold.co/160x160/4f46e5/ffffff.png?text=RR",
  },
  {
    name: "Maya Sharma",
    slug: "maya-sharma",
    bio: "Frontend engineer writing about responsive interfaces, design systems, and accessible user experiences.",
    image: "https://placehold.co/160x160/0f766e/ffffff.png?text=MS",
  },
  {
    name: "Alex Carter",
    slug: "alex-carter",
    bio: "Backend and DevOps specialist sharing lessons on deployment, databases, performance, and reliable systems.",
    image: "https://placehold.co/160x160/be123c/ffffff.png?text=AC",
  },
  {
    name: "Jordan Lee",
    slug: "jordan-lee",
    bio: "Technical writer covering career growth, productivity, and clear communication for developers.",
    image: null,
  },
];
