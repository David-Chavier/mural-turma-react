// PostCSS é uma ferramenta que processa o CSS antes de entregar pro browser
// O Tailwind precisa do PostCSS pra funcionar no Vite (diferente da aula 01, onde usamos CDN)
export default {
  plugins: {
    tailwindcss: {},   // transforma as diretivas @tailwind em CSS real
    autoprefixer: {},  // adiciona prefixos de browser automaticamente (ex: -webkit-)
  },
}
