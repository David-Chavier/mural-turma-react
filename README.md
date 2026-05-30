# Mural da Turma — React + Vite ⚡

Timeline estilo rede social feita com **React + Vite + Tailwind CSS**.
CRUD completo funcionando na memória do browser (os dados somem ao recarregar — isso é intencional).

## Como rodar

```bash
npm install
npm run dev
```

Acesse **http://localhost:5173**

## Estrutura

```
mural-turma-react/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── imagens/
│       ├── notebook-codigo.jpg
│       └── trabalho-equipe.jpg
└── src/
    ├── main.jsx                → ponto de entrada React
    ├── index.css               → @tailwind directives
    ├── App.jsx                 → estado central + funções CRUD
    └── components/
        ├── FormularioPost.jsx  → formulário com estado local
        ├── ListaDePosts.jsx    → .map() dos posts
        └── CardPost.jsx        → exibe um post individual
```

---

## ✨ Prompt para recriar este projeto com IA

> Cole este prompt no ChatGPT, Claude ou qualquer IA para gerar todos os arquivos.

```
Crie um projeto React completo chamado "Mural da Turma".
É uma timeline estilo rede social com CRUD funcionando na memória (useState).
Usa Vite + React 18 + Tailwind CSS 3 via PostCSS.

─── ARQUIVOS DE CONFIGURAÇÃO ────────────────────────────────────────────────

package.json com:
  dependencies: react ^18.3.1, react-dom ^18.3.1, @supabase/supabase-js ^2.45.4
  devDependencies: @vitejs/plugin-react ^4.3.1, tailwindcss ^3.4.14,
                   postcss ^8.4.47, autoprefixer ^10.4.20, vite ^5.4.10
  scripts: dev, build, preview

vite.config.js:
  import { defineConfig } from 'vite'
  import react from '@vitejs/plugin-react'
  export default defineConfig({ plugins: [react()], base: process.env.BASE_URL || '/' })

tailwind.config.js:
  content: ['./index.html', './src/**/*.{js,jsx}']
  theme.extend.colors: { primaria: '#6366f1', secundaria: '#e0e7ff' }

postcss.config.js: plugins tailwindcss e autoprefixer

index.html: div#root + script type="module" src="/src/main.jsx"

src/index.css: @tailwind base, components, utilities

src/main.jsx: createRoot + StrictMode + App

─── App.jsx ─────────────────────────────────────────────────────────────────
Imports: useState de 'react', FormularioPost e ListaDePosts

POSTS_INICIAIS: array com 3 objetos:
  { id: 1, autor: 'Carlos Mendes', conteudo: 'Terminei meu primeiro projeto fullstack!...', imagemUrl: '/imagens/notebook-codigo.jpg', curtidas: 12, criadoEm: new Date('2026-05-16T08:42:00') }
  { id: 2, autor: 'Ana Beatriz', conteudo: 'Gente, Tailwind CSS é incrível!...', imagemUrl: null, curtidas: 7, criadoEm: new Date('2026-05-16T09:15:00') }
  { id: 3, autor: 'Rafael Torres', conteudo: 'Olha o que aprendi hoje...', imagemUrl: '/imagens/trabalho-equipe.jpg', curtidas: 3, criadoEm: new Date('2026-05-16T10:03:00') }

Estado: const [posts, setPosts] = useState(POSTS_INICIAIS)

Funções:
  criarPost({ autor, conteudo, imagemUrl }):
    - Cria novoPost com id: Date.now(), curtidas: 0, criadoEm: new Date()
    - setPosts([novoPost, ...posts])
    - Comentário explicando por que não usar push()

  curtirPost(id):
    - setPosts(posts.map(p => p.id === id ? {...p, curtidas: p.curtidas + 1} : p))

  deletarPost(id):
    - setPosts(posts.filter(p => p.id !== id))

JSX renderizado:
  - div bg-gray-100 min-h-screen
  - header sticky com título, subtítulo e badge "{posts.length} posts" (com plural correto)
  - main max-w-2xl com FormularioPost e ListaDePosts
  - footer "Feito com 💜 no curso Do Zero ao Deploy · Aula 02"

Comentários explicando: lifting state up, por que as funções ficam no App.

─── FormularioPost.jsx ──────────────────────────────────────────────────────
Imports: useState, useRef de 'react'
Props: { onCriar }

Estados locais:
  autor ('')
  conteudo ('')
  enviando (false)
  imagemPreview (null) — URL temporária "blob:..." gerada pelo browser para exibir a prévia

Ref:
  inputArquivoRef = useRef(null) — aponta para o <input type="file"> pra limpar após envio
  Comentário: refs não causam re-render, diferente de useState

Constante LIMITE_CONTEUDO = 280
caracteresRestantes = LIMITE_CONTEUDO - conteudo.length
corContador: vermelho se ≤ 20, amarelo se ≤ 60, cinza se resto

handleImagemSelecionada(evento):
  - arquivo = evento.target.files[0]; if (!arquivo) return
  - if (imagemPreview) URL.revokeObjectURL(imagemPreview) — libera memória da URL anterior
  - setImagemPreview(URL.createObjectURL(arquivo))
  - Comentário: URL.createObjectURL cria um endereço "blob:..." temporário, só dura enquanto a aba está aberta

removerImagem():
  - URL.revokeObjectURL(imagemPreview); setImagemPreview(null)
  - inputArquivoRef.current.value = '' — limpa o input de arquivo

handleSubmit(evento):
  - evento.preventDefault()
  - Validação: se !autor.trim() || !conteudo.trim() || enviando: return
  - setEnviando(true)
  - await onCriar({ autor: autor.trim(), conteudo: conteudo.trim(), imagemUrl: imagemPreview || null })
  - setEnviando(false)
  - Limpa: autor, conteudo, imagemPreview, inputArquivoRef.current.value

JSX do formulário:
  - Campos autor e conteudo controlados (value + onChange)
  - Contador de caracteres dinâmico
  - Seção de imagem:
    * Se imagemPreview: <img src={imagemPreview} h-40 object-cover rounded-lg>
                        + botão ✕ absoluto no canto (type="button", onClick=removerImagem)
    * <label htmlFor="input-imagem"> estilizado com border-dashed como botão de upload
      Texto: imagemPreview ? 'Trocar imagem' : 'Escolher do computador'
      Ícone SVG de upload (seta pra cima)
    * <input id="input-imagem" type="file" accept="image/*" ref={inputArquivoRef}
             onChange={handleImagemSelecionada} className="hidden" />
  - Botão submit: disabled quando campos vazios ou enviando
    Texto: enviando ? 'Publicando...' : 'Publicar'

Comentários: explicar useRef vs useState, URL.createObjectURL, revokeObjectURL.

─── ListaDePosts.jsx ────────────────────────────────────────────────────────
Props: { posts, onCurtir, onDeletar }

Se posts.length === 0: mostrar div com emoji 📭 e mensagem "Nenhum post ainda"

Senão: section com título "Posts recentes" e posts.map(post => (
  <CardPost key={post.id} post={post} onCurtir={onCurtir} onDeletar={onDeletar} />
))

Comentário: explicar por que key={post.id} e não o índice do map.

─── CardPost.jsx ────────────────────────────────────────────────────────────
Props: { post, onCurtir, onDeletar }
Desestrutura: { id, autor, conteudo, imagemUrl, curtidas, criadoEm }

Funções auxiliares (fora do componente):
  formatarData(data): data.toLocaleString('pt-BR', { day, month: 'short', hour, minute })
  gerarCorAvatar(nome): array de 6 classes Tailwind (bg-indigo-100/text-indigo-700, etc.)
                        retorna cores[nome.charCodeAt(0) % 6]

JSX:
  - <article> com overflow-hidden e rounded-2xl shadow
  - {imagemUrl && <img src w-full h-48 object-cover />} — renderização condicional
  - Avatar com inicial e cor gerada pela função
  - Nome + data formatada
  - Conteúdo do post
  - Rodapé flex: botão curtir (onClick={() => onCurtir(id)}) | espaço | botão deletar
  - Ícones SVG de coração e lixeira
  - Texto "{curtidas} {curtidas === 1 ? 'curtida' : 'curtidas'}"

Comentários: explicar renderização condicional com &&, arrow function no onClick,
por que o componente não tem estado próprio (componente apresentacional).

─── REQUISITOS GERAIS ──────────────────────────────────────────────────────
- Idioma: português brasileiro em variáveis, comentários e textos
- Comentários didáticos em todos os arquivos (é material de curso)
- Cada arquivo bem separado (sem tudo no App.jsx)
- Imagens em public/imagens/ acessadas como /imagens/nome.jpg
- Sem TypeScript, sem ESLint config complexa
- Cores: indigo-600 como cor principal, gray-100 como fundo
```
