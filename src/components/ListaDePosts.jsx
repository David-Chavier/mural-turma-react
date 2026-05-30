import CardPost from './CardPost'

// ---------------------------------------------------------------------------
// COMPONENTE ListaDePosts
//
// Responsabilidade: receber o array de posts e renderizar um CardPost por item.
// É intencionalmente simples — toda lógica de exibição fica no CardPost,
// toda lógica de estado fica no App.
//
// Props recebidas:
//   posts   (array)   — lista de objetos post
//   onCurtir  (função) — passada adiante para cada CardPost
//   onDeletar (função) — passada adiante para cada CardPost
// ---------------------------------------------------------------------------
export default function ListaDePosts({ posts, onCurtir, onDeletar }) {

  // Se não houver posts, exibe uma mensagem amigável em vez de uma lista vazia
  if (posts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-4xl mb-3">📭</p>
        <p className="text-sm">Nenhum post ainda. Seja o primeiro!</p>
      </div>
    )
  }

  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
        Posts recentes
      </h2>

      {/*
        .map() transforma cada objeto do array em um componente CardPost.

        A prop "key" é obrigatória quando renderizamos listas no React.
        Ela precisa ser única e estável — por isso usamos post.id.
        Sem a key, o React não consegue identificar qual item mudou
        e pode re-renderizar a lista inteira desnecessariamente.

        NUNCA use o índice do .map() como key em listas que mudam
        (post.id é melhor que index porque o id não muda quando deletamos um post).
      */}
      {posts.map((post) => (
        <CardPost
          key={post.id}
          post={post}
          onCurtir={onCurtir}
          onDeletar={onDeletar}
        />
      ))}
    </section>
  )
}
