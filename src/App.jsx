import { useState } from 'react'
import FormularioPost from './components/FormularioPost'
import ListaDePosts from './components/ListaDePosts'

// ---------------------------------------------------------------------------
// DADOS INICIAIS
// Posts fixos pra aplicação já ter conteúdo quando abrir — igual à aula 01,
// mas agora como objetos JavaScript em vez de blocos HTML repetidos.
//
// Na aula 03 estes posts vão sair daqui e vir do banco de dados.
// ---------------------------------------------------------------------------
const POSTS_INICIAIS = [
  {
    id: 1,
    autor: 'Carlos Mendes',
    conteudo:
      'Terminei meu primeiro projeto fullstack! Foram 4 aulas mas valeu cada minuto. Agora tá no ar de verdade — minha família conseguiu acessar pelo celular 🎉',
    imagemUrl: '/imagens/notebook-codigo.jpg',
    curtidas: 12,
    criadoEm: new Date('2026-05-16T08:42:00'),
  },
  {
    id: 2,
    autor: 'Ana Beatriz',
    conteudo:
      'Gente, Tailwind CSS é incrível! Nunca pensei que ia conseguir deixar uma página tão bonita sem escrever CSS do zero. Recomendo muito pra quem tá começando.',
    imagemUrl: null, // post sem imagem — o CardPost vai ignorar a tag <img>
    curtidas: 7,
    criadoEm: new Date('2026-05-16T09:15:00'),
  },
  {
    id: 3,
    autor: 'Rafael Torres',
    conteudo:
      'Olha o que aprendi hoje: a diferença entre front-end e back-end. Front é o que o usuário vê, back é o que acontece nos bastidores. Nosso mural vai ter os dois rodando juntos até o final do curso!',
    imagemUrl: '/imagens/trabalho-equipe.jpg',
    curtidas: 3,
    criadoEm: new Date('2026-05-16T10:03:00'),
  },
]

// ---------------------------------------------------------------------------
// COMPONENTE PRINCIPAL — App
//
// Toda a lógica de estado fica aqui no "pai" (App) e é passada pros filhos
// via props. Esse padrão se chama "lifting state up" (elevar o estado).
//
// Por que o estado fica aqui e não dentro de cada CardPost?
// Porque FormularioPost precisa adicionar posts que ListaDePosts vai mostrar.
// Se o estado ficasse em lugares diferentes, eles não conseguiriam "conversar".
// ---------------------------------------------------------------------------
export default function App() {
  // useState recebe o valor inicial e retorna [valorAtual, funcaoParaAtualizar]
  // Toda vez que setPosts é chamado, o React re-renderiza os componentes afetados
  const [posts, setPosts] = useState(POSTS_INICIAIS)

  // -------------------------------------------------------------------------
  // criarPost — recebe os dados do formulário e adiciona um novo post no topo
  // -------------------------------------------------------------------------
  function criarPost({ autor, conteudo, imagemUrl }) {
    const novoPost = {
      // Date.now() gera um número único baseado no horário — serve como ID temporário.
      // Na aula 03, o banco de dados vai gerar o ID real (SERIAL PRIMARY KEY).
      id: Date.now(),
      autor,
      conteudo,
      // Se o campo imagemUrl veio vazio (''), guardamos null
      // Isso facilita o if dentro do CardPost: if (post.imagemUrl) { ... }
      imagemUrl: imagemUrl || null,
      curtidas: 0,
      criadoEm: new Date(),
    }

    // IMPORTANTE: não fazer posts.push(novoPost) !
    // O React só sabe que o estado mudou quando recebe um NOVO array.
    // push modifica o array existente sem criar um novo — o React não detecta.
    // O spread [...posts] cria uma cópia, e colocamos o novo post na frente.
    setPosts([novoPost, ...posts])
  }

  // -------------------------------------------------------------------------
  // curtirPost — encontra o post pelo id e incrementa o contador de curtidas
  // -------------------------------------------------------------------------
  function curtirPost(id) {
    // .map() percorre todos os posts e retorna um array novo
    // Para o post que tem o id certo: retorna uma cópia com curtidas + 1
    // Para os outros posts: retorna sem alteração
    setPosts(
      posts.map((post) =>
        post.id === id
          ? { ...post, curtidas: post.curtidas + 1 } // cópia com curtidas atualizada
          : post                                       // sem mudança
      )
    )
  }

  // -------------------------------------------------------------------------
  // deletarPost — remove o post do array filtrando pelo id
  // -------------------------------------------------------------------------
  function deletarPost(id) {
    // .filter() retorna um array novo com apenas os itens que passam no teste
    // Ou seja: mantém todos os posts EXCETO o que tem o id informado
    setPosts(posts.filter((post) => post.id !== id))
  }

  // -------------------------------------------------------------------------
  // RENDERIZAÇÃO
  // JSX parece HTML mas não é — é JavaScript disfarçado.
  // Diferenças importantes: class → className, onclick → onClick
  // -------------------------------------------------------------------------
  return (
    <div className="bg-gray-100 min-h-screen font-sans">

      {/* Cabeçalho — igual ao da aula 01, agora em JSX */}
      <header className="bg-white sticky top-0 z-10 shadow-md">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-indigo-600">📋 Mural da Turma</h1>
            <p className="text-sm text-gray-500">Compartilhe algo com a galera</p>
          </div>

          {/* Expressões JS dentro de JSX ficam entre chaves { } */}
          <span className="bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'}
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">

        {/*
          FormularioPost recebe a função criarPost como prop.
          Quando o usuário submeter o formulário, esse componente vai chamar
          onCriar({ autor, conteudo, imagemUrl }) — e o App vai atualizar o estado.
        */}
        <FormularioPost onCriar={criarPost} />

        {/*
          ListaDePosts recebe o array de posts e as duas funções de ação.
          Ela não sabe "como" curtir ou deletar — só chama as funções que o App passou.
          Esse padrão mantém a lógica centralizada no App.
        */}
        <ListaDePosts
          posts={posts}
          onCurtir={curtirPost}
          onDeletar={deletarPost}
        />

      </main>

      <footer className="text-center text-xs text-gray-400 py-8">
        Feito com 💜 no curso Do Zero ao Deploy · Aula 02
      </footer>

    </div>
  )
}
