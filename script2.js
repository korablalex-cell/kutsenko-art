document.addEventListener('DOMContentLoaded', () => {
  // 1. ИНТЕРАКТИВНАЯ ПРИМЕРОЧНАЯ В БАГЕТЕ И ИНТЕРЬЕРЕ
  const workspace = document.getElementById('studioWorkspace');
  const artworkWrap = document.getElementById('artworkWrap');
  const previewImg = document.getElementById('previewImg');
  const photoUpload = document.getElementById('photoUpload');
  const resetPhotoBtn = document.getElementById('resetPhotoBtn');
  const roomCaption = document.getElementById('roomCaption');

  const frameModeHint = document.getElementById('frameModeHint');
  const roomModeControls = document.getElementById('roomModeControls');
  const modeBtns = document.querySelectorAll('[data-studio-mode]');
  const goToRoomBtn = document.getElementById('goToRoomBtn');
  const backToFrameBtn = document.getElementById('backToFrameBtn');
  const calcFromStudioBtn = document.getElementById('calcFromStudioBtn');

  let selectedSizeLabel = '30×40 см';

  // Загрузка пользовательского фото
  photoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { previewImg.src = ev.target.result; };
    reader.readAsDataURL(file);
  });

  // Возврат к стандартному примеру
  resetPhotoBtn.addEventListener('click', () => {
    previewImg.src = 'images/fin.jpg';
    photoUpload.value = '';
  });

  // Выбор багета
  document.querySelectorAll('.baguette-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.baguette-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const frame = btn.dataset.frame;
      artworkWrap.className = artworkWrap.className.replace(/frame--\w+/g, '').trim();
      artworkWrap.classList.add(`frame--${frame}`);
    });
  });

  // Переключение режима (1. Багет / 2. В интерьере)
  function setStudioMode(mode) {
    workspace.dataset.mode = mode;
    modeBtns.forEach(b => b.classList.toggle('active', b.dataset.studioMode === mode));
    if (mode === 'room') {
      frameModeHint.classList.add('hidden');
      roomModeControls.classList.remove('hidden');
      roomCaption.textContent = 'Примерка в интерьере • Выберите комнату и размер справа';
    } else {
      roomModeControls.classList.add('hidden');
      frameModeHint.classList.remove('hidden');
      roomCaption.textContent = 'Режим просмотра багета вблизи';
    }
  }

  modeBtns.forEach(btn => btn.addEventListener('click', () => setStudioMode(btn.dataset.studioMode)));
  goToRoomBtn.addEventListener('click', () => setStudioMode('room'));
  backToFrameBtn.addEventListener('click', () => setStudioMode('frame'));

  // Выбор одного из 3 интерьеров
  document.querySelectorAll('[data-room-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-room-select]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      workspace.dataset.room = btn.dataset.roomSelect;
    });
  });

  // Выбор масштаба картины на стене
  const sizeMap = { sm: '20×30 см', md: '30×40 см', lg: '40×50 см и более' };
  document.querySelectorAll('[data-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-size]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sz = btn.dataset.size;
      artworkWrap.className = artworkWrap.className.replace(/size--\w+/g, '').trim();
      artworkWrap.classList.add(`size--${sz}`);
      selectedSizeLabel = sizeMap[sz] || '30×40 см';
    });
  });

  // Кнопка "Рассчитать стоимость" из примерочной -> переход к форме заказа
  calcFromStudioBtn.addEventListener('click', () => {
    const orderSizeSelect = document.getElementById('orderSize');
    if (orderSizeSelect) orderSizeSelect.value = selectedSizeLabel;
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
  });
  // 2. ПЕРЕКЛЮЧЕНИЕ 6 ЭТАПОВ СОЗДАНИЯ КАРТИНЫ
  const stagesData = [
    { badge: 'Этап 01 • Построение', title: 'Подготовительный рисунок', desc: 'Точный перевод композиции и построение перспективы предметов на холсте.', img: 'images/0.jpg' },
    { badge: 'Этап 02 • Имприматура', title: 'Тонирование грунта', desc: 'Нанесение тёплого охристого подслоя для будущего внутреннего свечения красок.', img: 'images/1.jpg' },
    { badge: 'Этап 03 • Подмалёвок', title: 'Лепка объёмов и теней', desc: 'Прокладка основных световых масс и глубоких теней.', img: 'images/2.jpg' },
    { badge: 'Этап 04 • Полутона', title: 'Холодные оттенки и фактуры', desc: 'Проработка текстуры тканей, металла, стекла и мелких деталей.', img: 'images/3.jpg' },
    { badge: 'Этап 05 • Лессировки', title: 'Прозрачные слои и блики', desc: 'Многослойная лессировка фона и расставление живых световых акцентов.', img: 'images/4.jpg' },
    { badge: 'Этап 06 • Финал', title: 'Покрытие защитным лаком', desc: 'Объединение колорита и защита полотна даммарным лаком.', img: 'images/5.jpg' }
  ];

  document.querySelectorAll('.stage-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.stage);
      const item = stagesData[idx];
      if (!item) return;
      document.querySelectorAll('.stage-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('stageBadge').textContent = item.badge;
      document.getElementById('stageTitle').textContent = item.title;
      document.getElementById('stageDesc').textContent = item.desc;
      document.getElementById('stageImg').src = item.img;
    });
  });

  // 3. КАТАЛОГ РАБОТ И ФИЛЬТРАЦИЯ ВНИЗУ
  const works = [
    { title: 'Портрет питомца по фото', cat: 'pets', tag: 'Холст, масло', meta: '30×40 см • На заказ', img: 'images/fin.jpg' },
    { title: 'Светлый этюд в интерьер', cat: 'watercolor', tag: 'Акварель, хлопок', meta: '30×40 см • В наличии', img: 'images/fin.jpg' },
    { title: 'Натюрморт в стиле XVII века', cat: 'copies', tag: 'Многослойная лессировка', meta: '40×50 см • На заказ', img: 'images/fin.jpg' }
  ];

  const catalogGrid = document.getElementById('catalogGrid');
  function renderCatalog(filter = 'all') {
    const list = filter === 'all' ? works : works.filter(w => w.cat === filter);
    catalogGrid.innerHTML = list.map(w => `
      <article class="art-card">
        <img src="${w.img}" alt="${w.title}" />
        <div class="art-card__body">
          <span class="art-card__tag">${w.tag}</span>
          <h3 class="art-card__title">${w.title}</h3>
          <p class="art-card__meta">${w.meta}</p>
        </div>
      </article>
    `).join('');
  }
  renderCatalog();

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog(btn.dataset.filter);
    });
  });

  // 4. КНОПКИ ПЕРЕХОДОВ ИЗ 3-Х БЛОКОВ ТЕХНИК
  document.querySelectorAll('[data-filter-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.dataset.filterJump;
      const filterBtn = document.querySelector(`.filter-btn[data-filter="${targetFilter}"]`);
      if (filterBtn) filterBtn.click();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-order-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const select = document.getElementById('orderTechnique');
      if (select) select.value = btn.dataset.orderSelect;
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 5. ОТПРАВКА ФОРМЫ
  const orderForm = document.getElementById('orderForm');
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('formSuccess').classList.remove('hidden');
    orderForm.reset();
  });
});
