import { useState } from 'react'

// ---------------------------------------------------------------------------
// COMPONENTE FormularioPost
//
// Responsabilidade: capturar os dados digitados pelo usuário e chamar onCriar.
//
// Props recebidas:
//   onCriar (função) — chamada com { autor, conteudo, imagemUrl } ao submeter
//
// Por que o estado dos campos fica AQUI e não no App?
// Porque só este componente precisa saber o que está sendo digitado.
// Quando o formulário é enviado, o App recebe apenas o resultado final.
// ---------------------------------------------------------------------------
export default function FormularioPost({ onCriar }) {

  // Estado local para cada campo do formulário
  // Cada useState controla um input independente
  const [autor, setAutor] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [imagemUrl, setImagemUrl] = useState('')

  // -------------------------------------------------------------------------
  // handleSubmit — executado quando o usuário clica em "Publicar"
  // -------------------------------------------------------------------------
  function handleSubmit(evento) {
    // preventDefault() impede o comportamento padrão do formulário HTML,
    // que seria recarregar a página. No React, gerenciamos tudo via estado.
    evento.preventDefault()

    // Validação básica — garante que autor e conteúdo não estejam vazios
    // trim() remove espaços em branco do início e do fim
    if (!autor.trim() || !conteudo.trim()) return

    // Chama a função que o App passou como prop, enviando os dados do formulário
    onCriar({ autor: autor.trim(), conteudo: conteudo.trim(), imagemUrl })

    // Limpa os campos após publicar — volta ao estado inicial
    setAutor('')
    setConteudo('')
    setImagemUrl('')
  }

  // Limite de caracteres do conteúdo — igual ao banco de dados (aula 03)
  const LIMITE_CONTEUDO = 280

  // Calcula quantos caracteres restam conforme o usuário digita
  const caracteresRestantes = LIMITE_CONTEUDO - conteudo.length

  // Muda a cor do contador conforme se aproxima do limite
  const corContador =
    caracteresRestantes <= 20
      ? 'text-red-500 font-semibold'   // perigoso
      : caracteresRestantes <= 60
      ? 'text-amber-500'               // atenção
      : 'text-gray-400'                // tranquilo

  return (
    <section className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Novo post</h2>

      {/*
        onSubmit no <form> em vez de onClick no <button>:
        - Captura tanto o clique no botão quanto o Enter no teclado
        - É a forma semântica e acessível correta
      */}
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Campo: Autor */}
        <div>
          <label
            htmlFor="autor"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Seu nome
          </label>
          {/*
            value={autor} → input controlado: o valor exibido vem do estado React
            onChange → atualiza o estado a cada tecla pressionada
            Sem isso, o input seria "não controlado" e o React não saberia o valor
          */}
          <input
            type="text"
            id="autor"
            placeholder="Ex: Ana Silva"
            maxLength={50}
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-indigo-400
                       placeholder:text-gray-400"
          />
        </div>

        {/* Campo: Conteúdo */}
        <div>
          <label
            htmlFor="conteudo"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            O que você quer compartilhar?
          </label>
          <textarea
            id="conteudo"
            placeholder="Escreva aqui... (máx. 280 caracteres)"
            maxLength={LIMITE_CONTEUDO}
            rows={3}
            value={conteudo}
            onChange={(e) => setConteudo(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-indigo-400
                       placeholder:text-gray-400 resize-none"
          />

          {/* Contador de caracteres — dinâmico! Diferente da aula 01 que era "0 / 280" fixo */}
          <p className={`text-xs text-right mt-1 ${corContador}`}>
            {caracteresRestantes} / {LIMITE_CONTEUDO}
          </p>
        </div>

        {/* Campo: URL de imagem (opcional) */}
        <div>
          <label
            htmlFor="imagemUrl"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            URL de imagem{' '}
            <span className="text-gray-400 font-normal">(opcional)</span>
          </label>
          <input
            type="url"
            id="imagemUrl"
            placeholder="https://exemplo.com/foto.jpg"
            value={imagemUrl}
            onChange={(e) => setImagemUrl(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-indigo-400
                       placeholder:text-gray-400"
          />
        </div>

        {/* Botão de enviar */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800
                     text-white font-semibold py-2 px-4 rounded-lg
                     transition-colors duration-150 cursor-pointer
                     disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!autor.trim() || !conteudo.trim()}
        >
          Publicar
        </button>

      </form>
    </section>
  )
}
