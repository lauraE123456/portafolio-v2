import { useState } from "react";
import { SectionTitle } from "./ui/SectionTitle";
import type { Comment } from "../interfaces/contact";

export const Contact = () => {
  const [comments, setComments] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [commentsList, setCommentsList] = useState<Comment[]>([]);

  const registerComments = async (e: React.FormEvent) => {
    e.preventDefault(); // allow that form not load the page
    try {
      const response = await fetch(`http://localhost:3001/comments/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: comments.name,
          email: comments.email,
          message: comments.message,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        const newCommentVisual: Comment = {
          id: data.insertId || Date.now(), // Usamos el ID de la DB o un temporal
          name: comments.name,
          email: comments.email,
          message: comments.message,
          created_at: new Date().toISOString(), // Generamos fecha formato string
        };
        setCommentsList([...commentsList, newCommentVisual]);
        setComments({ name: "", email: "", message: "" });
      }
      console.log(data);
    } catch (error) {
      console.error("Error al enviar un comentario");
    }
  };
  return (
    <section id="contacto" className="py-20">
      <SectionTitle title="Deja un Comentario" />

      <div className="max-w-2xl mx-auto space-y-12">
        {/* Contact Form */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
          <form className="space-y-6" onSubmit={registerComments}>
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
                  value={comments.name}
                  onChange={(e) =>
                    setComments({ ...comments, name: e.target.value })
                  }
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
                  value={comments.email}
                  onChange={(e) =>
                    setComments({ ...comments, email: e.target.value })
                  }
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
                value={comments.message}
                onChange={(e) =>
                  setComments({ ...comments, message: e.target.value })
                }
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
            {commentsList.map((comment) => (
              <div
                key={comment.id}
                className="bg-card/50 border border-border/50 p-6 rounded-xl flex gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-secondary-foreground shrink-0">
                  {comment.name?.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{comment.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {comment.message}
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
