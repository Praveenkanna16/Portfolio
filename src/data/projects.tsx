import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowDownUpIcon, ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
  SiVite,
  SiNetlify,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiApachemaven,
  SiCplusplus,
  SiArduino,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import css from "styled-jsx/css";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  // +
  vite: {
    title: "Vite",
    bg: "black",
    fg: "white",
    icon: <SiVite />,
  },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/openai-svgrepo-com_white.svg" alt="OpenAI" />,
  },
  netlify: {
    title: "Netlify",
    bg: "black",
    fg: "white",
    icon: <SiNetlify />,
  },
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3 />,
  },
  bootstrap: {
    title: "Bootstrap",
    bg: "black",
    fg: "white",
    icon: <SiBootstrap />,
  },
  maven: {
    title: "Maven",
    bg: "black",
    fg: "white",
    icon: <SiApachemaven />,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/icons8-java.svg" alt="Java" />,
  },
  cplusplus: {
    title: "C++",
    bg: "black",
    fg: "white",
    icon: <SiCplusplus />,
  },
  arduino: {
    title: "Arduino",
    bg: "black",
    fg: "white",
    icon: <SiArduino />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  { // 01. E-Commerce Website
    id: "ecommerce",
    category: "MERN Stack",
    title: "E-Commerce Website",
    src: "/assets/projects-screenshots/ecommerce/placeholder.png",
    screenshots: ["placeholder.png"],
    live: "https://sarvam-exports.vercel.app/", // Keeping valid link for demo
    github: "https://github.com/Praveenkanna16/Sarvam-Exports",
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.html, PROJECT_SKILLS.css],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo, PROJECT_SKILLS.firebase],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            E-Commerce Website
          </TypographyP>
          <TypographyP className="font-mono ">
            Built a comprehensive e-commerce platform featuring secure authentication, dynamic product catalog, and
            shopping cart. Integrated REST APIs for real-time data and implemented a fully responsive UI for mobile
            and desktop users.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <p className="font-mono mb-2">
            • Secure Authentication: JWT-based user login and registration
            • Dynamic Catalog: Real-time product listings and filters
            • Shopping Cart: Full cart management with state persistence
            • Responsive UI: Optimized for all devices using Tailwind CSS
            • Admin Dashboard: Product and order management
          </p>
          <TypographyH3 className="my-4 mt-8">Tech Stack</TypographyH3>
          <p className="font-mono mb-2">
            Stack: MERN (MongoDB, Express, React, Node.js)
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/ecommerce/placeholder.png`,
            ]}
          />
        </div>
      );
    },
  },
  { // 02. CodeColab
    id: "codecolab",
    category: "MERN + WebSockets",
    title: "CodeColab",
    src: "/assets/projects-screenshots/codecolab/placeholder.png",
    screenshots: ["placeholder.png"],
    live: "https://snippet-colab.vercel.app/",
    github: "https://github.com/Praveenkanna16/SnippetColab",
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.html, PROJECT_SKILLS.css],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo, PROJECT_SKILLS.sockerio],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            CodeColab - Real-time Collaboration
          </TypographyP>
          <TypographyP className="font-mono ">
            Developed a real-time collaborative coding environment allowing multiple users to edit code simultaneously
            with syntax highlighting.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <p className="font-mono mb-2">
            • Real-time Editing: Synchronized code changes via WebSockets (Socket.io)
            • Syntax Highlighting: Support for multiple languages using Monaco Editor
            • Room Management: Create and join private coding sessions
            • Chat Feature: Built-in communication for collaborators
          </p>
          <TypographyH3 className="my-4 mt-8">Tech Stack</TypographyH3>
          <p className="font-mono mb-2">
            Stack: MERN, Socket.io, Monaco Editor
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codecolab/placeholder.png`,
            ]}
          />
        </div>
      );
    },
  },
  { // 03. SCM System for Textile Exports
    id: "scmsystem",
    category: "MERN Stack",
    title: "SCM System for Textile Exports",
    src: "/assets/projects-screenshots/scmsystem/placeholder.png",
    screenshots: ["placeholder.png"],
    live: "https://sarvam-exports.vercel.app/",
    github: "https://github.com/Praveenkanna16/Sarvam-Exports",
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            SCM System for Textile Exports
          </TypographyP>
          <TypographyP className="font-mono ">
            Engineered a supply chain management system to track inventory, handle shipments, and manage vendor
            invoicing efficiently.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <p className="font-mono mb-2">
            • Inventory Tracking: Real-time stock monitoring
            • Shipment Management: End-to-end logistics tracking
            • Vendor Invoicing: Automated invoice generation and management
            • Data Visualization: Analytics dashboard for supply chain metrics
          </p>
          <TypographyH3 className="my-4 mt-8">Tech Stack</TypographyH3>
          <p className="font-mono mb-2">
            Stack: MERN (MongoDB, Express, React, Node.js)
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/scmsystem/placeholder.png`,
            ]}
          />
        </div>
      );
    },
  },
  { // 04. GenAI Web App
    id: "genai",
    category: "AI Application",
    title: "GenAI Web App",
    src: "/assets/projects-screenshots/genai/placeholder.png",
    screenshots: ["placeholder.png"],
    live: "https://praveenkannakr.dev/", // Placeholder link
    github: "https://github.com/Praveenkanna16",
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.openai],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            GenAI Web App
          </TypographyP>
          <TypographyP className="font-mono ">
            Developing a generative AI application exploring prompt engineering, structured outputs, and RAG pipelines
            using vector databases.
          </TypographyP>
          <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
            <Button variant={"outline"} size={"sm"} disabled>
              In Progress
            </Button>
          </div>
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <p className="font-mono mb-2">
            • Prompt Engineering: Optimized system prompts for accurate outputs
            • RAG Pipeline: Retrieval Augmented Generation with vector stores
            • Structured Output: Consistent JSON responses for UI integration
          </p>
          <TypographyH3 className="my-4 mt-8">Tech Stack</TypographyH3>
          <p className="font-mono mb-2">
            Stack: Next.js, Python, OpenAI API, Vector DB
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/myportfolio/landing.png`,
            ]}
          />
        </div>
      );
    },
  },
  { // 05. 3D Portfolio Website
    id: "portfolio",
    category: "React, Three.js",
    title: "3D Portfolio Website",
    src: "/assets/projects-screenshots/genai/placeholder.png",
    screenshots: ["placeholder.png", "skills.png", "projects.png"],
    live: "https://praveenkannakr.dev/",
    github: "https://github.com/Praveenkanna16/3D-interactive-portfolio",
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.shadcn,
        PROJECT_SKILLS.aceternity,
        PROJECT_SKILLS.framerMotion,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.spline,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            3D Portfolio Website
          </TypographyP>
          <TypographyP className="font-mono ">
            Created an immersive 3D portfolio with smooth navigation and interactive animations, fully deployed for production.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">
            Beautiful 3D Objects{" "}
          </TypographyH3>
          <p className="font-mono mb-2">
            Experience the interactive 3D keyboard that showcases my skills in a unique way.
            Each keycap reveals different technologies I work with, creating an engaging
            and memorable user experience.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/myportfolio/landing.png`,
              `${BASE_PATH}/myportfolio/skills.png`,
            ]}
          />
          <TypographyH3 className="my-4 ">Modern Design</TypographyH3>
          <p className="font-mono mb-2">
            Clean, modern interface with smooth animations and responsive design.
          </p>
          <SlideShow images={[`${BASE_PATH}/myportfolio/navbar.png`]} />
          <TypographyH3 className="my-4 mt-8">Projects Showcase</TypographyH3>

          <p className="font-mono mb-2">
            A curated collection of my best work — showcasing full-stack development skills.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/myportfolio/projects.png`,
              `${BASE_PATH}/myportfolio/project.png`,
            ]}
          />
        </div>
      );
    },
  },
];
export default projects;
