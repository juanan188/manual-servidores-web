# Instalar y optimizar Nginx

Los comandos son para Ubuntu o Debian.

## Instalación

```bash
sudo apt update
sudo apt install nginx
sudo systemctl enable --now nginx
```

Comprueba que está funcionando:

```bash
systemctl status nginx
curl -I http://localhost
```

## Compresión y caché

La compresión reduce el tamaño de lo que se envía y la caché evita que el navegador descargue lo mismo varias veces.

![Esquema del uso de la caché](/capturas/cache.svg)

Crea el archivo `/etc/nginx/conf.d/rendimiento.conf`:

```nginx
gzip_types text/css application/javascript application/json;
gzip_min_length 1024;
expires 1h;
```

::: tip
En Ubuntu y Debian la compresión `gzip` ya viene activada en `/etc/nginx/nginx.conf`.
:::

## Aplicar los cambios

```bash
sudo nginx -t
sudo systemctl reload nginx
```

::: warning
Ejecuta siempre `sudo nginx -t` antes de recargar para detectar errores en la configuración.
:::
