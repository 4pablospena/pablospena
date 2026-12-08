import { categories, escapeHTML as e } from './content.mjs';

const site = 'https://www.pablospena.com';
const dateLabel = date => new Date(`${date}T00:00:00Z`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function layout({ title, description, path, content, article }) {
  const canonical = `${site}${path}`;
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)} · Pablo Suárez Peña</title><meta name="description" content="${e(description)}"><meta name="theme-color" content="#1e1a16">
<link rel="canonical" href="${canonical}"><meta property="og:type" content="${article ? 'article' : 'website'}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${canonical}">
${article ? `<meta property="article:published_time" content="${article.date}T00:00:00Z"><meta property="article:author" content="Pablo Suárez Peña">` : ''}
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate" type="application/rss+xml" title="Blog de Pablo Suárez Peña" href="/blog/rss.xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Sora:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/blog.css?v=10"><link rel="stylesheet" href="/controls.css?v=10"><script src="/blog.js" defer></script></head>
<body class="${article ? 'article-page' : 'archive-page'}"><a class="skip-link" href="#contenido">Saltar al contenido</a>
<header class="site-header"><a class="site-name" href="/">Pablo Suárez Peña</a><nav aria-label="Navegación principal"><a href="/#sobre-mi">Perspectiva</a><a href="/#proyectos">Proyectos</a><a href="/#recorrido">Recorrido</a><a href="/#actividad">GitHub</a><a href="/blog/" aria-current="${article ? 'true' : 'page'}">Blog</a><a class="nav-talk" href="/#contacto">Hablemos</a></nav></header>
<main id="contenido">${content}</main>
<footer class="site-footer"><span>© Pablo Suárez Peña</span><nav aria-label="Enlaces del blog"><a href="/blog/rss.xml">RSS</a><a href="mailto:pablosuarezpena4it@outlook.com">Escríbeme</a></nav></footer>
</body></html>\n`;
}

const meta = post => `<p class="entry-meta"><span>${categories[post.category]}</span><time datetime="${post.date}">${dateLabel(post.date)}</time><span>${post.minutes} min de lectura</span></p>`;

export function postCard(post) {
  return `<article class="journal-entry${post.cover ? ' has-cover' : ''}" data-post data-category="${post.category}" data-search="${e(`${post.title} ${post.summary}`)}">
    ${post.cover ? `<img class="cover" src="${e(post.cover)}" alt="" loading="lazy">` : ''}<div><h2><a href="${post.url}">${e(post.title)}</a></h2><p class="entry-summary">${e(post.summary)}</p>${meta(post)}</div>
  </article>`;
}

export function blogIndex(posts) {
  const filter = (value, label) => `<button type="button" data-category-filter="${value}" aria-pressed="${value === 'all'}">${label}</button>`;
  return layout({ title: 'Blog', description: 'Notas personales y de trabajo de Pablo Suárez Peña. Desarrollo, producto y lo que voy aprendiendo.', path: '/blog/', content: `
  <header class="page-header"><h1>Blog</h1><p>Notas sobre el trabajo, los proyectos y lo que pasa fuera de la pantalla.</p></header>
  <div class="journal-tools"><div class="journal-filters" role="group" aria-label="Filtrar publicaciones">${filter('all', 'Todas')}${Object.entries(categories).map(([value, label]) => filter(value, label)).join('')}</div><input class="journal-search" type="search" name="q" placeholder="Buscar" aria-label="Buscar publicaciones" autocomplete="off"></div>
  <p class="visually-hidden" data-results role="status">${posts.length} ${posts.length === 1 ? 'nota publicada' : 'notas publicadas'}</p>
  <div class="journal-list">${posts.map(postCard).join('')}</div>
  <p class="journal-empty" data-empty ${posts.length ? 'hidden' : ''}>${posts.length ? 'No hay notas con esa búsqueda. Prueba otra palabra o cambia de sección.' : 'Todavía no hay notas publicadas.'}</p>` });
}

export function blogArticle(post, { newer, older } = {}) {
  const neighbour = (other, label, className) => other ? `<a class="${className}" href="${other.url}"><span>${label}</span>${e(other.title)}</a>` : '';
  return layout({ title: post.title, description: post.summary, path: post.url, article: post, content: `
  <article class="journal-article"><a class="back-link" href="/blog/">Volver al blog</a><header class="article-header"><h1>${e(post.title)}</h1><p class="article-summary">${e(post.summary)}</p>${meta(post)}</header><div class="article-prose">${post.html}</div></article>
  <nav class="article-more" aria-label="Seguir leyendo">${neighbour(newer, 'Más reciente', 'more-newer')}${neighbour(older, 'Anterior', 'more-older')}</nav>` });
}

export function rssFeed(posts) {
  return `<?xml version="1.0" encoding="utf-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Blog de Pablo Suárez Peña</title><link>${site}/blog/</link><description>Notas personales y de trabajo.</description><language>es</language><atom:link href="${site}/blog/rss.xml" rel="self" type="application/rss+xml"/>${posts.map(post => `<item><title>${e(post.title)}</title><link>${site}${post.url}</link><guid isPermaLink="true">${site}${post.url}</guid><description>${e(post.summary)}</description><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate></item>`).join('')}</channel></rss>\n`;
}
