import { SkillShowcase } from "@/components/SkillShowcase";

const dartProjects = [
  {
    name: "Flutter To-Do App",
    description: "A cross-platform to-do list application built with Flutter and Dart, demonstrating state management and a reactive UI.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Command-Line Utility",
    description: "A command-line tool written in Dart for file organization, showcasing Dart's capabilities for scripting and system tasks.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Dart Backend with Aqueduct",
    description: "An exploration into server-side Dart by building a simple REST API using the Aqueduct framework.",
    link: "#" // Replace with your actual project link
  }
];

export function DartSkillPage() {
  return (
    <SkillShowcase
      title={'Dart Projects'}
      description={'I have experience with Dart, primarily in the context of Flutter development, but also for scripting and backend experiments. Here are some examples.'}
      projects={dartProjects}
    />
  );
}
