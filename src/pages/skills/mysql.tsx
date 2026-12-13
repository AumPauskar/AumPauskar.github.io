import { SkillShowcase } from "@/components/SkillShowcase";

const mysqlProjects = [
  {
    name: "Inventory Management System",
    description: "A database-driven application to track inventory, suppliers, and sales, built with a Node.js backend and a MySQL database.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Performance-Tuned Queries",
    description: "A project focused on optimizing complex SQL queries for a large dataset in MySQL, improving performance through indexing and query restructuring.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Social Media App Backend",
    description: "The backend for a social media application, with a MySQL database to handle user profiles, posts, and relationships between users.",
    link: "#" // Replace with your actual project link
  }
];

export function MysqlSkillPage() {
  return (
    <SkillShowcase
      title={'MySQL Projects'}
      description={'I am proficient in using MySQL for relational databases. Below are some projects that showcase my database design and query optimization skills.'}
      projects={mysqlProjects}
    />
  );
}
