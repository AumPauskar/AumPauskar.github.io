import { SkillShowcase } from "@/components/SkillShowcase";

const cssProjects = [
  {
    name: "Pure CSS Animations",
    description: "A collection of loading spinners and button hover effects created entirely with CSS3 animations and transitions.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Responsive Portfolio Layout",
    description: "A personal portfolio website design that is fully responsive, utilizing CSS Grid and Flexbox for a seamless experience on all devices.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Themed UI Kit",
    description: "A custom UI kit with a consistent theme, featuring styled components like buttons, forms, and modals using modern CSS techniques.",
    link: "#" // Replace with your actual project link
  }
];

export function Css3SkillPage() {
  return (
    <SkillShowcase
      title={'CSS3 Projects'}
      description={'I have a strong understanding of CSS3 and have experience with modern features like Flexbox, Grid, and animations. Here are some projects that demonstrate my skills.'}
      projects={cssProjects}
    />
  );
}
