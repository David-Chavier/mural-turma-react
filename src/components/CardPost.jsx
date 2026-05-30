// ---------------------------------------------------------------------------
// COMPONENTE CardPost
//
// Responsabilidade: exibir os dados de UM post e disparar as ações ao clicar.
//
// Props recebidas:
//   post      (objeto)  — { id, autor, conteudo, imagemUrl, curtidas, criadoEm }
//   onCurtir  (função)  — chamada com post.id ao clicar em curtir
//   onDeletar (função)  — chamada com post.id ao clicar em deletar
//
// Este componente não tem estado próprio — só recebe dados e chama funções.
// Esse tipo de componente se chama "componente apresentacional" (ou "burro").
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// FUNÇÃO AUXILIAR: formatarData
// Converte um objeto Date em texto legível como "16 mai. às 08:42"
// Fica fora do componente pois não depende de props nem estado
// ---------------------------------------------------------------------------
function formatarData(data) {
  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
  // Exemplo de saída: "16 de mai. às 08:42" → ajustamos removendo "de" e "às"
  .replace(' de ', ' ')
}

// ---------------------------------------------------------------------------
// FUNÇÃO AUXILIAR: gerarCorAvatar
// Gera uma cor de fundo diferente pra cada letra inicial do autor.
// Isso deixa os avatares visualmente distintos sem precisar de foto.
// ---------------------------------------------------------------------------
function gerarCorAvatar(nomeAutor) {
  const cores = [
    'bg-indigo-100 text-indigo-700',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700',
    'bg-rose-100 text-rose-700',
    'bg-sky-100 text-sky-700',
    'bg-purple-100 text-purple-700',
  ]
  // Usa o código do primeiro caractere do nome como índice
  // Ex: 'A' → 65, 65 % 6 = 5 → sempre a mesma cor para nomes que começam com A
  const indice = nomeAutor.charCodeAt(0) % cores.length
  return cores[indice]
}

export default function CardPost({ post, onCurtir, onDeletar }) {

  // Desestrutura as propriedades do objeto post pra usar sem "post." em todo lugar
  const { id, autor, conteudo, imagemUrl, curtidas, criadoEm } = post

  // Pega a primeira letra do nome para o avatar (ex: "Ana Beatriz" → "A")
  const inicialAutor = autor.charAt(0).toUpperCase()

  return (
    /*
      overflow-hidden no article: necessário quando há imagem,
      para que ela respeite o border-radius do card (rounded-2xl).
      Sem isso, os cantos da imagem "vazam" pra fora do card.
    */
    <article className="bg-white rounded-2xl shadow overflow-hidden">

      {/*
        Renderização condicional: o bloco da imagem só aparece se imagemUrl
        existir (não for null, undefined ou string vazia).
        Em JSX, usamos && para isso: {condicao && <elemento />}
      */}
      {imagemUrl && (
        <img
          src={imagemUrl}
          alt={`Imagem do post de ${autor}`}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-5">

        {/* Cabeçalho do card: avatar + nome + data */}
        <div className="flex items-center gap-3 mb-3">

          {/* Avatar com inicial — cor determinada pela função gerarCorAvatar */}
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center
                        font-bold text-sm flex-shrink-0 ${gerarCorAvatar(autor)}`}
          >
            {inicialAutor}
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">{autor}</p>
            <p className="text-xs text-gray-400">{formatarData(criadoEm)}</p>
          </div>
        </div>

        {/* Conteúdo do post */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4">{conteudo}</p>

        {/* Rodapé: botões de ação */}
        <div className="flex items-center gap-3 pt-3 border-t border-gray-100">

          {/*
            Botão curtir:
            onClick recebe uma arrow function que chama onCurtir com o id do post.
            Por que arrow function e não onCurtir(id) direto?
            Porque onCurtir(id) seria executado na hora que o JSX renderiza,
            não quando o botão é clicado. A arrow function "atrasa" a execução.
          */}
          <button
            onClick={() => onCurtir(id)}
            className="flex items-center gap-1.5 text-sm text-gray-500
                       hover:text-indigo-600 transition-colors cursor-pointer
                       group"
            aria-label={`Curtir post de ${autor}`}
          >
            {/* Ícone de coração — group-hover muda a cor junto com o texto */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 group-hover:scale-110 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682
                   a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318
                   a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            {/* Plural/singular de curtida */}
            <span>{curtidas} {curtidas === 1 ? 'curtida' : 'curtidas'}</span>
          </button>

          {/* Espaço flexível — empurra o botão de deletar pra direita */}
          <span className="flex-1" />

          {/* Botão deletar */}
          <button
            onClick={() => onDeletar(id)}
            className="flex items-center gap-1.5 text-sm text-gray-400
                       hover:text-red-500 transition-colors cursor-pointer"
            aria-label={`Deletar post de ${autor}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0
                   01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0
                   00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Deletar
          </button>

        </div>
      </div>
    </article>
  )
}
