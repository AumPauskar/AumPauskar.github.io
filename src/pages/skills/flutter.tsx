import { SkillShowcase } from "@/components/SkillShowcase";

const flutterProjects = [
  {
    name: "Recipe Finder App",
    description: "A mobile app built with Flutter that allows users to search for recipes based on ingredients, using a public API.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Personal Finance Tracker",
    description: "A cross-platform app to track income and expenses, featuring charts and data visualization for financial insights.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Flashcard Study App",
    description: "An application to help users study with digital flashcards, built with a focus on smooth animations and a clean UI.",
    link: "#" // Replace with your actual project link
  }
];

export function FlutterSkillPage() {
  return (
    <SkillShowcase
      title={'Flutter Projects'}
      description={'I have experience developing cross-platform mobile applications using Flutter and Dart. Here are some of my projects.'}
      projects={flutterProjects}
    />
  );
}
