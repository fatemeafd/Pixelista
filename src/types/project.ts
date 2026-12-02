export type Project = {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  tools: string[];
  tags: string[];
  lessonsLearned: string;
  members: string[];
  image?: string;
  github?: string;
  liveUrl?: string;
};