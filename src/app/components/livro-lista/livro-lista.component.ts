import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Livro } from '../../models/livro';

@Component({
  selector: 'app-livro-lista',
  templateUrl: './livro-lista.component.html',
  styleUrls: ['./livro-lista.component.scss'],
  standalone: false,
})
export class LivroListaComponent {
  @Input() livros: Livro[] = [];
  @Input() livroSelecionado: Livro | null = null;
  @Output() selecionar = new EventEmitter<Livro>();

  aoClicar(livro: Livro): void {
    this.selecionar.emit(livro);
  }
}
