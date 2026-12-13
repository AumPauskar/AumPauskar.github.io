import { SkillShowcase } from "@/components/SkillShowcase";

const figmaProjects = [
  {
    name: "Mobile App Prototype",
    description: "An interactive prototype for a mobile-first social media application, designed with a focus on user flow and intuitive navigation.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Website Redesign Mockup",
    description: "A complete visual redesign for an e-commerce website, including mockups for the homepage, product pages, and checkout process.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Design System & UI Kit",
    description: "A comprehensive design system with reusable components, typography scales, and color palettes to ensure brand consistency.",
    link: "#" // Replace with your actual project link
  }
];

export function FigmaSkillPage() {
  return (
    <SkillShowcase
      title={'Figma Projects'}
      description={'I use Figma for UI/UX design, creating wireframes, mockups, and prototypes. Here are some examples of my design work.'}
      projects={figmaProjects}
    />
  );
}
