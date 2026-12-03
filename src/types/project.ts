import type { Member } from "./member";

export type Project = {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  tools: string[];
  tags: string[];
  lessonsLearned: string;
  members: Member["slug"][];
  image?: string;
  github?: string;
  liveUrl?: string;
};
