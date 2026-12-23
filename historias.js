'use strict';

(() => {
  // Add new stories here in reading order. Each language has its own title, URL and description.
  const catalogue = [
  {
    "id": "gestion",
    "code": "2026122001",
    "image": {
      "src": "imagenes/blog-origen-vac.webp",
      "width": 900,
      "height": 600
    },
    "es": {
      "url": "origen-de-vac.html",
      "title": "Conducir un plan de estudios sin volante",
      "topic": "Gestión curricular",
      "description": "El plan fijaba la hora de llegada. El volante se daba por supuesto.",
      "alt": "Un profesor busca el volante de un auto hecho de un libro, con tres estudiantes detrás."
    },
    "en": {
      "url": "origen-de-vac.en.html",
      "title": "Driving a Degree Programme Without a Steering Wheel",
      "topic": "Curriculum management",
      "description": "The plan set the arrival time. A steering wheel was taken for granted.",
      "alt": "A lecturer reaches for the missing steering wheel of a car made from a book, with three students behind him."
    }
  },
  {
    "id": "estudio",
    "code": "2026122002",
    "image": {
      "src": "imagenes/blog-como-estudian-hora-marginal.webp",
      "width": 900,
      "height": 600
    },
    "es": {
      "url": "como-estudian-los-alumnos.html",
      "title": "¿Cómo estudian los alumnos?",
      "topic": "Aprendizaje y carga académica",
      "description": "Cada profesor tenía su calendario. El estudiante tenía una sola semana.",
      "alt": "Un estudiante con un reloj decide si dedicar una hora a Física, Cálculo o Química."
    },
    "en": {
      "url": "como-estudian-los-alumnos.en.html",
      "title": "How Do Students Study?",
      "topic": "Learning and workload",
      "description": "Each lecturer had a calendar. The student had only one week.",
      "alt": "A student holding a clock weighs what to spend an hour on: physics, calculus or chemistry."
    }
  },
  {
    "id": "rediseno",
    "code": "2026122101",
    "image": {
      "src": "imagenes/blog-del-curso-al-plan.webp",
      "width": 1440,
      "height": 960
    },
    "es": {
      "url": "del-curso-al-plan.html",
      "title": "Ya están todos",
      "topic": "Progresión estudiantil",
      "description": "Treinta créditos en el papel. En segundo semestre, unas 56 horas de estudio a la semana.",
      "alt": ""
    },
    "en": {
      "url": "del-curso-al-plan.en.html",
      "title": "Everyone’s Here",
      "topic": "Student progression",
      "description": "Thirty credits on paper. In the second semester, about 56 hours of study a week.",
      "alt": ""
    }
  },
  {
    "id": "sevilla",
    "code": "2026122201",
    "image": {
      "src": "imagenes/blog-esta-todito-ahi.webp",
      "width": 1440,
      "height": 960
    },
    "es": {
      "url": "datos-publicos-en-sevilla.html",
      "title": "Está todito ahí",
      "topic": "Datos académicos",
      "description": "La resonancia magnética de un plan de estudios, con datos públicos",
      "alt": ""
    },
    "en": {
      "url": "datos-publicos-en-sevilla.en.html",
      "title": "It’s All There",
      "topic": "Academic data",
      "description": "An MRI of a degree programme, using public data",
      "alt": ""
    }
  },
  {
    "id": "evaluacion",
    "code": "2026122005",
    "image": {
      "src": "imagenes/blog-la-huella.webp",
      "width": 900,
      "height": 600
    },
    "es": {
      "url": "la-huella-de-la-evaluacion.html",
      "title": "La huella de la evaluación",
      "topic": "Prácticas de evaluación",
      "description": "De Antofagasta a Sevilla, las notas guardan la memoria de cómo se evaluó.",
      "alt": "Boris y Velázquez miran una curva de notas. Uno señala el tramo horizontal."
    },
    "en": {
      "url": "la-huella-de-la-evaluacion.en.html",
      "title": "What grades reveal about assessment",
      "topic": "Assessment practices",
      "description": "From Antofagasta to Seville, grades preserve a record of how students were assessed.",
      "alt": "Boris and Velázquez look at a grade curve. One points to its flat stretch."
    }
  }
];

  const language = document.documentElement.lang.toLowerCase().split('-')[0] === 'en' ? 'en' : 'es';
  const labels = language === 'en' ? { read: 'Read story', next: 'Next story' }
    : { read: 'Leer historia', next: 'Siguiente historia' };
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
    cover.src = entry.image.src;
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
    grid.replaceChildren(...stories.map(cardFor));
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
