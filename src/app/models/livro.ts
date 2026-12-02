export interface LivroApi {
  number: number;
  title: string;
  originalTitle: string;
  releaseDate: string;
  description: string;
  pages: number;
  cover: string;
  index: number;
}

export interface Livro {
  numero: number;
  titulo: string;
  ano: number | null;
  capa: string;
}
