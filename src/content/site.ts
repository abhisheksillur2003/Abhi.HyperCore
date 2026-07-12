import { Github, Linkedin, Mail, Phone } from "lucide-react";
import type { SiteConfig } from "@/types/content";

/*
  ------------------------------------------------------------------
  SITE CONTENT — real details for Abhishek S Illur.
  Two links still need real URLs (marked TODO): GitHub + the exact
  LinkedIn profile URL. Everything else is from the résumé.
  ------------------------------------------------------------------
*/

export const site: SiteConfig = {
  name: "Abhishek S Illur",
  brand: "ABHI.HYPERCORE",
  brandParts: { mark: "ABHI", core: "HYPERCORE" },

  roles: ["Software Engineer", "Full Stack Developer", "Python Developer", "Problem Solver"],

  tagline: "I build clean, efficient software that solves real problems.",

  valueProp:
    "Computer Science graduate and software engineer with strong programming fundamentals in Java, Python, and SQL. I build, debug, and optimize applications with a focus on clean, maintainable code — and a passion for turning real-world problems into scalable, efficient solutions.",

  bio: [
    "I'm a software engineer and 2025 Computer Science graduate who cares about fundamentals — data structures, algorithms, and writing code that's clear enough for the next person to build on.",
    "I've worked hands-on across Java, Python, C, and SQL, and I've mentored 150–200 students through data structures and algorithms as a Teaching Assistant. Explaining hard concepts simply made me a sharper engineer — you don't really understand something until you can teach it.",
    "I build to learn: a Python stock-analysis toolkit, a responsive portfolio from scratch, and steady practice on problem-solving. I'm looking for a team where I can keep growing and ship software that matters.",
  ],

  email: "abhisheksillur2003@gmail.com",
  location: "Bangalore, India",
  availability: "Open to full-time software roles",
  resumeUrl: "/resume.pdf",
  url: "https://abhi-hypercore.vercel.app",

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/abhisheksillur2003",
      handle: "abhisheksillur2003",
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abhishek-s-illur-9457ba245",
      handle: "abhishek-s-illur",
      icon: Linkedin,
    },
    { label: "Email", href: "mailto:abhisheksillur2003@gmail.com", handle: "Email", icon: Mail },
    { label: "Phone", href: "tel:+916361962641", handle: "+91 63619 62641", icon: Phone },
  ],

  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Services", href: "#services" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
};
