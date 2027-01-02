'use strict';

(() => {
  // Add new stories in reading order, with their publication date (YYYY-MM-DD) and localised topics.
  const catalogue = [
  {
    "id": "gestion",
    "code": "2026122001",
    "published": "2026-12-20",
    "image": {
      "src": "imagenes/blog-origen-vac.webp",
      "width": 900,
      "height": 600
    },
    "es": {
      "url": "origen-de-vac.html",
      "title": "Conducir un plan de estudios sin volante",
      "topic": "Reconocimiento y calidad",
      "description": "El plan fijaba la hora de llegada. El volante se daba por supuesto.",
      "alt": "Un profesor busca el volante de un auto hecho de un libro, con tres estudiantes detrás."
    },
    "en": {
      "url": "origen-de-vac.en.html",
      "title": "Driving a Degree Programme Without a Steering Wheel",
      "topic": "Credit recognition and quality assurance",
      "description": "The plan set the arrival time. A steering wheel was taken for granted.",
      "alt": "A lecturer reaches for the missing steering wheel of a car made from a book, with three students behind him."
    }
  },
  {
    "id": "estudio",
    "code": "2026122002",
    "published": "2026-12-20",
    "image": {
      "src": "imagenes/blog-como-estudian-hora-marginal.webp",
      "width": 900,
      "height": 600
    },
    "es": {
      "url": "como-estudian-los-alumnos.html",
      "title": "¿Cómo estudian los alumnos?",
      "topic": "Carga y evaluación",
      "description": "Cada profesor tenía su calendario. El estudiante tenía una sola semana.",
      "alt": "Un estudiante con un reloj decide si dedicar una hora a Física, Cálculo o Química."
    },
    "en": {
      "url": "como-estudian-los-alumnos.en.html",
      "image": { "src": "imagenes/blog-como-estudian-hora-marginal-en.webp" },
      "title": "How Do Students Study?",
      "topic": "Workload and assessment",
      "description": "Each lecturer had a calendar. The student had only one week.",
      "alt": "A student holding a clock weighs what to spend an hour on: physics, calculus or chemistry."
    }
  },
  {
    "id": "rediseno",
    "code": "2026122101",
    "published": "2026-12-21",
    "image": {
      "src": "imagenes/blog-del-curso-al-plan.webp",
      "width": 1440,
      "height": 960
    },
    "es": {
      "url": "del-curso-al-plan.html",
      "title": "Ya están todos",
      "topic": "Progresión y permanencia",
      "description": "Treinta créditos en el papel. En segundo semestre, unas 56 horas de estudio a la semana.",
      "alt": ""
    },
    "en": {
      "url": "del-curso-al-plan.en.html",
      "title": "Everyone’s Here",
      "topic": "Progression and persistence",
      "description": "Thirty credits on paper. In the second semester, about 56 hours of study a week.",
      "alt": ""
    }
  },
  {
    "id": "sevilla",
    "code": "2026122201",
    "published": "2026-12-22",
    "image": {
      "src": "imagenes/blog-esta-todito-ahi.webp",
      "width": 1440,
      "height": 960
    },
    "es": {
      "url": "datos-publicos-en-sevilla.html",
      "title": "Está todito ahí",
      "topic": "Reconocimiento y calidad",
      "description": "La resonancia magnética de un plan de estudios, con datos públicos",
      "alt": ""
    },
    "en": {
      "url": "datos-publicos-en-sevilla.en.html",
      "title": "It’s All There",
      "topic": "Credit recognition and quality assurance",
      "description": "An MRI of a degree programme, using public data",
      "alt": ""
    }
  },
  {
    "id": "evaluacion",
    "code": "2026122005",
    "published": "2026-12-22",
    "image": {
      "src": "imagenes/blog-la-huella.webp",
      "width": 900,
      "height": 600
    },
    "es": {
      "url": "la-huella-de-la-evaluacion.html",
      "title": "La huella de la evaluación",
      "topic": "Carga y evaluación",
      "description": "De Antofagasta a Sevilla, las notas guardan la memoria de cómo se evaluó.",
      "alt": "Boris y Velázquez miran una curva de notas. Uno señala el tramo horizontal."
    },
    "en": {
      "url": "la-huella-de-la-evaluacion.en.html",
      "title": "What grades reveal about assessment",
      "topic": "Workload and assessment",
      "description": "From Antofagasta to Seville, grades preserve a record of how students were assessed.",
      "alt": "Boris and Velázquez look at a grade curve. One points to its flat stretch."
    }
  },
  {
    "id": "el-tren-de-los-6-creditos",
    "code": "2026122301",
    "published": "2026-12-23",
    "image": {
      "src": "imagenes/blog-el-tren-de-los-6-creditos.webp",
      "width": 1536,
      "height": 1024
    },
    "es": {
      "url": "el-tren-de-los-6-creditos.html",
      "title": "El tren de los 6 créditos",
      "topic": "Carga y evaluación",
      "description": "Sesenta créditos en la matrícula. Unos 120 para aprobar.",
      "alt": "Un estudiante intenta alcanzar un tranvía cargado de libros."
    },
    "en": {
      "url": "el-tren-de-los-6-creditos.en.html",
      "image": { "src": "imagenes/blog-el-tren-de-los-6-creditos-en.webp" },
      "title": "The Six-Credit Tram",
      "topic": "Workload and assessment",
      "description": "Sixty credits on the enrolment form. Around 120 to pass.",
      "alt": "A student tries to catch a tram loaded with books."
    }
  },
  {
    "id": "bolonia-a-la-sevillana",
    "code": "2026122302",
    "published": "2026-12-24",
    "image": {
      "src": "imagenes/blog-bolonia-a-la-sevillana.webp",
      "width": 1536,
      "height": 1024
    },
    "es": {
      "url": "bolonia-a-la-sevillana.html",
      "title": "Bolonia a la sevillana",
      "topic": "Rediseño y costos",
      "description": "Seis créditos por asignatura. El precio, según el intento.",
      "alt": "Un profesor sella un 6 en cada casilla de una pizarra mientras Norge, de brazos cruzados, lo mira."
    },
    "en": {
      "url": "bolonia-a-la-sevillana.en.html",
      "title": "Bologna, Seville Style",
      "topic": "Curriculum redesign and costs",
      "description": "Six credits per course. The price depends on the attempt.",
      "alt": "A professor stamps a 6 in every box on a board while Norge watches with his arms crossed."
    }
  },
  {
    "id": "los-mismos-seis",
    "code": "2026122401",
    "published": "2026-12-25",
    "image": {
      "src": "imagenes/blog-los-mismos-seis.webp",
      "width": 1536,
      "height": 1024
    },
    "es": {
      "url": "los-mismos-seis.html",
      "title": "Los mismos seis",
      "topic": "Reconocimiento y calidad",
      "description": "La misma tabla de seises. En Valencia, primero cabe en un año.",
      "alt": "Norge y Juan Carlos comparan dos tablas idénticas de seises; detrás de una se proyecta una pila de libros altísima y detrás de la otra, una baja."
    },
    "en": {
      "url": "los-mismos-seis.en.html",
      "title": "The Same Sixes",
      "topic": "Credit recognition and quality assurance",
      "description": "The same table of sixes. In Valencia, the first year fits in a year.",
      "alt": "Norge and Juan Carlos compare two identical tables of sixes; behind one looms a towering pile of books, behind the other a short one."
    }
  },
  {
    "id": "el-nueve-ya-estaba-en-la-sala",
    "code": "2026122203",
    "published": "2027-01-02",
    "image": {
      "src": "imagenes/blog-el-nueve-ya-estaba-en-la-sala.webp",
      "width": 1536,
      "height": 1024
    },
    "es": {
      "url": "el-nueve-ya-estaba-en-la-sala.html",
      "title": "El nueve ya estaba en la sala",
      "topic": "Carga y evaluación",
      "description": "El tribunal tenía una tesis nueva. El nueve venía de la anterior.",
      "alt": "Un tribunal de tres profesores escucha a una estudiante; en la cuarta silla se sienta un nueve de cartón. Por la ventana se ve la Ciudad de las Artes y las Ciencias de Valencia."
    },
    "en": {
      "url": "el-nueve-ya-estaba-en-la-sala.en.html",
      "title": "The Nine Was Already in the Room",
      "topic": "Workload and assessment",
      "description": "The panel had a new thesis. The nine came from the last one.",
      "alt": "A panel of three professors listens to a student; a cardboard nine sits in the fourth chair. The City of Arts and Sciences in Valencia shows through the window."
    }
  }
];

  const language = document.documentElement.lang.toLowerCase().split('-')[0] === 'en' ? 'en' : 'es';
  const labels = language === 'en'
    ? { read: 'Read story', next: 'Next story', all: 'All', shown: (seen, total) => `${seen} of ${total} stories` }
    : { read: 'Leer historia', next: 'Siguiente historia', all: 'Todas', shown: (seen, total) => `${seen} de ${total} historias` };
  const stories = catalogue.filter(entry => entry[language]);
  const filename = location.pathname.split('/').pop();
  const storyCode = document.querySelector('article.chapter')?.dataset.storyId;
  const indexByUrl = stories.findIndex(entry => entry[language].url === filename);
  const currentIndex = indexByUrl >= 0 ? indexByUrl : stories.findIndex(entry => entry.code === storyCode);

  function linkTo(url, label) {
    const link = document.createElement('a');
    link.href = url;
    link.textContent = label;
    return link;
  }

  function cardFor(entry, index) {
    const locale = entry[language];
    const card = document.createElement('article');
    card.className = 'story-card';
    card.id = entry.id;
    card.dataset.storyId = entry.code;

    const cover = document.createElement('img');
    cover.className = 'story-cover';
    cover.src = (locale.image && locale.image.src) || entry.image.src;
    cover.alt = locale.alt;
    cover.width = entry.image.width;
    cover.height = entry.image.height;
    cover.decoding = 'async';
    if (index > 0) cover.loading = 'lazy';

    const copy = document.createElement('div');
    copy.className = 'story-card-copy';
    const topic = document.createElement('p');
    topic.className = 'story-topic';
    topic.textContent = locale.topic;
    const title = document.createElement('h3');
    title.append(linkTo(locale.url, locale.title));
    const description = document.createElement('p');
    description.textContent = locale.description;
    const read = linkTo(locale.url, labels.read);
    read.className = 'story-read';
    read.setAttribute('aria-label', `${labels.read} · ${locale.title}`);
    copy.append(topic, title, description, read);
    card.append(cover, copy);
    return card;
  }

  function renderCatalogue(grid) {
    const filters = document.querySelector('[data-story-filters]');
    const more = document.querySelector('[data-story-more]');
    const status = document.querySelector('[data-story-status]');
    const pageSize = 12;
    const recentFirst = [...stories].reverse().sort((a, b) =>
      (b.published ?? '').localeCompare(a.published ?? ''));
    if (!filters || !more || !status) {
      grid.replaceChildren(...recentFirst.map(cardFor));
      return;
    }
    const topics = [...new Set(recentFirst.map(entry => entry[language].topic).filter(Boolean))]
      .sort(new Intl.Collator(language).compare);
    let matching = recentFirst;
    let shown = 0;

    function showNextBatch() {
      const cards = matching.slice(shown, shown + pageSize)
        .map((entry, index) => cardFor(entry, shown + index));
      grid.append(...cards);
      shown += cards.length;
      more.hidden = shown >= matching.length;
      status.textContent = labels.shown(shown, matching.length);
      return cards;
    }

    function selectTopic(topic, selected) {
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
      matching = topic === null ? recentFirst : recentFirst.filter(entry => entry[language].topic === topic);
      shown = 0;
      grid.replaceChildren();
      showNextBatch();
    }

    const buttons = [null, ...topics].map(topic => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = topic ?? labels.all;
      button.setAttribute('aria-controls', grid.id);
      button.addEventListener('click', () => selectTopic(topic, button));
      return button;
    });
    filters.append(...buttons);
    filters.hidden = topics.length < 2;
    more.addEventListener('click', () => {
      const cards = showNextBatch();
      cards[0]?.querySelector('h3 a')?.focus();
    });
    selectTopic(null, buttons[0]);
  }

  const grid = document.querySelector('[data-story-cards]');
  if (grid) {
    const section = location.hash.slice(1);
    const legacyStory = stories.find(entry => entry.id === section);
    const suffix = language === 'en' ? '.en' : '';
    if (legacyStory) {
      location.replace(legacyStory[language].url);
      return;
    }
    if (section === 'investigacion' || section === 'equipo') {
      const url = section === 'investigacion' ? `index${suffix}.html#publicaciones`
        : `sobre-nosotros${suffix}.html#equipo`;
      location.replace(url);
      return;
    }
    renderCatalogue(grid);
  }

  const menu = document.querySelector('[data-story-menu]');
  if (menu) {
    const links = stories.map((entry, index) => {
      const li = document.createElement('li');
      const current = index === currentIndex;
      const locale = entry[language];
      const link = linkTo(current ? '#contenido' : locale.url, locale.title);
      if (current) link.setAttribute('aria-current', 'page');
      li.append(link);
      return li;
    });
    menu.replaceChildren(...links);
  }

  const next = currentIndex >= 0 ? stories[currentIndex + 1]?.[language] : undefined;
  const nav = document.querySelector('[data-story-next]');
  if (nav && next) {
    const link = linkTo(next.url, `${labels.next} · ${next.title}`);
    link.rel = 'next';
    nav.append(link);
  }
})();
