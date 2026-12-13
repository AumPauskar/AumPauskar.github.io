import { SkillShowcase } from "@/components/SkillShowcase";

const elixirProjects = [
  {
    name: "Concurrent Word Counter",
    description: "An application that processes large text files concurrently using Elixir's processes to count word frequencies efficiently.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Simple Phoenix API",
    description: "An exploration into the Phoenix framework by building a basic JSON API to understand its structure and features.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Key-Value Store with GenServer",
    description: "A simple in-memory key-value store built using Elixir's GenServer to learn about state management and concurrency.",
    link: "#" // Replace with your actual project link
  }
];

export function ElixirSkillPage() {
  return (
    <SkillShowcase
      title={'Elixir Projects'}
      description={"I am interested in functional programming and have started learning Elixir. Here are some projects I've worked on to explore its capabilities."}
      projects={elixirProjects}
    />
  );
}
