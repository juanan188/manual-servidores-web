import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'es-ES',
  title: 'Servidores Web',
  description: 'Manual de servidores web de alto rendimiento',
  base: '/manual-servidores-web/',
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Introducción', link: '/introduccion' },
      { text: 'Nginx', link: '/nginx' }
    ],
    sidebar: [
      {
        text: 'Fundamentos',
        items: [{ text: 'Introducción', link: '/introduccion' }]
      },
      {
        text: 'Práctica',
        items: [{ text: 'Instalar y optimizar Nginx', link: '/nginx' }]
      }
    ]
  }
})
