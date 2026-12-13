import { SkillShowcase } from "@/components/SkillShowcase";

const javascriptProjects = [
  {
    name: "Interactive Data Dashboard",
    description: "A web dashboard that visualizes data from a public API using Chart.js, demonstrating asynchronous JavaScript and DOM manipulation.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Single-Page Application (SPA)",
    description: "A client-side rendered application built with vanilla JavaScript, featuring routing and component-based architecture.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Browser-Based Game",
    description: "A simple game like Tic-Tac-Toe or Snake, created with HTML5 Canvas and JavaScript to showcase game logic and interactivity.",
    link: "#" // Replace with your actual project link
  }
];

export function JavascriptSkillPage() {
  return (
    <SkillShowcase
      title={'JavaScript Projects'}
      description={'I am proficient in JavaScript and have used it extensively for building interactive and dynamic front-end experiences. Here are some examples.'}
      projects={javascriptProjects}
    />
  );
}
