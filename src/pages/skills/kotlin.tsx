import { SkillShowcase } from "@/components/SkillShowcase";

const kotlinProjects = [
  {
    name: "Movie Discovery App",
    description: "A native Android app built with Kotlin that uses The Movie Database (TMDb) API to display popular and upcoming movies.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Coroutines & Flow Demo",
    description: "An application showcasing modern asynchronous programming in Kotlin using coroutines and Flow for data streams.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Unit and Integration Tests",
    description: "A project demonstrating a strong testing culture, with comprehensive unit and integration tests written for an Android application.",
    link: "#" // Replace with your actual project link
  }
];

export function KotlinSkillPage() {
  return (
    <SkillShowcase
      title={'Kotlin Projects'}
      description={"I've embraced Kotlin for modern Android development. Here are some projects that highlight my skills in building native Android apps with it."}
      projects={kotlinProjects}
    />
  );
}
