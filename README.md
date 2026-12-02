# Biblioteca Harry Potter

Aplicativo mobile desenvolvido com **Ionic + Angular** para a revisão da AV2 da disciplina de Mobile (Lista de Exercícios 2).

## Autor

| Nome | Matrícula |
| --- | --- |
| José Edeilson da Silva Junior | 01805046 |

## Objetivo

O app consulta a [PotterAPI](https://github.com/fedeperin/potterapi), lista os livros da saga Harry Potter e permite selecionar um livro para ver seus detalhes em um card.

- A consulta acontece **somente** quando o usuário toca no botão **Buscar Livros**.
- A lista mostra apenas o **título** e o **ano de publicação** de cada livro. O ano é extraído do campo `releaseDate` (ex.: `"Jun 26, 1997"` → `1997`).
- Ao tocar em um livro, aparece um card com **título**, **ano** e **capa** (campo `cover` da API). Ao tocar em outro livro, o card é atualizado.
- Durante a consulta é exibido um indicador de carregamento. Se a consulta falhar, aparece uma mensagem de erro com o botão **Tentar novamente**.

## Tecnologias utilizadas

- [Ionic Framework](https://ionicframework.com/) 9
- [Angular](https://angular.dev/) 22 com **NgModules** (sem componentes standalone)
- TypeScript
- RxJS (`Observable` + `subscribe()`)
- `HttpClient` do Angular
- Zone.js (detecção de mudanças)
- [PotterAPI](https://potterapi-fedeperin.vercel.app/en/books): `GET https://potterapi-fedeperin.vercel.app/en/books`

## Estrutura do projeto

```
src/app/
├── models/
│   └── livro.ts                    # Tipos da resposta da API e do livro exibido
├── services/
│   └── livros.service.ts           # Comunicação com a PotterAPI (HttpClient) e extração do ano
├── components/
│   ├── livro-lista/                # Lista de livros (título e ano)
│   ├── livro-detalhe/              # Card de detalhes (título, ano e capa)
│   └── components.module.ts
├── pages/
│   └── home/                       # Tela principal com o botão "Buscar Livros"
├── app.module.ts
└── app-routing.module.ts
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior (recomendado: versão LTS mais recente)
- npm (instalado junto com o Node.js)
- Ionic CLI (opcional, mas recomendado):

```bash
npm install -g @ionic/cli
```

## Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/junecas9183/biblioteca-harry-potter.git
   cd biblioteca-harry-potter
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o aplicativo no navegador:

   ```bash
   ionic serve
   ```

   ou, sem o Ionic CLI:

   ```bash
   npm start
   ```

4. Acesse `http://localhost:8100` (com `ionic serve`) ou `http://localhost:4200` (com `npm start`).
   Para simular um celular, abra as ferramentas do desenvolvedor do navegador (F12) e ative o modo de dispositivo móvel (Ctrl+Shift+M).

> No Windows, se o PowerShell bloquear o comando `npm`, use `npm.cmd install` e `npm.cmd start`.

## Outros comandos

| Comando | Descrição |
| --- | --- |
| `npm run build` | Gera a versão de produção na pasta `www/` |
| `npm test` | Executa os testes unitários |
| `npm run lint` | Verifica o padrão do código |

## Como usar

1. Toque em **Buscar Livros** e aguarde o carregamento.
2. Toque em um livro da lista para ver o card com a capa, o título e o ano.
3. Toque em outro livro para atualizar o card.
