import { comments } from "../data/mockData";
import { SectionTitle } from "./ui/SectionTitle";

export const Contact = () => {
  return (
    <section id="contacto" className="py-20">
      <SectionTitle title="Deja un Comentario" />

      <div className="max-w-2xl mx-auto space-y-12">
        {/* Contact Form */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Nombre
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="Tu nombre"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Comentario
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                placeholder="Escribe tu mensaje aquí..."
              />
            </div>

            <button className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
              Enviar Comentario
            </button>
          </form>
        </div>

        {/* Comments List */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold">Comentarios Recientes</h3>
          <div className="grid gap-4">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-card/50 border border-border/50 p-6 rounded-xl flex gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-secondary-foreground shrink-0">
                  {comment.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{comment.name}</span>
                    <span className="text-xs text-muted-foreground">
                      • {comment.date}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {comment.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
