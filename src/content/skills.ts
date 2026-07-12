import { Code2, Boxes, Layout, LineChart, Wrench, Gamepad2 } from "lucide-react";
import type { SkillCategory } from "@/types/content";

/*
  SKILLS — real skills from Abhishek's résumé.
  Levels are self-assessed proficiencies; tune them to taste.
*/

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: Code2,
    description: "The core of how I build and reason about software.",
    skills: [
      { name: "Java", level: 85 },
      { name: "Python", level: 85 },
      { name: "C", level: 75 },
      { name: "SQL", level: 75 },
    ],
  },
  {
    id: "foundations",
    title: "CS Foundations",
    icon: Boxes,
    description: "Data structures and algorithms — the fundamentals I mentor.",
    skills: [
      { name: "Data Structures", level: 85 },
      { name: "Algorithms", level: 82 },
      { name: "Problem Solving", level: 84 },
      { name: "OOP", level: 80 },
    ],
  },
  {
    id: "web",
    title: "Web Development",
    icon: Layout,
    description: "Responsive, interactive interfaces built from the ground up.",
    skills: [
      { name: "HTML", level: 85 },
      { name: "CSS", level: 82 },
      { name: "JavaScript", level: 75 },
      { name: "Responsive Design", level: 80 },
    ],
  },
  {
    id: "data-ai",
    title: "Data & AI",
    icon: LineChart,
    description: "Analyzing and visualizing data with Python's scientific stack.",
    skills: [
      { name: "NumPy", level: 80 },
      { name: "Pandas", level: 80 },
      { name: "Matplotlib", level: 78 },
      { name: "PyTorch", level: 60 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: Wrench,
    description: "A focused, everyday toolchain.",
    skills: [
      { name: "VS Code", level: 88 },
      { name: "Git", level: 75 },
      { name: "LeetCode", level: 82 },
    ],
  },
  {
    id: "extra",
    title: "Also Explored",
    icon: Gamepad2,
    description: "Learning by building beyond the coursework.",
    skills: [
      { name: "PyGame", level: 70 },
      { name: "mplfinance", level: 72 },
      { name: "Full Stack (learning)", level: 65 },
    ],
  },
];
