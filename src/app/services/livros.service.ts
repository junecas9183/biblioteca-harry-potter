import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Livro, LivroApi } from '../models/livro';

@Injectable({
  providedIn: 'root',
})
export class LivrosService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://potterapi-fedeperin.vercel.app/en/books';

  buscarLivros(): Observable<Livro[]> {
    return this.http
      .get<LivroApi[]>(this.apiUrl)
      .pipe(map((livros) => livros.map((livro) => this.converter(livro))));
  }

  extrairAno(dataPublicacao: string): number | null {
    const ano = dataPublicacao?.match(/\d{4}/);
    return ano ? Number(ano[0]) : null;
  }

  mensagemDeErro(erro: unknown): string {
    if (erro instanceof HttpErrorResponse && erro.status === 0) {
      return 'Sem conexão com a internet. Verifique sua rede e tente novamente.';
    }
    return 'Não foi possível carregar os livros agora. Tente novamente em instantes.';
  }

  private converter(livro: LivroApi): Livro {
    return {
      numero: livro.number,
      titulo: livro.title,
      ano: this.extrairAno(livro.releaseDate),
      capa: livro.cover,
    };
  }
}
