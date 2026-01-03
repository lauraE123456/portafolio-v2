import { skills } from "../data/mockData";
import { SectionTitle } from "./ui/SectionTitle";

export const Skills = () => {
  return (
    <section id="habilidades" className="py-20">
      <SectionTitle title="Habilidades Técnicas" />

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-6 py-3 rounded-full bg-secondary/50 border border-border hover:border-primary/50 hover:bg-primary/5 text-foreground/80 hover:text-primary transition-all duration-300 cursor-default">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};
