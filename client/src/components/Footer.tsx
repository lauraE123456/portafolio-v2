import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-border mt-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-muted-foreground text-sm">
          © 2024 Portafolio. Todos los derechos reservados.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={20} />
          </a>
          <a
            href="#"
            className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            className="text-muted-foreground hover:text-primary transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
