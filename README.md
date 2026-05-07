# Cajero de Tienda

Este es un sitio web estático de un cajero de tienda con carrito, cálculo de totales e generación de enlaces compartibles.

## Despliegue en GitHub Pages

1. Inicializa un repositorio local:

```bash
git init
git add .
git commit -m "Primer despliegue del cajero"
```

2. Crea un repositorio en GitHub y agrega el remoto:

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
```

3. Sube el código a la rama `main`:

```bash
git branch -M main
git push -u origin main
```

4. Habilita GitHub Pages en el repositorio:
   - Ve a `Settings` > `Pages`.
   - Selecciona la rama `gh-pages` o `main` con carpeta `/ (root)`.
   - Si usas la acción de GitHub Actions, GitHub Pages publicará automáticamente desde la rama `gh-pages`.

5. Abre la URL publicada en GitHub Pages y comparte el enlace.

## Despliegue automático con GitHub Actions

Ya hay un flujo de trabajo configurado en `.github/workflows/deploy.yml` que publica el sitio en la rama `gh-pages`.

## Opcional: Netlify o Vercel

También puedes subir `index.html`, `styles.css` y `script.js` a Netlify o Vercel con un solo arrastre o configurando un proyecto estático.
