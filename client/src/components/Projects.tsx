import { ExternalLink, Github } from "lucide-react"; // Assuming valid icons
import { projects } from "../data/mockData";
import { SectionTitle } from "./ui/SectionTitle";

export const Projects = () => {
  return (
    <section id="proyectos" className="py-20">
      <SectionTitle title="Proyectos Destacados" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group rounded-2xl bg-card border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col">
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-20 transition-opacity z-10" />
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-4 flex-grow">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions (Mock links) */}
              <div className="flex gap-4 pt-4 border-t border-border">
                <button className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
                  <ExternalLink size={16} /> Demo
                </button>
                <button className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
                  <Github size={16} /> Code
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
