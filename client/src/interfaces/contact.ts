export interface Comment {
  id?: number; // Opcional si la DB lo genera
  name: string;
  email: string;
  message: string;
  created_at: string;
}
