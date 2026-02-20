import { Calendar, Mail, MapPin, Phone, User } from "lucide-react";
import poladImage from "@/assets/polad.jpg";

const infoItems = [
  { icon: User, label: "Ad", value: "Polad Gahramanlı" },
  { icon: Calendar, label: "Doğum tarixi", value: "19 Aprel 1995" },
  { icon: MapPin, label: "Yaşayış yeri", value: "Bakı, Azərbaycan" },
  { icon: Mail, label: "Email", value: "qehramanlipolad@gmail.com" },
  { icon: Phone, label: "Telefon", value: "+994 55 813 24 90" },
];

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
            Haqqımda
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Məni <span className="text-gradient">Tanıyın</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border-gradient glow-sm">
              <img
                src={poladImage}
                alt="Polad Gahramanli"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-primary rounded-2xl -z-10 opacity-20 blur-2xl" />
          </div>

          {/* Info */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold mb-6">
              Full Stack Developer & Turizm Mütəxəssisi
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Müasir veb texnologiyaları və turizm idarəetməsi sahəsində təcrübəyə malik
              peşəkaram. JavaScript, TypeScript, React, Node.js və digər müasir texnologiyalarla
              işləyirəm. Komanda işinə alışqınam, təzyiq altında işləmək bacarığım var və
              hər zaman yeni şeylər öyrənməyə açıqam.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
