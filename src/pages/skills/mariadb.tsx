import { SkillShowcase } from "@/components/SkillShowcase";

const mariadbProjects = [
  {
    name: "E-commerce Database Schema",
    description: "Designed and implemented a relational database schema for an e-commerce platform using MariaDB, including tables for products, orders, and users.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Data Migration Script",
    description: "A Python script to migrate data from a CSV file into a structured MariaDB database, performing data validation and transformation.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Blog with User Authentication",
    description: "A full-stack blog application with a MariaDB backend to store posts, comments, and user credentials securely.",
    link: "#" // Replace with your actual project link
  }
];

export function MariadbSkillPage() {
  return (
    <SkillShowcase
      title={'MariaDB Projects'}
      description={"I have experience using MariaDB for relational data storage. Here are some projects where I've designed schemas and managed data."}
      projects={mariadbProjects}
    />
  );
}
