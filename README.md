# Portfolio — Gerard Caminal

Portfolio personal desarrollado con Astro y TailwindCSS.

**[Ver el portfolio](https://gerard-caminal.netlify.app)**

## 🚀 Sobre el proyecto

Web estática con mi perfil profesional, experiencia laboral y proyectos, más una parte personal. Está construida sin frameworks de UI (React, Vue, etc.): solo componentes `.astro`, HTML y Tailwind, lo que mantiene el bundle final mínimo.

**Página principal:**

- **Hero** — presentación y enlaces de contacto
- **Experiencia laboral** — timeline con las posiciones ocupadas
- **Proyectos** — trabajos destacados con enlace al repositorio
- **Sobre mí** — formación y trayectoria
- **Más allá del trabajo** — enlace a la parte personal
- **Contacto** — email y redes profesionales

**Más allá del trabajo** (`/personal/`):

- **Wishlist** — lista de deseos con filtros por categoría, precio y estado, y vista cuadrícula/lista
- **Galería** — vídeos e imágenes que me inspiran
- **Blog** — entradas en Markdown ordenadas por fecha

**Otras características:**

- **Español / inglés** en la misma URL, según el idioma del navegador o el botón ES/EN de la cabecera
- **Modo claro / oscuro** con botón en la cabecera
- **Responsive**, con menú desplegable en móvil

## Stack

| Tecnología | Uso |
| --- | --- |
| [Astro](https://astro.build) | Framework — generación de HTML estático y colección de contenido del blog |
| [TailwindCSS](https://tailwindcss.com) | Estilos mediante clases de utilidad |
| [Fontsource](https://fontsource.org) | Tipografía Onest Variable, autoalojada |
| [Bun](https://bun.sh) | Gestor de paquetes y runtime |
| [Netlify](https://www.netlify.com) | Hosting; sirve cada idioma en la misma URL con `_redirects` |

## 🧞 Estructura

```
portfolio-dev/
├── public/                        # Archivos estáticos servidos tal cual
│   ├── projects/                  # Portadas de los proyectos
│   ├── wishlist/                  # Imágenes de los artículos de la wishlist
│   ├── _headers                   # Netlify: caché separada por idioma
│   ├── _redirects                 # Netlify: español e inglés en la misma URL
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── Gerard_Caminal.png         # Foto de perfil (Header y Sobre mí)
│   └── og-image.png               # Vista previa al compartir el enlace
│
├── src/
│   ├── components/
│   │   ├── icons/                 # Iconos SVG como componentes
│   │   ├── AboutMe.astro          # Sección "Sobre mí"
│   │   ├── Breadcrumb.astro       # Ruta de navegación de las páginas personales
│   │   ├── Contact.astro          # Sección "Contacto"
│   │   ├── Experience.astro       # Lista de experiencias (datos + map)
│   │   ├── ExperienceItems.astro  # Item individual de la timeline
│   │   ├── Footer.astro
│   │   ├── Head.astro             # Metaetiquetas, canonical y Open Graph
│   │   ├── Header.astro           # Navegación, ES/EN, modo claro/oscuro, menú móvil
│   │   ├── Projects.astro         # Sección "Proyectos"
│   │   ├── SectionContainer.astro # Ancho y márgenes comunes
│   │   └── SocialPill.astro       # Pastilla de redes sociales
│   │
│   ├── content/
│   │   └── blog/                  # Entradas del blog (un .md por entrada)
│   │
│   ├── data/
│   │   ├── blog.ts                # Orden y formato de fechas del blog
│   │   ├── gallery.ts             # Contenido de la galería
│   │   └── wishlist.ts            # Artículos de la wishlist
│   │
│   ├── i18n/
│   │   └── ui.ts                  # Textos en español e inglés
│   │
│   ├── layouts/
│   │   └── Layout.astro           # <html>, <head>, Header, Footer, fondo
│   │
│   ├── pages/                     # Rutas: inglés en la raíz, español en es/
│   │   ├── index.astro
│   │   ├── personal/              # Más allá del trabajo, wishlist, galería y blog
│   │   └── es/                    # Las mismas rutas en español
│   │
│   ├── views/                     # Contenido de cada página (recibe el idioma)
│   │   ├── Home.astro
│   │   ├── Personal.astro
│   │   ├── Wishlist.astro
│   │   ├── Gallery.astro
│   │   ├── Blog.astro
│   │   └── BlogPost.astro
│   │
│   ├── styles/
│   │   └── global.css             # Tailwind, colores del modo claro y estilo del blog
│   │
│   └── content.config.ts          # Definición de las entradas del blog
│
├── .gitignore
├── astro.config.mjs               # Configuración de Astro, Tailwind y sitemap
├── bun.lock
├── package.json
├── README.md
└── tsconfig.json
```

## ✍️ Añadir contenido

- **Entrada del blog:** crea un `.md` en `src/content/blog/` con `title` y `date` arriba. Con `draft: true` solo se ve en local.
- **Artículo de la wishlist:** añádelo en `src/data/wishlist.ts` y su imagen en `public/wishlist/`.
- **Elemento de la galería:** añádelo en `src/data/gallery.ts`.
- **Textos de la web:** en `src/i18n/ui.ts`, en español y en inglés.

## Desarrollo local

Requiere [Bun](https://bun.sh) instalado.

```bash
# Instalar dependencias
bun install

# Levantar el servidor de desarrollo en localhost:4321
bun run dev

# Generar la build de producción en dist/
bun run build

# Previsualizar la build antes de desplegar
bun run preview
```

## 👀 Contacto

- **Email** — gerard.caminal.altimir@gmail.com
- **LinkedIn** — [Gerard Caminal Altimir](https://www.linkedin.com/in/gerard-caminal-altimir-96b88120b/)
- **GitHub** — [@Gcaminal](https://github.com/Gcaminal)
