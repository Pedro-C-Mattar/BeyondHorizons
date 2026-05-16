# BeyondHorizons

BeyondHorizons — Guia de Lugares Turísticos

Visão rápida
------------
BeyondHorizons é uma aplicação front-end estática (HTML/CSS/JS) que mostra um catálogo de lugares turísticos. A API de desenvolvimento é simulada localmente usando `json-server` com o arquivo `Projeto/Codigo/db/db.json`.

Principais funcionalidades
- Listagem de lugares, destaques e carrossel
- Página de detalhes de cada lugar com imagens e ações (editar, deletar)
- Mapa com marcadores (Mapbox GL JS)
- Sistema simples de usuários (login/registro) com sessão em `localStorage`
- Favoritos por usuário (endpoint `/favoritos` guarda `{ itemId, userId }`)

Rápido início (recomendado)
--------------------------
Pré-requisitos: `Node.js` e `npm`.

No terminal execute:

```bash
cd Projeto/Codigo
# instalar dependências (uma vez)
npm install

# iniciar a API (recomendado: porta 3000)
npx json-server --watch ./db/db.json --port 3000

# em outro terminal: servidor de upload (imagens)
npm run upload-server

# em outro terminal: servir front-end (recomendado)
npx http-server public -p 8080
```

Observação: o script `npm start` em `Projeto/Codigo/package.json` pode apontar para outra porta (ex.: 3002). Para garantir que o front-end e os scripts usem a porta `3000` (padrão nos arquivos), use o `npx json-server ... --port 3000` mostrado acima ou atualize o `package.json`.

Endpoints principais (API)
- `GET /dados` — lista de lugares
- `GET /usuarios` — usuários cadastrados
- `GET /favoritos` — favoritos (filtrável por `userId`)
- Suporta `POST`, `PUT`, `PATCH`, `DELETE` nas rotas correspondentes via `json-server`.

Onde olhar no código
- Front-end: `Projeto/Codigo/public/`
- Scripts principais: `public/assets/scripts/app.js`, `public/assets/scripts/login.js`
- Upload server (Node + Multer): `public/assets/scripts/upload-server.js`
- Dados de exemplo: `Projeto/Codigo/db/db.json`

Testes manuais sugeridos
1. Abrir `http://127.0.0.1:8080` (ou abrir `public/index.html` via servidor estático).
2. Fazer login com usuário existente (ver `db/db.json`). O cabeçalho deve mostrar "Perfil".
3. Cadastrar um usuário via modal — o usuário deve ser autologado e redirecionado ao perfil.
4. Testar logout e exclusão de perfil — ambos redirecionam para `index.html`.
5. Testar favoritar um item estando logado — verificar `POST /favoritos` no `json-server`.

