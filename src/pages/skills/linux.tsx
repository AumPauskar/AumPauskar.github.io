import { SkillShowcase } from "@/components/SkillShowcase";

const linuxProjects = [
  {
    name: "Bash Scripting for Automation",
    description: "A collection of Bash scripts for automating routine tasks like backups, file management, and system monitoring.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Web Server Setup",
    description: "A guide and script for setting up a full LEMP (Linux, Nginx, MySQL, PHP) stack on a virtual private server from scratch.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Customized Development Environment",
    description: "Documentation of my personal Linux development setup, including shell customization, dotfiles management, and essential tools.",
    link: "#" // Replace with your actual project link
  }
];

export function LinuxSkillPage() {
  return (
    <SkillShowcase
      title={'Linux & Scripting Projects'}
      description={'I am comfortable in a Linux environment and proficient with the command line. Here are some projects that showcase my scripting and administration skills.'}
      projects={linuxProjects}
    />
  );
}
