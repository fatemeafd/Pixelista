import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "pixelista",
    title: "Pixelista",
    description:
      "وب‌سایت گروهی معرفی اعضای تیم، رزومه‌ها، پروژه‌ها و مقالات تخصصی",
    problem:
      "نیاز به بستری یکپارچه برای معرفی مهارت‌ها و نمونه‌کارهای اعضای تیم",
    solution:
      "توسعه یک وب‌سایت واکنش‌گرا با معماری کامپوننت‌محور، مسیریابی پویا و قابلیت جستجو و فیلتر پروژه‌ها",
    tools: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "CSS",
      "Git",
      "Vitest",
    ],
    tags: ["Frontend", "React", "Teamwork", "Portfolio", "Testing"],
    lessonsLearned:
      "توسعه گروهی، مدیریت شاخه‌های Git، طراحی کامپوننت‌های قابل استفاده مجدد، مدیریت وضعیت در URL و آزمون نرم‌افزار",
    members: ["fateme", "Elena", "Kimia", "Vania"],
    github: "https://github.com/fatemeafd/Pixelista",
  },
  {
    id: "fateme-supermarket",
    title: "فروشگاه اینترنتی فاطمه",
    description: "اطلاعات پروژه به‌زودی تکمیل خواهد شد.",
    problem: "",
    solution: "",
    tools: [],
    tags: ["Frontend", "E-commerce"],
    lessonsLearned: "",
    members: ["fateme"],
  },
  {
    id: "tracer-bullet",
    title: "فروشگاه اینترنتی پرتقال (Tracer Bullet)",
    description:
      "فروشگاه اینترنتی سوپرمارکت با قابلیت مشاهده محصولات و مدیریت سبد خرید",
    problem:
      "نیاز به طراحی یک فروشگاه اینترنتی با رابط کاربری مناسب و مدیریت وضعیت خرید",
    solution:
      "پیاده‌سازی فروشگاه با React، مسیریابی، مدیریت وضعیت سبد خرید، اتصال به API و استقرار با Docker و Vercel",
    tools: [
      "React",
      "TypeScript",
      "TanStack Router",
      "Zustand",
      "Vite",
      "Docker",
      "Vercel",
      "GitHub Actions",
    ],
    tags: ["Frontend", "React", "E-commerce", "CI/CD", "Docker"],
    lessonsLearned:
      "مدیریت وضعیت، مسیریابی پیشرفته، ارتباط با API، توسعه مرحله‌ای، کانتینرسازی و استقرار خودکار",
    members: ["Elena"],
    github: "https://github.com/elenamomeni-art/tracer-bullet-shop",
    liveUrl: "https://tracer-bullet-shop.vercel.app/",
  },
  {
    id: "kimia-supermarket",
    title: "فروشگاه اینترنتی کیمیا",
    description: "اطلاعات پروژه به‌زودی تکمیل خواهد شد.",
    problem: "",
    solution: "",
    tools: [],
    tags: ["Frontend", "E-commerce"],
    lessonsLearned: "",
    members: ["Kimia"],
  },
  {
    id: "vania-supermarket",
    title: "فروشگاه اینترنتی وانیا",
    description: "اطلاعات پروژه به‌زودی تکمیل خواهد شد.",
    problem: "",
    solution: "",
    tools: [],
    tags: ["Frontend", "E-commerce"],
    lessonsLearned: "",
    members: ["Vania"],
  },
];
