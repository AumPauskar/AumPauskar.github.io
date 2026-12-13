import { SkillShowcase } from "@/components/SkillShowcase";

const expressProjects = [
  {
    name: "Task Manager API",
    description: "A RESTful API built with Express and MongoDB for managing tasks, with endpoints for creating, reading, updating, and deleting.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "User Authentication Service",
    description: "A backend service using Express.js and JWT for user registration, login, and protected route management.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Real-time Chat Application",
    description: "A simple real-time chat app using Express and Socket.IO to demonstrate WebSocket communication.",
    link: "#" // Replace with your actual project link
  }
];

export function ExpressSkillPage() {
  return (
    <SkillShowcase
      title={'Express.js Projects'}
      description={'I have experience building RESTful APIs with Express, a minimal and flexible Node.js web application framework. Here are some projects that showcase my skills.'}
      projects={expressProjects}
    />
  );
}
