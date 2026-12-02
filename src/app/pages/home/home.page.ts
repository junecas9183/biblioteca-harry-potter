import { ChangeDetectionStrategy, Component, ViewChild, inject } from '@angular/core';
import { IonContent } from '@ionic/angular/lazy';

import { Livro } from '../../models/livro';
import { LivrosService } from '../../services/livros.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class HomePage {
  @ViewChild(IonContent) conteudo?: IonContent;

  private readonly livrosService = inject(LivrosService);

  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;
  carregando = false;
  erro: string | null = null;

  buscarLivros(): void {
    this.carregando = true;
    this.erro = null;
    this.livroSelecionado = null;

    this.livrosService.buscarLivros().subscribe({
      next: (livros) => {
        this.livros = livros;
        this.carregando = false;
      },
      error: (erro) => {
        this.livros = [];
        this.erro = this.livrosService.mensagemDeErro(erro);
        this.carregando = false;
      },
    });
  }

  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
    this.conteudo?.scrollToTop(300);
  }
}
