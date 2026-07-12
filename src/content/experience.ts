import type { ExperienceItem, EducationItem, Certification } from "@/types/content";

/*
  EXPERIENCE, EDUCATION & CERTIFICATIONS — from Abhishek's résumé.
  NOTE: the résumé lists the TA internship as "August 2025 – February 2025";
  read as Aug 2024 – Feb 2025 below. Adjust if the dates differ.
*/

export const experience: ExperienceItem[] = [
  {
    company: "Jainemo Pvt. Ltd. — Apna College",
    role: "Teaching Assistant Intern",
    period: "Aug 2024 — Feb 2025",
    location: "Remote",
    summary:
      "Mentored students through Data Structures and Algorithms in Java, running doubt-resolution sessions and guided coding practice.",
    achievements: [
      "Supported 150–200 students learning DSA in Java through structured doubt-resolution and guided practice.",
      "Explained core topics — arrays, recursion, linked lists, stacks, queues, trees, sorting, and searching — with practical coding examples.",
      "Helped students debug Java programs, find logical errors, and refine their problem-solving approach.",
      "Collaborated with the instructional team to give consistent support so students could apply concepts effectively.",
    ],
    stack: ["Java", "Data Structures", "Algorithms", "LeetCode", "VS Code"],
  },
];

export const education: EducationItem[] = [
  {
    institution: "Cambridge Institute of Technology — North Campus, Bangalore",
    degree: "B.E., Computer Science and Engineering",
    period: "Graduated 2025",
    details: "CGPA: 7.4 / 10",
    achievements: [
      "Built a strong foundation in data structures, algorithms, and software development.",
      "Applied coursework through hands-on Python and web development projects.",
    ],
  },
];

export const certifications: Certification[] = [
  { title: "Java (Basics)", issuer: "HackerRank", year: "2024" },
  { title: "CSS", issuer: "HackerRank", year: "2024" },
  { title: "AI Skill Challenge", issuer: "Microsoft", year: "2025" },
];
