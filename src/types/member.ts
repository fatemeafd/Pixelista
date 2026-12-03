export type Member = {
  slug: string;
  name: string;
  role: string;
  skills: string[];
  image: string;
  bio: string;
  github: string;
  linkedin: string;
  resume: string;
  education: string[];
  email: string;
  projects: MemberProject[];
};

export type MemberProject = {
  id: string;
  title: string;
  summary: string;
};
