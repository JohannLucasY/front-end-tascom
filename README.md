# Biblioteca - Front-end

Front-end em React + TypeScript + CSS puro para a Biblioteca API (NestJS): login, cadastro, livros e empréstimos.

## Como rodar

Com a API rodando em `http://localhost:3000`:

```bash
npm install
npm run dev
```

Abra http://localhost:5173

## Estrutura

```
src/
  App.tsx        login, usuário logado e abas
  api.ts         chamadas à API e tratamento de erros
  types.ts       tipos das entidades
  components/    telas e componentes
```

O Vite repassa as rotas da API para a porta 3000 (veja `vite.config.ts`).
