# BeyondHorizons

BeyondHorizons — Guia de Lugares Turísticos

Descrição
-------

BeyondHorizons é uma aplicação web estática que apresenta um catálogo de lugares turísticos (cidades, regiões e atrações). O front-end é construído em HTML/CSS/JavaScript e a API de dados é simulada com `json-server` usando o arquivo `Projeto/Codigo/db/db.json`.

Principais funcionalidades
- Listagem de lugares com destaques e carrossel
- Página de detalhes de cada lugar (informações, imagens, ações)
- Favoritar itens e visualizar favoritos
- Mapa com marcadores gerados a partir dos dados (Mapbox)
- API REST simulada via `json-server` para CRUD local

Rápido início
--------------

Requisitos: `Node.js` e `npm` instalados.

No terminal:

```bash
cd Projeto/Codigo
npm install
npm start
```

Isso iniciará o `json-server` (API) que serve `db/db.json` em `http://localhost:3000`.

Para servir os arquivos estáticos (opcional):

```bash
# abrir public/index.html diretamente no navegador
# ou usar um servidor estático, por exemplo:
npx http-server public -p 8080
```

API (padrão)
- Base: `http://localhost:3000`
- Endpoints principais: `/dados`, `/usuarios`, `/favoritos`

Estrutura do repositório
- `Projeto/Codigo/public/` — HTML, CSS, scripts e assets do site
- `Projeto/Codigo/db/db.json` — dados iniciais (dados, usuarios, favoritos)
- `Projeto/Codigo/package.json` — scripts e dependências (`json-server`, `mapbox-gl`)
- `Projeto/Codigo/README.md` — documentação e instruções detalhadas (veja abaixo)
