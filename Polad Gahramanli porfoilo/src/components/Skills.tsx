import { Code, Database, Globe, Languages, Layout, Server } from "lucide-react";

const technicalSkills = [
  {
    category: "Proqramlaşdırma",
    icon: Code,
    skills: ["JavaScript", "TypeScript"],
  },
  {
    category: "Frontend",
    icon: Layout,
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: Server,
    skills: ["Node.js", "Express"],
  },
  {
    category: "Verilənlər Bazası",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
];

const progressSkills = [
  { name: "HTML/CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Node.js", level: 75 },
];

const languages = [
  { name: "Azərbaycan", level: "Ana dili" },
  { name: "İngilis", level: "Yaxşı" },
  { name: "Rus", level: "Orta" },
  { name: "Türk", level: "Əla" },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
            Bacarıqlar
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Texniki <span className="text-gradient">Bacarıqlarım</span>
          </h2>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {technicalSkills.map((category) => (
            <div
              key={category.category}
              className="bg-gradient-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group hover:glow-sm"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <category.icon size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium bg-secondary rounded-full text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Progress Bars */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
              <Code size={20} className="text-primary" />
              Səviyyə
            </h3>
            <div className="space-y-6">
              {progressSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-primary rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
              <Languages size={20} className="text-primary" />
              Dillər
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors"
                >
                  <p className="font-medium">{lang.name}</p>
                  <p className="text-sm text-muted-foreground">{lang.level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
