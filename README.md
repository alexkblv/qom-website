# Tecnologías de Lenguaje para Qom: sitio web

Sitio del proyecto: los corpus QomL’aqtaqa (texto) y NaSaxataq (habla), el traductor
qom–español en línea, las publicaciones y el equipo. Es una página estática (HTML, CSS y
JavaScript, sin herramientas de compilación) publicada con GitHub Pages.

## Qué hay en cada archivo

| Archivo | Qué tiene |
|---|---|
| `index.html` | La página y todos los textos en español |
| `textos.js` | Los mismos textos en inglés y en qom |
| `config.js` | Contador de visitas (GoatCounter o Plausible) y registros de Zenodo |
| `style.css` | El diseño |
| `script.js` | Idiomas, menú, correos y estadísticas |
| `visitas.json` | El total de visitas guardado. Lo actualiza GitHub una vez por día; no hace falta editarlo |
| `assets/` | Logos, ícono de la pestaña e imagen para compartir el enlace |

Todo se puede editar desde la web de GitHub: abrir el archivo, tocar el lápiz, cambiar y
guardar (“Commit changes”). El sitio se actualiza en uno o dos minutos. Si después de cambiar
`style.css`, `textos.js`, `script.js` o `config.js` el navegador sigue mostrando la versión
vieja, subir el número `?v=` con el que `index.html` los carga (por ejemplo, de `?v=2` a `?v=3`).

## Pendientes

Lo que todavía falta está marcado en la página con recuadros: rojos para lo que se puede
completar ahora y grises para lo que espera a que existan los datos, las publicaciones o las
cuentas (marcados con `data-cuando="luego"`). La lista completa de pendientes se lleva en la
planilla de revisión del equipo.

Para completar uno, buscar en `index.html` el bloque con `class="pendiente"` y reemplazarlo
por el contenido final. Por ejemplo, el botón «Descargar los datos»: cuando exista el
registro en Zenodo, poner su dirección en `href`, agregar `data-evento="download_dataset"`
y borrar `pendiente`, `pendiente-boton`, `data-pendiente` y `data-quien`.

## Cambios frecuentes

### Cambiar un texto en español

Buscar el texto en `index.html` y cambiarlo. No borrar el atributo `data-t="..."`: es la
clave que une ese texto con sus traducciones.

### Traducir al inglés o al qom

1. Abrir el sitio con `?claves` al final de la dirección (por ejemplo
   `https://vcotik.github.io/qom-webiste/?claves`). Al lado de cada texto aparece su clave.
2. Buscar esa clave en `textos.js` y completar `en` o `qom`.

Si un texto en qom está vacío (`qom: ""`), la página muestra el español y un aviso amarillo.
Algunos textos llevan etiquetas como `<strong>`; hay que conservarlas. El selector de idioma
recuerda la elección de cada visitante, y también se puede enlazar a un idioma con
`?idioma=en` o `?idioma=qom`.

Las palabras y frases en qom dentro del texto van marcadas con `lang="tob"` (el código de
la lengua qom). Así se ven con su tipografía y los lectores de pantalla las reconocen.

### Agregar o cambiar una persona del equipo

Copiar un bloque `<li class="persona">` de la sección Equipo y cambiar nombre, lugar de
trabajo y rol. Si el rol se traduce, darle una clave nueva (`data-t="rol.nombre"`) y
agregarla en `textos.js`.

El equipo tiene un solo contacto, al final del grupo «Impulso y coordinación». Ese correo
y el del pie van codificados, para que no los junten los robots que mandan spam. Para codificar otro, abrir el sitio, abrir la consola del
navegador (F12) y escribir:

```js
btoa("nombre@ejemplo.com".split("").reverse().join(""))
```

El resultado va en `data-c="..."`. Dentro del enlace se deja la dirección escrita con
`[arroba]`, que es lo que ve quien navega sin JavaScript.

### Agregar una publicación

Copiar un bloque `<li class="referencia">` de la sección Publicaciones. Cada uno lleva la
referencia, sus enlaces y un botón «Copiar BibTeX», que copia el texto del `<pre>` oculto.
El `id` del `<pre>` tiene que ser único y repetirse en el `data-copiar` del botón.

### Estadísticas de visitas, clics y descargas

**Visitas y clics.** El sitio está preparado para [GoatCounter](https://www.goatcounter.com),
que es gratuito y no usa cookies ni guarda datos personales. Para activarlo:

1. Abrir una cuenta en goatcounter.com y elegir un código (por ejemplo `lenguaqom`).
2. Poner ese código en `config.js`, en `goatcounter.codigo`.
3. Opcional: para mostrar el total de visitas en la sección «Uso», activar en GoatCounter
   *Settings → Allow adding visitor counts on your website* y poner
   `goatcounter.mostrarTotal: true`.

El total se guarda además en `visitas.json`. Una tarea programada de GitHub
(`.github/workflows/visitas.yml`) le pide el total a GoatCounter una vez por día, a la medianoche de Buenos Aires, y, si cambió,
actualiza ese archivo. La página lee primero el archivo, así el total se ve aunque un
bloqueador de publicidad corte el pedido a GoatCounter. La tarea también se puede correr a
mano desde la pestaña *Actions* del repositorio. Si el sitio se publica desde otro
repositorio, ahí también tiene que estar activado *Actions*.

Los enlaces que cuentan clics tienen `data-evento="..."` (`open_translator`, `open_code`,
`open_paper` y otros); en GoatCounter aparecen como eventos con ese nombre. Mientras no
haya un contador configurado, cada clic se anota en la consola del navegador, para probar
que funcionan. `config.js` también acepta [Plausible](https://plausible.io), que es pago.

**Descargas y vistas de Zenodo.** Poner los números de los registros publicados en
`config.js`, en `zenodo.registros` (por ejemplo `[12345678, 12345679]`). La sección «Uso»
suma sus descargas y vistas cada vez que alguien abre la página.

### Dominio propio

En GitHub: *Settings → Pages → Custom domain*, y configurar el DNS del dominio como indica
GitHub. Después, actualizar en `index.html` las direcciones de `og:url` y `og:image`, que
son las que usan WhatsApp y las redes para mostrar la vista previa del enlace.

## Probar en la computadora

Desde la carpeta del sitio:

```bash
python3 -m http.server 8000
```

y abrir <http://localhost:8000>.

## Diseño

- **Colores:** los del motivo del proyecto (azul, verde y amarillo sobre fondo papel). El
  motivo está dibujado en SVG dentro de `index.html`, así que pesa poco y se ve nítido en
  cualquier pantalla.
- **Tipografías:** [Archivo](https://fonts.google.com/specimen/Archivo) (Omnibus-Type) para
  todo el sitio y [Alegreya](https://fonts.google.com/specimen/Alegreya) (Huerta
  Tipográfica) solo para las palabras en qom. Las dos son de fundidoras de Buenos Aires y
  tienen los caracteres de la escritura qom, como la ỹ.
- **Accesibilidad:** contraste AA en todos los textos, navegación con teclado, textos
  alternativos y respeto de la opción del sistema para reducir animaciones.
