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
    icon: <img src="assets/icons/openai-svgrepo-com_white.svg" alt="OpenAI"/>,
  },
  netlify: {
    title: "Netlify",
    bg: "black",
    fg: "white",
    icon: <SiNetlify/>,
  },
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5/>,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3/>,
  },
  bootstrap: {
    title: "Bootstrap",
    bg: "black",
    fg: "white",
    icon: <SiBootstrap/>,
  },
  maven: {
    title: "Maven",
    bg: "black",
    fg: "white",
    icon: <SiApachemaven/>,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/icons8-java.svg" alt="Java"/>,
  },
  cplusplus: {
    title: "C++",
    bg: "black",
    fg: "white",
    icon: <SiCplusplus/>,
  },
  arduino: {
    title: "Arduino",
    bg: "black",
    fg: "white",
    icon: <SiArduino/>,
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
  { // 01. Sarvam Exports project
    id: "sarvamexports",
    category: "B2B Digital Showroom",
    title: "Sarvam Exports",
    src: "/assets/projects-screenshots/sarvamexports/1.png",
    screenshots: ["1.png", "2.png", "3.png", "4.png", "5.png"],
    live: "https://sarvam-exports.vercel.app/",
    github: "https://github.com/Praveenkanna16/Sarvam-Exports",
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.html, PROJECT_SKILLS.css],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo, PROJECT_SKILLS.firebase],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Sarvam Exports - A B2B Digital Showroom
          </TypographyP>
          <TypographyP className="font-mono ">
            I built this project to create a modern, elegant, and highly interactive web presence for a home textile export company. 
            The goal wasn't just to build another e-commerce site, but a proper B2B digital showroom designed to impress 
            international clients and generate business inquiries. The entire experience is crafted to feel high-end and unique, 
            from the "stitching machine" loading animation to the immersive, full-screen product carousel.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <p className="font-mono mb-2">
            • Creative Preloader: A unique "stitching machine" animation that draws the brand name on first load
            • Unfolding Fabric Hero: An artistic "unfolding fabric" animation on the homepage
            • Immersive Product Carousel: A full-screen, interactive carousel to showcase products
            • Interactive Contact Form: A guided, multi-step inquiry form
            • Secure Admin Dashboard: Full product management with CRUD operations
            • Image Uploads: Seamlessly uploads product images to Cloudinary
            • Protected Routes: Uses JWT for secure admin access
          </p>
          <TypographyH3 className="my-4 mt-8">Tech Stack</TypographyH3>
          <p className="font-mono mb-2">
            Frontend: React, React Router, Redux Toolkit<br/>
            Backend: Node.js, Express.js<br/>
            Database: MongoDB with Mongoose<br/>
            Image Hosting: Cloudinary<br/>
            Authentication: JWT & bcryptjs
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/sarvamexports/1.png`,
              `${BASE_PATH}/sarvamexports/2.png`,
              `${BASE_PATH}/sarvamexports/3.png`,
              `${BASE_PATH}/sarvamexports/4.png`,
              `${BASE_PATH}/sarvamexports/5.png`,
            ]}
          />
        </div>
      );
    },
  },
  { // 02. SnippetColab project
    id: "snippetcolab",
    category: "Code Collaboration Platform",
    title: "SnippetColab",
    src: "/assets/projects-screenshots/snippetcolab/1.png",
    screenshots: ["1.png", "2.png", "3.png", "4.png", "5.png"],
    live: "https://snippet-colab.vercel.app/",
    github: "https://github.com/Praveenkanna16/SnippetColab",
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.html, PROJECT_SKILLS.css],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo, PROJECT_SKILLS.firebase],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            SnippetColab - Code Collaboration Platform
          </TypographyP>
          <TypographyP className="font-mono ">
            My full-stack project to solve that big headache: where did that code snippet go?! I built this proper hub for dev teams 
            to save, review, and comment on code in one place. It features a rich Monaco editor (just like in VS Code!) for a great 
            coding experience. Built on the MERN stack (React, Node.js, Express, MongoDB).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <p className="font-mono mb-2">
            • Rich Monaco Editor: VS Code-like coding experience
            • Code Snippet Management: Save, organize, and categorize code snippets
            • Team Collaboration: Share and comment on code with team members
            • Search & Filter: Find snippets quickly with advanced search
            • Syntax Highlighting: Support for multiple programming languages
            • User Authentication: Secure login and user management
            • Real-time Updates: Live collaboration features
          </p>
          <TypographyH3 className="my-4 mt-8">Tech Stack</TypographyH3>
          <p className="font-mono mb-2">
            Frontend: React, Monaco Editor, Tailwind CSS<br/>
            Backend: Node.js, Express.js<br/>
            Database: MongoDB with Mongoose<br/>
            Authentication: JWT & bcryptjs<br/>
            Deployment: Vercel (Frontend), Render (Backend)
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/snippetcolab/1.png`,
              `${BASE_PATH}/snippetcolab/2.png`,
              `${BASE_PATH}/snippetcolab/3.png`,
              `${BASE_PATH}/snippetcolab/4.png`,
              `${BASE_PATH}/snippetcolab/5.png`,
            ]}
          />
        </div>
      );
    },
  },
  // { // 03. Portfolio project
  //   id: "portfolio",
  //   category: "Portfolio",
  //   title: "My Portfolio",
  //   src: "/assets/projects-screenshots/myportfolio/landing.png",
  //   screenshots: ["landing.png", "skills.png", "projects.png"],
  //   live: "https://praveenkannakr.dev/",
  //   github: "https://github.com/Praveenkanna16/3D-interactive-portfolio",
  //   skills: {
  //     frontend: [
  //       PROJECT_SKILLS.ts,
  //       PROJECT_SKILLS.next,
  //       PROJECT_SKILLS.shadcn,
  //       PROJECT_SKILLS.aceternity,
  //       PROJECT_SKILLS.framerMotion,
  //       PROJECT_SKILLS.tailwind,
  //       PROJECT_SKILLS.spline,
  //     ],
  //     backend: [],
  //   },
  //   get content() {
  //     return (
  //       <div>
  //         <TypographyP className="font-mono ">
  //           Welcome to my digital playground, where creativity meets code in the
  //           most innovative way possible.
  //         </TypographyP>
  //         <ProjectsLinks live={this.live} repo={this.github} />
  //         <TypographyH3 className="my-4 mt-8">
  //           Beautiful 3D Objects{" "}
  //         </TypographyH3>
  //         <p className="font-mono mb-2">
  //           Experience the interactive 3D keyboard that showcases my skills in a unique way. 
  //           Each keycap reveals different technologies I work with, creating an engaging 
  //           and memorable user experience.
  //         </p>
  //         <SlideShow
  //           images={[
  //             `${BASE_PATH}/myportfolio/landing.png`,
  //             `${BASE_PATH}/myportfolio/skills.png`,
  //           ]}
  //         />
  //         <TypographyH3 className="my-4 ">Modern Design</TypographyH3>
  //         <p className="font-mono mb-2">
  //           Clean, modern interface with smooth animations and responsive design.
  //         </p>
  //         <SlideShow images={[`${BASE_PATH}/myportfolio/navbar.png`]} />
  //         <TypographyH3 className="my-4 mt-8">Projects Showcase</TypographyH3>

  //         <p className="font-mono mb-2">
  //           A curated collection of my best work — showcasing full-stack development skills.
  //         </p>
  //         <SlideShow
  //           images={[
  //             `${BASE_PATH}/myportfolio/projects.png`,
  //             `${BASE_PATH}/myportfolio/project.png`,
  //           ]}
  //         />
  //         <p className="font-mono mb-2 mt-8 text-center">
  //           This portfolio represents my passion for creating exceptional digital experiences.
  //         </p>
  //       </div>
  //     );
  //   },
  // },
];
export default projects;
