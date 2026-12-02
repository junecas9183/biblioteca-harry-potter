import { Component, Input } from '@angular/core';

import { Livro } from '../../models/livro';

@Component({
  selector: 'app-livro-detalhe',
  templateUrl: './livro-detalhe.component.html',
  styleUrls: ['./livro-detalhe.component.scss'],
  standalone: false,
})
export class LivroDetalheComponent {
  @Input({ required: true }) livro!: Livro;
}
