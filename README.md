# Bringui Web (HTML + CSS + JavaScript Puro)

Proyecto limpio y directo para **Bringui (Jarabacoa, República Dominicana)** — sin React, sin TypeScript, sin Vite y sin compilación.

## Estructura de archivos

```text
bringui-web/
├── index.html          # Estructura completa de la página
├── css/
│   ├── tokens.css      # Colores oficiales (#ff7a1a), tipografías y curvas de animación
│   └── styles.css      # Todos los estilos ordenados sección por sección
├── js/
│   ├── data.js         # Textos, servicios, zonas de Jarabacoa, fotos y enlaces sociales
│   └── main.js         # Interactividad, mockups de teléfono, mapa, Lenis y GSAP
└── assets/             # Logos oficiales de Bringui, mascota transparente y fotos
```

## Cómo abrir la web en tu navegador

Desde la terminal en `c:\Users\delos\Desktop\Bringui`:

```powershell
python -m http.server 4174 --directory bringui-web
```

Luego abre **http://127.0.0.1:4174** (o usa la extensión **Live Server** de VS Code sobre `bringui-web/index.html`).

## Cómo personalizarla rápido

1. **Cambiar capturas reales de la app:** Guarda tus capturas `9:16` dentro de `assets/` y escribe la ruta en `screenshotSrc` dentro de `js/data.js`.
2. **Conectar Instagram y TikTok en vivo (Opción A):** Pega tu URL JSON de **Behold.so** o **Curator.io** en `beholdFeedUrl` o `curatorFeedUrl` dentro de `js/data.js`.
3. **Cambiar colores o fuentes:** Edita solo `css/tokens.css`.
