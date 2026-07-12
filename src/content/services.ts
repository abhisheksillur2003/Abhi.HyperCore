import { Layout, Code2, LineChart, GraduationCap, Puzzle, Smartphone } from "lucide-react";
import type { Service } from "@/types/content";

/*
  SERVICES — honest, level-appropriate offerings based on real skills.
*/

export const services: Service[] = [
  {
    title: "Web Development",
    description: "Responsive, hand-built websites using HTML, CSS, and JavaScript.",
    icon: Layout,
    deliverables: ["Responsive layouts", "Interactive UI", "Cross-device support"],
  },
  {
    title: "Python Development",
    description: "Scripts and small tools that automate and analyze — cleanly written.",
    icon: Code2,
    deliverables: ["Automation scripts", "Data pipelines", "Clean, readable code"],
  },
  {
    title: "Data Analysis & Viz",
    description: "Turning raw data into clear insight with Pandas and Matplotlib.",
    icon: LineChart,
    deliverables: ["Data cleaning", "Charts & dashboards", "Technical indicators"],
  },
  {
    title: "DSA Mentoring",
    description: "Helping others learn data structures and algorithms in Java.",
    icon: GraduationCap,
    deliverables: ["Concept sessions", "Guided practice", "Debugging help"],
  },
  {
    title: "Problem Solving",
    description: "Breaking down hard problems into clean, efficient solutions.",
    icon: Puzzle,
    deliverables: ["Algorithm design", "Complexity analysis", "Code optimization"],
  },
  {
    title: "Responsive UI",
    description: "Interfaces that look and work right on every screen size.",
    icon: Smartphone,
    deliverables: ["Mobile-first design", "Flexbox & grid", "Smooth navigation"],
  },
];
