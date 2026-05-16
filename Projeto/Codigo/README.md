
# Trabalho Prático 2


## Informações do trabalho

- Proposta de projeto escolhida: Guia de Lugares Turísticos
- Breve descrição sobre seu projeto: Uma página Web para ajudar na hora de viajar. Com as regiões do mundo e seus países, acompanhados de seus principais pontos turisticos. Além dos principais lugares e regiões brasileiras e suas principais atrações. Cada lugar e atrações com informações e localização, além de imagens ilustrativas dos pontos turisticos.
## Documentação e instruções

### Visão geral

Este repositório contém a implementação do projeto "Guia de Lugares Turísticos". A interface está em `public/` e os dados são servidos localmente por `json-server` usando `db/db.json`.

### Requisitos

- Node.js (versão LTS recomendada)
- npm

### Como executar (desenvolvimento)

Recomendo abrir três terminais para API, upload e front-end:

1) API (`json-server`, porta recomendada 3000):

```bash
cd Projeto/Codigo
# instalar dependências (uma vez)
npm install

# iniciar json-server explicitamente na porta 3000 (recomendado)
npx json-server --watch ./db/db.json --port 3000
```

2) Upload server (imagens):

```bash
cd Projeto/Codigo
npm run upload-server
# servidor padrão do upload: http://localhost:3001
```

3) Front-end (arquivos estáticos):

```bash
# servir a pasta public em http://127.0.0.1:8080
npx http-server Projeto/Codigo/public -p 8080
```

Abra `http://127.0.0.1:8080` no navegador para usar a interface.

Observação: o script `npm start` em `package.json` do projeto pode apontar para outra porta (ex.: 3002). Para compatibilidade com os scripts do front-end, use a linha `npx json-server ... --port 3000` ou atualize `package.json`.

### Endpoints da API

- `GET /dados` — lista de lugares
- `GET /usuarios` — usuários cadastrados
- `GET /favoritos` — favoritos (filtrável por `userId`)
- Suporta `POST`, `PUT`, `PATCH`, `DELETE` nas rotas correspondentes via `json-server`.

### Modelo de dados (resumo)

- `dados`: array de objetos com campos como `id`, `nome`, `imagem_lugar`, `localizacao`, `continente`, `idioma`, `moeda`, `categoria`, `principais_atracoes`, `imagem_complementar1..4`.
- `usuarios`: array de objetos com `id`, `login`, `senha`, `nome`, `email`.
- `favoritos`: agora gravam `{ "id": <id>, "itemId": <numero>, "userId": <numero> }` — use `?userId=<id>` para filtrar.

### Autenticação e sessão (frontend)

- Login: `public/login.html` faz consulta ao endpoint `/usuarios` e, ao autenticar, grava o usuário em `localStorage` na chave `usuarioCorrente`.
- Registro: o modal de cadastro cria um usuário via `POST /usuarios` e, após sucesso, salva o usuário em `localStorage` e redireciona para `perfil.html?id=<userId>`.
- Cabeçalho: o link de login (elemento `id="semBorda"`) é atualizado por `public/assets/scripts/login.js` para apontar ao perfil quando houver sessão.
- Logout: função `logoutUser()` limpa `localStorage.usuarioCorrente`, atualiza o cabeçalho e redireciona para `index.html`.
- Deletar perfil: ação em `perfil.html` remove o usuário no `json-server`; se o usuário deletado for o logado, a sessão é limpa e há redirecionamento para `index.html`.

### Favoritos

- A ação de favoritar adiciona um objeto `{ itemId, userId }` ao endpoint `/favoritos`.
- A listagem de favoritos (`favorito.html`) carrega apenas os favoritos do `usuarioCorrente`.


### Testes manuais sugeridos

1. Iniciar `json-server` (porta 3000), iniciar `upload-server` e servir `public/`.
2. Acessar `http://127.0.0.1:8080`.
3. Testar login com um usuário existente do `db/db.json`.
4. Testar registro (modal) — novo usuário deve ser autologado e redirecionado.
5. Testar logout e exclusão de perfil — ambos redirecionam para a home e limpam a sessão.
6. Testar favoritar itens e verificar `POST /favoritos` para o `userId` correto.


```

### Licença

Licença conforme `package.json` (ISC).


