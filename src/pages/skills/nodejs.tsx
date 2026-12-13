import { SkillShowcase } from "@/components/SkillShowcase";

const nodejsProjects = [
  {
    name: "GraphQL API Server",
    description: "A backend server built with Node.js and Apollo Server, providing a GraphQL API for a client-side application to consume.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Web Scraper and Data Processor",
    description: "A script that scrapes data from multiple websites, processes it, and saves the structured information into a database.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "CLI Tool for Productivity",
    description: "A command-line interface tool built with Node.js to help manage tasks and notes directly from the terminal.",
    link: "#" // Replace with your actual project link
  }
];

export function NodejsSkillPage() {
  return (
    <SkillShowcase
      title={'Node.js Projects'}
      description={"I have experience building scalable and efficient back-end services with Node.js. Here are some projects I've developed."}
      projects={nodejsProjects}
    />
  );
}
