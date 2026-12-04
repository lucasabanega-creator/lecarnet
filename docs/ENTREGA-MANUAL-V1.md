# Casa Banega — revisión Manual v1.0

Fecha: 4 de diciembre de 2026. Rama: `codex/manual-editorial-v1`.

## Base comprobada

Repositorio: https://github.com/lucasabanega-creator/lecarnet

La portada observada en casabanega.com y el archivo `src/pages/Gateway.jsx` de `main` coinciden con la base `75fffcb674b707de1a8b5fadd0a53da6490ff571`. La rama local `codex/rediseno-casa-banega` contiene otra propuesta posterior y no se modificó. La coincidencia del contenido está comprobada; no se ha obtenido de Netlify el SHA del deploy de producción.

## Implementado

- Paleta blanca, tokens, Kepler 3 Display, escala de lectura y retícula responsive.
- Header de dos niveles, cinco universos, menú con Escape, control de foco, bloqueo de scroll e inert en el contenido subyacente; footer de tres columnas.
- Portada tipográfica, sin video, sin texto sobre imágenes y sin manifiesto.
- Cinco páginas de universo; filtros por universo y formato; nueve piezas en sus rutas nuevas.
- Esquema compartido y plantilla para ocho formatos, con fixture de renderizado para cada variante.
- Manifiesto literal completo en `/filosofia/`. No se redactaron cuerpos editoriales nuevos.
- Sin reserva, menú, mapa ni bloque «Antes de ir» en fichas.
- Richemont permanece en `archive/` con estado `oculta`, fuera del HTML, JavaScript público y sitemap.
- Redirecciones 301 forzadas, canónicas, Article/BreadcrumbList/CollectionPage, sitemap con lastmod, es-AR y prerenderizado de 21 páginas más 404 real.
- Marcadores de Redactor y control de producción que falla ante pendientes o campos requeridos vacíos. Todos los previews llevan noindex.
- Formulario `cartas` preservado; variable activada únicamente en la configuración del contexto Deploy Preview. El build local de preview conserva el pedido por correo por defecto.
- Imágenes con dimensiones reales, créditos y derechos pendientes declarados; Nano no se amplía como foto principal. Las miniaturas solo aparecen cuando tienen crédito y derechos resueltos.
- Variantes WebP/JPG a calidad 78 mediante Netlify Image CDN, sin ampliar originales. Se usan anchos 640/960/1440/2400 cuando la fuente los admite; ninguna fuente actual llega a 2400. Fuera de Netlify se conserva la imagen original como respaldo.
- Los archivos `dist/` son resultados de build y dejan de versionarse.

## Comprobación

`npm run build:preview`: correcto; 21 rutas más 404.

`npm test`: 8 pruebas aprobadas, incluidos enlaces locales, datos estructurados, sitemap, exclusión de Richemont, manifiesto, ocho formatos y bloqueo de producción.

`npm run build` en contexto de producción: falla deliberadamente por los textos pendientes.

La ejecución local del servidor HTTP fue rechazada por el entorno con `listen EPERM`. Por ese motivo no se afirma haber completado la verificación visual, teclado real, Lighthouse, medición LCP/CLS ni la comprobación de Kepler en Chrome, Firefox y Safari. Estas verificaciones requieren el Deploy Preview accesible.

## Pendientes de Redactor

Los slugs actuales son provisionales. Al recibir los slugs aprobados hay que actualizar la tabla de redirecciones para que cada URL antigua apunte directamente al destino final, sin cadenas.

- [PENDIENTE — Redactor: C-01 H2 Cartas]
- [PENDIENTE — Redactor: C-01 bajada Cartas]
- [PENDIENTE — Redactor: C-01 meta descripción Cartas]
- [PENDIENTE — Redactor: F-01 H1 Selecciones]
- [PENDIENTE — Redactor: F-01 bajada Selecciones]
- [PENDIENTE — Redactor: H-02 bajada de la portada]
- [PENDIENTE — Redactor: H-02 lema de la portada]
- [PENDIENTE — Redactor: L-01 H1 Revista]
- [PENDIENTE — Redactor: L-03 intro Revista]
- [PENDIENTE — Redactor: L-03 meta descripción Revista]
- [PENDIENTE — Redactor: N-01 amayta slug definitivo]
- [PENDIENTE — Redactor: N-01 bvlgari-del-hotel-al-objeto slug definitivo]
- [PENDIENTE — Redactor: N-01 casa-cavia slug definitivo]
- [PENDIENTE — Redactor: N-01 eau-parfumee-the-imperial slug definitivo]
- [PENDIENTE — Redactor: N-01 hermes-vitrina-como-relato slug definitivo]
- [PENDIENTE — Redactor: N-01 la-patisserie-recoleta slug definitivo]
- [PENDIENTE — Redactor: N-01 nano-cafe slug definitivo]
- [PENDIENTE — Redactor: N-01 presencia-gran-cafe slug definitivo]
- [PENDIENTE — Redactor: N-01 shelter-coffee slug definitivo]
- [PENDIENTE — Redactor: O-01 bajada social-card.png]
- [PENDIENTE — Redactor: O-01 meta descripción]
- [PENDIENTE — Redactor: O-01 título SEO]
- [PENDIENTE — Redactor: P-01 Independencia]
- [PENDIENTE — Redactor: P-01 Originalidad]
- [PENDIENTE — Redactor: P-01 Permanencia]
- [PENDIENTE — Redactor: P-01 Profundidad]
- [PENDIENTE — Redactor: P-01 Rigor]
- [PENDIENTE — Redactor: P-01 Sensibilidad]
- [PENDIENTE — Redactor: P-01 perspectiva]
- [PENDIENTE — Redactor: P-01 verificación]
- [PENDIENTE — Redactor: P-02 meta descripción]
- [PENDIENTE — Redactor: S-01 contenido completo de La casa]
- [PENDIENTE — Redactor: S-02 Enfoque]
- [PENDIENTE — Redactor: S-03 meta descripción]
- [PENDIENTE — Redactor: S-03 título SEO]
- [PENDIENTE — Redactor: T-02 amayta procedencia]
- [PENDIENTE — Redactor: T-02 bvlgari-del-hotel-al-objeto procedencia]
- [PENDIENTE — Redactor: T-02 casa-cavia procedencia]
- [PENDIENTE — Redactor: T-02 eau-parfumee-the-imperial procedencia]
- [PENDIENTE — Redactor: T-02 hermes-vitrina-como-relato procedencia]
- [PENDIENTE — Redactor: T-02 la-patisserie-recoleta procedencia]
- [PENDIENTE — Redactor: T-02 nano-cafe procedencia]
- [PENDIENTE — Redactor: T-02 presencia-gran-cafe procedencia]
- [PENDIENTE — Redactor: T-02 shelter-coffee procedencia]
- [PENDIENTE — Redactor: T-03 amayta meta descripción]
- [PENDIENTE — Redactor: T-03 amayta título SEO]
- [PENDIENTE — Redactor: T-03 bvlgari-del-hotel-al-objeto meta descripción]
- [PENDIENTE — Redactor: T-03 bvlgari-del-hotel-al-objeto título SEO]
- [PENDIENTE — Redactor: T-03 casa-cavia meta descripción]
- [PENDIENTE — Redactor: T-03 casa-cavia título SEO]
- [PENDIENTE — Redactor: T-03 eau-parfumee-the-imperial meta descripción]
- [PENDIENTE — Redactor: T-03 eau-parfumee-the-imperial título SEO]
- [PENDIENTE — Redactor: T-03 hermes-vitrina-como-relato meta descripción]
- [PENDIENTE — Redactor: T-03 hermes-vitrina-como-relato título SEO]
- [PENDIENTE — Redactor: T-03 la-patisserie-recoleta meta descripción]
- [PENDIENTE — Redactor: T-03 la-patisserie-recoleta título SEO]
- [PENDIENTE — Redactor: T-03 nano-cafe meta descripción]
- [PENDIENTE — Redactor: T-03 nano-cafe título SEO]
- [PENDIENTE — Redactor: T-03 presencia-gran-cafe meta descripción]
- [PENDIENTE — Redactor: T-03 presencia-gran-cafe título SEO]
- [PENDIENTE — Redactor: T-03 shelter-coffee meta descripción]
- [PENDIENTE — Redactor: T-03 shelter-coffee título SEO]
- [PENDIENTE — Redactor: U-02 art-culture meta descripción]
- [PENDIENTE — Redactor: U-02 fashion-beauty meta descripción]
- [PENDIENTE — Redactor: U-02 gastronomy-art-of-living meta descripción]
- [PENDIENTE — Redactor: U-02 places-spaces meta descripción]
- [PENDIENTE — Redactor: U-02 sport-heritage meta descripción]
- [PENDIENTE — Redactor: V-01 texto de privacidad]

## Pendientes de Lucas y verificación externa

- Foto horizontal documental luminosa de al menos 2400×1350 para el hero, con crédito y derechos. La clase de hero con fotografía está preparada, sin imagen de reemplazo.
- Foto de resolución suficiente y crédito para Nano Café; crédito y derechos de Bvlgari. Las fotografías existentes de terceros conservan los avisos siguientes hasta documentar sus permisos o sustituirlas.
- Editar el kit bge4ydv en Adobe Fonts para dejar solo Kepler 3 Display 400 normal/itálica con font-display swap. No se cambió la configuración de la cuenta Adobe. No se agregó un corte de texto.
- Regenerar social-card.png al recibir su bajada aprobada. La imagen actual se conserva provisionalmente; el marcador O-01 bloquea producción.
- Comprobar en Netlify que VITE_NEWSLETTER_ENABLED no esté definida globalmente ni en producción. La configuración del repositorio solo la define para Deploy Preview. Lucas habilita la detección de Forms y decide su activación final después de aprobar privacidad.
- El formulario registra solicitudes, sin plataforma de envío ni doble opt-in. No se hizo ningún envío de prueba con datos personales.
- Completar revisión visual a 360–1920px, teclado, contraste, fuentes en tres motores y Lighthouse mobile (accesibilidad/SEO ≥95, CLS <0,05 y LCP <2,5s).

## Avisos de contenido e imágenes

- hermes-vitrina-como-relato: bajada de 17 palabras (orientación: 25–50)
- hermes-vitrina-como-relato: falta seoTitle
- hermes-vitrina-como-relato: falta metaDescription
- bvlgari-del-hotel-al-objeto: bajada de 16 palabras (orientación: 25–50)
- bvlgari-del-hotel-al-objeto: falta seoTitle
- bvlgari-del-hotel-al-objeto: falta metaDescription
- bvlgari-del-hotel-al-objeto: sin crédito: /perfumes/bvlgari-the-imperial-banner.jpg
- bvlgari-del-hotel-al-objeto: derechos pendientes: /perfumes/bvlgari-the-imperial-banner.jpg
- la-patisserie-recoleta: bajada de 17 palabras (orientación: 25–50)
- la-patisserie-recoleta: falta seoTitle
- la-patisserie-recoleta: falta metaDescription
- la-patisserie-recoleta: derechos pendientes: /gastronomia/la-patisserie-recoleta.jpg
- presencia-gran-cafe: bajada de 20 palabras (orientación: 25–50)
- presencia-gran-cafe: falta seoTitle
- presencia-gran-cafe: falta metaDescription
- presencia-gran-cafe: derechos pendientes: /gastronomia/presencia-gran-cafe.jpg
- casa-cavia: bajada de 19 palabras (orientación: 25–50)
- casa-cavia: falta seoTitle
- casa-cavia: falta metaDescription
- casa-cavia: derechos pendientes: /gastronomia/casa-cavia.jpg
- amayta: bajada de 15 palabras (orientación: 25–50)
- amayta: falta seoTitle
- amayta: falta metaDescription
- amayta: derechos pendientes: /gastronomia/amayta.jpg
- shelter-coffee: bajada de 19 palabras (orientación: 25–50)
- shelter-coffee: falta seoTitle
- shelter-coffee: falta metaDescription
- shelter-coffee: derechos pendientes: /gastronomia/shelter-coffee.jpg
- eau-parfumee-the-imperial: bajada de 15 palabras (orientación: 25–50)
- eau-parfumee-the-imperial: falta seoTitle
- eau-parfumee-the-imperial: falta metaDescription
- eau-parfumee-the-imperial: sin crédito: /perfumes/bvlgari-the-imperial-banner.jpg
- eau-parfumee-the-imperial: derechos pendientes: /perfumes/bvlgari-the-imperial-banner.jpg
- nano-cafe: bajada de 12 palabras (orientación: 25–50)
- nano-cafe: falta seoTitle
- nano-cafe: falta metaDescription
- nano-cafe: sin crédito: /gastronomia/nano-cafe-croissant.jpg
- nano-cafe: derechos pendientes: /gastronomia/nano-cafe-croissant.jpg
- nano-cafe: imagen menor de 960px: /gastronomia/nano-cafe-croissant.jpg
- nano-cafe: sin crédito: /gastronomia/nano-cafe-barra.jpg
- nano-cafe: derechos pendientes: /gastronomia/nano-cafe-barra.jpg
- nano-cafe: imagen menor de 960px: /gastronomia/nano-cafe-barra.jpg
- nano-cafe: sin crédito: /gastronomia/nano-cafe-estanteria.jpg
- nano-cafe: derechos pendientes: /gastronomia/nano-cafe-estanteria.jpg
- nano-cafe: imagen menor de 960px: /gastronomia/nano-cafe-estanteria.jpg

## Referencia técnica

Netlify Image CDN: https://docs.netlify.com/build/image-cdn/overview/

## Publicación

No se publicó en producción ni se cambió la rama principal. Esta revisión permanece bloqueada para producción hasta recibir los textos y el OK de Lucas.

## Verificación del Deploy Preview

Preview: https://deploy-preview-2--le-carnet.netlify.app/

- Netlify completó el primer deploy de revisión.
- Se inspeccionaron portada en 1280px y 390px y menú móvil. En esas vistas no hubo scroll horizontal; el fondo es blanco y la familia CSS declarada es Kepler 3 Display.
- El menú enfoca el primer universo; Shift+Tab vuelve a Cerrar y de allí al último enlace. Escape cierra y devuelve el foco a Menú; se restaura el scroll del cuerpo.
- El preview tiene noindex. El formulario aparece allí, sin envíos de prueba.
- La URL antigua de Casa Cavia llega a su nueva ruta. La comprobación detectó que los comodines forzados también interceptaban fotos JPG; se sustituyeron por entradas exactas para cada ficha publicada. Se agregó regresión para que las rutas de imágenes no redirijan. Esta adaptación conserva las redirecciones de contenido y sus códigos 301 sin romper recursos estáticos.
- La revisión completa de Lighthouse, 360–1920px y los tres motores sigue pendiente; no se presentan métricas no medidas.
