# Casa Banega — entrega de revisión del Manual v1.0

Fecha: 4 de diciembre de 2026.
Rama: `codex/manual-editorial-v1`.
Preview: https://deploy-preview-2--le-carnet.netlify.app/
PR: https://github.com/lucasabanega-creator/lecarnet/pull/2

## Cambios completados

- Integrado `textos-web-v1.md`, entrega de Redactor del 4/12. No quedan marcadores públicos de texto.
- Lema definitivo: «Una perspectiva sobre la cultura y el arte de vivir.»; portada sin manifiesto.
- Cuerpos completos de La casa y Criterio editorial, seis principios y manifiesto literal en `/filosofia/`.
- Textos de Cartas, consentimiento descriptivo, listados y universos; mensaje aprobado para universos vacíos.
- Nueve bajadas entre 25 y 50 palabras, nueve títulos SEO y metas; notas de Menchari y Bvlgari ampliadas a 414 y 366 palabras.
- Tres slugs nuevos aplicados y redirecciones antiguas apuntando al destino final sin cadenas. No se interceptan rutas de imágenes.
- Flechas y emojis retirados de enlaces, botones, créditos, navegación e Instagram. Las pruebas impiden reintroducirlos en el HTML público.
- Tarjeta social regenerada a 1200×630 con lema nuevo, filetes y firma. El generador queda en `scripts/generate-social-card.py`; usa Palatino como corte serif de respaldo, sin redistribuir fuentes de Adobe.
- Privacidad completada con los servicios técnicos usados y el plazo elegido por Lucas: seis meses desde la recepción del pedido, o baja/eliminación anterior.
- El formulario se puede mostrar solo en Deploy Preview. Producción siempre conserva el pedido por correo, incluso si hubiera una variable global activada por error. No hay plataforma de envío ni se promete frecuencia.
- Las imágenes sin derechos documentados se omiten en las páginas; las carpetas de fotos antiguas también se excluyen de la distribución. Se conservan en el repositorio como material pendiente de autorización.
- Richemont permanece archivado y excluido de HTML, JavaScript y sitemap.

## Verificación

- Build de producción y build de preview comprobados localmente. No se publicó producción.
- Diez pruebas automatizadas: HTML prerenderizado, recursos, canónicas, sitemap, ocho formatos, exclusión de Richemont, guardas de contenido, slugs, ausencia de flechas/emojis y privacidad.
- Se mantiene la protección ante nuevos textos requeridos vacíos o marcadores de Redactor.
- La versión anterior se inspeccionó en escritorio y móvil; portada sin scroll horizontal en 360, 560, 760, 1100, 1101, 1600 y 1920px. Escape, foco y menú móvil fueron comprobados. La versión con textos finales requiere la revisión visual actualizada.

## Comprobaciones editoriales realizadas

- Nano: Parera 173 y Arcos 1514 aparecen en su Linktree oficial, consultado el 4/12.
- Blacklab: el perfil del grupo confirma The Shelter Coffee y la dirección Arroyo 940.
- Amayta: el sitio oficial atribuye el edificio a 1913 y Luis A. Broggi; el texto conserva esa atribución.
- Casa Cavia: el sitio oficial confirma cocina de estación, huerta en Saavedra y Félix Babini.
- Bvlgari: la ficha de producto confirma autoría en 2017 y paso a Eau Parfumée en 2026; la página española de la colección confirma Sri Lanka y 1992 para Thé Vert.
- Menchari: Grand Palais confirma 1978–2013 y la muestra de 2017. La meta se corrigió para evitar atribuir esos dos años al comunicado de Hermès, que no fecha el comienzo.
- Presencia: el sitio distingue restaurante superior y Gran Café inferior, sobre Alvear y Montevideo. Se retiró el número 1600 de los campos visibles no confirmado en esa fuente.

Fuentes:
- https://linktr.ee/nano.feca
- https://ar.linkedin.com/company/grupoblacklab
- https://amayta.com.ar/
- https://casacavia.com/
- https://www.presenciarecoleta.com/
- https://www.bulgari.com/en-us/product/EAU-PARFUMEE-THE-IMPERIAL
- https://www.bulgari.com/es-es/perfumes/eau-parfumee
- https://www.grandpalais.fr/fr/programme/hermes-tire-daile
- https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2020-06/hermes_20200405_lmenchari_fr.pdf
- https://www.argentina.gob.ar/aaip/datospersonales/derechos
- https://docs.netlify.com/manage/forms/submissions/

## Operación de los pedidos de Cartas

Lucas definió seis meses o baja anterior. Cuando se habilite el registro, se debe revisar la fecha de cada pedido y eliminar los vencidos, además de atender las bajas. Esta entrega no afirma haber automatizado una purga en Netlify ni haber eliminado solicitudes existentes. El formulario de producción permanece apagado.

## Dependencias externas que siguen abiertas

1. Fotografía documental luminosa para el hero (≥2400×1350), con autoría y derechos, y permisos o reemplazos propios para las fichas. No se inventaron créditos ni se generaron fotografías que aparenten documentar esos lugares. El sitio funciona con la portada tipográfica y las fichas sin esas imágenes.
2. Acceso a la cuenta propietaria de Adobe Fonts para depurar el kit `bge4ydv` y ajustar `font-display`. La familia CSS correcta es Kepler 3 Display; no se agregó otro corte ni se modificó una suscripción.
3. Medición Lighthouse y comprobación de fuentes en Chrome, Safari y Firefox. No se presentan puntuaciones ni métricas sin medir.
4. Comprobar detección y retención de Forms en el panel antes de habilitar producción; no se hicieron envíos de prueba con datos personales.

## Publicación

La rama principal y la web pública permanecen intactas. No se fusionó la PR ni se publicó en producción. La aprobación de Lucas sigue pendiente.
