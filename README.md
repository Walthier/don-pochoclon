# Don Pochoclón — La pollería del barrio

Sitio web ficticio de la pollería de barrio **Don Pochoclón** (desde 2003), alineado visual y narrativamente con el universo del juego **[Cinco noches en Don Pochoclón](https://walthier.github.io/cinco-noches-en-don-pochoclon/)**.

- **Sitio en vivo:** https://walthier.github.io/don-pochoclon/
- **Juego relacionado:** https://walthier.github.io/cinco-noches-en-don-pochoclon/
- **Portfolio:** https://walthier.github.io/Curriculum/
- **Sala de Juegos:** https://walthier.github.io/sala-de-juegos

> Todo el negocio, los personajes y los documentos del archivo son **100% ficticios**.

## Cómo editar el lore y las imágenes

- **Todo el lore en un solo archivo:** editá `data/lore.js` para modificar combos, cronología (1998–Hoy), personajes (Pollo «DP», Pochoclo, Cheddar, Salerito, Beto, Don Aurelio), los 5 documentos del Archivo, los 2 expedientes desbloqueables y las pistas sin tocar `index.html`.
- **Imágenes propias en `img/`:** actualmente usa placeholders SVG locales (sin hotlinks externos). Cada recurso incluye un `TODO` con la ruta sugerida en WebP (`img/hero-local.webp`, `img/combo-*.webp`, `img/mascota-*.webp`, `img/cinco-noches-preview.webp` y `img/og-preview.png` de `1200×630`).
- **Archivo desbloqueable (solo lectura):** lee de forma segura la clave `donPochoclon_save_v1` de `localStorage` (compartida en `walthier.github.io`, sin modificarla jamás) para habilitar 2 expedientes extra al superar la Noche 3 y la Noche 5 en el juego.

## Estructura

```text
don-pochoclon/
├── .nojekyll
├── favicon.svg
├── index.html          # Estructura semántica, SEO/OG, navegación y modal
├── README.md
├── css/
│   └── styles.css      # Estilos mobile-first, paleta del juego, dvh y safe-area
├── data/
│   └── lore.js         # Biblia de lore completa y editable
├── img/
│   └── *.svg           # Placeholders locales (listos para reemplazar por .webp)
└── js/
    └── app.js          # Renderizado, drawer móvil, modal accesible e IntersectionObserver
```

## Uso local

Al usar módulos ES (`<script type="module">`), abrilo mediante un servidor local (por ejemplo, Live Server o `npx serve .` / `python -m http.server`).
