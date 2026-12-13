import { SkillShowcase } from "@/components/SkillShowcase";

const reactProjects = [
  {
    name: "E-commerce Storefront",
    description: "A fully functional e-commerce front-end built with React, featuring product listings, a shopping cart, and state management with Context API.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "This Portfolio Website",
    description: "The very portfolio you are browsing now, built with React, TypeScript, and Tailwind CSS to showcase my skills and projects.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Real-time Dashboard",
    description: "A dashboard application that consumes a WebSocket API to display real-time data updates without needing to refresh the page.",
    link: "#" // Replace with your actual project link
  }
];

export function ReactSkillPage() {
  return (
    <SkillShowcase
      title={'React Projects'}
      description={'I have a strong command of React for building modern, component-based user interfaces. Here are a few projects that demonstrate my capabilities.'}
      projects={reactProjects}
    />
  );
}
