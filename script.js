/*
  Comportamiento del sitio: idiomas, menú, correos, copiar la cita, estadísticas
  y la lista de pendientes. Los textos están en index.html (español) y en
  textos.js (inglés y qom); la configuración, en config.js.
*/
(function () {
    "use strict";

    var CONFIG = window.CONFIG || {};
    var TEXTOS = window.TEXTOS || {};
    var raiz = document.documentElement;

    var CODIGO_LANG = { es: "es", en: "en", qom: "tob" };
    var FORMATO_NUMEROS = { es: "es-AR", en: "en-US", qom: "es-AR" };
    var idiomaActual = "es";

    function guardar(clave, valor) {
        try { localStorage.setItem(clave, valor); } catch (e) { /* sin almacenamiento */ }
    }

    function leer(clave) {
        try { return localStorage.getItem(clave); } catch (e) { return null; }
    }

    // Mensajes que arma el sitio (claves "dinamico.*" en textos.js).
    function mensaje(clave) {
        var t = TEXTOS[clave] || {};
        return t[idiomaActual] || t.es || "";
    }

    /* ------------------------------------------------------------------
       Idiomas: el español queda guardado tal como está en el HTML.
       ------------------------------------------------------------------ */

    var textosOriginales = new Map();
    var atributosOriginales = [];

    function prepararIdiomas() {
        document.querySelectorAll("[data-t]").forEach(function (el) {
            textosOriginales.set(el, el.innerHTML);
        });
        document.querySelectorAll("[data-t-attr]").forEach(function (el) {
            el.getAttribute("data-t-attr").split(";").forEach(function (par) {
                var corte = par.indexOf(":");
                if (corte < 1) return;
                var atributo = par.slice(0, corte).trim();
                atributosOriginales.push({
                    el: el,
                    atributo: atributo,
                    clave: par.slice(corte + 1).trim(),
                    es: el.getAttribute(atributo)
                });
            });
        });
    }

    function traduccion(clave, idioma) {
        if (idioma === "es") return "";
        var t = TEXTOS[clave];
        return (t && t[idioma]) || "";
    }

    function aplicarIdioma(idioma) {
        if (!CODIGO_LANG[idioma]) idioma = "es";
        idiomaActual = idioma;
        var faltan = 0;

        textosOriginales.forEach(function (es, el) {
            var valor = traduccion(el.getAttribute("data-t"), idioma);
            var enEspanol = !valor && idioma !== "es";
            if (enEspanol) faltan++;
            el.innerHTML = valor || es;
            // Si falta la traducción, el texto queda en español: lo marcamos para los lectores de pantalla.
            if (enEspanol) el.setAttribute("lang", "es");
            else el.removeAttribute("lang");
        });

        atributosOriginales.forEach(function (a) {
            a.el.setAttribute(a.atributo, traduccion(a.clave, idioma) || a.es);
        });

        raiz.lang = CODIGO_LANG[idioma];

        document.querySelectorAll(".idiomas [data-idioma]").forEach(function (boton) {
            boton.setAttribute("aria-pressed", String(boton.getAttribute("data-idioma") === idioma));
        });

        var aviso = document.getElementById("aviso-idioma");
        if (aviso) {
            aviso.hidden = !(idioma === "qom" && faltan > 0);
            aviso.textContent = aviso.hidden ? "" : mensaje("dinamico.aviso-qom");
            aviso.lang = traduccion("dinamico.aviso-qom", idioma) ? CODIGO_LANG[idioma] : "es";
        }

        guardar("idioma", idioma);
        pintarCifras();
    }

    function idiomaInicial() {
        var pedido = new URLSearchParams(location.search).get("idioma");
        if (pedido && CODIGO_LANG[pedido]) return pedido;
        var guardado = leer("idioma");
        return guardado && CODIGO_LANG[guardado] ? guardado : "es";
    }

    function iniciarSelectorIdioma() {
        document.querySelectorAll(".idiomas [data-idioma]").forEach(function (boton) {
            boton.addEventListener("click", function () {
                aplicarIdioma(boton.getAttribute("data-idioma"));
            });
        });
    }

    /* ------------------------------------------------------------------
       Menú en pantallas chicas.
       ------------------------------------------------------------------ */

    function iniciarMenu() {
        var boton = document.querySelector(".menu-boton");
        var menu = document.getElementById("menu");
        if (!boton || !menu) return;

        function abrir(si) {
            boton.setAttribute("aria-expanded", String(si));
            menu.classList.toggle("abierto", si);
        }

        boton.addEventListener("click", function () {
            abrir(boton.getAttribute("aria-expanded") !== "true");
        });
        menu.addEventListener("click", function (e) {
            if (e.target.closest("a")) abrir(false);
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
                abrir(false);
                boton.focus();
            }
        });
        document.addEventListener("click", function (e) {
            if (!e.target.closest(".navegacion")) abrir(false);
        });
    }

    /* ------------------------------------------------------------------
       Correos: en el HTML están codificados para que no los junten los robots.
       ------------------------------------------------------------------ */

    function iniciarCorreos() {
        document.querySelectorAll("a.correo[data-c]").forEach(function (a) {
            try {
                var direccion = atob(a.getAttribute("data-c")).split("").reverse().join("");
                a.href = "mailto:" + direccion;
                a.textContent = direccion;
            } catch (e) { /* queda el texto con [arroba] */ }
        });
    }

    /* ------------------------------------------------------------------
       Citas en BibTeX: cada bloque se abre y se cierra con su barra. El
       botón «Copiar» copia el texto aunque el bloque esté cerrado.
       ------------------------------------------------------------------ */

    function mostrarBibtex(bloque, abrir) {
        var boton = bloque.querySelector(".bibtex-abrir");
        if (!boton) return;
        var codigo = document.getElementById(boton.getAttribute("aria-controls"));
        codigo.hidden = !abrir;
        boton.setAttribute("aria-expanded", String(abrir));
        bloque.classList.toggle("abierto", abrir);
    }

    function iniciarBibtex() {
        document.querySelectorAll(".bibtex-abrir").forEach(function (boton) {
            var bloque = boton.closest(".bibtex");
            boton.addEventListener("click", function () {
                mostrarBibtex(bloque, !bloque.classList.contains("abierto"));
            });
        });
    }

    function seleccionar(el) {
        var rango = document.createRange();
        rango.selectNodeContents(el);
        var seleccion = window.getSelection();
        seleccion.removeAllRanges();
        seleccion.addRange(rango);
    }

    // Copia con un área de texto oculta. Funciona dentro del mismo clic en
    // todos los navegadores, también donde el portapapeles moderno está
    // bloqueado (por ejemplo, en Safari después de una espera o en un iframe).
    function copiarConArea(texto) {
        var area = document.createElement("textarea");
        area.value = texto;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.top = "0";
        area.style.left = "0";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        area.setSelectionRange(0, texto.length);
        var copiado = false;
        try { copiado = document.execCommand("copy"); } catch (e) { copiado = false; }
        document.body.removeChild(area);
        return copiado;
    }

    function iniciarCopiar() {
        document.querySelectorAll("[data-copiar]").forEach(function (boton) {
            var fuente = document.getElementById(boton.getAttribute("data-copiar"));
            var bloque = boton.closest(".bibtex");
            var aviso = bloque && bloque.querySelector(".copiado");
            var temporizador;
            if (!fuente || !aviso) return;

            function avisar(copiado) {
                aviso.textContent = mensaje(copiado ? "dinamico.copiado" : "dinamico.copiar-error");
                boton.classList.toggle("hecho", copiado);
                clearTimeout(temporizador);
                temporizador = setTimeout(function () {
                    aviso.textContent = "";
                    boton.classList.remove("hecho");
                }, copiado ? 2500 : 8000);
            }

            function fallar() {
                // Se abre el bloque con el texto seleccionado para copiarlo a mano.
                mostrarBibtex(bloque, true);
                seleccionar(fuente);
                avisar(false);
            }

            boton.addEventListener("click", function () {
                var texto = fuente.textContent;
                if (copiarConArea(texto)) {
                    boton.focus();
                    avisar(true);
                } else if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(texto).then(function () { avisar(true); }, fallar);
                } else {
                    fallar();
                }
            });
        });
    }

    /* ------------------------------------------------------------------
       Estadísticas: visitas y clics (GoatCounter o Plausible) y cifras de
       Zenodo.
       ------------------------------------------------------------------ */

    var goatcounter = CONFIG.goatcounter || {};
    var plausible = CONFIG.plausible || {};
    var registrosZenodo = (CONFIG.zenodo && CONFIG.zenodo.registros) || [];
    var cifras = { descargas: null, vistas: null, visitas: null };
    var estadoCifras = registrosZenodo.length ? "dinamico.cifras-cargando" : "dinamico.cifras-sin-registros";

    function iniciarEventos() {
        var conGoatcounter = Boolean(goatcounter.codigo);
        var conPlausible = Boolean(plausible.dominio);

        if (conPlausible) {
            var script = document.createElement("script");
            script.defer = true;
            script.src = plausible.script || "https://plausible.io/js/script.tagged-events.js";
            script.setAttribute("data-domain", plausible.dominio);
            document.head.appendChild(script);
        }

        document.querySelectorAll("[data-evento]").forEach(function (el) {
            var evento = el.getAttribute("data-evento");
            // GoatCounter cuenta los clics en elementos con este atributo; Plausible, con esta clase.
            if (conGoatcounter) el.setAttribute("data-goatcounter-click", evento);
            if (conPlausible) el.classList.add("plausible-event-name=" + evento);
            if (!conGoatcounter && !conPlausible) {
                el.addEventListener("click", function () {
                    console.info("[estadísticas] clic: " + evento + " (estadísticas sin configurar: ver config.js)");
                });
            }
        });

        // Se carga después de marcar los enlaces: el script los toma al iniciar.
        if (conGoatcounter) {
            var contador = document.createElement("script");
            contador.async = true;
            contador.src = "https://gc.zgo.at/count.js";
            contador.setAttribute("data-goatcounter", "https://" + goatcounter.codigo + ".goatcounter.com/count");
            document.head.appendChild(contador);
        }
    }

    // Total de visitas, si en GoatCounter está permitido mostrarlo en el sitio.
    function cargarVisitas() {
        if (!goatcounter.codigo || !goatcounter.mostrarTotal || !window.fetch) return;
        fetch("https://" + goatcounter.codigo + ".goatcounter.com/counter/TOTAL.json")
            .then(function (respuesta) {
                if (!respuesta.ok) throw new Error("GoatCounter respondió " + respuesta.status);
                return respuesta.json();
            })
            .then(function (datos) {
                if (datos && datos.count) {
                    cifras.visitas = String(datos.count);
                    pintarCifras();
                }
            })
            .catch(function () { /* queda el enlace al panel o «sin datos» */ });
    }

    function cifraDd(nombre) {
        return document.querySelector('[data-cifra="' + nombre + '"]');
    }

    function pintarNumero(dd, valor, formato) {
        if (!dd) return;
        if (valor === null) {
            dd.innerHTML = '<span class="cifra-vacia"></span>';
            dd.firstChild.textContent = mensaje("dinamico.sin-dato");
        } else {
            dd.textContent = formato.format(valor);
        }
    }

    function pintarCifras() {
        var formato = new Intl.NumberFormat(FORMATO_NUMEROS[idiomaActual] || "es-AR");
        var descargas = cifraDd("descargas");
        var vistas = cifraDd("vistas");
        var panel = cifraDd("panel");
        var estado = document.getElementById("cifras-estado");

        pintarNumero(descargas, cifras.descargas, formato);
        pintarNumero(vistas, cifras.vistas, formato);
        if (estado) estado.textContent = mensaje(estadoCifras);

        if (panel) {
            var enlacePanel = goatcounter.panelPublico || plausible.panelPublico;
            panel.textContent = "";
            if (cifras.visitas !== null) {
                panel.textContent = cifras.visitas;
            } else if (enlacePanel) {
                var enlace = document.createElement("a");
                enlace.href = enlacePanel;
                enlace.textContent = mensaje("dinamico.panel");
                panel.appendChild(enlace);
            } else if (goatcounter.codigo || plausible.dominio) {
                pintarNumero(panel, null, formato);
            } else {
                var marca = document.createElement("span");
                marca.className = "pendiente pendiente-en-linea";
                marca.innerHTML = 'Contador <span class="pendiente-etiqueta">pendiente</span>';
                panel.appendChild(marca);
            }
        }
    }

    function sumar(lista, campoTodas, campo) {
        return lista.reduce(function (total, registro) {
            var s = registro.stats || {};
            var valor = typeof s[campoTodas] === "number" ? s[campoTodas] : s[campo];
            return total + (typeof valor === "number" ? valor : 0);
        }, 0);
    }

    function cargarZenodo() {
        if (!registrosZenodo.length || !window.fetch) return;
        Promise.all(registrosZenodo.map(function (id) {
            return fetch("https://zenodo.org/api/records/" + encodeURIComponent(id), {
                headers: { Accept: "application/json" }
            }).then(function (respuesta) {
                if (!respuesta.ok) throw new Error("Zenodo respondió " + respuesta.status);
                return respuesta.json();
            });
        })).then(function (registros) {
            cifras.descargas = sumar(registros, "version_unique_downloads", "unique_downloads");
            cifras.vistas = sumar(registros, "version_unique_views", "unique_views");
            estadoCifras = "dinamico.cifras-ok";
            pintarCifras();
        }).catch(function () {
            estadoCifras = "dinamico.cifras-error";
            pintarCifras();
        });
    }

    /* ------------------------------------------------------------------
       Pendientes: arma la lista del aviso de borrador a partir de los
       recuadros rojos (.pendiente con data-pendiente). Si no queda ninguno,
       el aviso no aparece.
       ------------------------------------------------------------------ */

    function contarFaltantesQom() {
        var claves = new Set();
        document.querySelectorAll("[data-t]").forEach(function (el) { claves.add(el.getAttribute("data-t")); });
        atributosOriginales.forEach(function (a) { claves.add(a.clave); });
        var faltan = 0;
        claves.forEach(function (clave) { if (!traduccion(clave, "qom")) faltan++; });
        return faltan;
    }

    function itemPendiente(texto, quien, destino) {
        var li = document.createElement("li");
        var cuerpo = document.createElement("span");
        if (destino) {
            var enlace = document.createElement("a");
            enlace.href = "#" + destino;
            enlace.textContent = texto;
            enlace.addEventListener("click", function () {
                var objetivo = document.getElementById(destino);
                if (!objetivo) return;
                objetivo.classList.remove("resaltado");
                void objetivo.offsetWidth;
                objetivo.classList.add("resaltado");
            });
            cuerpo.appendChild(enlace);
        } else {
            cuerpo.textContent = texto;
        }
        if (quien) {
            var persona = document.createElement("span");
            persona.className = "quien";
            persona.textContent = " (" + quien + ")";
            cuerpo.appendChild(persona);
        }
        li.appendChild(cuerpo);
        return li;
    }

    // Una lista numerada con título, en una franja de ancho completo.
    // La numeración sigue de una lista a la otra.
    function grupoPendientes(clave, titulo, items, desde) {
        var grupo = document.createElement("section");
        grupo.className = "borrador-grupo borrador-grupo-" + clave;
        var interior = document.createElement("div");
        interior.className = "borrador-interior";
        var encabezado = document.createElement("h2");
        encabezado.className = "borrador-titulo";
        encabezado.textContent = titulo;
        var lista = document.createElement("ol");
        lista.className = "borrador-lista";
        lista.style.counterReset = "pendiente " + (desde - 1);
        items.forEach(function (li) { lista.appendChild(li); });
        interior.appendChild(encabezado);
        interior.appendChild(lista);
        grupo.appendChild(interior);
        return grupo;
    }

    function armarPendientes() {
        var contenedor = document.getElementById("borrador");
        if (!contenedor) return;

        // Dos listas: lo que se puede completar ahora y lo que espera a que existan
        // los datos, las publicaciones o las cuentas (data-cuando="luego").
        var ahora = [];
        var luego = [];

        document.querySelectorAll(".pendiente[data-pendiente]").forEach(function (el, i) {
            var enPagina = !el.closest(".pendientes-generales");
            if (enPagina && !el.id) el.id = "pendiente-" + (i + 1);
            var item = itemPendiente(
                el.getAttribute("data-pendiente"),
                el.getAttribute("data-quien"),
                enPagina ? el.id : null
            );
            (el.getAttribute("data-cuando") === "luego" ? luego : ahora).push(item);
        });

        var faltanQom = contarFaltantesQom();
        if (faltanQom) {
            ahora.push(itemPendiente(
                "Versión en qom: faltan " + faltanQom + " textos (se completan en textos.js)",
                "PC, TT, VC",
                null
            ));
        }

        if (!ahora.length && !luego.length) return;

        var detalles = document.createElement("details");
        var resumen = document.createElement("summary");
        resumen.innerHTML = '<span class="borrador-interior borrador-resumen"><span>Borrador para revisión: ' +
            "<strong>" + ahora.length + " pendientes</strong> para ahora y <strong>" + luego.length +
            "</strong> para más adelante, marcados en la página.</span></span>";
        detalles.appendChild(resumen);
        if (ahora.length) detalles.appendChild(grupoPendientes("ahora", "Para completar ahora", ahora, 1));
        if (luego.length) detalles.appendChild(grupoPendientes("luego", "Para más adelante", luego, ahora.length + 1));
        contenedor.appendChild(detalles);
        contenedor.hidden = false;
    }

    /* ------------------------------------------------------------------
       Inicio
       ------------------------------------------------------------------ */

    function iniciar() {
        if (new URLSearchParams(location.search).has("claves")) raiz.classList.add("ver-claves");
        prepararIdiomas();
        armarPendientes();
        iniciarSelectorIdioma();
        iniciarMenu();
        iniciarCorreos();
        iniciarBibtex();
        iniciarCopiar();
        iniciarEventos();
        aplicarIdioma(idiomaInicial());
        cargarZenodo();
        cargarVisitas();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar);
    } else {
        iniciar();
    }
})();
