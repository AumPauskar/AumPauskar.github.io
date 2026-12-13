import { SkillShowcase } from "@/components/SkillShowcase";

const androidProjects = [
  {
    name: "Note-Taking App",
    description: "A native Android app built with Kotlin for creating, editing, and organizing notes, featuring a clean and intuitive user interface.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Weather Forecast App",
    description: "An application that fetches and displays weather data from a third-party API, showcasing asynchronous programming and UI updates.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Quiz Game",
    description: "A simple quiz application for Android that tests users' knowledge on various topics, built using Jetpack Compose.",
    link: "#" // Replace with your actual project link
  }
];

export function AndroidSkillPage() {
  return (
    <SkillShowcase
      title={'Android Projects'}
      description={'I am passionate about mobile development and have experience building native Android applications using Kotlin and Java. Here are a few of my projects.'}
      projects={androidProjects}
    />
  );
}
