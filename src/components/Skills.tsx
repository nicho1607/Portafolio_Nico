import { Database, LayoutGrid, Workflow, BarChart3, type LucideIcon } from "lucide-react";
import {
  siTypescript,
  siJavascript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siPython,
  siNodedotjs,
  siGithub,
  siAmazonwebservices,
  siPostgresql,
  siPrisma,
  type SimpleIcon,
} from "simple-icons";

interface Skill {
  name: string;
  /** Brand mark from simple-icons, or a generic Lucide icon when the brand isn't available. */
  icon: SimpleIcon | LucideIcon;
}

interface SkillGroup {
  title: string;
  note: string;
  skills: Skill[];
}

// No self-rated levels: the repos linked above are the evidence.
const groups: SkillGroup[] = [
  {
    title: "Stack principal",
    note: "Lo que usan los proyectos de este sitio.",
    skills: [
      { name: "TypeScript", icon: siTypescript },
      { name: "Next.js", icon: siNextdotjs },
      { name: "React", icon: siReact },
      { name: "Node.js", icon: siNodedotjs },
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Prisma ORM", icon: siPrisma },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    title: "También he trabajado con",
    note: "En la práctica, en la universidad o como tutor.",
    skills: [
      { name: "JavaScript", icon: siJavascript },
      { name: "Python", icon: siPython },
      { name: "SQL Server", icon: Database },
      { name: "Git y GitHub", icon: siGithub },
      { name: "Power Apps", icon: LayoutGrid },
      { name: "Power Automate", icon: Workflow },
      { name: "Power BI", icon: BarChart3 },
      { name: "AWS", icon: siAmazonwebservices },
    ],
  },
];

function SkillIcon({ icon }: { icon: Skill["icon"] }) {
  if ("path" in icon) {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    );
  }
  const Icon = icon;
  return <Icon className="w-4 h-4 text-lilac" aria-hidden="true" />;
}

export default function Skills() {
  return (
    <section id="habilidades" className="py-20 sm:py-28 scene">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight"><span className="eyebrow">Herramientas</span>Mis <strong>habilidades</strong></h2>

        <div className="mt-12">
          {groups.map((group, index) => (
            <details key={group.title} open={index === 0} className="border-b border-line py-6">
              <summary className="flex cursor-pointer items-center justify-between gap-4">
                <span className="text-xl">{group.title}<span className="block mt-1 text-sm text-fg-soft">{group.note}</span></span>
                <span aria-hidden="true" className="text-xs text-fg-soft">[ 0{index + 1} ]</span>
              </summary>
              <ul className="mt-5 grid sm:grid-cols-2 gap-x-12">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2 border-b border-line-strong py-3 text-sm font-medium"
                  >
                    <SkillIcon icon={skill.icon} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
