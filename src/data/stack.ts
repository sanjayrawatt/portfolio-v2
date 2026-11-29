import typescript from "../assets/logos/typescript-logo.svg";
import nodejs from "../assets/logos/nodejs-logo.svg";
import nestjs from "../assets/logos/nestjs-logo.svg";
import angular from "../assets/logos/angular-logo.svg";
import nextjs from "../assets/logos/nextjs-logo.svg";
import react from "../assets/logos/react-logo.svg";
import mysql from "../assets/logos/mysql-logo.svg";
import redis from "../assets/logos/redis-logo.svg";
import socketio from "../assets/logos/socketio-logo.svg";
import aws from "../assets/logos/aws-logo.svg";
import awsDark from "../assets/logos/aws-logo-dark.svg";
import docker from "../assets/logos/docker-logo.svg";
import github from "../assets/logos/github-logo.svg";

export interface Tool {
  name: string;
  logo: string;
  darkLogo?: string;
  mono?: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const tools: Tool[] = [
  { name: "TypeScript", logo: typescript },
  { name: "Node.js", logo: nodejs },
  { name: "NestJS", logo: nestjs },
  { name: "Angular", logo: angular },
  { name: "Next.js", logo: nextjs, mono: true },
  { name: "React", logo: react },
  { name: "MySQL", logo: mysql },
  { name: "Redis", logo: redis },
  { name: "Socket.io", logo: socketio, mono: true },
  { name: "AWS", logo: aws, darkLogo: awsDark },
  { name: "Docker", logo: docker },
  { name: "GitHub", logo: github },
];

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "C++", "C", "Python"] },
  {
    title: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "FastAPI", "Socket.io", "TypeORM", "REST APIs", "JWT", "Swagger"],
  },
  { title: "Frontend", items: ["Angular", "React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Cloud and tools", items: ["AWS Lambda", "AWS S3", "Docker", "Git", "GitHub", "Postman"] },
  { title: "Testing", items: ["Jest", "Unit testing", "Integration testing"] },
  { title: "AI and data", items: ["OpenAI API", "Gemini API", "Scikit-learn", "XGBoost", "Pandas", "NumPy"] },
];
