import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';

import { LivroDetalheComponent } from './livro-detalhe/livro-detalhe.component';
import { LivroListaComponent } from './livro-lista/livro-lista.component';

@NgModule({
  declarations: [LivroListaComponent, LivroDetalheComponent],
  imports: [CommonModule, IonicModule],
  exports: [LivroListaComponent, LivroDetalheComponent],
})
export class ComponentsModule {}
