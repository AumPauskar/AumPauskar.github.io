import { SkillShowcase } from "@/components/SkillShowcase";

const terraformProjects = [
  {
    name: "Scalable Web Infrastructure on AWS",
    description: "Terraform configuration to deploy a high-availability web application on AWS using an Auto Scaling Group, Load Balancer, and RDS.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Reusable Infrastructure Modules",
    description: "A set of reusable Terraform modules for common infrastructure patterns, such as creating a VPC or a secure S3 bucket.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "GCP Project Setup",
    description: "Infrastructure as Code to provision a new Google Cloud Platform project, including networking, IAM roles, and Compute Engine instances.",
    link: "#" // Replace with your actual project link
  }
];

export function TerraformSkillPage() {
  return (
    <SkillShowcase
      title={'Terraform Projects'}
      description={'I use Terraform for Infrastructure as Code to define and provision cloud resources declaratively. Here are some of my IaC projects.'}
      projects={terraformProjects}
    />
  );
}
