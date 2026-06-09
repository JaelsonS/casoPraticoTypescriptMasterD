# Caso Prático MasterD — Gestão de Projetos

Aplicação desenvolvida para o módulo de TypeScript com React da MasterD.

Empresa do enunciado: **TechSolutions**. A app permite gerir projetos e respetivas tarefas, com dados guardados numa API REST simulada (json-server).

## Como executar

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3001

Outros comandos: `npm test` (testes), `npm run build` (compilar).

## O que foi implementado

| Requisito | Onde está |
|---|---|
| Painel com lista de projetos e progresso | `components/Painel` |
| Criar, editar e excluir projetos | `ContextoProjeto` + `FormularioProjeto` |
| Criar, editar e remover tarefas | `ListaTarefas` + `FormularioTarefa` |
| Marcar tarefa como concluída | `ItemTarefa` (checkbox) |
| Validação com mensagens de erro | `validation/validators.ts` |
| Estilos diferentes por estado da tarefa | `ItemTarefa.scss` |
| Classes `Projeto` e `Tarefa` com composição | `models/Projeto.ts`, `models/Tarefa.ts` |
| Herança (`Entidade`) | `models/Entidade.ts` |
| Interfaces entre camadas | `types/index.ts` |
| Context API + useReducer | `context/ContextoProjeto.tsx` |
| Hook personalizado | `hooks/useValidacaoFormulario.ts` |
| HOC (Higher-Order Component) | `hooks/comCarregamento.tsx` usado nos formulários |
| API REST | `services/api.ts` + `db.json` |
| Testes unitários (Jest) | ficheiros `*.test.ts` |

## Estrutura do código

```
src/
├── models/       Entidade, Projeto, Tarefa
├── types/        interfaces TypeScript
├── services/     ServicoApi (fetch para /projetos)
├── context/      estado global com Context API
├── hooks/        useProjetos, useValidacaoFormulario, comCarregamento
├── validation/   regras dos formulários
└── components/   Painel, CartaoProjeto, DetalheProjeto, etc.
```

## Decisões tomadas

Escolhi **React com Context API** em vez de Redux para o estado global, por ser o mecanismo nativo indicado no enunciado. O `useReducer` trata das ações (adicionar, atualizar, remover).

Os formulários usam o HOC `comCarregamento` para desativar o botão enquanto a API responde — cumpre o requisito de reutilização de lógica semelhante aos decorators do Angular.

A validação fica em funções puras (`validators.ts`) e o hook `useValidacaoFormulario` liga-as aos componentes.

## API

| Método | Rota | Função |
|---|---|---|
| GET | /projetos | listar |
| GET | /projetos/:id | obter um |
| POST | /projetos | criar |
| PATCH | /projetos/:id | atualizar |
| DELETE | /projetos/:id | excluir |

Os dados iniciais estão em `db.json`.

## Autor

Jaelson Santos — Caso Prático, MasterD, 2026.