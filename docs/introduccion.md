# Introducción

Un **servidor web** es un programa que recibe peticiones de los navegadores (por HTTP o HTTPS) y les devuelve páginas, imágenes y otros archivos.

Se dice que es de **alto rendimiento** cuando puede atender muchas peticiones a la vez, respondiendo rápido y gastando pocos recursos.

## Cómo funciona una petición

<div class="dos-columnas">
<div>

![Esquema de una petición entre cliente y servidor](/capturas/peticion.svg)

</div>
<div>

1. El **cliente** (navegador) pide una página.
2. El **servidor** recibe la petición.
3. El servidor busca el archivo o genera la respuesta.
4. El cliente recibe la respuesta y muestra la página.

</div>
</div>

## Servidores más usados

| Servidor | Característica principal |
| --- | --- |
| Nginx | Atiende muchas conexiones con poca memoria |
| Apache | Muy flexible gracias a sus módulos |
| Caddy | Configura HTTPS automáticamente |

::: info
Nginx usa un modelo basado en eventos: cada proceso puede atender muchas conexiones a la vez.
:::

<style>
.dos-columnas {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;
  align-items: center;
}

@media (max-width: 640px) {
  .dos-columnas {
    grid-template-columns: 1fr;
  }
}
</style>
