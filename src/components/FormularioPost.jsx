import { useState, useRef } from 'react'

// ---------------------------------------------------------------------------
// COMPONENTE FormularioPost
//
// Novidade em relação ao HTML estático: imagem via upload do computador.
// Não usamos mais URL de internet — o usuário escolhe um arquivo local.
//
// Como funciona:
//   1. <input type="file"> abre o explorador de arquivos
//   2. URL.createObjectURL(arquivo) gera um endereço temporário "blob:..."
//   3. Esse endereço funciona igual a uma URL normal no <img src>
//   4. A prévia aparece no formulário antes de publicar
//   5. Ao publicar, a URL temporária vai pro CardPost e a imagem aparece no feed
//
// ⚠️ Limitação desta versão (sem banco):
//   A URL "blob:..." só existe enquanto a aba estiver aberta.
//   Ao recarregar, as imagens somem junto com os posts.
//   Na aula 03 (Supabase), os arquivos serão enviados ao Storage e persistem.
// ---------------------------------------------------------------------------

const LIMITE_CONTEUDO = 280

export default function FormularioPost({ onCriar }) {
  const [autor, setAutor]                 = useState('')
  const [conteudo, setConteudo]           = useState('')
  const [enviando, setEnviando]           = useState(false)
  const [imagemPreview, setImagemPreview] = useState(null)

  // useRef: referência direta ao <input type="file">.
  // Precisamos para limpar o arquivo selecionado após o envio.
  // Refs não causam re-render — diferentes de useState.
  const inputArquivoRef = useRef(null)

  const caracteresRestantes = LIMITE_CONTEUDO - conteudo.length
  const corContador =
    caracteresRestantes <= 20 ? 'text-red-500 font-semibold' :
    caracteresRestantes <= 60 ? 'text-amber-500'             :
                                'text-gray-400'

  // ─── handleImagemSelecionada ──────────────────────────────────────────────
  // URL.createObjectURL é síncrono e instantâneo — não faz upload pra lugar nenhum.
  // Cria um "apelido" local que o browser usa para acessar o arquivo em memória.
  function handleImagemSelecionada(evento) {
    const arquivo = evento.target.files[0]
    if (!arquivo) return
    if (imagemPreview) URL.revokeObjectURL(imagemPreview)
    setImagemPreview(URL.createObjectURL(arquivo))
  }

  function removerImagem() {
    if (imagemPreview) URL.revokeObjectURL(imagemPreview)
    setImagemPreview(null)
    if (inputArquivoRef.current) inputArquivoRef.current.value = ''
  }

  async function handleSubmit(evento) {
    evento.preventDefault()
    if (!autor.trim() || !conteudo.trim() || enviando) return

    setEnviando(true)
    await onCriar({ autor: autor.trim(), conteudo: conteudo.trim(), imagemUrl: imagemPreview || null })
    setEnviando(false)

    setAutor('')
    setConteudo('')
    setImagemPreview(null)
    if (inputArquivoRef.current) inputArquivoRef.current.value = ''
  }

  return (
    <section className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Novo post</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Autor */}
        <div>
          <label htmlFor="autor" className="block text-sm font-medium text-gray-700 mb-1">
            Seu nome
          </label>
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

        {/* Conteúdo */}
        <div>
          <label htmlFor="conteudo" className="block text-sm font-medium text-gray-700 mb-1">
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
          <p className={`text-xs text-right mt-1 ${corContador}`}>
            {caracteresRestantes} / {LIMITE_CONTEUDO}
          </p>
        </div>

        {/* Upload de imagem */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Imagem <span className="font-normal text-gray-400">(opcional)</span>
          </label>

          {imagemPreview && (
            <div className="relative mb-2">
              <img
                src={imagemPreview}
                alt="Prévia"
                className="w-full h-40 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={removerImagem}
                className="absolute top-2 right-2 bg-black/50 hover:bg-black/70
                           text-white rounded-full w-7 h-7 flex items-center
                           justify-center text-sm transition-colors cursor-pointer"
                aria-label="Remover imagem"
              >
                ✕
              </button>
            </div>
          )}

          <label
            htmlFor="input-imagem"
            className="flex items-center gap-2 cursor-pointer w-fit
                       rounded-lg border border-dashed border-gray-300 px-4 py-2
                       text-sm text-gray-500 hover:border-indigo-400
                       hover:text-indigo-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            {imagemPreview ? 'Trocar imagem' : 'Escolher do computador'}
          </label>

          <input
            id="input-imagem"
            type="file"
            accept="image/*"
            ref={inputArquivoRef}
            onChange={handleImagemSelecionada}
            className="hidden"
          />
        </div>

        <button
          type="submit"
          disabled={!autor.trim() || !conteudo.trim() || enviando}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold
                     py-2 px-4 rounded-lg transition-colors duration-150 cursor-pointer
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {enviando ? 'Publicando...' : 'Publicar'}
        </button>

      </form>
    </section>
  )
}
