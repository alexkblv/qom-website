/*
  Textos en inglés y en qom.

  El texto en español está en index.html, en cada elemento que tiene data-t="clave".
  Acá va la versión en inglés (en) y en qom (qom) de esa misma clave.

  - Para ver qué clave tiene cada texto, abrir el sitio con ?claves al final de la
    dirección, por ejemplo: https://.../?claves
  - Si un texto en qom está vacío (""), la página muestra el español en su lugar.
  - Algunos textos llevan etiquetas como <strong>; hay que mantenerlas.

  Las claves que empiezan con "dinamico." son mensajes que arma el sitio
  (por ejemplo, «Copiado»). Esas sí llevan también la versión en español (es).
*/
window.TEXTOS = {
    "pagina.titulo": {
        en: "Language Technologies for Qom: QomL’aqtaqa, NaSaxataq and translator",
        qom: ""
    },
    "saltar": { en: "Skip to content", qom: "" },
    "marca": { en: "Language Technologies for Qom", qom: "" },

    "nav.etiqueta": { en: "Sections", qom: "" },
    "nav.menu": { en: "Menu", qom: "" },
    "nav.lengua": { en: "The Qom language", qom: "" },
    "nav.recursos": { en: "Resources", qom: "" },
    "nav.traductor": { en: "Translator", qom: "" },
    "nav.equipo": { en: "Team", qom: "" },
    "nav.publicaciones": { en: "Publications", qom: "" },
    "idiomas.etiqueta": { en: "Language", qom: "" },

    "portada.y": { en: "and", qom: "" },
    "portada.titulo": { en: "The Qom language in the digital world", qom: "" },
    "portada.bajada": { en: "Resources and tools for working with text and speech", qom: "" },
    "accion.traductor": {
        en: "Try the translator <span class=\"boton-nota\">(first use may take 1–2 minutes)</span>",
        qom: ""
    },
    "portada.nota-traductor": {
        en: "The translator opens in a new tab.",
        qom: ""
    },
    "accion.datos": { en: "Download the data", qom: "" },
    "accion.codigo": { en: "Translator code", qom: "" },
    "accion.publicaciones": { en: "Publications", qom: "" },

    "proyecto.titulo": { en: "The project", qom: "" },
    "proyecto.texto": {
        en: "We present digital resources and tools created for the Qom language, designed to work with both written texts and voice recordings. These resources complement each other and aim to strengthen the presence of Indigenous languages in the digital world, supporting the development of more inclusive language technologies.",
        qom: ""
    },
    "mapa.titulo": { en: "Explore the site", qom: "" },
    "mapa.lengua": { en: "The language and the community", qom: "" },
    "mapa.lengua-nota": { en: "Learn about Qom and the work with the community.", qom: "" },
    "mapa.recursos": { en: "Resources", qom: "" },
    "mapa.recursos-nota": { en: "<span lang=\"tob\">QomL’aqtaqa</span> and <span lang=\"tob\">NaSaxataq</span>.", qom: "" },
    "mapa.traductor": { en: "Translator", qom: "" },
    "mapa.traductor-nota": { en: "Try the tool.", qom: "" },
    "mapa.publicaciones": { en: "Publications and how to cite", qom: "" },
    "mapa.publicaciones-nota": { en: "Papers, posters and references.", qom: "" },
    "mapa.equipo": { en: "Team", qom: "" },
    "mapa.equipo-nota": { en: "Researchers and collaborators.", qom: "" },
    "proyecto.mas-tecnologia": { en: "How does technology help languages?", qom: "" },
    "comunidad.titulo": { en: "A history of collaborative work in Derqui", qom: "" },
    "comunidad.p1": {
        en: "Our ties with the Qom neighborhood of <span lang=\"tob\">Daviaxaiqui</span>, also known as the “barrio toba”, in Presidente Derqui (Pilar district, Buenos Aires province), began in 2001, long before the current project. About 50 kilometers from the city of Buenos Aires, the neighborhood was formed through the migration of Qom families from the Chaco region, with which they keep close ties to this day. Since then we have promoted <a href=\"https://revistascientificas.filo.uba.ar/index.php/sys/article/view/5892/5241\" target=\"_blank\" rel=\"noopener\">collaborative projects</a> of language documentation and strengthening, involving researchers, students and community members.",
        qom: ""
    },
    "comunidad.p2": {
        en: "The workshops for studying and reflecting on the Qom language and culture began in 2002. They brought together people of different generations (elders, adults, young people and children) with researchers and students from the University of Buenos Aires, coordinated by the linguist Cristina Messineo and the anthropologist Ana Dell’Arciprete. Over the years, this shared work produced outreach and educational materials, documentation of the language, recordings of stories and other forms of Qom verbal art, and training for community members to take part in researching and teaching their language and culture. In recognition of this collaborative experience, the team received the 2003 <a href=\"https://www.ssila.org/es/premio-ken-hale\" target=\"_blank\" rel=\"noopener\">Ken Hale Prize</a> from the Society for the Study of the Indigenous Languages of the Americas.",
        qom: ""
    },
    "comunidad.p3": {
        en: "The results of this journey include several publications and resources created together with the community, among them the book <a href=\"https://chacoindigena.net/wp-content/uploads/2020/07/Lo%E2%80%99onatacpi-na-qom-Derqui-l%E2%80%99ecpi-%E2%80%93-Materiales-didacticos-del-taller-de-lengua-y-cultura-toba-en-Derqui-BsAs.pdf\" target=\"_blank\" rel=\"noopener\"><cite lang=\"tob\">Lo’onatacpi na qom Derquil’ecpi</cite></a>, which gathers part of the work from the early stages. This history has also accompanied new forms of cultural expression and transmission, such as <a href=\"https://www.instagram.com/eskinaqom/\" target=\"_blank\" rel=\"noopener\">Qom rap</a>, through ties with young musicians who reclaim their language and culture.",
        qom: ""
    },
    "comunidad.p4": { en: "This history of collaboration continues in the current project, which recognizes its Qom collaborators as protagonists in producing, translating and reviewing the materials.", qom: "" },

    "lengua.titulo": { en: "The Qom language", qom: "" },
    "lengua.p1": {
        en: "<span lang=\"tob\">Qom l’aqtaqa</span> (also known as Toba) is an Indigenous language of the Guaycuruan family, related to Moqoit (Mocoví), Pilagá and Kadiwéu. Its ancestral territory spans the Gran Chaco region, mainly the present-day provinces of Chaco, Formosa and Salta. Since the mid-20th century, migration has also brought the language to cities in Santa Fe and Buenos Aires. Far from being a uniform block, Qom has a rich variety of dialects arranged in a continuum, where the degree of mutual understanding varies with the geographic distance between communities.",
        qom: ""
    },
    "lengua.p2": {
        en: "Since 2010, Qom has been an official language of Chaco province, together with Moqoit and Wichí. However, its current sociolinguistic situation is varied and changes across regions, generations and settings. In some rural areas the language remains widely used, while in cities it faces challenges linked to the interruption of transmission between generations. There, Spanish predominates among children and young people, and many people understand Qom but have fewer opportunities to speak it. In response, religious spaces, artistic expression, and community and academic initiatives help keep and widen the settings where the language is used. Despite the challenges, Qom remains central to the identity and social life of the Qom people, and it keeps gaining presence on social media and in digital environments.",
        qom: ""
    },
    "lengua.enlaces": { en: "Links of interest", qom: "" },
    "lengua.mas-enlaces": { en: "More links", qom: "" },

    "recursos.titulo": { en: "Resources", qom: "" },
    "recursos.bajada": { en: "Text and speech corpora in Qom and Spanish, and a Qom–Spanish translation tool.", qom: "" },
    "texto.tipo": { en: "Text corpus and machine translator", qom: "" },
    "texto.descripcion": {
        en: "A Qom–Spanish parallel corpus: a collection of texts that express the same content in Qom and in Spanish. Most of it comes from existing parallel texts that were originally available as PDFs. Some texts were aligned as part of this work. The whole corpus is available in a machine-readable format (CSV).",
        qom: ""
    },
    "texto.cifras": {
        en: "<strong>~33,000</strong> aligned segments (sentences, sentence fragments and paragraphs) in Qom and Spanish, from <strong>7</strong> sources. How the corpus was collected and built was published in the <a href=\"https://aclanthology.org/2026.americasnlp-6.17/\" data-evento=\"open_paper\" target=\"_blank\" rel=\"noopener\">Proceedings of AmericasNLP 2026</a>.",
        qom: ""
    },
    "texto.fuentes-intro": { en: "The materials the corpus was built from are:", qom: "" },
    "texto.fuentes": { en: "Corpus sources", qom: "" },
    "texto.datos": { en: "Data on Zenodo", qom: "" },
    "texto.articulo": { en: "Paper on the ACL Anthology", qom: "" },
    "texto.codigo": { en: "Translator code on GitHub", qom: "" },

    "voz.tipo": { en: "Speech corpus", qom: "" },
    "voz.estado": { en: "In preparation", qom: "" },
    "voz.descripcion": {
        en: "A speech corpus: a collection of voice recordings in Qom, each with its written transcription. It can be used to build technologies that recognize spoken Qom and turn it into text automatically (automatic speech recognition), and to study different aspects of spoken language. For example, this kind of technology could one day let someone speak in Qom and see their words written on a computer or a phone.",
        qom: ""
    },
    "voz.cifras": {
        en: "<strong>~5</strong> hours of high-quality speech recordings, of which <strong>100</strong> minutes are transcribed in Qom and translated into Spanish.",
        qom: ""
    },

    "modelos.titulo": { en: "Translation models", qom: "" },
    "modelos.texto": { en: "The models are on Hugging Face and are private for now. The online translator uses them, so anyone can try them there without access to the models.", qom: "" },

    "publicaciones.titulo": { en: "Publications", qom: "" },
    "publicaciones.en": { en: "In", qom: "" },
    "publicaciones.ver": { en: "Read the paper", qom: "" },
    "publicaciones.poster": { en: "Poster presented at the Second South American Natural Language Processing School", qom: "" },
    "publicaciones.ver-poster": { en: "See the poster", qom: "" },
    "publicaciones.americasnlp-video": { en: "Oral presentation at AmericasNLP 2026 (video)", qom: "" },
    "publicaciones.americasnlp-poster": { en: "AmericasNLP 2026 poster", qom: "" },

    "traductor.titulo": { en: "Online translator", qom: "" },
    "traductor.texto": {
        en: "Try our interactive tool and see how technology translates texts automatically between Qom and Spanish, using this project’s models.",
        qom: ""
    },
    "traductor.codigo": { en: "Translator code on GitHub", qom: "" },
    "traductor.aviso-direcciones": { en: "It works in both directions: Qom to Spanish and Spanish to Qom.", qom: "" },
    "traductor.aviso-prueba": {
        en: "This translation is automatic and experimental. It may contain errors and should not be taken as a reference translation.",
        qom: ""
    },
    "traductor.aviso-espera": {
        en: "The server shuts down automatically when it is not in use, so the first translation can take one to two minutes. This can also happen the first time you switch the translation direction. Once the service is running, later translations take only a few seconds.",
        qom: ""
    },
    "ejemplos.titulo": { en: "Examples from the parallel corpus", qom: "" },
    "ejemplos.fuente-arte-verbal": {
        en: "<cite>Arte verbal qom. Consejos, rogativas y relatos</cite>, Messineo and Maidana, 2014, p. 81.",
        qom: ""
    },
    "ejemplos.fuente-principito": {
        en: "<cite>El Principito</cite> (The Little Prince), Antoine de Saint-Exupéry.",
        qom: ""
    },
    "ejemplos.fuente-salud": {
        en: "“Conversaciones sobre la salud”, <cite>Educación Sanitaria Intercultural</cite> / <cite lang=\"tob\">Paxaguenaxac da qantela’a da chalataxac ỹalexa’t da nataxac</cite>, Martínez et al., 2013, p. 32.",
        qom: ""
    },

    "uso.titulo": { en: "Use", qom: "" },
    "uso.texto": {
        en: "We count visits to this site and clicks on the main resources, without cookies or personal data. Zenodo publishes the downloads of each dataset.",
        qom: ""
    },
    "uso.descargas": { en: "Downloads on Zenodo", qom: "" },
    "uso.vistas": { en: "Views on Zenodo", qom: "" },
    "uso.visitas": { en: "Visits to this site", qom: "" },

    "equipo.titulo": { en: "Team", qom: "" },
    "equipo.miembros": { en: "Leadership and coordination", qom: "" },
    "equipo.contacto": { en: "Contact:", qom: "" },
    "equipo.colaboradores": { en: "Collaborators", qom: "" },
    "equipo.hablantes": { en: "Speakers and translators", qom: "" },
    "equipo.instituciones": { en: "Institutions", qom: "" },
    "rol.aleksei": { en: "Corpus digitization and development of the machine translator", qom: "" },
    "rol.macarena": { en: "Evaluation of the machine translator", qom: "" },
    "rol.pablo": { en: "Corpus alignment and development of an audio–text alignment tool", qom: "" },
    "rol.victoria": { en: "Anthropological advice", qom: "" },
    "rol.anotacion": { en: "Linguistic annotation", qom: "" },
    "rol.asr": { en: "Automatic speech recognition (ASR)", qom: "" },
    "rol.coordinacion-transcripcion-voz": {
        en: "Recording coordination · Transcription and translation · Voice",
        qom: ""
    },
    "rol.coordinacion-transcripcion": { en: "Recording coordination · Transcription and translation", qom: "" },
    "rol.coordinacion-voz": { en: "Recording coordination · Voice", qom: "" },
    "rol.voz": { en: "Voice", qom: "" },
    "equipo.fallecido": { en: "(deceased)", qom: "" },
    "equipo.otras-voces": { en: "These people also took part with their voices:", qom: "" },
    "equipo.consentimiento": {
        en: "Everyone who contributed voices, transcriptions and translations knows the purpose and the limitations of the project and agreed to take part. All the people named here were also consulted about publishing their names.",
        qom: ""
    },
    "inst.icc": { en: "Institute of Computer Science Research (CONICET-UBA)", qom: "" },
    "inst.dc": { en: "Department of Computer Science, Faculty of Exact and Natural Sciences (UBA)", qom: "" },
    "inst.il": { en: "Institute of Linguistics, Faculty of Philosophy and Letters (UBA)", qom: "" },
    "inst.conicet": { en: "National Scientific and Technical Research Council", qom: "" },

    "citar.titulo": { en: "How to cite the data", qom: "" },
    "citar.texto": {
        en: "If you use any of the resources available on this site, please cite the corresponding dataset with the following references.",
        qom: ""
    },
    "citar.datos-de": { en: "Data:", qom: "" },
    "citar.conjunto": { en: "data set", qom: "" },
    "citar.referencia": { en: "Reference", qom: "" },
    "citar.copiar-bibtex": { en: "Copy BibTeX", qom: "" },
    "citar.copiado": { en: "Copied", qom: "" },

    "financiamiento.titulo": { en: "Funding", qom: "" },
    "financiamiento.trabajo": { en: "This work was funded by Lacuna Fund.", qom: "" },
    "financiamiento.datos": {
        en: "The datasets were created with support from Lacuna Fund and Google.org.",
        qom: ""
    },

    "pie.contacto": { en: "Contact", qom: "" },
    "pie.licencia": { en: "License", qom: "" },
    "pie.licencia-pendiente": { en: "To be decided", qom: "" },
    "pie.credito": { en: "Website by Aleksei Korablev, Pablo Laciana, Viviana Cotik and Paola Cúneo.", qom: "" },
    "pie.descargo": {
        en: "The views expressed on this site do not necessarily represent those of Lacuna Fund, its Steering Committee, its funders or Meridian Institute.",
        qom: ""
    },

    /* Mensajes que arma el sitio. Llevan también el español. */
    "dinamico.copiado": { es: "Copiado.", en: "Copied.", qom: "" },
    "dinamico.copiar-error": {
        es: "No se pudo copiar. El texto quedó seleccionado: copialo con Ctrl+C o Cmd+C.",
        en: "Couldn’t copy. The text is selected: copy it with Ctrl+C or Cmd+C.",
        qom: ""
    },
    "dinamico.cifras-sin-registros": {
        es: "Las cifras de Zenodo aparecen cuando los conjuntos de datos estén publicados.",
        en: "Zenodo figures appear once the datasets are published.",
        qom: ""
    },
    "dinamico.cifras-cargando": { es: "Cargando las cifras de Zenodo…", en: "Loading Zenodo figures…", qom: "" },
    "dinamico.cifras-ok": {
        es: "Cifras de Zenodo, de todas las versiones, al momento de abrir la página.",
        en: "Zenodo figures, across all versions, as of when the page was opened.",
        qom: ""
    },
    "dinamico.cifras-error": {
        es: "No pudimos cargar las cifras de Zenodo. Probá de nuevo más tarde.",
        en: "We couldn’t load the Zenodo figures. Please try again later.",
        qom: ""
    },
    "dinamico.panel": { es: "Ver el panel", en: "See the dashboard", qom: "" },
    "dinamico.sin-dato": { es: "Todavía sin datos", en: "No data yet", qom: "" },
    "dinamico.aviso-qom": {
        es: "La traducción al qom está en proceso. Mientras tanto, los textos que faltan se muestran en español.",
        en: "The Qom translation is in progress. Meanwhile, missing texts are shown in Spanish.",
        qom: ""
    }
};
