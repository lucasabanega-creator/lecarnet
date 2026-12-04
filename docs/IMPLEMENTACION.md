# Casa Banega — Implementación y puesta en marcha

4 de noviembre de 2026.

## Implementado localmente

- Portada y propuesta editorial alineadas; navegación Revista, Selecciones, La casa y Cartas.
- Tres ensayos con fuentes oficiales: Richemont, Hermès y Bvlgari. El texto distingue interpretación de hechos y corrige el argumento del borrador de Richemont: el margen de joyería disminuyó frente al año anterior.
- Dos fichas existentes con alcance documental explícito, fuentes enlazadas y mapa de Nano. Nano conserva su revisión de julio; no se presenta como una visita ni una nueva comprobación de carta/horarios.
- HTML estático para 14 rutas públicas, metadatos completos, imagen social predeterminada, datos estructurados y sitemap/robots generados.
- 404 real según configuración Netlify, y redirección de Experiencias a Selecciones.
- Menú con Escape y recorrido de foco; video con pausa y movimiento reducido; controles más legibles.
- Imagen escultórica reducida de unos 2,6 MB a unos 124 KB. Ya no se carga en portada y la versión optimizada se utiliza en Criterio editorial.
- El alta a las cartas es un formulario en la portada y en `/cartas` que envía el correo a Buttondown (`casabanega`). El mailto a hola@casabanega.com queda como vía secundaria. La dirección se guarda solo para enviar la carta, sin seguimiento de lectura.

## Comandos

- `npm run build`: genera `dist`, incluyendo páginas y metadatos listos para servir. No se necesita un servidor de React en producción.
- `npm test`: comprueba los archivos generados, enlaces y recursos internos, schema, canonical, metadatos y páginas de error. Ejecutar después de compilar.
- `npm run preview`: sirve la compilación en http://127.0.0.1:4173 con errores 404 reales.

No se añadieron dependencias.

## Alojamiento y publicación

El dominio confirmado es https://casabanega.com. Se comprobó respuesta pública 200 y servidor Netlify. La actualización fue publicada mediante GitHub en la rama main y desplegada por Netlify. Se comprobaron la portada, un artículo con texto en el HTML, sitemap, robots y un 404 real en el dominio. Las URLs canónicas usan la barra final que aplica Netlify. La terminal tiene acceso a GitHub; no hay credenciales de Netlify disponibles.

Mantener el flujo de publicación existente. En Netlify: comando `npm run build`, directorio `dist`. Verificar URLs directas de artículos, `/sitemap.xml`, `/robots.txt` y una URL inexistente después de publicar. No crear otro sitio ni cambiar DNS para estas mejoras.

## Cartas

El formulario publica a `https://buttondown.com/api/emails/embed-subscribe/casabanega` con `method="post"`, `name="email"` y el campo oculto `embed=1` que pide la documentación de Buttondown. No usa `fetch`: el envío es un POST nativo del navegador, en una pestaña nueva, para que el lector pueda completar una verificación si Buttondown la pide. La documentación actual de Buttondown no define un honeypot propio; el antispam queda a cargo del firewall de Buttondown.

La página pública de la lista es https://buttondown.com/casabanega. Ya no se usa Netlify Forms ni la variable `VITE_NEWSLETTER_ENABLED`.

## Medición pendiente de cuentas

No se agregó un rastreador sin una cuenta definida. Elegir un servicio ya disponible y comprobar si el alojamiento incorpora medición. Registrar visitas a artículos, paso a otra pieza, solicitudes aceptadas y contactos. Una solicitud recibida no equivale a una suscripción confirmada. Search Console requiere acceso a la propiedad; enviar el sitemap tras publicar. No hay evidencia disponible para reportar métricas reales de crecimiento.

## Trabajo editorial continuo

Cadencia propuesta: dos piezas principales por mes y una carta mensual. Mantener un registro de fuentes, fecha de consulta, correcciones y alcance de investigación. Antes de publicar, revisar hechos y evitar atribuir a Lucas experiencias o trayectoria no documentadas.

Las decisiones comerciales se validan cuando haya interés observado; no se incorporó una oferta de servicios que suponga capacidades o clientes no confirmados.
