import { SkillShowcase } from "@/components/SkillShowcase";

const gitProjects = [
  {
    name: "Collaborative Web Project",
    description: "A group project where I managed branching strategies, conducted code reviews, and merged pull requests on GitHub.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Open Source Contribution",
    description: "A contribution to a popular open-source library, involving forking the repository, creating a feature branch, and submitting a pull request.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Project with Complex History",
    description: "A personal project with a detailed commit history, showcasing the use of interactive rebasing to maintain a clean and understandable log.",
    link: "#" // Replace with your actual project link
  }
];

export function GitSkillPage() {
  return (
    <SkillShowcase
      title={'Git & Version Control'}
      description={'I am proficient in using Git for version control. Here are some projects that highlight my experience with collaborative workflows.'}
      projects={gitProjects}
    />
  );
}
