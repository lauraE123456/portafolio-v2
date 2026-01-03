import { Code, Palette, Rocket } from "lucide-react";
import { SectionTitle } from "./ui/SectionTitle";
import { ServiceCard } from "./ui/ServiceCard";

const services = [
  {
    icon: Code,
    title: "Desarrollo Web",
    description:
      "Creación de sitios web modernos, responsivos y optimizados utilizando las últimas tecnologías como React y Next.js.",
  },
  {
    icon: Palette,
    title: "Diseño UI/UX",
    description:
      "Interfaces atractivas e intuitivas que priorizan la experiencia del usuario, asegurando que tu producto destaque.",
  },
  {
    icon: Rocket,
    title: "Optimización",
    description:
      "Mejora del rendimiento, SEO y accesibilidad para garantizar que tu sitio web sea rápido y encontrable.",
  },
];

export const Services = () => {
  return (
    <section id="servicios" className="py-20 relative">
      <SectionTitle
        title="Servicios"
        subtitle="Soluciones personalizadas para llevar tu proyecto al siguiente nivel"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};
