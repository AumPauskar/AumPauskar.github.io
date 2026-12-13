import { useMemo, useState } from "react";
import {
  SiAndroid, SiArduino, SiAutodesk, SiBlender, SiBootstrap, SiC, SiCplusplus,
  SiCss3, SiDart, SiDjango, SiDocker, SiElixir, SiExpress, SiFigma,
  SiFirebase, SiFlask, SiFlutter, SiGit, SiJavascript, SiKotlin, SiLinux,
  SiMariadb, SiMysql, SiNginx, SiNodedotjs, SiPhp, SiPostman, SiPython,
  SiReact, SiTensorflow, SiUnrealengine, SiWordpress, SiKubernetes,
  SiTerraform, SiGooglecloud, SiAmazon, SiRaspberrypi,
  SiShopify
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { Search } from "lucide-react";
import { HoverEffect, type HoverEffectItem } from "@/components/ui/card-hover-effect";

const skills = [
  { icon: <SiAmazon size={34} />, name: "AWS", link: "/skills/aws" },
  { icon: <SiAndroid size={34} />, name: "Android", link: "/skills/android" },
  { icon: <SiArduino size={34} />, name: "Arduino", link: "/skills/arduino" },
  { icon: <SiAutodesk size={34} />, name: "AutoCAD", link: "/skills/autocad" },
  { icon: <SiBlender size={34} />, name: "Blender", link: "/skills/blender" },
  { icon: <SiBootstrap size={34} />, name: "Bootstrap", link: "/skills/bootstrap" },
  { icon: <SiC size={34} />, name: "C", link: "/skills/c" },
  { icon: <SiCplusplus size={34} />, name: "C++", link: "/skills/c" },
  { icon: <SiCss3 size={34} />, name: "CSS3", link: "/skills/css3" },
  { icon: <SiDart size={34} />, name: "Dart", link: "/skills/dart" },
  { icon: <SiDjango size={34} />, name: "Django", link: "/skills/django" },
  { icon: <SiDocker size={34} />, name: "Docker", link: "/skills/docker" },
  { icon: <SiShopify size={34} />, name: "eCommerce", link: "/skills/ecommerce" },
  { icon: <SiElixir size={34} />, name: "Elixir", link: "/skills/elixir" },
  { icon: <SiExpress size={34} />, name: "Express", link: "/skills/express" },
  { icon: <SiFigma size={34} />, name: "Figma", link: "/skills/figma" },
  { icon: <SiFirebase size={34} />, name: "Firebase", link: "/skills/firebase" },
  { icon: <SiFlask size={34} />, name: "Flask", link: "/skills/flask" },
  { icon: <SiFlutter size={34} />, name: "Flutter", link: "/skills/flutter" },
  { icon: <SiAutodesk size={34} />, name: "Fusion 360", link: "/skills/fusion360" },
  { icon: <SiGit size={34} />, name: "Git", link: "/skills/git" },
  { icon: <SiGooglecloud size={34} />, name: "GCP", link: "/skills/gcp" },
  { icon: <FaJava size={34} />, name: "Java", link: "/skills/java" },
  { icon: <SiJavascript size={34} />, name: "JavaScript", link: "/skills/javascript" },
  { icon: <SiKotlin size={34} />, name: "Kotlin", link: "/skills/kotlin" },
  { icon: <SiKubernetes size={34} />, name: "Kubernetes", link: "/skills/kubernetes" },
  { icon: <SiLinux size={34} />, name: "Linux", link: "/skills/linux" },
  { icon: <SiMariadb size={34} />, name: "MariaDB", link: "/skills/mariadb" },
  { icon: <SiMysql size={34} />, name: "MySQL", link: "/skills/mysql" },
  { icon: <SiNginx size={34} />, name: "Nginx", link: "/skills/nginx" },
  { icon: <SiNodedotjs size={34} />, name: "Node.js", link: "/skills/nodejs" },
  { icon: <SiPhp size={34} />, name: "PHP", link: "/skills/php" },
  { icon: <SiPostman size={34} />, name: "Postman", link: "/skills/postman" },
  { icon: <SiPython size={34} />, name: "Python", link: "/skills/python" },
  { icon: <SiRaspberrypi size={34} />, name: "Raspberry Pi", link: "/skills/raspberrypi" },
  { icon: <SiReact size={34} />, name: "React", link: "/skills/react" },
  { icon: <SiTerraform size={34} />, name: "Terraform", link: "/skills/terraform" },
  { icon: <SiTensorflow size={34} />, name: "TensorFlow", link: "/skills/tensorflow" },
  { icon: <SiUnrealengine size={34} />, name: "Unreal Engine", link: "/skills/unrealengine" },
  { icon: <SiWordpress size={34} />, name: "Wordpress", link: "/skills/wordpress" },
];

export function SkillsPage() {
  const [query, setQuery] = useState("");

  const filteredItems: HoverEffectItem[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills
      .filter((skill) => !q || skill.name.toLowerCase().includes(q))
      .map((skill) => ({
        id: skill.name,
        title: skill.name,
        link: skill.link,
        icon: (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1]">
            {skill.icon}
          </div>
        ),
      }));
  }, [query]);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-14">
      <div className="text-center space-y-3 mb-10">
        <span className="inline-block rounded-full border border-neutral-200 dark:border-white/[0.14] bg-white/70 dark:bg-neutral-900/70 px-3.5 py-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">
          Toolbox
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Languages and Tools
        </h1>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground">
          Select any technology below to explore related projects and experience.
        </p>

        {/* Search Input */}
        <div className="mx-auto mt-6 max-w-md relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter skills (e.g. Python, React, Docker)..."
            className="w-full rounded-full border border-neutral-200 dark:border-white/[0.14] bg-white/80 dark:bg-neutral-950/80 py-2.5 pl-10 pr-4 text-sm outline-none backdrop-blur-md transition-colors focus:border-cyan-500"
          />
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 py-14 text-center text-muted-foreground">
          No skills match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <HoverEffect
          items={filteredItems}
          layoutId="skills-hover"
          className="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          cardClassName="p-4 flex items-center justify-center text-center [&_div.flex-col]:items-center"
        />
      )}
    </div>
  );
}
