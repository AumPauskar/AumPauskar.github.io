import { SkillShowcase } from "@/components/SkillShowcase";

const dockerProjects = [
  {
    name: "Multi-Container Web App",
    description: "A full-stack application composed of a React front-end, Node.js API, and a database, all orchestrated with Docker Compose.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "CI/CD Pipeline with Docker",
    description: "A project demonstrating a continuous integration and deployment pipeline that builds and pushes Docker images to a registry.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Containerized Python Script",
    description: "A simple, reproducible data processing script packaged into a lightweight Docker container for easy execution anywhere.",
    link: "#" // Replace with your actual project link
  }
];

export function DockerSkillPage() {
  return (
    <SkillShowcase
      title={'Docker Projects'}
      description={'I have experience with Docker and have used it to containerize and deploy applications. Here are some projects that showcase my skills.'}
      projects={dockerProjects}
    />
  );
}
