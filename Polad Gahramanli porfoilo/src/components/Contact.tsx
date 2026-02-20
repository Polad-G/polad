import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "./ui/button";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "qehramanlipolad@gmail.com",
    href: "mailto:qehramanlipolad@gmail.com",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+994 55 813 24 90",
    href: "tel:+994558132490",
  },
  {
    icon: MapPin,
    label: "Məkan",
    value: "Bakı, Azərbaycan",
    href: "#",
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
            Əlaqə
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Mənimlə <span className="text-gradient">Əlaqə</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Yeni imkanlar və əməkdaşlıq üçün həmişə açıqam. Mənimlə əlaqə saxlamaqdan çəkinməyin!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300 text-center hover:glow-sm"
              >
                <div className="p-4 rounded-xl bg-primary/10 text-primary w-fit mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <item.icon size={24} />
                </div>
                <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                <p className="font-medium">{item.value}</p>
              </a>
            ))}
          </div>

          <div className="text-center">
            <Button variant="gradient" size="lg" asChild>
              <a href="mailto:qehramanlipolad@gmail.com">
                <Send size={18} />
                Mesaj Göndər
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
