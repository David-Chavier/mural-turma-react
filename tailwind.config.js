/** @type {import('tailwindcss').Config} */
export default {
  // content: diz ao Tailwind quais arquivos ele deve "varrer" pra encontrar classes
  // Sem isso, o Tailwind não sabe quais classes incluir no CSS final e NADA funciona
  content: [
    './index.html',
    './src/**/*.{js,jsx}',  // todos os arquivos .js e .jsx dentro de src/
  ],
  theme: {
    extend: {
      // Mesmas cores customizadas da aula 01 — consistência visual entre as aulas
      colors: {
        primaria: '#6366f1',
        secundaria: '#e0e7ff',
      },
    },
  },
  plugins: [],
}
