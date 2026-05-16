[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=19683506&assignment_repo_type=AssignmentRepo)

# Trabalho Prático 2


## Informações do trabalho

- Nome: Pedro Carvalho Mattar
- Matricula: 888302
- Proposta de projeto escolhida: Guia de Lugares Turísticos
- Breve descrição sobre seu projeto: Uma página Web para ajudar na hora de viajar. Com as regiões do mundo e seus países, acompanhados de seus principais pontos turisticos. Além dos principais lugares e regiões brasileiras e suas principais atrações. Cada lugar e atrações com informações e localização, além de imagens ilustrativas dos pontos turisticos.

## Documentação e instruções

### Visão geral

Este repositório contém a implementação do projeto "Guia de Lugares Turísticos". A interface está em `public/` e os dados são servidos localmente por `json-server` usando `db/db.json`.

### Requisitos

- Node.js (versão LTS recomendada)
- npm

### Como executar (desenvolvimento)

1. Abra um terminal na pasta `Projeto/Codigo`.

```bash
cd Projeto/Codigo
npm install
npm start
```

2. `npm start` executa `json-server --watch ./db/db.json` e expõe a API em `http://localhost:3000`.

3. Sirva os arquivos estáticos da pasta `public/` abrindo `Projeto/Codigo/public/index.html` no navegador ou usando um servidor estático (ex.: `npx http-server public -p 8080`).

Exemplo de uso rápido (dois terminais):

```bash
# Terminal 1 (API):
cd Projeto/Codigo
npm start

# Terminal 2 (front-end):
npx http-server Projeto/Codigo/public -p 8080
```

Abra `http://127.0.0.1:8080` no navegador para ver a interface.

### Endpoints da API

- `GET /dados` — lista de lugares
- `GET /usuarios` — usuários cadastrados
- `GET /favoritos` — lista de favoritos
- Suporta `POST`, `PUT`, `PATCH`, `DELETE` nas rotas correspondentes via `json-server`.

Exemplo: `http://localhost:3000/dados`

### Estrutura principal

- `public/` — arquivos estáticos (HTML, CSS, scripts, imagens)
- `public/assets/scripts/` — scripts JS (ex.: `app.js`, `login.js`)
- `db/db.json` — banco de dados JSON usado pelo `json-server`
- `package.json` — script `start` (json-server) e dependências

### Mapbox

O projeto utiliza Mapbox GL JS para exibir um mapa e os marcadores. O `accessToken` já está definido em `public/assets/scripts/app.js` na variável `mapboxgl.accessToken`. Se quiser usar sua própria chave, substitua esse valor.

Observação: o mapa usa a API de geocoding da Mapbox para obter coordenadas a partir do nome do lugar — é preciso conexão com a internet.

### Editando dados

Você pode atualizar `db/db.json` manualmente ou usar requisições HTTP para o `json-server`. Exemplo para adicionar um lugar (curl):

```bash
curl -X POST http://localhost:3000/dados \
	-H "Content-Type: application/json" \
	-d '{"id":"11","nome":"MeuLugar","imagem_lugar":"assets/img/ex.jpg","localizacao":"Cidade, País"}'
```

### Observações e dicas

- Execute o `json-server` (API) e o servidor estático em paralelo.
- Se alterar rotas ou nomes de campos, atualize `public/assets/scripts/*.js` onde a API é consumida (ex.: URLs `http://localhost:3000/dados`).
- Para testes rápidos, abrir `public/index.html` diretamente funciona, mas alguns navegadores restringem requisições locais; usar um servidor HTTP é mais confiável.

### Scripts

- `npm start` — inicia `json-server` (API)

### Licença

Licença conforme `package.json` (ISC).


