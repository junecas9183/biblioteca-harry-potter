import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Livro } from '../models/livro';
import { LivrosService } from './livros.service';

describe('LivrosService', () => {
  let service: LivrosService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LivrosService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('extrai o ano da data de publicação', () => {
    expect(service.extrairAno('Jun 26, 1997')).toBe(1997);
    expect(service.extrairAno('Jul 2, 1998')).toBe(1998);
    expect(service.extrairAno('Jul 30, 2016')).toBe(2016);
    expect(service.extrairAno('')).toBeNull();
  });

  it('consulta a PotterAPI e converte os livros', () => {
    let resultado: Livro[] = [];

    service.buscarLivros().subscribe((livros) => (resultado = livros));

    const req = httpMock.expectOne('https://potterapi-fedeperin.vercel.app/en/books');
    expect(req.request.method).toBe('GET');
    req.flush([
      {
        number: 1,
        title: "Harry Potter and the Sorcerer's Stone",
        originalTitle: "Harry Potter and the Philosopher's Stone",
        releaseDate: 'Jun 26, 1997',
        description: 'Descrição',
        pages: 223,
        cover: 'https://exemplo.com/1.png',
        index: 0,
      },
    ]);

    expect(resultado).toEqual([
      {
        numero: 1,
        titulo: "Harry Potter and the Sorcerer's Stone",
        ano: 1997,
        capa: 'https://exemplo.com/1.png',
      },
    ]);
  });
});
