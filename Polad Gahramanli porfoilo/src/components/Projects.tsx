import { ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Country Info",
    description: "Ölkələr haqqında əsas məlumatlar təqdim edən platforma. İstifadəçilər istənilən ölkənin əhalisi, paytaxtı, valyutası və digər detalları öyrənə bilərlər.",
    image: "https://imgur.com/tRyFIip.jpg",
    link: "http://country-info00.netlify.app/",
    tags: ["React", "API", "Tailwind"],
  },
  {
    title: "Truth Center",
    description: "Yanlış məlumatları və onların elmi izahlarını təqdim edən platforma. 200-dən çox yanlış faktı kəşf edin və doğru cavabları öyrənin.",
    image: "https://imgur.com/qA4ehxn.jpg",
    link: "http://true-false0.netlify.app/",
    tags: ["JavaScript", "CSS", "HTML"],
  },
  {
    title: "Must-Visit Places",
    description: "Turistlər üçün ziyarət edilməsi vacib olan yerlər. Tarixi abidələrdən təbii möcüzələrə qədər müxtəlif destinasiyaları kəşf edin.",
    image: "https://imgur.com/vOK68Mj.jpg",
    link: "https://must-visit.netlify.app/",
    tags: ["React", "Turizm", "UI/UX"],
  },
  {
    title: "Family Calculator",
    description: "Ailə üzvlərinin sayı ilə müxtəlif əməliyyatlar aparmaq üçün sadə riyazi tapşırıq. Həm əyləncəli, həm də əqli məşq.",
    image: "https://imgur.com/APFlRxw.jpg",
    link: "https://imagine-family.netlify.app/",
    tags: ["JavaScript", "Math", "Logic"],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
            Layihələr
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Son <span className="text-gradient">İşlərim</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Hazırladığım bəzi layihələrə nəzər salın
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-gradient-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-500 hover:glow-sm"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>
                <Button variant="outline" size="sm" asChild>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} />
                    Layihəyə Bax
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
