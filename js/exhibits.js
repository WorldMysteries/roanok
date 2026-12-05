/**
 * Музей Роанок · «CROATOAN»
 * Интерактивные экспонаты залов I–V (чистый клиентский JavaScript)
 */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateSwap(el) {
    if (!el || prefersReducedMotion || typeof window.gsap === 'undefined') return;
    window.gsap.fromTo(el, { opacity: 0.25, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
  }

  /* ========================================================================
     Зал I (index.html): Интерактивная карта Внешних отмелей
     ======================================================================== */
  function initOuterBanksMap() {
    var pins = document.querySelectorAll('[data-map-id]');
    var panel = document.getElementById('map-detail-panel');
    if (!pins.length || !panel) return;

    var locations = {
      roanoke: {
        kicker: 'Точка 01 · Форт-Рали',
        title: 'Остров Роанок (поселение 1587 г.)',
        desc: 'Исходный пункт экспедиции Джона Уайта. Именно здесь в 1587 году родилась Вирджиния Дэйр, а в августе 1590 года был обнаружен пустой палисад с вырезанным словом «CROATOAN».',
        status: 'Форт-Рали (NPS)',
        finds: 'Металлургия, сурьма, угли',
        href: 'palisade.html',
        hall: 'Зал III',
        linkTitle: 'Загадка «CROATOAN»',
        cta: 'Перейти к экспертизе палисада →'
      },
      sitex: {
        kicker: 'Точка 02 · Округ Берти (80 км на запад)',
        title: 'Site X — Слияние рек Чоуан и Роанок',
        desc: 'Участок на материке, указанный под бумажной заплаткой на карте Джона Уайта 1585 года. В 2012–2024 годах здесь найдены десятки фрагментов английской керамики Border Ware XVI века.',
        status: 'First Colony Foundation',
        finds: 'Border Ware, кованые гвозди',
        href: 'archaeology.html',
        hall: 'Зал IV',
        linkTitle: 'Археология XXI века',
        cta: 'Изучить находки Site X →'
      },
      croatoan: {
        kicker: 'Точка 03 · 80 км к югу от Роанока',
        title: 'Остров Кроатоан (современный Хаттерас)',
        desc: 'Родина переводчика Мантео и дружественного племени кроатоан. Поисковые раскопки XXI века выявили здесь елизаветинский латунный перстень с гербом льва, эфес рапиры и свинцовые пули.',
        status: 'Раскопки Хортона (2015–2018)',
        finds: 'Перстень-печатка, эфес шпаги',
        href: 'theories.html',
        hall: 'Зал V',
        linkTitle: 'Гипотезы и следствие',
        cta: 'Оценить версию ассимиляции →'
      }
    };

    function selectLocation(id) {
      var data = locations[id];
      if (!data) return;

      pins.forEach(function (pin) {
        pin.classList.toggle('is-selected', pin.getAttribute('data-map-id') === id);
      });

      document.getElementById('map-detail-kicker').textContent = data.kicker;
      document.getElementById('map-detail-title').textContent = data.title;
      document.getElementById('map-detail-desc').textContent = data.desc;
      document.getElementById('map-detail-status').textContent = data.status;
      document.getElementById('map-detail-finds').textContent = data.finds;

      var link = document.getElementById('map-detail-link');
      if (link) {
        link.setAttribute('href', data.href);
        link.setAttribute('data-hall', data.hall);
        link.setAttribute('data-title', data.linkTitle);
        link.textContent = data.cta;
      }

      animateSwap(panel);
    }

    pins.forEach(function (pin) {
      pin.addEventListener('click', function () {
        selectLocation(pin.getAttribute('data-map-id'));
      });
      pin.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectLocation(pin.getAttribute('data-map-id'));
        }
      });
    });
  }

  /* ========================================================================
     Зал II (chronicle.html): Фильтр ленты времени и читальный зал
     ======================================================================== */
  function initChronicle() {
    var filterBtns = document.querySelectorAll('[data-chronicle-filter]');
    var items = document.querySelectorAll('#chronicle-timeline .timeline-item');

    if (filterBtns.length && items.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var era = btn.getAttribute('data-chronicle-filter');
          filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');

          items.forEach(function (item) {
            var show = era === 'all' || item.getAttribute('data-era') === era;
            item.style.display = show ? '' : 'none';
            if (show) animateSwap(item);
          });
        });
      });
    }

    var logBtns = document.querySelectorAll('[data-log-id]');
    var reader = document.getElementById('ship-log-reader');
    if (logBtns.length && reader) {
      var logs = {
        smoke: {
          date: '17 августа 1590 г.',
          source: 'Отчёт Уайта · Хаклюйт, т. III',
          quote: '«Мы увидели большой столб дыма, поднимавшийся на острове Роанок возле того места, где я оставил наших людей в 1587 году. Это наполнило нас немалой надеждой застать их в добром здравии...»',
          note: 'Примечание куратора: Уайт и моряки всю ночь гребли к берегу, трубя в горн и распевая английские песни, но к утру оказалось, что дым шёл от лесного пожара, а не от костров поселения.'
        },
        palisade: {
          date: '18 августа 1590 г.',
          source: 'Отчёт Уайта · Укрепление форта',
          quote: '«Войдя внутрь частокола из высоких деревьев, мы увидели на одном из главных столбов у входа вырезанные заглавными римскими буквами знаки C-R-O-A-T-O-A-N, без какого-либо креста или знака беды...»',
          note: 'Примечание куратора: за день до этого, 17 августа, на другом дереве ближе к берегу Уайт заметил незаконченную вырезку «CRO». Это указывало на то, что колонисты спешили к лодкам, но действовали без паники.'
        },
        chests: {
          date: '18 августа 1590 г.',
          source: 'Отчёт Уайта · Тайник у оврага',
          quote: '«Мы нашли выкопанными пять моих сундуков, три из которых оказались моими собственными; вокруг лежали разорванные книги, рамки моих карт и рисунков, сгнивших от дождей, а также ржавые доспехи...»',
          note: 'Примечание куратора: колонисты сами зарыли сундуки перед уходом. Вероятно, спустя месяцы после эвакуации их вскрыли случайные охотники или мародёры, забравшие только металлические изделия.'
        }
      };

      logBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-log-id');
          var entry = logs[id];
          if (!entry) return;

          logBtns.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');

          document.getElementById('log-date').textContent = entry.date;
          document.getElementById('log-source').textContent = entry.source;
          document.getElementById('log-quote').textContent = entry.quote;
          document.getElementById('log-note').textContent = entry.note;
          animateSwap(reader);
        });
      });
    }
  }

  /* ========================================================================
     Зал III (palisade.html): Интерактивная лаборатория палисада
     ======================================================================== */
  function initPalisadeLab() {
    var modeBtns = document.querySelectorAll('[data-palisade-mode]');
    var canvas = document.getElementById('palisade-canvas');
    if (!modeBtns.length || !canvas) return;

    var wordEl = document.getElementById('carved-word-display');
    var crossEl = document.getElementById('carved-cross-slot');
    var titleEl = document.getElementById('palisade-analysis-title');
    var textEl = document.getElementById('palisade-analysis-text');

    var modes = {
      raking: {
        word: 'CROATOAN',
        cross: 'Знак мальтийского креста: не обнаружен',
        title: 'Главный столб у входа в форт (высота около 1,5 м от земли)',
        text: 'Слово вырезано крупными латинскими литерами («fair Roman letters») без спешки, на очищенной от коры древесине. К моменту возвращения Уайта палисад был возведён уже после его отплытия в 1587 году, что доказывает: колонисты некоторое время продолжали укреплять поселение.'
      },
      reconstruction: {
        word: 'C R O',
        cross: 'Прибрежное дерево: надпись оборвана на третьей букве',
        title: 'Первая находка на песчаном берегу (утро 18 августа 1590 г.)',
        text: 'Три буквы «CRO» были вырезаны на стволе дерева у самой кромки воды в пяти футах над землёй. Вероятно, их вырезали при погрузке на лодки в последнюю очередь, чтобы направить спасателей к более полной надписи у входа в палисад.'
      },
      distress: {
        word: '+ CROATOAN',
        cross: 'Гипотетический сценарий тревоги: крест должен был быть вырезан НАД словом',
        title: 'Почему отсутствие креста изменило ход следствия',
        text: 'По уговору 1587 года мальтийский крест поверх названия означал нападение врагов или вынужденное бегство. Уайт не увидел креста ни над «CRO», ни над «CROATOAN» — и пришёл к твёрдому выводу, что его дочь Элеонора и внучка Вирджиния ушли по доброй воле и живы.'
      }
    };

    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-palisade-mode');
        var data = modes[mode];
        if (!data) return;

        modeBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        canvas.setAttribute('data-mode', mode);

        wordEl.textContent = data.word;
        crossEl.innerHTML = '<span>' + data.cross + '</span>';
        titleEl.textContent = data.title;
        textEl.textContent = data.text;

        animateSwap(wordEl);
        animateSwap(document.getElementById('palisade-analysis-box'));
      });
    });
  }

  /* ========================================================================
     Зал IV (archaeology.html): ИК-слайдер карты, фильтр находок и паспорт
     ======================================================================== */
  function initArchaeology() {
    var range = document.getElementById('infrared-range');
    var topLayer = document.getElementById('infrared-top-layer');
    var divider = document.getElementById('infrared-divider');

    if (range && topLayer && divider) {
      range.addEventListener('input', function () {
        var val = parseInt(range.value, 10);
        topLayer.style.clipPath = 'inset(0 ' + (100 - val) + '% 0 0)';
        divider.style.left = val + '%';
      });
    }

    var filterBtns = document.querySelectorAll('[data-artifact-filter]');
    var cards = document.querySelectorAll('#artifacts-grid .exhibit-card');
    if (filterBtns.length && cards.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var site = btn.getAttribute('data-artifact-filter');
          filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');

          cards.forEach(function (card) {
            var show = site === 'all' || card.getAttribute('data-site') === site;
            card.style.display = show ? '' : 'none';
            if (show) animateSwap(card);
          });
        });
      });
    }

    var inspectBtns = document.querySelectorAll('[data-inspect-artifact]');
    var modal = document.getElementById('artifact-modal');
    if (inspectBtns.length && modal) {
      var artifacts = {
        ring: {
          acc: 'ACC. 1998-HAT · Коллекция Хаттерас',
          title: 'Латунный перстень-печатка с гербом льва',
          desc: 'Обнаружен археологом Дэвидом Фелпсом в культурном слое поселения племени кроатоан. На щитке выгравирован восстающий лев — семейная эмблема, вероятнее всего принадлежавшая джентльмену или офицеру из рода Кендалл, входившему в состав экспедиций 1585 или 1587 гг.',
          place: 'Бакстон, остров Хаттерас',
          date: 'Около 1580–1590 гг.',
          material: 'Литая латунь, гравировка',
          significance: 'Прямое присутствие элитного английского предмета на острове Кроатоан.'
        },
        borderware: {
          acc: 'ACC. 2015-BTX · First Colony Foundation',
          title: 'Английская керамика Border Ware (типы Surrey-Hampshire)',
          desc: 'Массивное скопление обломков кувшинов, мисок и аптекарских сосудов с характерной зелёной и жёлтой свинцовой глазурью. Данный тип посуды широко использовался в Лондоне в 1580-х годах и перестал поставляться после основания Джеймстауна.',
          place: 'Site X, округ Берти (Северная Каролина)',
          date: '1585–1600 гг.',
          material: 'Белоглиняная керамика, свинцовая глазурь',
          significance: 'Доказывает долгосрочное проживание группы англичан на материке в районе скрытого форта.'
        },
        rapier: {
          acc: 'ACC. 2016-HAT · Проект Хаттерас',
          title: 'Эфес елизаветинской рапиры и кремнёвый замок',
          desc: 'Железная гарда шпаги с остатками позолоты, обнаруженная в одном слое с индейской керамикой и костями оленей. Там же найдены свинцовые мушкетные пули и фрагмент сланцевой доски с нацарапанными буквами.',
          place: 'Остров Хаттерас, Северная Каролина',
          date: 'Конец XVI века',
          material: 'Кованое железо, свинец, сланец',
          significance: 'Указывает на совместный быт англичан и кроатоан и передачу оружейных навыков.'
        },
        crucibles: {
          acc: 'ACC. 1994-ROA · Форт-Рали',
          title: 'Пробирные тигли и лаборатория Томаса Хэрриота',
          desc: 'При раскопках на острове Роанок Айвор Ноэль-Хьюм вскрыл мастерскую 1585–1586 гг., где еврейский металлург Иоахим Ганц и учёный Томас Хэрриот проверяли образцы американских руд на наличие серебра и меди.',
          place: 'Национальный исторический памятник Форт-Рали',
          date: '1585–1586 гг.',
          material: 'Огнеупорная глина, шлак сурьмы и меди',
          significance: 'Позволило точно привязать расположение лагеря 1585–1587 гг. к современному ландшафту.'
        },
        nails: {
          acc: 'ACC. 2023-BTX · Новые раскопки Берти',
          title: 'Кованые гвозди, заклёпки и обрезки меди',
          desc: 'Серия находок из верхних слоёв Site X, опубликованная в отчётах 2022–2024 гг. Соотношение английских хозяйственных предметов к местной керамике говорит о небольшой общине из 4–8 колонистов, ассимилированных племенем.',
          place: 'Site X, западный берег залива Албемарл',
          date: '1587–1610 гг.',
          material: 'Кованое железо, листовая медь',
          significance: 'Подтверждает гипотезу о разделении 115 поселенцев на несколько малых групп.'
        },
        jetton: {
          acc: 'ACC. 1995-ROA · Форт-Рали',
          title: 'Медный счётный жетон (Jetton) из Нюрнберга',
          desc: 'Медный жетон с надписью мастера Ханса Шультеса II, использовавшийся как счётная фишка в бухгалтерии и карточных расчётах в елизаветинской Англии.',
          place: 'Форт-Рали, остров Роанок',
          date: 'Чеканка ок. 1580–1585 гг.',
          material: 'Штампованная медь',
          significance: 'Надёжный хронологический маркер присутствия экспедиций Рэли.'
        }
      };

      var closeArtifactBtns = modal.querySelectorAll('[data-close-artifact-modal]');
      function closeArtifactModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
      }

      inspectBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-inspect-artifact');
          var data = artifacts[key];
          if (!data) return;

          document.getElementById('artifact-modal-acc').textContent = data.acc;
          document.getElementById('artifact-modal-title').textContent = data.title;
          document.getElementById('artifact-modal-desc').textContent = data.desc;
          document.getElementById('artifact-modal-place').textContent = data.place;
          document.getElementById('artifact-modal-date').textContent = data.date;
          document.getElementById('artifact-modal-material').textContent = data.material;
          document.getElementById('artifact-modal-significance').textContent = data.significance;

          modal.classList.add('is-open');
          modal.setAttribute('aria-hidden', 'false');
          animateSwap(modal.querySelector('.museum-modal__dialog'));
        });
      });

      closeArtifactBtns.forEach(function (b) { b.addEventListener('click', closeArtifactModal); });
      modal.addEventListener('click', function (e) { if (e.target === modal) closeArtifactModal(); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeArtifactModal();
      });
    }
  }

  /* ========================================================================
     Зал V (theories.html): Сравнительный анализ гипотез и опрос посетителей
     ======================================================================== */
  function initTheories() {
    var tabBtns = document.querySelectorAll('[data-theory-id]');
    var card = document.getElementById('theory-detail-card');

    if (tabBtns.length && card) {
      var theories = {
        split: {
          code: 'Версия 01',
          status: 'Высокая археологическая поддержка',
          title: 'Разделение колонии: Хаттерас и Site X',
          summary: 'Поскольку 115 человек не могли прокормиться в одной точке во время засухи, колонисты могли разделиться: небольшая группа ушла к дружественному племени кроатоан на Хаттерас (оставив слово на палисаде), а основная часть поднялась по заливу Албемарл на запад — в округ Берти (Site X).',
          pros: [
            'Английская керамика конца XVI века найдена одновременно и на Хаттерасе, и на Site X.',
            'Скрытый символ форта на карте Уайта указывает прямо на район Site X.',
            'Отсутствие мальтийского креста подтверждает плановый мирный уход.'
          ],
          cons: [
            'Пока не найдены погребения европейцев XVI века ни на одном из участков.',
            'Деревянные постройки на Site X не полностью локализованы.'
          ]
        },
        croatoan: {
          code: 'Версия 02',
          status: 'Подтверждено этнографией',
          title: 'Переход на остров Кроатоан и ассимиляция',
          summary: 'Колонисты переправились к Мантео на остров Кроатоан (Хаттерас), как и было вырезано на столбе. Когда шторм 1590 года помешал Уайту доплыть до них, поселенцы постепенно вошли в состав прибрежных индейских общин. В 1701 году исследователь Джон Лоусон записал рассказы племени хаттерас о «сероглазых предках, умевших читать по книгам».',
          pros: [
            'Буквально соответствует единственной оставленной надписи «CROATOAN».',
            'На Хаттерасе найдены латунный перстень-печатка и эфес рапиры XVI века.',
            'Устная традиция племени хаттерас в начале XVIII века.'
          ],
          cons: [
            'Песчаный барьерный остров не смог бы прокормить все 115 человек в засуху.',
            'Не объясняет, почему Уайт упоминал план переезда «на 50 миль вглубь материка».'
          ]
        },
        drought: {
          code: 'Версия 03',
          status: 'Климатологический факт',
          title: 'Великая засуха 1587–1589 годов',
          summary: 'В 1998 году анализ годовых колец древних болотных кипарисов долины Роанок показал: 1587–1589 годы стали самой жестокой трёхлетней засухой в регионе за 800 лет. Недостаток урожая заставил колонистов и соседние племена пересмотреть выживание и разойтись по речным долинам.',
          pros: [
            'Подтверждено точными данными дендрохронологии (1587 год — аномально узкое кольцо).',
            'Объясняет острые конфликты за кукурузу и необходимость покинуть Роанок.'
          ],
          cons: [
            'Засуха — это причина ухода, но не ответ на вопрос, куда именно ушли люди.'
          ]
        },
        spanish: {
          code: 'Версия 04',
          status: 'Низкая вероятность',
          title: 'Попытка отплыть в Англию или рейд Испании',
          summary: 'У колонистов оставался малый пинасс. Некоторые историки предполагали, что часть людей рискнула выйти в Атлантику к Ньюфаундленду или погибла от рук испанского патруля из Сент-Огастина, искавшего английскую базу в 1588–1590 гг.',
          pros: [
            'Испания действительно посылала разведчика Висенте Гонсалеса искать англичан в 1588 г.',
            'Отсутствие останков на суше легко объяснить гибелью в океане.'
          ],
          cons: [
            'Испанцы не нашли поселение в 1588 году — их отчёты подтверждают, что они не знали точного места форта.',
            'На палисаде не вырезан мальтийский крест тревоги, а дома разобраны неспешно.'
          ]
        },
        powhatan: {
          code: 'Версия 05',
          status: 'Спорное свидетельство XVII в.',
          title: 'Столкновение на севере с конфедерацией Поухатана',
          summary: 'В 1609 году вождь Поухатан якобы признался капитану Джону Смиту в Джеймстауне, что он уничтожил поселенцев, живших среди чесапиков, хотя нескольким детям и женщинам удалось уцелеть и работать кузнецами при его дворе.',
          pros: [
            'Совпадает с первоначальной целью 1587 года — Чесапикским заливом.',
            'В Джеймстауне ходили упорные слухи о «одетых по-европейски» жителях на юге.'
          ],
          cons: [
            'Неясно, говорил ли Поухатан о колонии 1587 года или о пропавших людях из форта 1585 года.',
            'Не объясняет слово «CROATOAN» на острове Роанок.'
          ]
        }
      };

      tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-theory-id');
          var data = theories[id];
          if (!data) return;

          tabBtns.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');

          document.getElementById('theory-code').textContent = data.code;
          document.getElementById('theory-status').textContent = data.status;
          document.getElementById('theory-title').textContent = data.title;
          document.getElementById('theory-summary').textContent = data.summary;

          var prosUl = document.getElementById('theory-pros');
          var consUl = document.getElementById('theory-cons');
          prosUl.innerHTML = data.pros.map(function (p) { return '<li>' + p + '</li>'; }).join('');
          consUl.innerHTML = data.cons.map(function (c) { return '<li>' + c + '</li>'; }).join('');

          animateSwap(card);
        });
      });
    }

    // Client-side Visitor Verdict Poll (localStorage only, no server)
    var voteBtns = document.querySelectorAll('[data-vote-id]');
    var barsContainer = document.getElementById('poll-bars-container');
    var feedbackEl = document.getElementById('poll-feedback');

    if (voteBtns.length && barsContainer) {
      var STORAGE_KEY = 'roanoke_museum_poll_v1';
      var defaultVotes = { split: 48, croatoan: 31, drought: 14, spanish: 7 };
      var labels = {
        split: 'Разделение (Site X + Хаттерас)',
        croatoan: 'Полный уход на Кроатоан',
        drought: 'Гибель от засухи 1587–1589 гг.',
        spanish: 'Море или испанский рейд'
      };

      function loadVotes() {
        try {
          var raw = window.localStorage.getItem(STORAGE_KEY);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && typeof parsed.split === 'number') return parsed;
          }
        } catch (e) { /* ignore storage errors */ }
        return Object.assign({}, defaultVotes);
      }

      function renderPoll(votes) {
        var total = Object.keys(votes).reduce(function (sum, k) { return sum + votes[k]; }, 0) || 1;
        barsContainer.innerHTML = Object.keys(labels).map(function (key) {
          var pct = Math.round((votes[key] / total) * 100);
          return (
            '<div>' +
              '<div style="display:flex;justify-content:space-between;font-size:0.875rem;">' +
                '<span>' + labels[key] + '</span>' +
                '<span class="mono" style="color:var(--accent-brass);">' + pct + '%</span>' +
              '</div>' +
              '<div class="poll-bar-track"><div class="poll-bar-fill" style="width:' + pct + '%;"></div></div>' +
            '</div>'
          );
        }).join('');
      }

      var currentVotes = loadVotes();
      renderPoll(currentVotes);

      voteBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-vote-id');
          if (!currentVotes.hasOwnProperty(id)) return;
          currentVotes[id] += 1;
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentVotes));
          } catch (e) { /* ignore */ }
          renderPoll(currentVotes);
          if (feedbackEl) {
            feedbackEl.textContent = 'Ваш вердикт учтён в локальной книге мнений: «' + labels[id] + '».';
          }
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initOuterBanksMap();
    initChronicle();
    initPalisadeLab();
    initArchaeology();
    initTheories();
  });
})();
