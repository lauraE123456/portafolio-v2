import { Mail } from "lucide-react";

export const Hero = () => {
  return (
    <section className="min-h-[calc(100vh-4rem)] grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-12 md:py-0">
      {/* Left Column: Content */}
      <div className="flex flex-col items-center md:items-start space-y-8 order-2 md:order-1 animate-fade-in text-center md:text-left">
        {/* Avatar with Glow */}
        <div className="relative group w-32 h-32 md:w-40 md:h-40">
          <div className="absolute inset-0 bg-primary blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 rounded-full animate-glow" />
          <img
            src=""
            alt="Laura Desarrolladora"
            className="relative z-10 w-full h-full object-cover rounded-full border-2 border-primary shadow-xl"
          />
        </div>

        {/* Text Content */}
        <div className="space-y-4 max-w-lg">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold text-primary">
              Laura Desarrolladora
            </h2>
            <p className="text-muted-foreground text-lg">
              Full Stack Developer
            </p>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Transformo ideas en{" "}
            <span className="text-gradient">experiencias digitales</span>
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Especializado en crear aplicaciones web modernas, rápidas y
            escalables que impulsan el éxito de tu negocio.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <button className="flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
            <Mail size={20} />
            <span>Contactar</span>
          </button>
          <button className="px-8 py-3 bg-transparent border border-input hover:bg-secondary/50 rounded-lg font-medium transition-colors">
            Ver Proyectos
          </button>
        </div>
      </div>

      {/* Right Column: Visual */}
      <div className="order-1 md:order-2 hidden md:flex justify-center items-center relative">
        <div className="relative w-full aspect-video md:aspect-square max-w-xl animate-float">
          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full" />

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2372&auto=format&fit=crop"
            alt="Developer Workspace"
            className="relative z-10 w-full h-full object-cover rounded-2xl border border-border/50 shadow-2xl bg-muted"
          />

          {/* Floating UI Card Decoration */}
          <div className="absolute -bottom-6 -left-6 z-20 p-4 bg-card/80 backdrop-blur-md border border-border rounded-lg shadow-lg hidden lg:block">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-32 bg-muted rounded" />
              <div className="h-2 w-24 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
