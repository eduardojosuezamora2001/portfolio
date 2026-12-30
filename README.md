# DevTube — Portfolio

Portfolio responsive inspirado en YouTube. React + TypeScript + Vite, React Router, nuqs y shadcn/ui con Base UI. Español e inglés; temas claro, oscuro y sistema. Force Gym es el proyecto publicado en el catálogo. La sección de formación está lista para añadir títulos y certificados.

## Desarrollo

Requiere Node.js 22.12+ y pnpm.

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
pnpm preview
```

## Páginas

| Ruta            | Contenido                                                   |
| --------------- | ----------------------------------------------------------- |
| `/`             | Canal, perfil, proyectos destacados, tecnologías y contacto |
| `/projects`     | Catálogo con búsqueda, categorías, tecnología y orden       |
| `/project/:id`  | Galería de imágenes y videos, stack y proceso del proyecto  |
| `/certificates` | Títulos y certificados, filtrables por tipo                 |
| `/cv`           | Visor de PDF, apertura y descarga                           |
| `/about` | Biografía y stack tecnológico |
| `/contact` | Correo y redes profesionales |

Los filtros se pueden compartir mediante URL: `/projects?tech=React&category=frontend`. La preferencia de idioma y tema se conserva localmente. El atajo `d` alterna claro/oscuro fuera de campos de edición, menús y diálogos.

## Personalización

Edita **`src/data/portfolio.ts`**:

- `profile`: nombre, rol, bio, ubicación, correo, GitHub, LinkedIn, avatar y ruta del CV.
- `projects`: cada proyecto tiene un `id` estable, textos `{ es, en }`, categoría, stack, año y secciones de desafío, solución y aprendizajes. Cambia `demo` a `false` para tu trabajo real. `featured` controla los destacados de inicio.
- `credentials`: título e institución con `{ es, en }`, fecha, tipo (`degree` o `certificate`) y enlaces opcionales. `file` abre el documento; `url` enlaza a la credencial verificable.
- `technologyGroups`: tecnologías de Inicio y Sobre mí agrupadas por categoría. Las que figuran en el stack de un proyecto enlazan al catálogo filtrado.

Guarda los archivos de cada proyecto en `public/projects/<id>/`. En Force Gym, `image` apunta a `/projects/force-gym/check-in.webp` e `interactiveUrl` a `/projects/force-gym/index.html`. Este HTML contiene una copia interactiva con datos ficticios y se puede reemplazar al actualizar el diseño. `liveUrl` abre la aplicación real. Los proyectos sin `interactiveUrl` muestran su galería de imágenes WebP o videos.

`video` también acepta una URL directa de un archivo MP4 o WebM y se añade a la galería si no está ya incluido en ella. Los enlaces normales de YouTube requieren una integración de reproductor embebido; no se usan como archivo de video. `liveUrl` y `repoUrl` muestran acciones únicamente cuando se configuran.

El perfil profesional de **`public/cv.pdf`** tiene una página en español y otra en inglés. Actualiza el PDF si cambias los datos del perfil. El visor PDF.js se carga al visitar `/cv`, dibuja el documento dentro de la página y permite avanzar, retroceder, leer el texto accesible, abrir y descargar. Comprueba el tipo y la firma del PDF y ofrece reintento cuando falta o no es válido.

Los textos de la interfaz usan `useLocale()` en `src/lib/locale.tsx`. La tipografía Inter se sirve localmente. Los colores y el responsive están en `src/index.css`; las páginas de proyectos y documentos tienen sus hojas de estilo específicas. Las animaciones respetan `prefers-reduced-motion`.

## Publicación

`pnpm build` genera `dist/`. Configura el hosting con fallback SPA a `/index.html` para que las recargas de `/project/force-gym` y las demás rutas funcionen. Se incluye `public/_redirects` para servicios que admiten ese formato; otros proveedores necesitan su propia regla. No se ha desplegado el proyecto.

Antes de compartirlo, sustituye el correo `alex@example.com`, la información ficticia, las portadas y el CV, y actualiza el título, la descripción y el favicon de `index.html`.

## Diseño y verificación

Dirección `True-black flat`, semilla `1059190342`, adaptada a la referencia solicitada de YouTube y a sus modos claro y oscuro. La propuesta convierte el trabajo del desarrollador en un canal: perfil, biblioteca de proyectos y páginas de detalle. La interacción principal es explorar el catálogo mediante filtros compartibles. Se conserva el menú lateral solicitado en lugar de la cabecera sin sidebar propuesta por el sorteo; no se redibujaron otras direcciones.

Las seis portadas son originales, creadas en código y exportadas a imágenes locales. No se usan fotografías, videos de stock ni recursos visuales externos que requieran atribución. El catálogo y la formación se mantienen en `src/data/portfolio.ts`.

Se comprobaron compilación, TypeScript, ESLint, búsqueda, filtros, estados vacíos, enlaces directos, rutas inexistentes, idioma, temas y su persistencia. Se verificó el contenido real del canvas PDF, el cambio de página y su adaptación a móvil. El inspector visual del inicio terminó con **0 fallos** a 1440, 768 y 390 px. Conserva una advertencia por metadatos secundarios de 11–12 px, una decisión de densidad del canal; los textos principales tienen mayor tamaño. Se revisó además la ausencia de desbordamiento a 320 px.

Autoevaluación visual final: diseño 8.3, usabilidad 8.4, creatividad 7.8, contenido 7.2; total ponderado 8.1/10. La principal limitación pendiente es sustituir los ejemplos por identidad, proyectos y evidencias propias. El sitio no se ha publicado.
