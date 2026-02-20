import { GraduationCap } from "lucide-react";

const educationData = [
  {
    school: "EACAMP",
    degree: "Full Stack Developer",
    period: "2024 - 2025",
    description: "Müasir veb texnologiyaları, JavaScript, React, Node.js və digər full-stack development bacarıqları",
  },
  {
    school: "Azərbaycan Texnologiya Universiteti",
    degree: "Turizm İdarəetməsi",
    period: "2020 - 2024",
    description: "Turizm sektorunda idarəetmə və strateji planlaşdırma",
  },
  {
    school: "Mingəçevir Turizm Kolleci",
    degree: "Turizm İdarəetməsi",
    period: "2011 - 2014",
    description: "Turizm sahəsinin əsasları və praktik təcrübə",
  },
];

export const Education = () => {
  return (
    <section id="education" className="py-20 md:py-32 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
            Təhsil
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Təhsil <span className="text-gradient">Yolum</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {educationData.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-start gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-primary rounded-full -translate-x-1/2 mt-6 glow-sm z-10" />

                {/* Content */}
                <div
                  className={`flex-1 ml-16 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                  }`}
                >
                  <div className="bg-gradient-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:glow-sm">
                    <div className="flex items-center gap-2 mb-3 justify-start md:justify-end">
                      <GraduationCap size={18} className="text-primary" />
                      <span className="text-sm text-primary font-medium">{item.period}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">{item.school}</h3>
                    <p className="text-muted-foreground font-medium mb-2">{item.degree}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
