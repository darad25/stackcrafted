import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "char-gpt-pytorch",
    title: "Character Level GPT from Scratch",
    description:
      "Built a character level Transformer language model from scratch in PyTorch, progressing from a bigram baseline with single head self attention to a multi-head GPT architecture trained on Tiny Shakespeare.",
    role: "Machine Learning",
    tags: ["Python", "PyTorch", "Transformers", "NLP"],
    links: [
      { label: "Code", href: "https://github.com/darad25/char-gpt-pytorch" },
    ],
    period: { year: "2026" },
    highlights: [
      "Implemented character level tokenization, batch sampling and periodic train/validation loss evaluation on a 90/10 dataset split.",
      "Built causal self attention, multi-head attention, feed-forward layers, residual Transformer blocks with LayerNorm and dropout, and custom weight initialization in PyTorch.",
      "Trained both a single head bigram baseline (bigram.py) and a 6 layer, 6 head Transformer (gpt.py) with AdamW and generated text autoregressively.",
    ],
  },
  {
    slug: "Steezely – AI Virtual Try-On App",
    title: "Steezely – AI Virtual Try-On App",
    description:
      "Developed an AI-driven virtual try-on platform that helps users visualize fashion items before purchasing.",
    role: "fullstack",
    tags: ["Dart", "C++", "CMake"],
    links: [{ label: "Live", href: "https://apps.apple.com/us/app/steezely-virtual-try-on/id6745189848" }],
    period: { year: "2025" },
    highlights: [
      "Developed an AI-driven virtual try-on platform that helps users visualize fashion items before purchasing",
    ],
  },
  {
    slug: "Steezely – AI Virtual Try-On",
    title: "Steezely – AI Virtual Try-On",
    description:
      "Developed an AI-driven virtual try-on platform that helps users visualize fashion items before purchasing.",
    role: "fullstack",
    tags: ["Next Js", "Node Js", "TypeScript", "Tailwind CSS"],
    links: [{ label: "Live", href: "https://steezely.com" }],
    period: { year: "2025" },
    highlights: [
      "Developed an AI-driven virtual try-on platform that helps users visualize fashion items before purchasing",
    ],
  },
  {
    slug: "E-Commerce Web Application",
    title: "E-Commerce Web Application",
    description:
      "Developed a dynamic and responsive e-commerce platform using React.js, Node.js, and JavaScript.",
    role: "fullstack",
    tags: ["React.js", "JavaScript", "Node Js"],
    links: [
      { label: "Live", href: "https://fashion-ecommerce-web.netlify.app/" },
      { label: "Code", href: "https://github.com/darad25/Fashion-ecommerce" }],
    period: { year: "2022" },
    highlights: [
      "Developed a dynamic and responsive e-commerce platform using React.js, Node.js, and JavaScript.",
    ],
  },
  {
    slug: "Aura-Analytics-dashboard",
    title: "Aura Analytics Dashboard",
    description:
      "A high fidelity, performance optimized analytics platform, real time monitoring and data visualization.",
    role: "frontend",
    tags: ["Next.js", "React 19", "Recharts", "Vanilla CSS", "Lucide React"],
    links: [
      { label: "Live", href: "https://user-analytic.netlify.app/" },
      { label: "Code", href: "https://github.com/darad25/analytics" }],
    period: { year: "2025" },
    highlights: [
      "A high-fidelity, performance-optimized analytics platform built with Next.js 16 and React 19, featuring real-time monitoring and advanced data visualization.",
    ],
  },
  {
    slug: "e-commerce-ops-console",
    title: "E-Commerce Ops Console",
    description:
      "A professional internal dashboard for managing e-commerce operations, featuring real time analytics, order tracking and inventory management.",
    role: "fullstack",
    tags: ["React 19", "TypeScript", "Vite", "Operational UI"],
    links: [
      { label: "Live", href: "https://operation-console.netlify.app/" },
      { label: "Code", href: "https://github.com/darad25/ops-console" }],
    period: { year: "2025" },
    highlights: [
      "A professional internal dashboard for managing e-commerce operations, featuring real-time analytics, order tracking and inventory management.",
    ],
  },
  {
    slug: "Daily-Path-gamified-productivity",
    title: "Daily Path for web",
    description:
      "An immersive, RPG inspired productivity engine. Transmute daily disciplines into legendary progress.",
    role: "frontend",
    tags: ["React 19", "Vite", "Framer Motion", "Vanilla CSS", "Lucide React", "Canvas Confetti"],
    links: [
      { label: "Live", href: "https://daily-path.netlify.app/" },
      { label: "Code", href: "https://github.com/darad25/gamified-app" }],
    period: { year: "2025" },
    highlights: [
      "An immersive, RPG-inspired productivity engine. Transmute daily disciplines into legendary progress through an evolving quest map and mastery-based growth system.",
    ],
  },
  {
    slug: "python-data-analytics-suite",
    title: "Python Data Analytics and ML Suite",
    description:
      "A comprehensive collection of data science projects and automated scripts focusing on deep data insights, statistical modeling, and computer vision.",
    role: "Data Scientist / Backend Developer",
    tags: ["Python", "Tableau", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "OpenCV"],
    links: [{ label: "Code", href: "https://github.com/darad25/PythonFiles" }],
    period: { year: "2026" },
    highlights: [
      "Engineered data pipelines to analyze complex datasets, including Olympic historical trends, COVID-19 global statistics, IPL auction data and athlete performance using Pandas and NumPy.",
    ],
  },
  {
    slug: "trademl-autonomous-committee",
    title: "Autonomous 3-Stage Committee Trading Engine",
    description:
      "A high performance cryptocurrency trading engine featuring a 3-stage Machine Learning committee architecture for risk mitigated autonomous execution.",
    role: "Machine Learning",
    tags: ["Python", "Scikit-learn", "Binance API", "Pandas", "NumPy", "Random Forest", "Feature Engineering"],
    links: [{ label: "Code", href: "https://github.com/darad25/Trade-machine-learning" }],
    period: { year: "2026" },
    highlights: [
      "Engineered a unique 3-stage 'Committee' architecture (Scout, Auditor, Judge) that mandates consensus among specialized LR and RF models to filter false signals and mitigate variance.",
    ],
  }


  // {
  //   slug: "CredaTech Hub",
  //   title: "CredaTech Hub",
  //   description:
  //     "Developed an interactive web platform that allows users to sign up for a UI/UX design bootcamp.",
  //   role: "frontend",
  //   tags: ["Next Js", "Node Js", "TypeScript", "Tailwind CSS"],
  //   links: [{ label: "Live", href: "https://credatechhub.com" }],
  //   period: { year: "2025" },
  //   highlights: [
  //     "Developed an interactive web platform that allows users to sign up for UI/UX design classes and access learning resources seamlessly.",
  //   ],
  // },
  // {
  //   slug: "Real Estate Website",
  //   title: "Real Estate Website",
  //   description: "Built a single-page real estate website with a clean, responsive layout.",
  //   role: "frontend",
  //   tags: ["Next Js", "Node Js", "TypeScript", "Tailwind CSS"],
  //   links: [
  //     { label: "Live", href: "https://realestate44.netlify.app/" }],
  //   period: { year: "2022" },
  // },
];


