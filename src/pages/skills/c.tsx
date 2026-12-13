import { SkillShowcase } from "@/components/SkillShowcase";

const cProjects = [
  {
    name: "Data Structures Library",
    description: "A custom library of common data structures (Linked Lists, Stacks, Queues, Trees) implemented from scratch in C++.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Console-Based Banking App",
    description: "A simple banking application built in C to handle basic account operations like deposits, withdrawals, and balance inquiries.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "OpenGL Graphics Demo",
    description: "A basic 3D graphics demonstration using C++ and OpenGL to render simple shapes and apply transformations.",
    link: "#" // Replace with your actual project link
  }
];

export function CSkillPage() {
  return (
    <SkillShowcase
      title={'C/C++ Projects'}
      description={'I have a strong foundation in C and C++, with experience in data structures, algorithms, and object-oriented programming. Here are some projects that showcase my skills.'}
      projects={cProjects}
    />
  );
}
