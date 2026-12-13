import { SkillShowcase } from "@/components/SkillShowcase";

const ecommerceProjects = [
  {
    name: "WooCommerce",
    description: "An open-source e-commerce plugin for WordPress.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Adobe Magento/Commerce",
    description: "A feature-rich e-commerce platform for enterprise-level businesses.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "PrestaShop",
    description: "A freemium, open-source e-commerce solution.",
    link: "#" // Replace with your actual project link
  }
];

export function EcommerceSkillPage() {
  return (
    <SkillShowcase
      title={'eCommerce Projects'}
      description={"Here are some of the eCommerce platforms I've worked with."}
      projects={ecommerceProjects}
      showLinks={false}
    />
  );
}
