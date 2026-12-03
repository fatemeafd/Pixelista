import type { Member } from "./member";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  authorSlug: Member["slug"];
  date: string;
  tags: string[];
};