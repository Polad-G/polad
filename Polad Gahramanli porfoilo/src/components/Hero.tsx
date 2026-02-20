import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";
import poladImage from "@/assets/polad.jpg";

export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-10 relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-glow-pulse animation-delay-400" />
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Profile Image */}
          <div className="relative mb-8 animate-fade-in-up">
            <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-gradient glow animate-float">
              <img
                src={poladImage}
                alt="Polad Gahramanli"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
              👋
            </div>
          </div>

          {/* Text Content */}
          <div className="animate-fade-in-up animation-delay-200">
            <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
              Xoş gəlmisiniz
            </p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="text-foreground">Polad</span>{" "}
              <span className="text-gradient">Gahramanlı</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl">
              Full Stack Developer & Turizm İdarəetməsi
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up animation-delay-400">
            <Button variant="gradient" size="lg" asChild>
              <a href="#projects">Layihələrimə Bax</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">Əlaqə</a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 animate-fade-in-up animation-delay-600">
            <a
              href="mailto:qehramanlipolad@gmail.com"
              className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>

          {/* Scroll Indicator */}
          <a
            href="#about"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};
