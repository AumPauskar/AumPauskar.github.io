import { SkillShowcase } from "@/components/SkillShowcase";

const arduinoProjects = [
  {
    name: "IoT Weather Station",
    description: "A weather station that collects temperature and humidity data and sends it to a web server for real-time monitoring.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "LED Cube",
    description: "A 4x4x4 LED cube that displays various animations and patterns, controlled by an Arduino microcontroller.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Automated Plant Watering System",
    description: "A system that monitors soil moisture and automatically waters plants when they're dry, helping to keep them healthy.",
    link: "#" // Replace with your actual project link
  }
];

export function ArduinoSkillPage() {
  return (
    <SkillShowcase
      title={'Arduino Projects'}
      description={'I enjoy tinkering with hardware and have used Arduino to build a variety of projects. Here are some examples of my work.'}
      projects={arduinoProjects}
    />
  );
}
