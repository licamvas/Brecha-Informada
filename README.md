<p align="center">
  <img src="./assets/logo.png" alt="Emblema de Brecha Informada" width="110" />
</p>

<h1 align="center">Brecha Informada</h1>

<p align="center">
  <strong>Información técnica explicada con criterio práctico.</strong><br />
  Espacio profesional y editorial de <strong>Lic. Camilo Vásquez</strong> sobre ciberseguridad, ciberinteligencia, normativas y divulgación técnica en Chile.
</p>

<p align="center">
  <a href="https://brechainformada.com">brechainformada.com</a> ·
  <a href="#qué-vas-a-encontrar-aquí">Contenido</a> ·
  <a href="#cómo-está-construido">Arquitectura</a> ·
  <a href="#estructura-del-proyecto">Estructura</a> ·
  <a href="#contacto">Contacto</a>
</p>

---

## De qué trata este proyecto

En el día a día de la ciberseguridad suele pasar algo curioso: los equipos técnicos hablan un idioma y los directorios o gerencias hablan otro. **Brecha Informada** nació para acercar esos dos mundos, reuniendo en un solo lugar mi trayectoria profesional, ensayos y guías prácticas sobre estándares internacionales y leyes chilenas, escritas en un castellano claro y con fuentes verificables.

Todo el sitio está pensado para leerse sin distracciones, sin rastreadores y con herramientas interactivas que ayuden de verdad a estudiar, auditar o explicar un riesgo frente a un comité.

---

## Qué vas a encontrar aquí

| Sección | Páginas incluidas | Qué aporta |
| :--- | :--- | :--- |
| **Inicio y Perfil** | `index.html`, `sobre-mi.html`, `ensayos.html` | Carta de presentación, trayectoria profesional, columnas de opinión y análisis publicados. |
| **Guías Normativas** | `iso-27001.html`, `ley-21663.html`, `ley-21719.html`, `cis-controls.html`, `nist-csf.html` | Guías completas con cambio de enfoque (**Especialista** y **Ejecutivo**), buscador de los 93 controles de ISO 27001, rueda interactiva y autoevaluación de perfil para **NIST CSF 2.0**, y legislación chilena al día (incluyendo la prórroga de la Ley N° 21.719 al 15 de octubre de 2027 por la Ley N° 21.855). |
| **Recursos y Stack** | `recursos.html`, `herramientas.html`, `costo-ciberseguridad.html`, `panorama-2026.html` | Directorio curado de 25 sitios clave en Chile y el mundo, 36 herramientas de trabajo diario (incluyendo cifrado y DFIR) con buscador en vivo, un análisis económico interactivo sobre prevención frente a ransomware y el Panorama de Ciberseguridad 2026 (síntesis de IBM, Mandiant, WEF, Sophos Chile y Entel Digital). |
| **Inversiones (Bonus)** | `interes-compuesto.html`, `bitcoin.html` | Educación financiera con calculadora de interés compuesto (CLP/USD) y un recorrido técnico sobre Bitcoin (SHA-256, UTXO, Lightning Network y autocustodia). |
| **Contacto y Errores** | `contacto.html`, `404.html` | Canales directos de contacto y página de error 404 preparada para cualquier subruta. |

---

## Cómo está construido

El sitio está hecho a propósito de forma simple, rápida y transparente:

- **HTML5, CSS3 y JavaScript puro:** sin frameworks pesados, sin dependencias de `npm` y sin paso de compilación. Lo que ves en el repositorio es exactamente lo que se publica.
- **Diseño Dark Corporativo:** paleta en obsidiana (`#090B10`), carmesí (`#7C010E` / `#D91E36`) y marfil (`#FBF6EB`), pensado para sesiones largas de lectura técnica.
- **Modo lectura e impresión en PDF:** las guías recuerdan tu enfoque preferido (Especialista o Ejecutivo), marcan el avance con Scroll-Spy y tienen estilos `@media print` en fondo blanco para exportarlas a PDF limpiamente.
- **Seguridad y privacidad desde el servidor:** incluye un archivo `_headers` con `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY` y `Permissions-Policy`, sin cookies publicitarias ni analytics invasivos.
- **SEO cuidado:** URLs canónicas, Open Graph, `sitemap.xml`, `robots.txt` y datos estructurados JSON-LD.

---

## Estructura del proyecto

```text
.
├── assets/                  # Emblema, retrato, favicons e íconos de recursos y herramientas
│   ├── resources/
│   └── tools/
├── src/
│   ├── iso27001Data.js      # Base de datos de los 93 controles del Anexo A (ISO/IEC 27001:2022)
│   └── site.js              # Menús accesibles, barra de lectura, Scroll-Spy y memoria de enfoque
├── styles/
│   └── main.css             # Hoja de estilos unificada (escritorio, móvil e impresión PDF)
├── _headers                 # Cabeceras HTTP de seguridad (Cloudflare Pages / Netlify)
├── robots.txt
├── sitemap.xml
├── index.html
├── sobre-mi.html
├── ensayos.html
├── iso-27001.html
├── ley-21663.html
├── ley-21719.html
├── cis-controls.html
├── nist-csf.html
├── recursos.html
├── herramientas.html
├── costo-ciberseguridad.html
├── panorama-2026.html
├── interes-compuesto.html
├── bitcoin.html
├── contacto.html
└── 404.html
```

---

## Cómo probarlo en local o desplegarlo

Como es un sitio estático puro, no necesitas instalar nada para revisarlo en tu computador:

1. Clona o descarga este repositorio.
2. Abre `index.html` directamente en tu navegador, o levanta un servidor local rápido desde la carpeta raíz:

```bash
python -m http.server 8080
```

Para desplegarlo en **Cloudflare Pages**, basta con conectar este repositorio dejando el *Build command* vacío y el *Build output directory* en `/` (raíz). Cloudflare aplicará automáticamente las reglas de `_headers` y la página `404.html`.

---

## Contacto

Creado y mantenido por **Lic. Camilo Vásquez**, Ingeniero y Licenciado en Ciberseguridad (Santiago de Chile).

- Sitio web: [brechainformada.com](https://brechainformada.com)
- Correo: `lic.camilo.ivan.vasquez@proton.me`

Si encuentras un enlace caído, algún detalle normativo que actualizar o tienes una sugerencia para una nueva guía, puedes escribirme directamente o abrir un *issue* en este repositorio.
