/* =========================================================
   CROATOAN — общий скрипт сайта (обычный JS, работает без сервера)
   Каждый блок запускается только если нужный элемент есть на странице.
   ========================================================= */
(function () {
  'use strict';

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Год в подвале ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Мобильное меню ---------- */
  var navToggle = $('.nav-toggle');
  var nav = $('#site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- Появление блоков при прокрутке ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Случайный факт (главная) ---------- */
  var FACTS = [
    'Вирджиния Дэр, родившаяся 18 августа 1587 года, считается первым ребёнком английского происхождения, появившимся на свет в Северной Америке.',
    'В 1590 году Джон Уайт нашёл на столбе палисада слово CROATOAN, а на дереве — буквы CRO. Крест, означавший беду, отсутствовал.',
    'Флот, на котором колонисты пришли в 1587 году, не стал везти их к заливу Чесапик, как планировалось. Высадка произошла на острове Роанок.',
    'Испанская армада в 1588 году помешала Джону Уайту вернуться к колонии: корабли были призваны на защиту Англии.',
    'Карта «La Virginea Pars» Уайта скрывает под бумажной заплаткой символ форта. Его обнаружили в Британском музее в 2012 году.',
    'Пьеса «The Lost Colony» впервые была поставлена в Манто (Северная Каролина) 4 июля 1937 года и идёт там каждое лето.',
    'В 1605 году в пьесе «Eastward Hoe» впервые прозвучала догадка, что колонисты растворились среди местных индейцев.',
    'Засуха 1587–1589 годов, установленная по годичным кольцам деревьев, могла сделать жизнь колонии почти невозможной.',
    'В мае 2025 года археологи сообщили о находке окалины кузнечного железа на острове Хаттерас. Результаты пока не опубликованы в рецензируемом журнале.',
    'Мантео, крещённый 13 августа 1587 года, получил титул «Лорд Роанока» и стал одним из главных союзников колонии.'
  ];
  var factBtn = $('#fact-btn');
  var factText = $('#fact-text');
  if (factBtn && factText) {
    var lastFact = -1;
    var showFact = function () {
      var i;
      do { i = Math.floor(Math.random() * FACTS.length); } while (i === lastFact && FACTS.length > 1);
      lastFact = i;
      factText.textContent = FACTS[i];
    };
    factBtn.addEventListener('click', showFact);
    showFact();
  }

  /* ---------- Фильтр хронологии ---------- */
  var tlFilters = $$('.filter-btn[data-filter]');
  var tlItems = $$('.tl-item[data-type]');
  if (tlFilters.length && tlItems.length) {
    tlFilters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        tlFilters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        tlItems.forEach(function (item) {
          var types = item.getAttribute('data-type').split(' ');
          var visible = f === 'all' || types.indexOf(f) !== -1;
          item.classList.toggle('is-hidden', !visible);
        });
      });
    });
  }

  /* ---------- Участники: фильтр и всплывающая карточка ---------- */
  var PEOPLE = {
    'john-white': {
      name: 'Джон Уайт', role: 'Губернатор колонии 1587 года · художник и картограф', years: 'ок. 1540 — 1593',
      bio: 'Художник, который в 1585–1586 годах зарисовывал жизнь местных народов альгонкинской группы и природу побережья. Создал карту «La Virginea Pars». В 1587 году согласился вернуться в Англию за припасами и подкреплением.',
      fate: 'Не смог вернуться из-за войны с Испанией. В 1590 году нашёл колонию пустой. Больше к колонистам не попал.'
    },
    'virginia-dare': {
      name: 'Вирджиния Дэр', role: 'Первый англичанин, рождённый в Америке', years: '18 августа 1587 — ?',
      bio: 'Дочь Элинор и Ананиаса Дэр, внучка Джона Уайта. Названа в честь колонии Virginia. Крещена в колонии в августе 1587 года.',
      fate: 'Судьба неизвестна. Уайт вернулся в 1590 году в день её третьего рождения. Позднее её образ стал символом легенд о белой оленихе.'
    },
    'eleanor-dare': {
      name: 'Элинор Дэр (Уайт)', role: 'Дочь Джона Уайта, мать Вирджинии', years: 'род. 1568 — ?',
      bio: 'Отправилась в Америку беременной вместе с мужем. Была единственным известным взрослым членом семьи Уайта в колонии.',
      fate: 'Пропала вместе с остальными колонистами. Судьба неизвестна.'
    },
    'ananias-dare': {
      name: 'Ананиас Дэр', role: 'Помощник губернатора, муж Элинор', years: '? — ?',
      bio: 'Один из двенадцати помощников Уайта. Входил в число советников губернатора и отвечал за работу колонии.',
      fate: 'Пропал вместе с колонией. Судьба неизвестна.'
    },
    'thomas-harriot': {
      name: 'Томас Харриот', role: 'Учёный, математик, этнограф', years: '1560 — 1621',
      bio: 'Выучил язык альгонкинов с помощью Мантео и Ванчезе. Опубликовал «Краткий и правдивый рассказ о новооткрытой земле Виргиния» (1588), где описал природу, жителей и их обычаи.',
      fate: 'Не участвовал в колонии 1587 года. Его книга стала главным источником сведений о жизни первой колонии.'
    },
    'ralph-lane': {
      name: 'Ральф Лейн', role: 'Губернатор первой колонии (1585–1586)', years: 'ок. 1530 — 1603',
      bio: 'Военный руководитель, построивший форт на острове Роанок. Вёл конфликты с местными племенами, организовывал набеги на деревни.',
      fate: 'В июне 1586 года вывез колонию в Англию вместе с Фрэнсисом Дрейком.'
    },
    'simon-fernandes': {
      name: 'Саймон Фернандес', role: 'Лоцман и командир корабля 1587 года', years: 'ок. 1520 — ок. 1590',
      bio: 'Опытный лоцман, хорошо знавший побережье. Именно он настоял, чтобы колонисты остались на острове Роанок, а не отправились к Чесапику.',
      fate: 'Поспешно покинул колонию в августе 1587 года, несмотря на просьбы колонистов.'
    },
    'richard-grenville': {
      name: 'Ричард Гренвилл', role: 'Командир флота 1585 года', years: 'ок. 1542 — 1591',
      bio: 'Руководил экспедицией 1585 года и привёз первую колонию. Позже в 1586 году оставил на острове Роанок небольшой отряд.',
      fate: 'Отряд из 15 человек, оставленный Гренвиллом в 1586 году, бесследно исчез до прихода Уайта.'
    },
    'walter-raleigh': {
      name: 'Уолтер Рэли', role: 'Фаворит королевы, владелец патента', years: 'ок. 1554 — 1618',
      bio: 'Получил патент от Елизаветы I 25 марта 1584 года. Финансировал экспедиции, но сам не отправился в Америку.',
      fate: 'Не смог организовать поиски колонистов в 1590-е годы. Позднее был казнён в Лондоне (1618).'
    },
    'manteo': {
      name: 'Мантео', role: 'Кроатоанец, союзник англичан', years: 'ок. 1560 — 1587',
      bio: 'Привезён в Англию в 1584 году, где выучил английский. Помогал колонистам как переводчик и проводник. Крещён 13 августа 1587 года и назван «Лордом Роанока».',
      fate: 'Остался с колонией после отъезда Уайта. Его роль в судьбе колонистов обсуждается учёными.'
    },
    'wanchese': {
      name: 'Ванчезе', role: 'Секотанец, вернувшийся из Англии', years: '? — ок. 1586',
      bio: 'Привезён в Англию вместе с Мантео в 1584 году. Помогал Томасу Харриоту изучать язык, но со временем выступил против англичан.',
      fate: 'Конфликт с англичанами обострился. Судьба после 1586 года точно не известна.'
    },
    'pemisapan': {
      name: 'Вождь Пемисапан (Уингина)', role: 'Вождь секотанов', years: '? — 1586',
      bio: 'Прежде дружелюбный к англичанам, после смерти брата Гранганимео стал подозрителен к колонии. Сменил имя на «Пемисапан» («тот, кто наблюдает»).',
      fate: 'Погиб в 1586 году в ходе конфликта с англичанами.'
    },
    'powhatan': {
      name: 'Поухатан', role: 'Верховный вождь союза племён Чесапика', years: 'ок. 1547 — 1618',
      bio: 'Глава обширного союза племён в районе залива Чесапик. Колонисты Джеймстауна (с 1607 года) собирали от его людей сведения о судьбе роанокцев.',
      fate: 'В разное время его люди передавали англичанам противоречивые рассказы. Ни одна версия не подтверждена документально.'
    }
  };

  var pFilters = $$('.filter-btn[data-cat]');
  var pCards = $$('.person[data-id]');
  if (pFilters.length && pCards.length) {
    pFilters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-cat');
        pFilters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        pCards.forEach(function (card) {
          var show = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  var pDialog = $('#person-dialog');
  var pBody = $('#person-body');
  if (pDialog && pBody && pCards.length) {
    var openDialog = function () {
      if (typeof pDialog.showModal === 'function') pDialog.showModal();
      else pDialog.setAttribute('open', '');
    };
    pCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var p = PEOPLE[card.getAttribute('data-id')];
        if (!p) return;
        pBody.innerHTML =
          '<span class="tag">' + p.years + '</span>' +
          '<h2>' + p.name + '</h2>' +
          '<p class="role">' + p.role + '</p>' +
          '<p>' + p.bio + '</p>' +
          '<dl><dt>Судьба</dt><dd>' + p.fate + '</dd></dl>';
        openDialog();
      });
    });
    var closeBtn = $('#person-close');
    if (closeBtn) closeBtn.addEventListener('click', function () { pDialog.close(); });
    pDialog.addEventListener('click', function (e) {
      if (e.target === pDialog) pDialog.close();
    });
  }

  /* ---------- Викторина ---------- */
  var QUIZ = [
    {
      q: 'В каком году королева Елизавета I выдала Уолтеру Рэли патент на колонизацию?',
      options: ['1575', '1584', '1590', '1607'],
      answer: 1,
      explain: 'Патент выдан 25 марта 1584 года. Он требовал основать колонию до 1591 года.'
    },
    {
      q: 'Кто возглавил колонию, высадившуюся на острове Роанок в июле 1587 года?',
      options: ['Ральф Лейн', 'Джон Уайт', 'Уолтер Рэли', 'Ричард Гренвилл'],
      answer: 1,
      explain: 'Джон Уайт — художник и картограф, назначенный губернатором. Лейн руководил первой колонией в 1585–1586 годах.'
    },
    {
      q: 'Какое слово нашёл Джон Уайт, вернувшись в 1590 году?',
      options: ['CHESAPEAKE', 'RALEIGH', 'CROATOAN', 'ROANOKE'],
      answer: 2,
      explain: 'Слово CROATOAN было вырезано на столбе палисада. Так называлась земля (сегодня остров Хаттерас) и дружественное племя.'
    },
    {
      q: 'Что по договорённости должен был означать крест над названием?',
      options: [
        'Что колонисты нашли золото',
        'Что колонисты приняли христианство',
        'Что колонисты уходят в беде и спешке',
        'Что колонисты плывут в Англию'
      ],
      answer: 2,
      explain: 'Крест (мальтийский) должен был сигнализировать о бедствии. Уайт не увидел креста, и это указывало на спокойный уход.'
    },
    {
      q: 'Как звали первого англичанина, родившегося в Америке 18 августа 1587 года?',
      options: ['Элинор Уайт', 'Вирджиния Дэр', 'Анна Харриот', 'Мария Фернандес'],
      answer: 1,
      explain: 'Вирджиния Дэр — дочь Элинор и Ананиаса Дэр, внучка Джона Уайта. Её судьба неизвестна.'
    },
    {
      q: 'Кто из этих людей был союзником колонистов и проводником из племени кроатоан?',
      options: ['Ванчезе', 'Пемисапан', 'Поухатан', 'Мантео'],
      answer: 3,
      explain: 'Мантео был крещён 13 августа 1587 года и назван «Лордом Роанока». Его предки жили на Кроатоане.'
    },
    {
      q: 'Сколько примерно колонистов исчезло после 1587 года?',
      options: ['около 15', 'около 50', 'около 115', 'около 500'],
      answer: 2,
      explain: 'По разным источникам, в колонии было от 115 до 118 человек, в том числе 17 женщин и 9 детей.'
    },
    {
      q: 'Какой учёный из экспедиции описал природу, язык и жизнь местных жителей в книге 1588 года?',
      options: ['Ричард Хаклюйт', 'Томас Харриот', 'Джордж Бэнкрофт', 'Уильям Стречи'],
      answer: 1,
      explain: '«Краткий и правдивый рассказ о новооткрытой земле Виргиния» Харриота (1588) — один из главных источников о первой колонии.'
    }
  ];

  var quizStage = $('#quiz-stage');
  if (quizStage) {
    var qIndex = 0;
    var qScore = 0;
    var bar = $('#quiz-bar');
    var counter = $('#quiz-counter');

    var setProgress = function (done) {
      var pct = Math.round((done / QUIZ.length) * 100);
      if (bar) bar.style.width = pct + '%';
      if (counter) counter.textContent = 'Вопрос ' + Math.min(done + 1, QUIZ.length) + ' из ' + QUIZ.length;
    };

    var renderQuestion = function () {
      var item = QUIZ[qIndex];
      setProgress(qIndex);
      var html = '<div class="quiz-card"><h2 class="quiz-q">' + item.q + '</h2><div class="options" id="quiz-options">';
      item.options.forEach(function (opt, i) {
        html += '<button type="button" class="option" data-i="' + i + '">' + opt + '</button>';
      });
      html += '</div><div class="feedback" id="quiz-feedback" role="status" aria-live="polite"></div>' +
              '<div class="quiz-actions"><span></span><button type="button" class="btn btn-primary" id="quiz-next" disabled>' +
              (qIndex === QUIZ.length - 1 ? 'Посмотреть результат' : 'Дальше') + '</button></div></div>';
      quizStage.innerHTML = html;

      var buttons = $$('.option', quizStage);
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.disabled) return;
          var picked = parseInt(btn.getAttribute('data-i'), 10);
          buttons.forEach(function (b) { b.disabled = true; });
          var fb = $('#quiz-feedback');
          if (picked === item.answer) {
            btn.classList.add('correct');
            qScore++;
            fb.innerHTML = '<strong>Верно.</strong> ' + item.explain;
          } else {
            btn.classList.add('wrong');
            buttons[item.answer].classList.add('correct');
            fb.innerHTML = '<strong>Не совсем.</strong> Правильный ответ: «' + item.options[item.answer] + '». ' + item.explain;
          }
          fb.classList.add('show');
          $('#quiz-next').disabled = false;
          $('#quiz-next').focus();
        });
      });

      $('#quiz-next').addEventListener('click', function () {
        qIndex++;
        if (qIndex < QUIZ.length) renderQuestion();
        else renderResult();
      });
    };

    var renderResult = function () {
      setProgress(QUIZ.length);
      var msg;
      if (qScore >= 7) msg = 'Отлично! Вы хорошо знаете факты о колонии Роанок. Попробуйте теории и находки, чтобы разобраться в спорных местах.';
      else if (qScore >= 4) msg = 'Неплохо. Загляните в раздел «История колонии» и «Хронологию», чтобы закрыть пробелы.';
      else msg = 'Для начала лучше прочитать раздел «История колонии». Затем вернитесь к викторине.';
      quizStage.innerHTML =
        '<div class="quiz-card result">' +
        '<p class="eyebrow">Ваш результат</p>' +
        '<div class="result-score">' + qScore + ' / ' + QUIZ.length + '</div>' +
        '<p class="lead" style="margin:0 auto 24px">' + msg + '</p>' +
        '<div class="hero-actions" style="justify-content:center">' +
        '<button type="button" class="btn btn-primary" id="quiz-restart">Пройти ещё раз</button>' +
        '<a class="btn btn-ghost" href="history.html">Читать историю</a>' +
        '</div></div>';
      $('#quiz-restart').addEventListener('click', function () {
        qIndex = 0;
        qScore = 0;
        renderQuestion();
      });
    };

    renderQuestion();
  }

  /* ---------- Опрос о версиях (сохраняется в браузере) ---------- */
  var pollList = $('#poll-list');
  if (pollList) {
    var POLL = [
      { id: 'assim', label: 'Растворились среди кроатоанцев на Хаттерасе' },
      { id: 'inland', label: 'Ушли вглубь материка (залив Албемарл, река Чоуан)' },
      { id: 'attack', label: 'Погибли в результате нападения' },
      { id: 'famine', label: 'Погибли от голода, болезней и засухи' },
      { id: 'unknown', label: 'Ответа пока нет, и я не готов выбрать' }
    ];
    var KEY_VOTES = 'croatoan-poll-votes';
    var KEY_ME = 'croatoan-poll-me';
    var readVotes = function () {
      try { return JSON.parse(window.localStorage.getItem(KEY_VOTES)) || {}; } catch (e) { return {}; }
    };
    var writeVotes = function (v) {
      try { window.localStorage.setItem(KEY_VOTES, JSON.stringify(v)); } catch (e) { /* хранилище недоступно */ }
    };
    var readMe = function () {
      try { return window.localStorage.getItem(KEY_ME); } catch (e) { return null; }
    };
    var writeMe = function (id) {
      try { window.localStorage.setItem(KEY_ME, id); } catch (e) { /* хранилище недоступно */ }
    };
    var pollNote = $('#poll-note');

    var renderPoll = function () {
      var votes = readVotes();
      var me = readMe();
      var total = 0;
      POLL.forEach(function (o) { total += votes[o.id] || 0; });
      var html = '';
      POLL.forEach(function (o) {
        var c = votes[o.id] || 0;
        var pct = total ? Math.round((c / total) * 100) : 0;
        html += '<div class="poll-row">' +
          '<div class="poll-head"><span>' + o.label + '</span>' +
          (me ? '' : '<button type="button" class="poll-vote" data-id="' + o.id + '">Голосовать</button>') +
          '</div>' +
          '<div class="poll-bar"><i style="width:' + pct + '%"></i></div>' +
          '<div class="poll-count">' + pct + '% · ' + c + ' гол.' + (me === o.id ? ' · ваш выбор' : '') + '</div>' +
          '</div>';
      });
      pollList.innerHTML = html;
      if (pollNote) {
        pollNote.textContent = total
          ? 'Всего голосов в этом браузере: ' + total + '. Это не научный опрос, а способ сравнить взгляды.'
          : 'Пока никто не проголосовал. Выберите версию, которая кажется вам наиболее убедительной.';
      }
      $$('.poll-vote', pollList).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var v = readVotes();
          v[id] = (v[id] || 0) + 1;
          writeVotes(v);
          writeMe(id);
          renderPoll();
        });
      });
    };
    renderPoll();
  }

  /* ---------- Интерактивная карта ---------- */
  var PLACES = {
    'roanoke': {
      title: 'Остров Роанок', tag: 'Место колонии',
      text: 'Здесь Ральф Лейн построил форт (1585–1586), а Джон Уайт высадился в июле 1587 года. В 1590 году он нашёл поселение пустым, со словом CROATOAN на столбе и буквами CRO на дереве.'
    },
    'croatoan': {
      title: 'Кроатоан (Хаттерас)', tag: 'Главная версия',
      text: 'Остров примерно в 50 милях к югу от Роанока. Здесь жило дружественное племя Мантео. Слово CROATOAN указывает именно сюда. По заявлению археологов 2025 года, здесь найдены следы кузнечного железа, но эти данные ещё не опубликованы в рецензируемом журнале.'
    },
    'albemarle': {
      title: 'Залив Албемарл и река Чоуан', tag: 'Версия переселения вглубь',
      text: 'На карте Уайта «La Virginea Pars» под бумажной заплаткой обнаружен символ форта (открыт в 2012 году в Британском музее). Здесь же найдена английская керамика XVI–XVII веков (Бертийский округ, 2015–2019). Прямой связи с колонистами пока нет.'
    },
    'chesapeake': {
      title: 'Залив Чесапик', tag: 'Первоначальный план',
      text: 'Именно сюда Уолтер Рэли хотел отправить колонистов 1587 года, чтобы основать «Cittie of Raleigh». Фернандес отказался плыть дальше Роанока. Здесь же в 1585–1586 годах зимовал Амадас.'
    },
    'jamestown': {
      title: 'Джеймстаун (1607)', tag: 'Источник слухов',
      text: 'Первая постоянная английская колония в Виргинии. Её жители собирали рассказы о судьбе роанокцев. Сведения противоречивы: говорили о гибели, о жизни среди индейцев и о «белых» людях в деревнях.'
    },
    'spain': {
      title: 'Испанская Флорида', tag: 'Угроза',
      text: 'Испанцы считали побережье своей зоной влияния. Версия о нападении испанцев обсуждалась, но прямых доказательств этого нет.'
    }
  };
  var mapMarkers = $$('.map-marker[data-id]');
  var mapPanel = $('#map-panel');
  if (mapMarkers.length && mapPanel) {
    var showPlace = function (id) {
      var p = PLACES[id];
      if (!p) return;
      mapMarkers.forEach(function (m) {
        var on = m.getAttribute('data-id') === id;
        m.classList.toggle('active', on);
        m.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      mapPanel.innerHTML =
        '<span class="tag">' + p.tag + '</span>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.text + '</p>';
    };
    mapMarkers.forEach(function (m) {
      m.addEventListener('click', function () { showPlace(m.getAttribute('data-id')); });
      m.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          showPlace(m.getAttribute('data-id'));
        }
      });
    });
    showPlace('roanoke');
  }
})();
