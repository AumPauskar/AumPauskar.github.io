import { SkillShowcase } from "@/components/SkillShowcase";

const kubernetesProjects = [
  {
    name: "Microservices Deployment",
    description: "Deployed a multi-service application on a Minikube cluster, defining deployments, services, and ingress rules using YAML manifests.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Stateful Application with Persistent Volumes",
    description: "A demonstration of deploying a database on Kubernetes, using Persistent Volumes and Claims to ensure data persistence.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Helm Chart for a Web App",
    description: "Created a Helm chart to package and deploy a web application, simplifying the installation and configuration process on Kubernetes.",
    link: "#" // Replace with your actual project link
  }
];

export function KubernetesSkillPage() {
  return (
    <SkillShowcase
      title={'Kubernetes Projects'}
      description={"I have foundational knowledge of Kubernetes for container orchestration. Here are some projects where I've applied these concepts."}
      projects={kubernetesProjects}
    />
  );
}
