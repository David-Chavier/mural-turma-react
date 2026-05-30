# CLAUDE.md — Aula 02: React + Interatividade

## 1. Objetivo da Aula

Migrar o HTML estático da aula 01 para um projeto React com Vite. Os posts passam a ser dados em `useState` e o CRUD (criar, curtir, deletar) funciona na memória do browser — os dados somem ao recarregar, o que é intencional e serve de gancho pra aula 03.

## 2. Estado Inicial Esperado

O aluno chega com:
- A pasta `aula-01-fundamentos-tailwind/` funcionando (ou a cópia entregue pelo professor)
- Node.js 20+ instalado
- VS Code com extensão ES7+ React/Redux/React-Native Snippets (recomendado)

## 3. Estado Final Esperado

Ao final da aula, o aluno tem:
- Projeto Vite + React criado (`npm create vite@latest`)
- Tailwind CSS configurado no projeto Vite (via PostCSS)
- Componentes criados: `App.jsx`, `ListaDePosts.jsx`, `CardPost.jsx`, `FormularioPost.jsx`
- Estado gerenciado com `useState`: array de posts com id, autor, conteúdo, curtidas
- Funcionalidades operando: criar post, curtir post, deletar post
- Os dados somem ao recarregar — isso é discutido explicitamente como motivação pra aula 03

## 4. Conceitos Novos Introduzidos

- O que é React e por que componentizar
- JSX: diferença de HTML (className, camelCase em eventos)
- `useState`: guardar e atualizar estado
- Props: passar dados do pai pro filho
- Eventos: `onClick`, `onSubmit`, `onChange`
- `.map()` para renderizar listas (e a importância da `key`)
- Imutabilidade: por que não fazer `posts.push()` e sim `setPosts([...posts, novo])`
- `preventDefault()` em formulários

## 5. Comandos Principais

```bash
# Criar projeto Vite com React
npm create vite@latest mural-react -- --template react

# Entrar na pasta e instalar dependências
cd mural-react
npm install

# Instalar Tailwind CSS com PostCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Rodar o servidor de desenvolvimento
npm run dev
```

## 6. Cuidados Pedagógicos

- **Explique o "porquê" do React antes de criar o projeto:** mostre o problema da aula 01 — se você tiver 100 posts, precisaria de 100 blocos HTML copiados. React resolve isso com componentes reutilizáveis.
- **Não copie o projeto da aula 01 inteiro de uma vez:** reconstrua o HTML como JSX passo a passo, mostrando as diferenças (`class` → `className`, event handlers inline, etc).
- **O erro de `key` no `.map()` vai acontecer:** deixe o warning aparecer no console e explique por que existe antes de corrigir.
- **Imutabilidade pode confundir:** se um aluno fizer `posts.push(novo)` e não funcionar, use isso como momento de ensino — não apenas corrija, explique o porquê.
- **Dados sumindo ao recarregar é intencional:** enfatize isso no final da aula como "problema a resolver" na próxima, não como bug.
- **Armadilha comum:** alunos tentam usar `var` dentro de componentes React para "guardar estado". Mostre que funciona só enquanto o componente não re-renderiza, e que o `useState` é a solução correta.
- **Tailwind no Vite exige configuração extra:** não pule a etapa de configurar o `content` no `tailwind.config.js` — as classes não vão funcionar sem isso.

## 7. Checkpoints da Aula

| Tempo | Checkpoint |
|---|---|
| 8h30 (30min) | Projeto Vite criado, rodando em `localhost:5173`, Tailwind funcionando |
| 9h15 (45min) | `App.jsx` com array de posts em `useState`, renderizando via `.map()` |
| 10h00 (45min) | **Intervalo** — `CardPost.jsx` recebendo props e exibindo post na tela |
| 10h45 (45min) | Formulário funcionando: preenche e submete, novo post aparece na lista |
| 11h30 (45min) | Curtir e deletar funcionando; aluno recarrega e percebe que os dados somem |
| 12h00 (30min) | Discussão: "o que precisamos pra os dados não sumirem?" → gancho pra aula 03 |
