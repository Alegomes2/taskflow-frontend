# TaskFlow — Frontend

Frontend da TaskFlow API: aplicação de gestão de tarefas com autenticação, em React.

Repositório da API: https://github.com/Alegomes2/taskflow-api

## O que é

Interface web que consome a API REST TaskFlow (Node.js + Express + MongoDB + JWT). O usuário cria uma conta, entra com login e gerencia suas tarefas em um painel protegido.

## Funcionalidades

- Cadastro de usuário
- Login com autenticação via token JWT
- Painel de tarefas (dashboard) com acesso restrito a usuários autenticados
- Gestão de tarefas pela API: criar, listar, atualizar e remover tarefas do usuário logado

## Rotas

Verificadas em `src/App.jsx`:

| Rota | Página | Acesso |
|---|---|---|
| `/` | Login | Público |
| `/register` | Cadastro | Público |
| `/dashboard` | Painel de tarefas | Protegido (`PrivateRoute`) |

## API

A comunicação com a API é feita com Axios, em `src/services/api.js`, com a URL base fixada no código:

```js
baseURL: "https://taskflow-api-k6ys.onrender.com"
```

A API expõe autenticação (`POST /api/auth/register`, `POST /api/auth/login`) e CRUD de tarefas (`/api/tasks`), com rotas protegidas por JWT. Para apontar o frontend para outra URL da API, edite `src/services/api.js` — não foi verificada nenhuma configuração por variável de ambiente neste repositório.

## Stack

Verificada em `package.json`:

- React 19
- Vite 8
- React Router 7
- Axios
- JavaScript (sem TypeScript)
- Vitest (testes)

## Como rodar

```bash
npm install
npm run dev
```

Outros scripts verificados em `package.json`:

```bash
npm run build    # vite build
npm run lint     # eslint .
npm run preview  # vite preview
npm test         # vitest run
```

## Testes

Testes automatizados com [Vitest](https://vitest.dev/) cobrindo a lógica pura extraída dos componentes em `src/utils/`:

- `tasks.js` — filtro do painel (busca por título + visão de favoritas), estatísticas (total/concluídas) e validação do título da tarefa
- `auth.js` — guarda de rota: libera o acesso quando há um token salvo

As chamadas à API (Axios), as rotas e os componentes em si não têm testes: a lógica foi extraída para funções puras justamente para ser testada sem mock de rede, de rota ou de DOM.

```bash
npm test
```

Pré-requisito: Node.js 22.12 ou superior (exigência do Vitest 5).

A API precisa estar disponível na URL acima (ou na URL configurada em `src/services/api.js`) para login, cadastro e tarefas funcionarem.

## Status — o que ainda falta confirmar

- Link de deploy deste frontend (não foi verificado nenhum link público deste repositório; a demonstração verificada é a da SPA `taskflow`: https://taskflow-gules-phi.vercel.app/)
- Se há suporte a variável de ambiente para a URL da API (não encontrado no código verificado)

---
