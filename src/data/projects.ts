import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "sample-portfolio",
    title: "Portfolio Website",
    description: "وب‌سایت معرفی اعضای تیم و پروژه‌ها",
    problem: "نیاز به معرفی مهارت‌ها و نمونه‌کارهای اعضای تیم",
    solution: "طراحی یک وب‌سایت واکنش‌گرا با React",
    tools: ["React", "TypeScript", "CSS"],
    tags: ["Frontend", "React"],
    lessonsLearned: "مدیریت کامپوننت‌ها و مسیریابی در React",
    members: ["fateme", "Elena"],
  },
  {
    id: "sample-dashboard",
    title: "Management Dashboard",
    description: "داشبورد مدیریت و نمایش اطلاعات",
    problem: "دسترسی دشوار به اطلاعات مدیریتی",
    solution: "طراحی داشبورد با رابط کاربری ساده",
    tools: ["TypeScript", "CSS"],
    tags: ["Dashboard", "Frontend"],
    lessonsLearned: "طراحی رابط کاربری و مدیریت داده‌ها",
    members: ["Kimia", "Vania"],
  },
  {
    id: "sample-testing",
    title: "Automated Testing",
    description: "آزمایش خودکار عملکرد وب‌سایت",
    problem: "زمان‌بر بودن آزمون‌های دستی",
    solution: "خودکارسازی سناریوهای آزمون",
    tools: ["Playwright", "TypeScript"],
    tags: ["Testing", "Automation"],
    lessonsLearned: "نوشتن سناریوهای آزمون قابل تکرار",
    members: ["fateme"],
  },
];