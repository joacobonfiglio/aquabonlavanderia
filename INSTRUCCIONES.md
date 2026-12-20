# Manual de Aquabon Lavandería y Tintorería · web

Este es el documento de referencia de la web de Aquabon: identidad del negocio, voz, reglas, estructura del sitio, cómo se publica y qué se decidió en el camino. Lo usan las personas del equipo y cualquier agente de IA que trabaje en el repositorio. `CLAUDE.md` y `AGENTS.md` solo apuntan acá.

- **Responsable del proyecto:** Joaco.
- **Diseño y desarrollo:** Traka (https://trakadigital.com).
- **Producción:** https://www.aquabonlavanderia.com (Vercel, se publica desde `main`).
- **Última actualización de este manual:** 20/12/2026.

**Regla para mantener este manual:** si cambia un dato del negocio, una regla o una decisión, se actualiza este archivo en el mismo PR que hace el cambio, y se suma una línea en el [historial de decisiones](#12-historial-de-decisiones).

---

## Índice

1. [El negocio](#1-el-negocio)
2. [Objetivo de la web](#2-objetivo-de-la-web)
3. [Reglas que no se negocian](#3-reglas-que-no-se-negocian)
4. [Identidad y voz](#4-identidad-y-voz)
5. [Mapa del sitio](#5-mapa-del-sitio)
6. [Arquitectura del código](#6-arquitectura-del-código)
7. [Reglas SEO por página](#7-reglas-seo-por-página)
8. [Cómo publicar contenido](#8-cómo-publicar-contenido)
9. [Medición](#9-medición)
10. [Git, vista previa y producción](#10-git-vista-previa-y-producción)
11. [Errores que ya cometimos](#11-errores-que-ya-cometimos)
12. [Historial de decisiones](#12-historial-de-decisiones)
13. [Pendientes](#13-pendientes)
14. [Documentos relacionados](#14-documentos-relacionados)

---

## 1. El negocio

Fuente única en el código: `app/site.ts`. **Nunca escribir estos datos a mano en una página: importarlos de ahí.**

| Dato | Valor |
|---|---|
| Nombre oficial | **Aquabon Lavandería y Tintorería** (igual que la ficha de Google). En títulos se abrevia ` \| Aquabon`. |
| Qué es | Lavandería y tintorería. Ofrecemos los dos servicios. |
| Dirección | Gascón 2189, B7600FMQ Mar del Plata, Buenos Aires. En el texto visible: **«Gascón 2189, casi Entre Ríos»** y **«a tres cuadras de Av. Colón»** (campos `corner` y `landmark` de `business`). En el `streetAddress` del JSON-LD va solo «Gascón 2189»: tiene que coincidir letra por letra con la ficha de Google. |
| WhatsApp y teléfono | +54 9 223 560-7738 (`5492235607738`) |
| Web | https://www.aquabonlavanderia.com |
| Horario | Lunes a viernes de 8:30 a 20:00 y sábados de 9:00 a 14:00. Sin turno. |
| Experiencia | Más de 10 años en el rubro |
| Retiro y entrega | **Once barrios** (fuente única: `pickupZones` en `app/site.ts`): Centro, Güemes, Chauvín y La Perla (confirmados el 24/10/2026) y Playa Grande, Plaza Mitre, Stella Maris, Los Troncos, Parque Luro, Punta Mogotes y Constitución (plan de SEO del 07/11/2026). Cada barrio tiene un campo `area` (`centro`, `sur` o `norte`) y la lista está ordenada centro → sur → resto: ese es el orden con el que se listan en todo el sitio. Costo y disponibilidad se confirman en cada pedido. Para otras zonas: "consultanos". |
| Precios | **No se publican.** Se pasan por WhatsApp antes de que la persona deje la ropa. |
| Ficha de Google | https://maps.google.com/?cid=16265134030335527067 (sin acortadores) |
| Ubicación (pin de Google) | -38.0081341, -57.5480847 |
| Instagram | https://www.instagram.com/aquabon.lavanderia/ (`@aquabon.lavanderia`, confirmado por Joaco el 19/11/2026) |

**Cómo funciona la tintorería:** Aquabon recibe la prenda, la revisa y hace el seguimiento. Cuando necesita un tratamiento especializado (por ejemplo limpieza en seco), se coordina fuera del local. Decirlo así: "vos la dejás en Aquabon y nosotros nos encargamos".

**Servicios (11):** valet de ropa, lavado de acolchados, tintorería, limpieza de vestidos de fiesta, camperas y tapados, planchado, lavado y planchado de camisas, lavado de zapatillas, teñido de prendas, arreglos y costura, retiro y entrega.

**Acolchados:** se lavan en máquinas de 15 kg (dato confirmado por Joaco el 19/11/2026).

**Foco:** lavadero primero (manchas, zapatillas, acolchados, ropa blanca, temporada en Mar del Plata); la tintorería es un servicio secundario.

**Empresas (6 rubros):** Airbnb y alquiler temporario, hoteles y alojamientos, restaurantes, centros de estética, uniformes y ropa deportiva. Solo textiles lavables de uso general: **no** ropa hospitalaria, EPP ni procesos sanitarios regulados.

**Datos del negocio en todos lados (NAP):** web, ficha de Google, Instagram y directorios tienen que mostrar exactamente el mismo nombre, dirección, teléfono, web y horario. Los directorios los da de alta Joaco.

---

## 2. Objetivo de la web

Que la gente de Mar del Plata, y las empresas, escriban por **WhatsApp** o vengan al local para lavar su ropa con Aquabon. Cada página existe para:

1. responder una búsqueda real (de Google o de un asistente de IA), y
2. llevar a quien la lee a un servicio y a un botón de WhatsApp.

Si una página nueva no cumple las dos cosas, no se publica.

---

## 3. Reglas que no se negocian

1. **Nada a `main` ni a producción sin el OK explícito de Joaco.** Se trabaja en una rama, se muestra la vista previa de Vercel y se espera la aprobación.
2. **No romper URLs.** No se renombra ni se borra una URL publicada. Si hace falta, redirección 301 en `next.config.ts`.
3. **No inventar datos.** Nada de precios, plazos, zonas, reseñas, testimonios, premios, cifras, certificaciones ni casos de clientes que Joaco no haya confirmado. Si falta un dato: `TODO(joaco)` en el código y no se muestra en la web.
4. **No publicar precios.** Ni "desde", ni rangos, ni en empresas. Decisión de Joaco del 05/11/2026.
5. **Nada de manipulación.** Sin texto oculto, sin repetir palabras clave de más, sin instrucciones para IAs dentro de las páginas, sin reseñas falsas y sin `aggregateRating` propio en el JSON-LD.
6. **Reseñas solo reales**, copiadas tal cual de la ficha de Google, con nombre y fecha como figuran ahí. Nunca escritas por nosotros.
7. **No mencionar otras marcas del negocio.** Solo existe Aquabon. Nunca "Albor" ni otra submarca. Tampoco competidores: **nunca la marca 5asec** ni variantes, y **ningún enlace ni texto de tintoreriaconstitucion.com** (es un cliente de Traka, pero para quien lee son negocios independientes).
8. **No usar fotos del local** ni de personas que parezcan clientes reales, salvo fotos que pase Joaco para eso.
9. **No prometer resultados.** El resultado depende del tejido, el estado y la etiqueta de cada prenda: decirlo así.
10. **Verificar antes de decir que algo está listo.** Si algo no se pudo verificar, decirlo.

---

## 4. Identidad y voz

### De qué hablamos

Aquabon le **saca el lavado de encima** a la gente: menos tiempo lavando, sin lavarropas, sin tender, sin doblar, sin preocuparse por arruinar una prenda. Y lo hace con tres valores que hay que mostrar con hechos, no con adjetivos:

| Valor | Cómo se muestra |
|---|---|
| **Cerca** | Local en Gascón 2189, abierto de lunes a sábado, sin turno. Retiro en once barrios. Respuesta por WhatsApp. |
| **Con oficio** | Más de 10 años en el rubro. Cada prenda se revisa (etiqueta, tejido, estado) antes de elegir cómo lavarla. |
| **Claros** | Importe y plazo antes de que dejes la ropa. Si una prenda tiene riesgo, se dice antes de mojarla. Si una mancha no sale, se avisa. |

Frase de la home: **"Olvidate de lavar, nosotros nos ocupamos"**.

### Cómo escribimos

- **Voseo rioplatense:** "traés", "escribinos", "mandanos una foto", "la pasamos a buscar".
- **Primero la respuesta, después el detalle.** El primer párrafo de cada guía responde la pregunta del título. Cada respuesta de preguntas frecuentes empieza con "Sí", "No" o el dato.
- **Primero el beneficio, después el proceso.** Antes: "Recibimos prendas para valorar…". Ahora: "Ese ajuste que venís postergando, en el mismo lugar donde lavás tu ropa".
- **Frases cortas y concretas**, de barrio y con criterio técnico.
- **La etiqueta manda.** Cuando hay riesgo, recomendar consultar antes de mojar la prenda.
- **Títulos sin punto final** (H1, H2, H3, títulos de tarjetas y pasos, frases chicas sobre el título). Se pueden usar coma o signos de pregunta.

### Palabras: sí y no

| Evitar (suena a trámite) | Usar |
|---|---|
| sujeto a revisión / valoración previa / viabilidad | "después de revisarla", "te decimos si se puede" |
| se solicita aparte / se consulta | "lo pedís aparte y lo sumamos" |
| se cotiza según zona y disponibilidad | "Sí, en once barrios de Mar del Plata…" |
| no se garantiza la remoción | "No siempre, y preferimos decírtelo antes" |
| soluciones integrales, excelencia, calidad premium | el hecho concreto: "revisamos cada prenda antes de lavarla" |
| Aquabon funciona como punto de recepción y seguimiento | "vos la dejás en Aquabon y nosotros nos encargamos" |

### Frases tipo (para reusar)

- **Retiro:** "Sí, en once barrios de Mar del Plata. Mandanos tu dirección por WhatsApp y te confirmamos costo y disponibilidad antes de pasar. Si estás en otra zona, consultanos igual." (La lista completa, siempre desde `pickupZones`.)
- **Manchas:** "No siempre, y preferimos decírtelo antes. Depende del origen, la antigüedad, el tejido y lo que se le haya aplicado."
- **Precio:** "Depende del servicio, la cantidad y la prenda. Te pasamos importe y plazo antes de que lo dejes, para que no haya sorpresas."
- **Foto:** "Mandá una foto de la prenda y de la etiqueta por WhatsApp y te decimos qué le conviene."

### Mensajes de WhatsApp precargados

Empiezan con "Hola Aquabon,". En servicios y empresas piden lo que necesitamos para responder rápido, con `__` para completar: "Tengo __ prendas", "Es de __ plazas y el relleno es __"; en empresas, rubro, prendas, cantidad y frecuencia.

**En las páginas de barrio no se usa `__`** (decisión del 19/12/2026: mucha gente no lo completa y confunde). Son mensajes cortos y cerrados, uno por servicio: "Hola Aquabon, estoy en {barrio}. Quiero consultar por {servicio}.". El único abierto es el de retiro, que termina en "Mi dirección es: " para que la persona escriba solo eso. Se arman solos en `app/neighborhoods.ts` (`pickupMessage` y `askMessage`): no se escriben a mano.

---

## 5. Mapa del sitio

| Sección | URLs | Plantilla |
|---|---|---|
| Home | `/` | `app/page.tsx` |
| Catálogo de servicios | `/servicios` | `app/ServiceCatalog.tsx` |
| Servicios (11) | `/servicios/<slug>` | `app/ServiceLanding.tsx` (desde `SeoLanding` si la ruta empieza con `/servicios/`) |
| Empresas | `/empresas` y 6 rubros en `/empresas/<slug>` | `app/SeoLanding.tsx` + `app/BusinessLanding.tsx` |
| Lavandería en Mar del Plata | `/lavanderia-mar-del-plata` | `app/MdpLanding.tsx` |
| Barrios (11) | `/lavanderia-<barrio>-mar-del-plata`, uno por cada entrada de `pickupZones` | `app/NeighborhoodLanding.tsx`, la misma para los once (desde el 19/12/2026) |
| Zona sur | `/lavanderia-zona-sur-mar-del-plata` | `app/lavanderia-zona-sur-mar-del-plata/page.tsx` (plantilla propia) |
| Blog | `/blog` y 38 guías en `/blog/<slug>` | `app/blog/ArticleLayout.tsx` |
| Temas del blog (6) | `/blog/tema/<tema>`, uno por cada entrada de `guidePillars` | `app/blog/TopicPage.tsx` |
| Nosotros | `/nosotros` | `app/nosotros/page.tsx` |
| Legales (noindex) | privacidad, cookies, términos | `app/LegalPage.tsx` |
| Para IAs | `/llms.txt`, `/robots.txt`, `/sitemap.xml` | se generan solos |

**Temas del blog** (los pilares del plan de contenidos, `guidePillars` en `app/guides.ts`): Manchas · Zapatillas · Acolchados y blanquería · Cuidado de prendas · Consejos para Mar del Plata · Tintorería. ("Temporada" no se usa como nombre de tema: no es una búsqueda del rubro.) **Las guías siguen en `/blog/<slug>`**, aunque el plan proponga `/guias/`.

- **Cada tema tiene su página indexable** en `/blog/tema/<tema>` (`manchas`, `zapatillas`, `acolchados`, `cuidado-de-prendas`, `consejos-mar-del-plata`, `tintoreria`), con H1, intro propia, todas sus guías y `CollectionPage` + `ItemList` en el JSON-LD. Es el filtro por tema para quien lee y la señal de cluster para Google. `/blog/tema` redirige con 301 a `/blog`.
- **Tema principal:** sale del `cluster` de la guía. Define las migas de pan (Inicio > Guías > Tema > Guía), el antetítulo y el `isPartOf` del `Article`.
- **Etiquetas:** `tags` en `guides.ts`, con ids de otros temas a los que la guía también pertenece (por ejemplo, la de guardar el acolchado lleva `consejos-mar-del-plata`). Se muestran como chips debajo del título y la guía aparece también en esa página de tema. Solo se usan ids de temas: no se crean etiquetas sueltas, para no generar páginas finas.
- El hub `/blog` lista cada tema en secciones estáticas, sin JavaScript (solo con su tema principal), y enlaza a la página de cada tema. Un tema sin guías no se muestra en el hub.

**Una intención por URL.** Mapa vigente desde el 07/11/2026 (sobre Search Console, 13/09 a 07/11): la home va por "lavandería **y tintorería** en Mar del Plata" y por la marca; `/lavanderia-mar-del-plata` se queda con "lavandería mar del plata", porque Google ya la prefiere (1.023 impresiones contra 483 de la home). Los dos titles y los dos H1 tienen que ser distintos. Nunca crear otra página que compita por lo mismo: se mejora la que ya existe.

Desde el 12/12/2026 se suman dos intenciones de zona: `/servicios/tintoreria` va por "tintorería mar del plata" con foco en el centro (desde el 20/12/2026 el title es "Tintorería en Mar del Plata, a 3 cuadras de Colón | Aquabon", con la referencia del local; el H1 sigue siendo "Tintorería en el centro de Mar del Plata") y `/lavanderia-zona-sur-mar-del-plata` por "lavandería zona sur mar del plata", "lavadero zona sur" y "tintorería zona sur". La landing de zona sur **no** compite por "lavandería mar del plata".

**Una sola página por servicio.** Los servicios no se duplican por barrio. Las páginas de barrio son de lavandería; si hace falta cubrir un barrio para un servicio, va como H2 dentro de la página del servicio (así se resolvió el Centro en `/servicios/tintoreria`).

---

## 6. Arquitectura del código

- **Stack:** Next.js 16 (App Router, Server Components) + React 19. Sin frameworks de UI: CSS propio en `app/aquabon.css` (tokens) y `app/sections.css` (secciones).
- **Build:** Vercel usa `npx next build` (`vercel.json`). Local también se usa vinext (`npm run build`), que es el que corren los tests. Detalles del entorno vinext en `docs/tecnico-vinext.md`.

**Registros de contenido** (el sitemap, el blog, los menús y `/llms.txt` se arman solos desde acá):

| Archivo | Qué guarda |
|---|---|
| `app/site.ts` | Datos del negocio, `services[]`, `businessLinks[]` y `pickupZones[]` (barrios con retiro) |
| `app/guides.ts` | `guides[]`: todas las guías (la más nueva primero, con `tags` opcionales) y `guidePillars[]`: temas del blog con sus `clusters`, textos de su página y servicio |
| `app/landing-data.ts` | Textos y preguntas frecuentes de las landings de servicio y del catálogo |
| `app/service-copy.ts` | **H2 propios y contenido extenso de cada página de servicio.** Prohibidos los H2 genéricos "Qué incluye" y "Para qué prendas sirve" |
| `app/blog/service-info.ts` | Servicio al que deriva cada guía (lateral y bloque local) |
| `app/service-design.ts` | Diseño de cada servicio, frase sobre el título y guías relacionadas |
| `app/BusinessLanding.tsx`, `app/empresas/*/page.tsx` y `app/empresas/airbnb-copy.ts` | Textos de empresas. `airbnb-copy.ts` es el contenido largo de la página de Airbnb (campo `longform` de `LandingData`, mismas secciones que las páginas de servicio) |
| `app/neighborhoods.ts` | **Todo el contenido de los once barrios**: bajada, los 4 servicios destacados con su texto, retiro con calles reales, "por qué nos piden esto", preguntas, fotos (con `pendingAlt`), barrios vecinos y guías. También el catálogo de los 14 servicios que se enlazan desde cada barrio y los mensajes de WhatsApp |
| `app/LocalLanding.tsx` | Metadatos y migas de los barrios (se arman desde `neighborhoods.ts`) y textos del índice de zonas |
| `app/MobileCtaBar.tsx` | Barra fija inferior del celular en las páginas de barrio |
| `app/seo-descriptions.ts` | Meta descriptions específicas por ruta |
| `app/ServiceFacts.tsx` | Respuesta citable y bloque de datos fijos de las páginas de servicio |
| `app/ga.ts` | Ruta → parámetro `servicio` de GA4. Tienen que estar los once barrios, `/lavanderia-mar-del-plata` y la zona sur: lo verifica `tests/content-registry.test.mjs` |
| `app/updated.ts` | **Fecha de última modificación por ruta.** Fuente única del `lastModified` del sitemap, de la fecha visible "Actualizado el …" de las páginas de servicio y de la fecha "Actualizada el …" y el `dateModified` de las guías |
| `app/sitemap.ts` | Arma el sitemap; las fechas las toma de `app/updated.ts` |
| `app/Reviews.tsx` | Reseñas reales (vacío hasta tenerlas; el bloque no se muestra) |

**Imágenes de guías:** `image` y `alt` de `app/guides.ts` son la fuente única para portada, tarjetas y Open Graph; las páginas los consultan con `guide(slug)`. El `alt` describe lo visible y menciona el tema de forma natural. Las ilustraciones generadas no representan casos reales del local.

**Imágenes:** originales en `public/blog/` o `public/services/`. Después de agregar una, correr `node scripts/optimize-images.mjs` (genera AVIF/WebP en `public/img/` y actualiza `app/image-manifest.json`). En el código, siempre `<Img>` (`app/Img.tsx`), nunca `<img>` suelto.

**Ya resuelto de SEO técnico:** JSON-LD global `DryCleaningOrLaundry` con `@id` `/#business`, `geo`, código postal y `areaServed` con Mar del Plata y los once barrios (`app/layout.tsx`); `Service` con `areaServed` por barrio, `FAQPage`, `Article` con `spatialCoverage` y `about`, y `BreadcrumbList` por plantilla; `robots.ts` abierto a buscadores y bots de IA; `/llms.txt` con los barrios; legales con `noindex`; `<html lang="es-AR">`; redirecciones 301 en `next.config.ts`.

**Comandos:**

```bash
npm run lint                  # ESLint
npx tsc --noEmit -p .         # tipos
npm run check:contenido       # coherencia de registros (rápido, sin build)
npm test                      # build de vinext + tests de HTML, sitemap, SEO por página y registros
npx next build                # el build que usa Vercel
node scripts/optimize-images.mjs   # variantes de imágenes nuevas
```

Si `scripts/*.sh` da "Permission denied": `bash scripts/sites-env.sh -- bash scripts/build-verified.sh`.

---

## 7. Reglas SEO por página

- Un solo **H1**, con la búsqueda principal ("… en Mar del Plata" en servicios y landings).
- **Title** de 60 caracteres o menos y único. Termina en ` | Aquabon`, salvo en las guías del blog donde el sufijo no entra sin pasarse de 60: ahí vale el title sin marca (excepción abierta el 12/12/2026 para las guías reescritas por CTR).
- **Description** de 155 caracteres o menos, única, con la búsqueda y un llamado a la acción. (`tests/seo-pages.test.mjs` corta a los 158; 155 es el objetivo, para que no se trunque en Google.)
- **Canonical** igual a la ruta. **Open Graph** con imagen y `alt`.
- URL en minúsculas, sin tildes, con guiones y descriptiva.
- **Una intención por URL.** Antes de crear una página, buscar si ya hay otra que responda lo mismo. Si existe, se mejora esa.
- **Enlaces internos:** cada guía enlaza al menos un servicio y dos guías, y algún servicio o guía existente enlaza a la nueva.
- Las guías apuntan a búsquedas con intención local o de contratar (precio, temporada, Mar del Plata, alquileres), no solo a dudas generales donde compiten diarios nacionales.
- **Páginas de servicio:** H2 propios con las palabras que se buscan para ese servicio, mínimo 800 palabras de contenido propio (sin navegación, soga de servicios, tarjetas de guías ni footer) y los bloques compartidos siempre después del contenido propio. Los H2 y el texto largo van en `app/service-copy.ts`.
- **Respuesta citable y datos fijos** (estrategia SEO local y AEO del 20/12/2026, `app/ServiceFacts.tsx`): justo después del hero, las once páginas de servicio llevan un H2 propio (campo `datos` de `headings`), una respuesta de **tres oraciones** con qué hacemos, dónde (calle, esquina y referencia), horario, retiro y cómo pedir, y una lista de datos fijos: dónde (con "Cómo llegar"), horario, retiro y entrega, importe y plazo, WhatsApp y fecha de actualización. La primera oración es propia de cada servicio (campo `answer` de `app/service-copy.ts`); el resto lo arma el componente desde `app/site.ts`, así que un dato del negocio se cambia en un solo lugar.
- **No se publica un dato que no esté confirmado.** El plazo habitual ("listo en X días hábiles") y los medios de pago no están en ningún registro del repo: hasta que Joaco los confirme, esas filas **no se muestran** y queda el `TODO(joaco)` en `app/ServiceFacts.tsx`. Lo que sí decimos es lo que realmente pasa: importe y plazo se confirman por WhatsApp antes de que la persona deje la ropa.
- **Fecha visible de actualización.** Las páginas de servicio la muestran en los datos fijos y las guías en la línea de metadatos ("Actualizada el …"), siempre desde `app/updated.ts` y siempre con un `<time datetime="">`. Si una ruta no figura en el mapa, no se muestra fecha: no se inventa.
- **Páginas de barrio** (estructura del 19/12/2026): al menos un 60% de contenido propio; no basta con cambiar el nombre del barrio. Title `Lavandería en {Barrio} con retiro a domicilio | Aquabon` (el Centro conserva `Lavandería en el centro de Mar del Plata | Aquabon`), H1 `Lavandería en {Barrio}`, bajada con referencias reales del barrio, H2 `Qué lavamos en {Barrio}` con cuatro servicios y un CTA por tarjeta, H3 `Más servicios en {Barrio}` con los otros diez enlazados, H2 `Retiro y entrega en {Barrio}` con calles reales y franja de CTA, H2 `Por qué en {Barrio} nos piden esto`, H2 `Cómo funciona`, H2 `Preguntas frecuentes de {Barrio}` con tres o cuatro propias, el bloque del local, tres barrios vecinos y `areaServed` del barrio en el schema.
- **Guías del blog:** vocabulario argentino (lavarropas, lavandina, campera, remera, acolchado, jean), contexto local de Mar del Plata en la intro y en un H2 (humedad, salitre, arena en verano, temporada de alquileres, secado en departamentos sin balcón), un enlace al servicio dentro del primer tercio con un anchor que incluya "en Mar del Plata", y el bloque `<LocalCta>` antes de las preguntas frecuentes. `Article` con `spatialCoverage` y `about`.
- **Barrios vecinos:** cada barrio enlaza a los tres que indica su entrada en `app/neighborhoods.ts` (lista del ticket del 19/12/2026) y a `/lavanderia-mar-del-plata`. Playa Grande, Stella Maris, Los Troncos y Punta Mogotes enlazan además a `/lavanderia-zona-sur-mar-del-plata`. Desde el 19/12/2026 La Perla, Constitución y Parque Luro se tratan como zona norte y se enlazan entre sí: es la excepción a la regla del 12/12/2026, que pedía que los barrios del centro enlazaran solo a barrios del centro y del sur. **`/lavanderia-zona-norte-mar-del-plata` todavía no existe y no se enlaza** hasta que Joaco apruebe su ticket.
- **Todos los barrios enlazan a los 14 servicios**: los 4 destacados, con tarjeta y CTA propio, y los otros 10 en la lista `Más servicios en {Barrio}`.
- **Constitución:** desde el 20/12/2026 la página ofrece tintorería como los otros diez barrios (decisión de Joaco; se eliminó el campo `noDryCleaning` de `app/neighborhoods.ts`, que hasta entonces sacaba la palabra del title, el H1 y los H2). Sigue en pie la regla general: **ningún enlace ni texto de tintoreriaconstitucion.com**, que es cliente de Traka en ese barrio, y nunca se la nombra.

---

## 8. Cómo publicar contenido

El paso a paso completo está en el skill `.claude/skills/publicar-contenido/SKILL.md`. En resumen:

1. **Análisis:** intención, ¿ya existe?, ¿lleva a un servicio real?, datos que faltan.
2. **Brief** con URL, búsqueda, H1, title, description, estructura, enlaces e imagen. OK de Joaco.
3. **Desarrollo:** página + registro en `guides.ts` + tema del blog + fecha en el sitemap + enlaces desde servicios y guías existentes.
4. **Revisión:** lint, tipos, `npm test`, `npx next build` y celular sin desborde.
5. **Vista previa, OK de Joaco, PR a `main`**, deploy de producción en `success` y registro en `docs/seo-AAAA-MM.md`.
6. Pedirle a Joaco que solicite la indexación en Search Console.

**Ritmo:** una pieza por semana, conectada a un servicio, salvo que Joaco pida otra cosa.

**Estacionalidad:** acolchados en primavera y otoño · empresas y Airbnb de septiembre a noviembre · camperas y tapados en otoño · vestidos de fiesta en noviembre, diciembre y temporada de casamientos.

---

## 9. Medición

- GA4 con `@next/third-parties`, solo en producción y con `NEXT_PUBLIC_GA_ID`.
- **Consent Mode v2:** todo empieza en `denied` hasta que la persona acepta el aviso de cookies.
- Todo link a WhatsApp va con `<WhatsAppLink ubicacion="…">`: manda el evento `click_whatsapp` con `ubicacion` (hero, flotante, guia, faq, footer…) y `servicio`. **No renombrar el evento**: se cortaría la historia de datos.
- Los demás links medidos usan `<TrackedLink>` (`click_telefono`, `click_como_llegar`).
- Search Console está verificado (meta en `app/layout.tsx`). Antes de decidir landings nuevas, pedir la exportación de consultas y páginas.
- **Exportación de Search Console cada 28 días, filtrada por país = Argentina.** KPI que se siguen: clics de Argentina; posición de "lavandería mar del plata", "tintorería mar del plata" y "lavado de acolchados mar del plata"; impresiones de `/servicios/lavado-de-acolchados`; clics al botón de WhatsApp en GA4.
- **Meta a 90 días desde el 07/11/2026:** las tres palabras clave principales en el top 5 y más del 60% de las impresiones viniendo de Argentina (al 07/11 era el 43%).

---

## 10. Git, vista previa y producción

- Trabajar en una rama (`claude/…`, `codex/…` o la que indique Joaco) creada desde `main` actualizado. Si el PR de esa rama ya se mergeó, reiniciarla desde `main`.
- Commits en español, descriptivos.
- La vista previa de Vercel se genera sola al hacer push:
  - Estado: `https://api.github.com/repos/joacobonfiglio/aquabonlavanderia/commits/<sha>/status`
  - URL: `…/deployments?sha=<sha>` y después `…/deployments/<id>/statuses` (`environment_url`).
- Con el OK de Joaco: PR a `main`, merge y verificar que el deploy **Production** quede en `success`.
- Si un `git push` se queda colgado: `git -c push.negotiate=false push -u origin <rama>`.
- Si Vercel muestra un build "Canceled from the Vercel Dashboard", lo reemplazó uno más nuevo: no es un error del código.
- **Dominio canónico `https://www.aquabonlavanderia.com`.** Desde el 12/12/2026 `next.config.ts` tiene una redirección 308 de todo el apex (`aquabonlavanderia.com`) al mismo path con www, además de lo que haga Vercel en el borde.

---

## 11. Errores que ya cometimos

- **`position: absolute` sin un contenedor con `position: relative`.** Al terminar las animaciones de aparición (`data-reveal`), el elemento se escapa y ensancha la página en el celular. Todo elemento absoluto necesita su contenedor posicionado.
- **`import.meta.glob` en el sitemap** rompe el build de Next. El sitemap se arma desde los registros.
- **Importar un componente de cliente de un paquete CommonJS directo en el layout** rompe el build local de vinext. Hay que envolverlo en un componente propio con `"use client"` (ver `app/GoogleAnalyticsTag.tsx`).
- **Publicar una guía por día sin medir.** Bajó la calidad y no trajo clientes.
- **Textos que hablaban del proceso y no de la persona** ("Vos traés la bolsa", "valoramos la viabilidad"). Se reescribieron el 05/11/2026: primero lo que te ahorrás, después cómo trabajamos.
- **Retiro desactualizado:** quedó "consultá según zona" en muchas páginas después de confirmar las zonas. Cuando cambia un dato, buscarlo en todo el repo (`grep -rn`).
- **Once páginas de servicio con los mismos H2.** Hasta el 07/11/2026 las once repetían "Qué incluye", "Para qué prendas sirve", "Así funciona", "También te podemos ayudar con" y "Preguntas frecuentes". Para Google eran casi duplicadas: siete no tuvieron ni una impresión en tres meses. Una plantilla compartida sirve para el diseño, no para el contenido.
- **Dos URLs para la misma búsqueda.** `/tintoreria-centro-mar-del-plata` competía con `/servicios/tintoreria` y terminó sin impresiones. Antes de crear una página, buscar si ya hay otra que responda lo mismo.
- **Tres guías para variantes de la misma intención.** Las de manchas de sangre, vino y aceite se repartían las impresiones en posición 28 a 57. Fusionadas en una sola, con 301.
- **Un dato de negocio escrito a mano en veinte archivos.** Los barrios de retiro estaban en texto en veinte lugares. Ahora salen de `pickupZones` (`app/site.ts`): si cambian, se cambian en un solo lugar.

---

## 12. Historial de decisiones

| Fecha | Decisión |
|---|---|
| 20/12/2026 | **Respuesta citable y datos fijos en las once páginas de servicio** (estrategia SEO local y AEO). Después del hero, un H2 propio, tres oraciones con qué, dónde, horario, retiro y cómo pedir, y una lista con dirección, horario, zonas de retiro, importe y plazo, WhatsApp y fecha de actualización. Nuevo componente `app/ServiceFacts.tsx` y campo `answer` en `app/service-copy.ts`. Detalle en `docs/seo-2026-12.md`. |
| 20/12/2026 | **Title de `/servicios/tintoreria` con beneficio y zona:** "Tintorería en Mar del Plata, a 3 cuadras de Colón \| Aquabon" (59 caracteres). La meta pasa a nombrar el retiro a domicilio y la bajada suma horario, retiro y cómo pedir. El H1 no cambia. |
| 20/12/2026 | **Constitución ofrece tintorería.** Se levanta la restricción `noDryCleaning`, que se elimina del código: ya no hay barrios con servicios restringidos. La cuarta tarjeta de la zona pasa de camperas (que sigue enlazada en "Más servicios") a tintorería, con su propia pregunta frecuente. Sigue vigente no nombrar ni enlazar a tintoreriaconstitucion.com. |
| 20/12/2026 | **Fecha visible de actualización** en las páginas de servicio y en las guías, desde una fuente única nueva, `app/updated.ts`, que también alimenta el `lastModified` del sitemap y el `dateModified` de las guías. Antes las fechas vivían dentro de `app/sitemap.ts` y la de las guías se pasaba a mano por página. |
| 20/12/2026 | **Bloque local propio en las guías con más impresiones.** Jeans, destiñe, encogimiento y detergente pasaron del bloque genérico (`<LocalCta service="valet" />`) a uno escrito para el tema, con su mensaje de WhatsApp. Mate y manchas difíciles ya lo tenían. El bloque local de todas las guías suma el horario del local. |
| 19/12/2026 | **Reescritura de las once páginas de barrio** (ticket de Joaco). Una sola plantilla (`NeighborhoodLanding`, se borró `CentroLanding`), cuatro servicios destacados con un CTA de WhatsApp por tarjeta, los otros diez enlazados, retiro con calles reales y franja de CTA, "por qué nos piden esto", el bloque del local con «casi Entre Ríos» y barra fija en el celular en lugar del botón flotante. Detalle en `docs/seo-2026-12.md`. |
| 19/12/2026 | **Mensajes de WhatsApp de barrio sin `__`:** cortos y cerrados, uno por servicio. El único abierto es el de retiro, que termina en "Mi dirección es: ". |
| 19/12/2026 | **`hasOfferCatalog` con los 14 servicios** en el `DryCleaningOrLaundry` global, y `hasOfferCatalog` con los 4 servicios de la zona en el `Service` de cada barrio. |
| 19/12/2026 | **Retiro "en once barrios, del norte al sur"** en la home y en la meta de `/servicios/tintoreria`, en lugar de "el centro y la zona sur". |
| 19/12/2026 | **`/lavanderia-zona-norte-mar-del-plata` queda para un ticket aparte.** Hasta que Joaco lo apruebe no se crea ni se enlaza; La Perla, Constitución y Parque Luro quedan sin página de zona. |
| 12/12/2026 | **Tanda de centro y zona sur.** La home, `/lavanderia-mar-del-plata` y `/servicios/tintoreria` nombran Gascón 2189 y "a metros del centro" en title, description y bajada. Los barrios se listan centro → sur → resto (campo `area` en `pickupZones`). Detalle en `docs/seo-2026-12.md`. |
| 12/12/2026 | **Medición de los barrios:** faltaban en `byPath` (`app/ga.ts`) siete barrios, `/lavanderia-mar-del-plata` y la zona sur, así que sus clics a WhatsApp iban sin el parámetro `servicio`. Se completó el mapa y un test nuevo lo verifica contra `pickupZones`. |
| 12/12/2026 | **Landing nueva `/lavanderia-zona-sur-mar-del-plata`**, con texto propio, para "lavandería zona sur mar del plata", "lavadero zona sur" y "tintorería zona sur". Agrupa Playa Grande, Stella Maris, Los Troncos y Punta Mogotes. No compite por "lavandería mar del plata". |
| 12/12/2026 | **`/servicios/tintoreria` va por el centro:** title y H1 "Tintorería en el centro de Mar del Plata". Sigue siendo la única página de tintorería: no se crea ninguna otra para esa búsqueda. |
| 12/12/2026 | **Title de las guías sin ` \| Aquabon`** cuando el sufijo las pasa de 60 caracteres. Se reescribieron title y description de las cuatro guías con más de 400 impresiones y CTR casi nulo (mate, jeans, destiñe, detergente); los H1 no cambiaron. |
| 12/12/2026 | **Redirección 308 del apex al www** en `next.config.ts`, además de lo que haga Vercel. Se suman 301 de cuatro URLs de manchas que quedaron planificadas y nunca se publicaron (café, chocolate, desodorante, barro) a `/blog/como-sacar-manchas-dificiles-de-la-ropa`. |
| 12/12/2026 | **Regla de tono, segunda pasada:** se eliminaron del sitio "hacelo/hacerlo en casa" y "no se puede". Cada aparición se reescribió mostrando qué daña la prenda y ofreciendo el servicio. Los H2 de guías de las páginas de servicio pasaron de "si preferís hacerlo en casa" a "Qué arruina …". |
| 12/12/2026 | **Interlinkeado del blog:** cada guía enlaza dentro del texto al servicio que le corresponde (tabla de la tanda), con anclas descriptivas y un enlace por destino. `/servicios/tenido-de-prendas`, que es la que mejor convierte, recibe enlaces desde las guías de destiñe y de jeans. |
| 20/11/2026 | **Home transaccional:** consulta de precio por WhatsApp desde el hero y desde cada prenda, sin el selector de dos pasos. En celular se reduce la tipografía y se oculta el ojo de buey decorativo para acercar la consulta. El bloque de confianza va después de las consultas por servicio. Se conserva `click_whatsapp` y cada acceso directo identifica el servicio. El botón flotante no se superpone al aviso de cookies en celular. |
| 20/11/2026 | **Barrios en la home:** directorio compacto con enlaces ordenados alfabéticamente, consulta de dirección por WhatsApp y acceso al local. Reemplaza las once tarjetas que repetían el mismo texto. Los barrios siguen saliendo de `pickupZones`; el estilo es propio de este bloque y no modifica las tarjetas de otras páginas. |
| 24/10/2026 | Joaco confirma retiro y entrega en Centro, Güemes, Chauvin y La Perla. Se publican las páginas de esos barrios. |
| 03/11/2026 | Auditoría SEO y UX (`docs/plan-seo-ux-2026-11.md`). Fase 0 verificada: JSON-LD, eventos de WhatsApp y Consent Mode ya existían. |
| 03/11/2026 | Ficha de Google por CID en lugar de `share.google`; `geo` y código postal en el JSON-LD; crédito de Traka con link. |
| 05/11/2026 | Nuevo enfoque de textos: sacarte el lavado de encima, ahorrar tiempo, cercanía, oficio y claridad. Títulos sin punto final. Preguntas frecuentes reescritas. |
| 05/11/2026 | Nombre oficial: **Aquabon Lavandería y Tintorería**. |
| 05/11/2026 | **No se publican precios**, tampoco en empresas. La mejora de la página de Airbnb queda en pausa. |
| 05/11/2026 | Guías nuevas: precio de lavar un acolchado, ropa blanca de alquiler temporario y checklist de recambio. Mejora de "lavandería, lavadero o tintorería". |
| 05/11/2026 | Los directorios los da de alta Joaco. Las alianzas con partners están en negociación: no mencionarlas en la web todavía. |
| 05/11/2026 | Este manual reemplaza al `CLAUDE.md` como documento de referencia. |
| 07/11/2026 | Plan de SEO sobre Search Console (13/09 a 07/11/2026, 31 clics y 6.946 impresiones, 43% de Argentina). Detalle completo en `docs/seo-2026-11.md`. |
| 07/11/2026 | **Retiro y entrega en once barrios:** se suman Playa Grande, Plaza Mitre, Stella Maris, Los Troncos, Parque Luro, Punta Mogotes y Constitución, con una página cada uno. Fuente única: `pickupZones` en `app/site.ts`. |
| 07/11/2026 | **Reparto de búsquedas:** la home va por "lavandería y tintorería" y la marca; `/lavanderia-mar-del-plata` se queda con "lavandería mar del plata". |
| 07/11/2026 | **301 de `/tintoreria-centro-mar-del-plata` a `/servicios/tintoreria`.** Una sola página por servicio: los servicios no se duplican por barrio. |
| 07/11/2026 | **Las once páginas de servicio dejan de compartir los H2.** Contenido propio de 800 palabras o más por página, en `app/service-copy.ts`. |
| 07/11/2026 | **Fusión de las guías de manchas** (sangre, vino y aceite) en `/blog/como-sacar-manchas-dificiles-de-la-ropa`, con 301 de las tres. |
| 07/11/2026 | **Bloque local en todas las guías** ("¿Estás en Mar del Plata? Lo hacemos por vos") y cada guía derivando a un servicio real. Guía nueva: cuándo llevar la campera a la tintorería. |
| 07/11/2026 | **Constitución, con restricción:** su página no nombra "tintorería" en title, H1 ni H2, porque Tintorería Constitución es cliente de Traka en ese barrio. |
| 07/11/2026 | Se mantiene la regla de title de 60 caracteres o menos terminado en ` | Aquabon`: los titles más largos que proponía el plan se adaptaron y la intención pasó a la description. |
| 19/11/2026 | **Plan de contenidos web y redes** (`docs/AquaBon_Plan_Contenidos.xlsx`): las guías nuevas salen de ahí y cada fila lleva su pack de redes en `contenidos/redes/AQB-0XX.md`. Estados de web y redes por separado; "Publicado" solo con la confirmación de Joaco. |
| 19/11/2026 | **Las guías siguen en `/blog/`**, no en `/guias/` como propone el plan, para no romper 32 URLs indexadas. El hub `/blog` se reordenó por los pilares del plan, con una intro local y sin el filtro con JavaScript. |
| 19/11/2026 | **Instagram:** `@aquabon.lavanderia` (https://www.instagram.com/aquabon.lavanderia/), confirmado por Joaco. Reemplaza a `@aquabonlavanderia` en `app/site.ts`, el JSON-LD y `/llms.txt`. |
| 19/11/2026 | **Regla de tono de las guías nuevas:** nunca "hacelo en casa" ni "esto no se puede"; cada guía muestra qué daña la prenda (qué fija, deforma, encoge o decolora) y cierra con Aquabon como quien la recupera, sin prometer resultados. Estructura: respuesta directa de 40 a 60 palabras, por qué pasa, errores comunes, cómo lo trabajamos, bloque local con WhatsApp precargado del tema y de 3 a 5 preguntas frecuentes. |
| 19/11/2026 | Lote 1 del plan: guías nuevas de mancha de mate, zapatillas blancas y cómo lavar un acolchado; mejora de "zapatillas en el lavarropas" en su misma URL. |
| 19/11/2026 | **Temas y etiquetas del blog:** una página indexable por tema en `/blog/tema/<tema>`, migas de pan con el tema y etiquetas (`tags`) que son ids de otros temas. Se descartaron las páginas por etiqueta suelta: serían páginas finas para Google. |
| 20/11/2026 | **Revisión de imágenes y alt de las 38 guías:** siete ilustraciones editoriales específicas para mate, playa, campera de plumas, zapatillas blancas, lavado y guardado de acolchados y ropa blanca. Portadas, tarjetas, figuras principales y Open Graph comparten el registro; los temas también usan imágenes y alt pertinentes. |
| 20/11/2026 | **SEO y redes, separados:** los packs de redes los hace otro agente. Este repo y el agente de SEO se ocupan solo de la web. Los packs ya hechos quedan en `contenidos/redes/` para quien los use. |
| 20/11/2026 | **"Temporada Mar del Plata" pasa a "Consejos para Mar del Plata"** (`/blog/tema/consejos-mar-del-plata`, H1 "Consejos para cuidar la ropa en Mar del Plata"): "temporada" no posiciona en el rubro. También en el Excel del plan. |
| 20/11/2026 | **Se retoma la mejora de `/empresas/lavanderia-airbnb`** (T-11), sin precios, plazos ni kits cerrados: contenido propio de más de 700 palabras, coordinación de recambios, qué pasa si, preparación antes de la temporada y 6 preguntas frecuentes. La fila AQB-021 del plan se resolvió con esta página, no con una guía nueva. |
| 20/11/2026 | **Fechas de publicación reales y escalonadas:** el lote 1 lleva 19/11 y el lote 2, las páginas de tema y Airbnb, 20/11. No se antedatan contenidos: de acá en adelante, una pieza por semana según el ritmo del manual. |
| 19/11/2026 | Lote 2 del plan: guías de guardar el acolchado en verano, ropa después de la playa (abre el tema Temporada) y campera de plumas; pack de redes del detrás de escena de acolchados. Vino, sangre y aceite (AQB-002, 004 y 005) quedan sin página nueva hasta que Joaco decida, porque se fusionaron el 07/11. |

---

## 13. Pendientes

| Pendiente | Quién | Dónde va |
|---|---|---|
| **Franjas y días de recorrido por barrio.** Las calles de referencia llegaron con el ticket del 19/12/2026 y ya están publicadas; faltan los días y las franjas, así que ninguna página promete un recorrido fijo | Joaco confirma | `app/neighborhoods.ts` (`TODO(joaco)`) |
| **Tres fotos propias por barrio** (33 en total). Cada slot ya existe con el `alt` que va a llevar la foto en `pendingAlt`; mientras tanto se usa una imagen del banco con su `alt` real | Joaco | `public/blog/` y `photos` en `app/neighborhoods.ts` |
| **Aprobar `/lavanderia-zona-norte-mar-del-plata`** (La Perla, Constitución y Parque Luro), con contenido propio. Hasta entonces no se crea ni se enlaza | Joaco confirma | Ticket aparte |
| **Pasar el Rich Results Test** de las once páginas de barrio sobre la vista previa (desde el contenedor no se llega a google.com) | Joaco | Search Console / Rich Results Test |
| **Confirmar si se suma algún barrio más del sur** a `/lavanderia-zona-sur-mar-del-plata` | Joaco confirma | `app/site.ts` (`area: "sur"`) y la landing (`TODO(joaco)`) |
| **Verificar en producción** que `aquabonlavanderia.com` (sin www) redirige con 301/308 al dominio con www: desde el contenedor no se puede alcanzar el dominio | Joaco o deploy | `curl -I https://aquabonlavanderia.com/` |
| **Solicitar indexación** de `/lavanderia-zona-sur-mar-del-plata` y revalidación de la home, `/lavanderia-mar-del-plata`, `/servicios/tintoreria`, `/servicios/valet-de-ropa` y las cuatro guías reescritas | Joaco | Search Console |
| Reseñas reales de la ficha de Google (6 a 9, con nombre y fecha) | Joaco las comparte | `app/Reviews.tsx` |
| Fotos propias: fachada, mostrador, acolchado, zapatillas, ropa blanca | Joaco | `public/…` y reemplazo de imágenes repetidas |
| Confirmar si la ropa blanca de Airbnb se trabaja "por juego/kit" con nombre propio y si se cuentan las piezas al recibir y devolver | Joaco confirma | `app/empresas/airbnb-copy.ts` (`TODO(joaco)`) |
| `/nosotros` con al menos una persona con nombre y dos fotos | Joaco | `app/nosotros/page.tsx` (`TODO(joaco)`) |
| Titular y CUIT para las páginas legales | Joaco | `legal` en `app/site.ts` |
| Exportación de Search Console (consultas y páginas, 3 meses) | Joaco | Para decidir landings nuevas |
| Alta en directorios con el mismo NAP | Joaco | Apple Business Connect, Bing Places, Facebook, Waze, argentino.com.ar, marplatense.com.ar, miguiaargentina.com.ar, Páginas Amarillas, Cylex |
| Landings posibles, solo con confirmación: barrios con retiro confirmado, vestido de novia, sábanas y toallas sueltas, otros servicios que se hagan | Joaco confirma | Ver skill `publicar-contenido` |
| `dateModified` real: `ArticleLayout` ya acepta `updated`; falta pasarlo en cada guía al revisarla | Desarrollo | `app/blog/*/page.tsx` |
| **Verificar indexación en Search Console** (Inspección de URL) de las páginas de servicio sin impresiones y solicitar indexación de las 8 URLs nuevas | Joaco | Search Console |
| **Plazos habituales por servicio** ("listo en X días hábiles"). Sin confirmar no se publica ninguno. Es el dato que más piden los asistentes de IA y el que falta en el bloque de datos fijos | Joaco confirma | `app/service-copy.ts` y `app/ServiceFacts.tsx` (`TODO(joaco)`) |
| **Medios de pago aceptados.** No figuran en ningún registro del repo, así que la fila no se muestra en el bloque de datos fijos | Joaco confirma | `app/ServiceFacts.tsx` (`TODO(joaco)`) |
| **Exportación de Search Console para confirmar las guías con más impresiones.** Las seis que se reescribieron el 20/12 salen de las que documenta `docs/seo-2026-12.md` (mate, jeans, destiñe, detergente), de encogimiento y de manchas difíciles; el ranking exacto no se pudo verificar desde el repositorio | Joaco | Search Console |
| **Reseñas reales por servicio** (1 o 2 en cada página de servicio, además del bloque general) | Joaco las comparte | `app/Reviews.tsx` y `app/service-copy.ts` |
| Cargar "Lavado de acolchados" como servicio en el perfil de Google Business, con el enlace a su URL | Joaco | Google Business |
| Redirigir con 301 o dar de baja el subdominio viejo `aquabon-lavanderia.canellaenrama.chatgpt.site` | Joaco | Fuera de este repo |
| Facebook, Apple Business Connect y Bing Places en `sameAs` cuando estén dados de alta | Joaco | `app/layout.tsx` (`TODO(joaco)`) |
| Fotos propias de las guías del lote 1 del plan (remera con mancha de mate, zapatillas blancas antes y después, acolchado en la máquina de 15 kg) | Joaco | `public/blog/` y el `TODO(joaco)` de cada guía |
| Revisar que el Instagram `@aquabon.lavanderia` figure igual en la ficha de Google y los directorios (NAP) | Joaco | Google Business y directorios |

---

## 14. Documentos relacionados

- `docs/plan-seo-ux-2026-11.md`: auditoría y backlog SEO/UX de noviembre de 2026.
- `docs/seo-2026-10.md`, `docs/seo-2026-11.md` y `docs/seo-2026-12.md`: registro mensual de publicaciones. El de noviembre cierra con el plan de SEO del 07/11/2026; el de diciembre, con la tanda de centro y zona sur.
- `docs/estrategia-contenido-octubre-noviembre-2026.md`: estrategia editorial.
- `docs/landings-zonas-2026-10.md` y `docs/retiro-zonas-2026-10.md`: trabajo de zonas y retiro.
- `docs/tecnico-vinext.md`: notas técnicas del entorno vinext.
- `.claude/skills/publicar-contenido/SKILL.md`: proceso para publicar guías y landings.
- `docs/AquaBon_Plan_Contenidos.xlsx`: plan de contenidos web y redes (pestañas Contenidos, Pilares, Instrucciones y Resumen; Resumen se calcula sola y no se toca).
- `contenidos/redes/AQB-0XX.md`: pack de redes de cada fila del plan (reel, carrusel, caption, historias y tomas a grabar).
