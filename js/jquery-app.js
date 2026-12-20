/**
 * Класс TazaKilemApp на базе jQuery
 * Управляет мультиязычностью (KZ / RU), мобильным меню,
 * умным калькулятором ковров (500 тг/м²) и отправкой заказа в WhatsApp.
 */
class TazaKilemApp {
  constructor(config = {}) {
    this.pricePerSqm = config.pricePerSqm || 500;
    this.whatsappNumber = config.whatsappNumber || '77475743393';
    this.storageKey = 'taza_kilem_lang';
    this.currentLang = localStorage.getItem(this.storageKey) || 'ru';

    // Словарь переводов RU / KZ
    this.translations = {
      ru: {
        brand_sub: 'кілем жуу орталығы • Шиелі',
        nav_home: 'Главная',
        nav_calc: 'Калькулятор',
        nav_contacts: 'Контакты',

        hero_badge: 'Профессиональная химчистка ковров в Шиели',
        hero_title: 'Идеальная чистота и свежесть ваших ковров',
        hero_desc: 'Бережная двухэтапная стирка на профессиональном оборудовании, выведение сложных пятен, сушка в специальной камере и бесплатная доставка в защитной упаковке.',
        hero_btn_calc: 'Рассчитать стоимость',
        hero_btn_order: 'Заказать вывоз',
        hero_price_label: 'Единый тариф за чистку:',
        hero_price_note: 'Забор и доставка в упаковке — бесплатно',

        tech_title: 'Технологии нашей мойки',
        tech_subtitle: '5 этапов глубокой очистки для безупречного результата',
        tech_1_title: 'Удаление шерсти и пыли',
        tech_1_desc: 'Перед стиркой ковер проходит глубокое выбивание и вакуумную чистку от песка, пыли, волос и шерсти домашних животных.',
        tech_2_title: 'Двухэтапная мойка',
        tech_2_desc: 'Полноценная промывка ворса и основы ковра с обеих сторон роторными щетками с последующим тщательным полосканием.',
        tech_3_title: 'Удаление едких пятен',
        tech_3_desc: 'Локальная обработка сложных загрязнений (чай, кофе, жир, следы маркеров и запахи) безопасными пятновыводителями.',
        tech_4_title: 'Сушка в специальном помещении',
        tech_4_desc: 'После отжима в центрифуге ковры сушатся в закрытой сушильной камере с контролем температуры и вентиляции — без сырости и уличной пыли.',
        tech_5_title: 'Бесплатная доставка в упаковке',
        tech_5_desc: 'Каждый чистый ковер расчесывается, ароматизируется и герметично упаковывается в пленку, чтобы не запачкаться при транспортировке.',

        prod_title: 'Продукты, которые мы используем',
        prod_subtitle: 'Сертифицированная профессиональная химия Karpaks Professional — безопасна для детей и животных',
        prod_1_tag: 'Основная мойка',
        prod_1_desc: 'Концентрированный шампунь для ковров. Глубоко проникает в структуру ворса, расщепляет грязь и возвращает яркость краскам.',
        prod_2_tag: 'Против едких пятен',
        prod_2_desc: 'Специальное профессиональное средство для выведения стойких и въевшихся пятен без повреждения деликатных волокон.',
        prod_3_tag: 'Финишный парфюм',
        prod_3_desc: 'Ковровый парфюм премиум-класса, который наносится после стирки и сушки, оставляя благородный и стойкий аромат свежести.',
        prod_link: 'Подробнее о средстве →',

        calc_title: 'Калькулятор стоимости стирки',
        calc_subtitle: 'Введите длину и ширину ковра в метрах (тариф: 500 ₸ за 1 м²). После заполнения размеров автоматически появится строка для следующего ковра.',
        calc_carpet_label: 'Ковер №',
        calc_length: 'Длина (м)',
        calc_width: 'Ширина (м)',
        calc_total_count: 'Количество ковров:',
        calc_total_area: 'Общая площадь:',
        calc_total_price: 'Общая сумма:',
        calc_address_label: 'Адрес вывоза (улица, дом):',
        calc_address_placeholder: 'Например: ул. Абая, 15',
        calc_phone_label: 'Ваш номер телефона:',
        calc_phone_placeholder: '+7 (777) 000-00-00',
        calc_reset: 'Очистить всё',
        calc_send_wa: 'Отправить расчет в WhatsApp',
        calc_alert_empty: 'Пожалуйста, укажите длину и ширину хотя бы одного ковра.',
        calc_alert_contacts: 'Пожалуйста, укажите ваш адрес и номер телефона для вывоза ковров.',

        cont_title: 'Свяжитесь с нами',
        cont_subtitle: 'Бесплатный вывоз и доставка ковров по всему поселку Шиели',
        cont_quote: '«Чистота — это не просто услуга, это наше имя и репутация в каждом доме.»',
        cont_wa_note: 'Быстрый прием заявок на вывоз ковров и консультация',
        cont_wa_btn: 'Написать в WhatsApp',
        cont_copy_btn: 'Скопировать номер',
        cont_copied_btn: 'Номер скопирован!',
        cont_ig_note: 'Фото и видео процесса стирки, отзывы клиентов и акции',
        cont_ig_btn: 'Перейти в Instagram',
        cont_addr_label: 'Адрес и режим работы',
        cont_addr_city: 'Арай мк Дуйсенбаева 13',
        cont_schedule: 'Ежедневно: с 09:00 до 20:00 (без выходных)',
        cont_call_btn: 'Позвонить сейчас',

        footer_rights: 'Кілем жуу орталығы. Все права защищены.'
      },
      kz: {
        brand_sub: 'Кілем жуу орталығы • Шиелі',
        nav_home: 'Басты бет',
        nav_calc: 'Калькулятор',
        nav_contacts: 'Байланыс',

        hero_badge: 'Шиелідегі кәсіби кілем химиялық тазалау орталығы',
        hero_title: 'Кілемдеріңіздің мінсіз тазалығы мен балғындығы',
        hero_desc: 'Кәсіби жабдықта екі кезеңді жуу, кетуі қиын дақтарды тазалау, арнайы бөлмеде кептіру және шаң тимес үшін қаптамада тегін жеткізу.',
        hero_btn_calc: 'Бағасын есептеу',
        hero_btn_order: 'Тапсырыс беру',
        hero_price_label: 'Тазалаудың бірыңғай тарифі:',
        hero_price_note: 'Алып кету және жеткізу — тегін',

        tech_title: 'Жуу технологияларымыз',
        tech_subtitle: 'Мінсіз нәтижеге жету үшін 5 кезеңді терең тазалау',
        tech_1_title: 'Жүн мен шаңнан тазарту',
        tech_1_desc: 'Жуу алдында кілем құмнан, шаңнан, шаштан және үй жануарларының жүнінен арнайы аппаратпен терең қағылып тазартылады.',
        tech_2_title: 'Екі кезеңді жуу',
        tech_2_desc: 'Кілемнің түгі мен негізін екі жағынан роторлық щеткалармен толық жуу және мұқият шаю.',
        tech_3_title: 'Кетуі қиын дақтарды жою',
        tech_3_desc: 'Шай, кофе, май, маркер іздері мен жағымсыз иістерді қауіпсіз кәсіби дақ кетіргіштермен өңдеу.',
        tech_4_title: 'Арнайы бөлмеде кептіру',
        tech_4_desc: 'Центрифугада сығылған соң кілемдер температурасы мен желдетуі бақыланатын жабық кептіру камерасында кептіріледі.',
        tech_5_title: 'Қаптамада тегін жеткізу',
        tech_5_desc: 'Тазартылған әрбір кілем таралып, парфюм себіліп, тасымалдау кезінде кірлемеуі үшін арнайы пленкаға қапталады.',

        prod_title: 'Біз қолданатын өнімдер',
        prod_subtitle: 'Сертификатталған Karpaks Professional кәсіби химиясы — балалар мен жануарларға қауіпсіз',
        prod_1_tag: 'Негізгі жуу',
        prod_1_desc: 'Кілемдерге арналған концентрлі сусабын. Түктің тереңіне еніп, кірді ерітеді және кілемнің түсін жаңартады.',
        prod_2_tag: 'Қиын дақтарға қарсы',
        prod_2_desc: 'Нәзік талшықтарға зақым келтірмей, сіңіп қалған күрделі дақтарды кетіруге арналған кәсіби құрал.',
        prod_3_tag: 'Соңғы парфюм',
        prod_3_desc: 'Жуу мен кептіруден кейін себілетін, кілемге ұзақ уақытқа созылатын жағымды жұпар иіс беретін премиум парфюм.',
        prod_link: 'Өнім туралы толығырақ →',

        calc_title: 'Жуу құнын есептеу калькуляторы',
        calc_subtitle: 'Кілемнің ұзындығы мен енін метрмен енгізіңіз (тариф: 1 м² үшін 500 ₸). Өлшемді жазған соң келесі кілемге арналған жол автоматты түрде ашылады.',
        calc_carpet_label: 'Кілем №',
        calc_length: 'Ұзындығы (м)',
        calc_width: 'Ені (м)',
        calc_total_count: 'Кілемдер саны:',
        calc_total_area: 'Жалпы ауданы:',
        calc_total_price: 'Жалпы сомасы:',
        calc_address_label: 'Алып кету мекенжайы (көше, үй):',
        calc_address_placeholder: 'Мысалы: Абай көшесі, 15',
        calc_phone_label: 'Телефон нөміріңіз:',
        calc_phone_placeholder: '+7 (777) 000-00-00',
        calc_reset: 'Барлығын тазалау',
        calc_send_wa: 'Есепті WhatsApp-қа жіберу',
        calc_alert_empty: 'Кем дегенде бір кілемнің ұзындығы мен енін енгізіңіз.',
        calc_alert_contacts: 'Кілемдерді алып кету үшін мекенжайыңыз бен телефон нөміріңізді жазыңыз.',

        cont_title: 'Бізбен байланысыңыз',
        cont_subtitle: 'Шиелі кенті бойынша кілемдерді алып кету және жеткізу тегін',
        cont_quote: '«Тазалық — жай ғана қызмет емес, ол әр шаңырақтағы біздің атымыз бен абыройымыз.»',
        cont_wa_note: 'Кілем алып кетуге жылдам тапсырыс беру және кеңес алу',
        cont_wa_btn: 'WhatsApp-қа жазу',
        cont_copy_btn: 'Нөмірді көшіру',
        cont_copied_btn: 'Нөмір көшірілді!',
        cont_ig_note: 'Жуу барысының фото-видеолары, клиенттер пікірі және акциялар',
        cont_ig_btn: 'Instagram-ға өту',
        cont_addr_label: 'Мекенжай және жұмыс уақыты',
        cont_addr_city: 'Арай мк Дуйсенбаева 13',
        cont_schedule: 'Күн сайын: 09:00-ден 20:00-ге дейін (демалыссыз)',
        cont_call_btn: 'Қазір қоңырау шалу',

        footer_rights: 'Кілем жуу орталығы. Барлық құқықтар қорғалған.'
      }
    };

    this.init();
  }

  init() {
    this.bindLanguageEvents();
    this.bindMobileMenu();
    this.applyLanguage(this.currentLang);

    if ($('#carpetList').length) {
      this.initCalculator();
    }

    if ($('#copyPhoneBtn').length) {
      this.bindCopyPhone();
    }
  }

  bindLanguageEvents() {
    const self = this;
    $('.lang-btn').on('click', function () {
      const selectedLang = $(this).data('lang');
      self.applyLanguage(selectedLang);
    });
  }

  applyLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem(this.storageKey, lang);
    $('html').attr('lang', lang);

    $('.lang-btn').removeClass('active');
    $(`.lang-btn[data-lang="${lang}"]`).addClass('active');

    const dict = this.translations[lang];

    $('[data-i18n]').each(function () {
      const key = $(this).data('i18n');
      if (dict[key]) {
        $(this).text(dict[key]);
      }
    });

    $('[data-i18n-placeholder]').each(function () {
      const key = $(this).data('i18n-placeholder');
      if (dict[key]) {
        $(this).attr('placeholder', dict[key]);
      }
    });

    if ($('#carpetList').length) {
      this.updateCarpetRowLabels();
    }
  }

  bindMobileMenu() {
    $('#burgerBtn').on('click', function () {
      $('#mainNav').toggleClass('open');
    });
  }

  // ==================== МОДУЛЬ КАЛЬКУЛЯТОРА ====================
  initCalculator() {
    const self = this;

    this.addCarpetRow();

    $('#carpetList').on('input', '.carpet-length, .carpet-width', function () {
      self.recalculateAll();
    });

    $('#carpetList').on('click', '.remove-carpet-btn', function () {
      if ($('.carpet-row').length > 1) {
        $(this).closest('.carpet-row').remove();
        self.updateCarpetRowLabels();
        self.recalculateAll();
      }
    });

    $('#resetCalcBtn').on('click', function () {
      $('#carpetList').empty();
      $('#clientAddress').val('');
      $('#clientPhone').val('');
      self.addCarpetRow();
      self.recalculateAll();
    });

    $('#sendWhatsappBtn').on('click', function () {
      self.sendOrderToWhatsApp();
    });
  }

  addCarpetRow() {
    const index = $('.carpet-row').length + 1;
    const dict = this.translations[this.currentLang];

    const $row = $(`
      <div class="carpet-row">
        <div class="carpet-row__title">
          <span class="carpet-prefix">${dict.calc_carpet_label}</span><span class="carpet-index">${index}</span>
        </div>

        <div class="field-group">
          <label class="label-length">${dict.calc_length}</label>
          <input type="text" inputmode="decimal" class="carpet-length" placeholder="3.0">
        </div>

        <div class="field-group">
          <label class="label-width">${dict.calc_width}</label>
          <input type="text" inputmode="decimal" class="carpet-width" placeholder="2.0">
        </div>

        <div class="carpet-row__result">
          <span class="carpet-row__area"><span class="row-area-val">0.00</span> м²</span>
          <span class="carpet-row__sum"><span class="row-price-val">0</span> ₸</span>
        </div>

        <button type="button" class="remove-carpet-btn" title="Удалить" aria-label="Удалить">&times;</button>
      </div>
    `);

    $('#carpetList').append($row);
    this.updateCarpetRowLabels();
  }

  updateCarpetRowLabels() {
    const dict = this.translations[this.currentLang];
    const $rows = $('.carpet-row');

    $rows.each(function (idx) {
      $(this).find('.carpet-prefix').text(dict.calc_carpet_label);
      $(this).find('.carpet-index').text(idx + 1);
      $(this).find('.label-length').text(dict.calc_length);
      $(this).find('.label-width').text(dict.calc_width);
      $(this).find('.remove-carpet-btn').prop('disabled', $rows.length === 1);
    });
  }

  parseDimension(val) {
    if (!val) return 0;
    const normalized = String(val).replace(',', '.').trim();
    const num = parseFloat(normalized);
    return isNaN(num) || num < 0 ? 0 : num;
  }

  recalculateAll() {
    const self = this;
    let totalArea = 0;
    let totalPrice = 0;
    let validCarpetsCount = 0;

    $('.carpet-row').each(function () {
      const length = self.parseDimension($(this).find('.carpet-length').val());
      const width = self.parseDimension($(this).find('.carpet-width').val());
      const area = length * width;
      const sum = Math.round(area * self.pricePerSqm);

      $(this).find('.row-area-val').text(area.toFixed(2));
      $(this).find('.row-price-val').text(sum.toLocaleString('ru-RU'));

      if (area > 0) {
        totalArea += area;
        totalPrice += sum;
        validCarpetsCount++;
      }
    });

    const $lastRow = $('.carpet-row').last();
    const lastLength = this.parseDimension($lastRow.find('.carpet-length').val());
    const lastWidth = this.parseDimension($lastRow.find('.carpet-width').val());

    if (lastLength > 0 && lastWidth > 0) {
      this.addCarpetRow();
    }

    $('#totalCarpets').text(validCarpetsCount);
    $('#totalArea').text(totalArea.toFixed(2));
    $('#totalPrice').text(totalPrice.toLocaleString('ru-RU'));
  }

  sendOrderToWhatsApp() {
    const self = this;
    const dict = this.translations[this.currentLang];
    const lines = [];
    let totalArea = 0;
    let totalPrice = 0;
    let count = 0;

    $('.carpet-row').each(function () {
      const length = self.parseDimension($(this).find('.carpet-length').val());
      const width = self.parseDimension($(this).find('.carpet-width').val());

      if (length > 0 && width > 0) {
        count++;
        const area = length * width;
        const sum = Math.round(area * self.pricePerSqm);
        totalArea += area;
        totalPrice += sum;

        lines.push(`${count}) ${length}м × ${width}м = ${area.toFixed(2)} м² — ${sum.toLocaleString('ru-RU')} ₸`);
      }
    });

    if (count === 0) {
      alert(dict.calc_alert_empty);
      return;
    }

    const address = $('#clientAddress').val().trim();
    const phone = $('#clientPhone').val().trim();

    if (!address || !phone) {
      alert(dict.calc_alert_contacts);
      if (!address) {
        $('#clientAddress').focus();
      } else {
        $('#clientPhone').focus();
      }
      return;
    }

    const headerText = this.currentLang === 'kz'
      ? 'Сәлеметсіз бе! TAZA KILEM SHIELI кілем жууға тапсырыс бергім келеді:'
      : 'Здравствуйте! Хочу заказать чистку ковров в TAZA KILEM SHIELI:';

    const summaryText = this.currentLang === 'kz'
      ? `Жалпы ауданы: ${totalArea.toFixed(2)} м²\nЖалпы сомасы: ${totalPrice.toLocaleString('ru-RU')} ₸`
      : `Общая площадь: ${totalArea.toFixed(2)} м²\nОбщая сумма: ${totalPrice.toLocaleString('ru-RU')} ₸`;

    const clientText = this.currentLang === 'kz'
      ? `Мекенжайы: ${address}\nТелефон: ${phone}`
      : `Адрес: ${address}\nТелефон: ${phone}`;

    const fullMessage = `${headerText}\n\n${lines.join('\n')}\n\n${summaryText}\n\n${clientText}`;
    const url = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(fullMessage)}`;
    window.open(url, '_blank');
  }

  // ==================== МОДУЛЬ КОНТАКТОВ ====================
  bindCopyPhone() {
    const self = this;
    $('#copyPhoneBtn').on('click', function () {
      const $btn = $(this);
      const phone = $btn.data('phone');
      const dict = self.translations[self.currentLang];

      if (navigator.clipboard) {
        navigator.clipboard.writeText(phone).then(() => {
          $btn.text(dict.cont_copied_btn);
          setTimeout(() => {
            $btn.text(dict.cont_copy_btn);
          }, 2000);
        });
      }
    });
  }
}

$(function () {
  window.tazaKilemApp = new TazaKilemApp({
    pricePerSqm: 500,
    whatsappNumber: '77475743393' // Укажите ваш реальный номер без "+"
  });
});
