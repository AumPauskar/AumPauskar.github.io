import { SkillShowcase } from "@/components/SkillShowcase";

const javaProjects = [
  {
    name: "Library Management System",
    description: "A desktop application built with Java and Swing for managing books, borrowers, and library inventory.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Android Fitness Tracker",
    description: "A native Android application written in Java to track workouts, log exercises, and monitor progress over time.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Web Scraper with Jsoup",
    description: "A simple web scraper that extracts data from websites using the Jsoup library, demonstrating HTML parsing in Java.",
    link: "#" // Replace with your actual project link
  }
];

export function JavaSkillPage() {
  return (
    <SkillShowcase
      title={'Java Projects'}
      description={"I have a solid understanding of Java's core concepts and have used it for desktop and Android development. Here are some of my projects."}
      projects={javaProjects}
    />
  );
}
