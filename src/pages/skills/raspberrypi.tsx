import { SkillShowcase } from "@/components/SkillShowcase";

const raspberryPiProjects = [
  {
    name: "Home Automation System",
    description: "A Raspberry Pi-based home automation system that controls lights and appliances through a web interface.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Retro Gaming Console",
    description: "A retro gaming console built with a Raspberry Pi and RetroPie, allowing me to play classic video games.",
    link: "#" // Replace with your actual project link
  },
  {
    name: "Network Ad-Blocker",
    description: "A network-wide ad-blocker using Pi-hole on a Raspberry Pi to block ads on all devices on my home network.",
    link: "#" // Replace with your actual project link
  }
];

export function RaspberryPiSkillPage() {
  return (
    <SkillShowcase
      title={'Raspberry Pi Projects'}
      description={"I'm enthusiastic about the Raspberry Pi and its versatility. Here are some projects where I've used this single-board computer."}
      projects={raspberryPiProjects}
    />
  );
}
