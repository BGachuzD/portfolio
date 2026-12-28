# Portafolio de Brayan Gachuz

Next.js 16, next-intl (español e inglés) y Tailwind CSS 4.

```bash
pnpm install
pnpm dev
```

## Contacto

El correo del pie de página se lee de una variable. Créala en `.env.local` y en Vercel:

```
NEXT_PUBLIC_CONTACT_EMAIL=
```

Si falta, el pie solo muestra LinkedIn, GitHub y el CV.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Proyectos | `src/content/projects.ts` |
| Trayectoria, fechas y skills | `src/content/experience.ts` |
| Enlaces, premio y ruta del CV | `src/content/site.ts` |
| Textos de la interfaz | `src/messages/es.json` y `en.json` |
| CV descargable | `public/assets` |
| Imágenes | `public/images` |
| Logo | `src/components/logo.tsx` y `src/app/icon.svg` |
| Portada | `src/lib/line-engine.ts` |
| Colores y modo oscuro | `src/app/globals.css` |
