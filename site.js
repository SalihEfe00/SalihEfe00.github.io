(() => {
  'use strict';

  const STORAGE_KEY = 'sek-portfolio-lang';

  const TRANSLATIONS = {
    en: {
      pageTitle: 'Salih Efe Koyuncu — Portfolio',
      pageDescription: 'Personal portfolio of Salih Efe Koyuncu: final-year Business student at Istanbul University building working products and content by directing AI agents, with live event operations experience.',
      skipLink: 'Skip to content',
      navLabel: 'Primary navigation',
      navAuditTrace: 'AuditTrace',
      navPipeline: 'AI Pipeline',
      navExperience: 'Experience',
      navEducation: 'Education',
      navContact: 'Contact',
      langGroupLabel: 'Language',
      marqueeText: 'AUDIT · AI PIPELINES · 3D · LIVE EVENTS · ISTANBUL',

      heroMeta: 'Istanbul · Business Administration, Istanbul University',
      heroLead: 'Final-year Business student at Istanbul University. I build working products and content by directing AI agents, with field experience coordinating live-event teams.',

      roleLabel: 'My role',
      watchWithSound: 'Watch with sound',
      loopTag: 'Loop',

      atEyebrow: '01 · Featured Project',
      atMeta: 'v1.0 · MIT License · Offline Desktop Tool',
      atRepoLink: 'View source on GitHub',
      atSummary: 'An offline desktop audit tool that checks bank loan files and collateral documents—loan approval, disbursement instruction, mortgage, surety agreement, and signature circular—against 43 rules grounded in Turkish legislation covering surety terms, collateral timing, approval limits, and signature authority.',
      atBullet1: 'Every finding cites its underlying rule, quotes the exact line from the source document, and offers a concrete recommendation.',
      atBullet2: 'When information is missing, it does not guess; it asks the auditor and re-runs the check once answered.',
      atBullet3: 'Reads scanned files with OCR, searches a local library of 836 legislative texts, and exports a Word working paper.',
      atBullet4: 'Verified with over 1,600 automated tests on synthetic cases only; no real bank data was used.',
      atRole: 'I defined the scope, rules, and test plan; I had the code written by directing an AI coding assistant (Claude Code).',

      atVideoAria: 'Play AuditTrace walkthrough video with sound',
      atVideoTitle: 'AuditTrace v1.0 Walkthrough',
      atVideoDesc: 'Full product walkthrough covering document intake, rule checks, missing-info prompts, and Word export. Hover for silent preview; click to watch with sound.',

      atShot1Aria: 'Open AuditTrace results screen screenshot',
      atShot1Alt: 'AuditTrace results screen showing a sample four-document loan file checked against 15 rules with findings, pending question, and Word export button',
      atShot1Title: 'Results screen',
      atShot1Desc: 'Four-document sample loan file checked against 15 rules; all details in the sample are fictional.',

      atShot2Aria: 'Open AuditTrace finding and evidence screenshot',
      atShot2Alt: 'AuditTrace finding detail showing a mortgage registered 5 days after disbursement, with the underlying condition, line-numbered evidence, and recommendation',
      atShot2Title: 'Finding and evidence detail',
      atShot2Desc: 'Mortgage registered 5 days after disbursement, with the underlying condition, line-numbered evidence, and recommendation.',

      atDisclaimer: 'Personal portfolio project; not a bank product, and the rules have not been reviewed by legal counsel.',

      plEyebrow: '02 · AI Production Pipeline',
      plHeading: 'Directing AI agents as a production workflow',
      plSummary: 'I run a personal production pipeline that coordinates multiple AI agents—Claude, Google Antigravity and Gemini, plus image and video generators—through structured division of labor. I act as director and quality reviewer: I write the task briefs, rules, and approvals while agents write code and render output. So far it has produced an interactive film, a short film, animated videos, 3D Blender scenes, a lyric video, and web applications.',
      plRole: 'I did not write the code by hand; I defined the work, broke it down, assigned it to agents, and verified every output.',
      tanikLabel: 'Interactive film · Live',
      tanikTitle: 'Tanık: Fener',
      tanikDesc: 'A stormy night on the Black Sea coast, November 1987. A lighthouse keeper has until dawn to decide what he will say, and to whom. You make his choices; they cannot be undone, and the night can end in eight different ways.',
      tanikNote: 'In Turkish. Best with headphones. Images, clips and voices were made with AI tools; I set the brief, chose the story and approved the result.',
      tanikCta: 'Watch the film',
      tanikAlt: 'An old lighthouse keeper in a wool cap reaching for the lamp switch on a stormy night',
      tanikAria: 'Open the interactive film Tanık: Fener in a new tab',
      shiftLabel: 'Short film · 5:29',
      shiftTitle: 'The Sisyphus Shift',
      shiftDesc: 'The Sisyphus myth as a day job. In a grey industrial town, workers clock in each morning, push their boulders uphill, and watch them roll back when the whistle blows. One of them starts to notice.',
      shiftNote: 'In Turkish. The idea and direction are mine; images, clips, voices and music were made with AI tools.',
      shiftCta: 'Play the film',
      shiftAlt: 'A worker in ochre overalls and a teal scarf standing beside a boulder at the foot of a grey hill',
      shiftAria: 'Play the short film The Sisyphus Shift with sound',

      plShortsTitle: 'Animated Shorts & Lyric Video',
      plMethodNote: 'Remotion = code-driven animation · Blender = 3D',

      vHayyamAria: 'Play the silent lyric video for Ömer Hayyam',
      vHayyamTitle: 'Ömer Hayyam — Lyric Video',
      vHayyamDesc: 'Unofficial lyric video for Wegh’s song Ömer Hayyam, shown without sound. 3D scene in Blender with kinetic typography.',

      vSisifosAria: 'Play Sisyphus short film with sound',
      vSisifosTitle: 'Sisyphus',
      vSisifosDesc: 'Stick-figure philosophy short. Remotion code-driven animation with AI voiceover and music.',

      vMagaraAria: "Play Plato's Allegory of the Cave short film with sound",
      vMagaraTitle: "Plato's Allegory of the Cave",
      vMagaraDesc: 'Part of the same stick-figure philosophy series, built with Remotion.',

      vTheseusAria: 'Play Ship of Theseus short film with sound',
      vTheseusTitle: 'Ship of Theseus',
      vTheseusDesc: 'Part of the same stick-figure philosophy series, built with Remotion.',

      plLoopsTitle: '3D Blender Loops',
      plLoopsNote: '8-second seamless loops · click to expand',

      vBalinaAria: 'Expand stained-glass whale 3D loop',
      vBalinaTitle: 'Stained-Glass Whale',
      vBalinaDesc: '3D stained-glass whale in Blender, seamless loop.',

      vParaAria: 'Expand gold coin and liquid mirror 3D loop',
      vParaTitle: 'Gold Coin & Liquid Mirror',
      vParaDesc: 'Engraved gold coin over a liquid mirror in Blender, loop.',

      vNeonAria: 'Expand rainy night neon sign 3D loop',
      vNeonTitle: 'Neon Sign in the Rain',
      vNeonDesc: 'Neon sign on a rainy night street, rendered in Blender.',

      vKulaklikAria: 'Expand antique headphones 3D loop',
      vKulaklikTitle: 'Antique Headphones',
      vKulaklikDesc: 'Antique headphones staged in a museum hall, rendered in Blender.',

      diskAria: 'Open Disk Haritası interface screenshot',
      diskAlt: 'Disk Haritası local desktop app showing a color-coded treemap of disk usage and quick cleanup suggestions',
      diskLabel: 'Desktop Utility',
      diskTitle: 'Disk Haritası',
      diskDesc: 'A WizTree-style local application that displays disk usage as a treemap, identifies what is safe to delete, and only moves items to the Recycle Bin. Built in one night; I used it to plan a cleanup on my own laptop that freed about 143 GB.',

      expEyebrow: '03 · Experience',
      expHeading: 'Field experience',

      exp1Date: '2023 – 2026',
      exp1Org: 'Dimi Reklam ve Organizasyon · Istanbul (Part-time)',
      exp1Role: 'Event Supervisor & English Interpreter',
      exp1Bullet1: 'Supervised a 30-person team in the PUBG fan area at the PUBG Global Championship, held at the Turkcell Basketball Development Center.',
      exp1Bullet2: 'Coordinated crews of 10–15 at Istanbul Festival, Oktoberfest Istanbul and two editions of WinterFest Uludağ, after starting out as operations staff.',
      exp1Bullet3: 'Interpreted live between the international production team and Turkish light and sound crews at an earlier PUBG Global Championship and an Honor of Kings tournament.',

      exp3Date: '09/2023 – 01/2025',
      exp3Org: 'International Student Society, Istanbul University',
      exp3Role: 'Vice President',
      exp3Desc: 'Organized orientation events for Erasmus students and mentored students applying to exchange programs.',

      eduEyebrow: '04 · Education & Languages',
      eduHeading: 'Education',
      edu1School: 'Istanbul University',
      edu1Program: 'Business Administration (English)',
      edu1Date: '09/2022 – June 2027 (expected)',
      edu2School: 'Frankfurt University of Applied Sciences (Erasmus+)',
      edu2Program: 'International Business',
      edu2Date: '03/2026 – 07/2026',

      langHeading: 'Languages',
      langTrName: 'Turkish',
      langTrLevel: 'Native',
      langEnName: 'English',
      langEnLevel: 'C1 reading and listening, B2 speaking and writing',
      langDeName: 'German',
      langDeLevel: 'A1',

      closingEyebrow: "05 · What I'm Looking For",
      closingStatement: 'I am a business student looking for an internship.',

      footerText: 'Salih Efe Koyuncu · Istanbul',
      lightboxClose: 'Close'
    },

    tr: {
      pageTitle: 'Salih Efe Koyuncu — Portfolyo',
      pageDescription: 'Salih Efe Koyuncu kişisel portfolyosu: İstanbul Üniversitesi İşletme son sınıf öğrencisi; yapay zekâ ajanlarını yöneterek ürün ve içerik üretiyor, canlı etkinliklerde ekip koordinasyonu deneyimine sahip.',
      skipLink: 'İçeriğe geç',
      navLabel: 'Ana menü',
      navAuditTrace: 'AuditTrace',
      navPipeline: 'Üretim Hattı',
      navExperience: 'Deneyim',
      navEducation: 'Eğitim',
      navContact: 'İletişim',
      langGroupLabel: 'Dil seçimi',
      marqueeText: 'DENETİM · YZ ÜRETİM HATTI · 3B · CANLI ETKİNLİK · İSTANBUL',

      heroMeta: 'İstanbul · İşletme (İngilizce), İstanbul Üniversitesi',
      heroLead: 'İstanbul Üniversitesi İşletme son sınıf öğrencisiyim. Yapay zekâ ajanlarını yöneterek çalışan ürünler ve içerikler üretiyorum; canlı etkinliklerde ekip koordinasyonu deneyimim var.',

      roleLabel: 'Rolüm',
      watchWithSound: 'Sesli izle',
      loopTag: 'Döngü',

      atEyebrow: '01 · Ana Proje',
      atMeta: 'v1.0 · MIT Lisansı · İnternetsiz Masaüstü Aracı',
      atRepoLink: 'GitHub üzerinde incele',
      atSummary: 'Banka kredi dosyalarını ve teminat belgelerini (kredi onayı, kullandırım talimatı, ipotek, kefalet sözleşmesi, imza sirküleri) Türk mevzuatına dayanan 43 kurala göre kontrol eden, internetsiz çalışan bir masaüstü denetim aracı. Kurallar kefalet, teminatın zamanlaması, onay limitleri ve imza yetkisi konularını kapsıyor.',
      atBullet1: 'Her bulguda dayandığı kural, belgedeki satırın birebir alıntısı ve somut bir öneri yer alıyor.',
      atBullet2: 'Bilgi eksikse tahmin yürütmüyor; müfettişe soruyor ve cevaba göre kontrolü yeniden çalıştırıyor.',
      atBullet3: 'Taranmış belgeleri OCR ile okuyor, 836 mevzuat metninden oluşan yerel kütüphanede arama yapıyor ve sonucu Word çalışma kâğıdı olarak veriyor.',
      atBullet4: 'Doğrulama yalnız sentetik vakalarla 1.600’ü aşkın otomatik test üzerinden yapıldı; gerçek banka verisi kullanılmadı.',
      atRole: 'Kapsamı, kuralları ve test planını ben belirledim; kodu bir yapay zekâ kodlama asistanını (Claude Code) yönlendirerek yazdırdım.',

      atVideoAria: 'AuditTrace tanıtım videosunu sesli oynat',
      atVideoTitle: 'AuditTrace v1.0 Tanıtım Videosu',
      atVideoDesc: 'Belge yükleme, kural kontrolleri, eksik bilgi soruları ve Word çıktısını gösteren tanıtım. Sessiz önizleme için üstüne gelin; sesli izlemek için tıklayın.',

      atShot1Aria: 'AuditTrace sonuç ekranı görüntüsünü büyüt',
      atShot1Alt: 'Dört belgelik örnek kredi dosyasının 15 kurala göre kontrol edildiği AuditTrace sonuç ekranı',
      atShot1Title: 'Sonuç ekranı',
      atShot1Desc: 'Dört belgelik örnek kredi dosyası 15 kurala göre kontrol edildi; örnekteki bilgiler uydurmadır.',

      atShot2Aria: 'AuditTrace bulgu ve kanıt ekranı görüntüsünü büyüt',
      atShot2Alt: 'İpoteğin kullandırımdan 5 gün sonra tescil edildiğini gösteren AuditTrace bulgu, satır numaralı kanıt ve öneri ekranı',
      atShot2Title: 'Bulgu ve kanıt ayrıntısı',
      atShot2Desc: 'İpotek, kullandırımdan 5 gün sonra tescil edilmiş; dayandığı şart, satır numarasıyla kanıt ve öneri birlikte görünüyor.',

      atDisclaimer: 'Kişisel portföy projesi; banka ürünü değil, kurallar hukukçu onayından geçmedi.',

      plEyebrow: '02 · Yapay Zekâ ile Üretim Hattı',
      plHeading: 'Yapay zekâ ajanlarıyla üretim hattı',
      plSummary: 'Kendi kurduğum üretim hattında birden fazla yapay zekâ ajanını (Claude, Google Antigravity ve Gemini, görsel ve video üreticileri) iş bölümüyle yönetiyorum. Yönetmen ve kalite kontrolcü rolündeyim: görev dosyalarını, kuralları ve onayları ben veriyorum; ajanlar kod yazıyor ve render alıyor. Bu hattan şimdiye kadar bir interaktif film, bir kısa film, animasyon videoları, 3B (Blender) sahneler, lirik video ve web uygulamaları çıktı.',
      plRole: 'Kendi elimle kod yazmadım; işi tarif ettim, böldüm, ajanlara verdim, sonucu kontrol ettim.',
      tanikLabel: 'İnteraktif film · Yayında',
      tanikTitle: 'Tanık: Fener',
      tanikDesc: 'Kasım 1987, Karadeniz kıyısında fırtınalı bir gece. Bir fener bekçisinin, neyi kime söyleyeceğine karar vermek için şafağa kadar vakti var. Seçimleri sen yapıyorsun; geri alınamıyor ve gece sekiz farklı şekilde bitebiliyor.',
      tanikNote: 'Kulaklıkla izlemek en iyisi. Görüntüler, klipler ve sesler yapay zekâ araçlarıyla üretildi; çerçeveyi ben çizdim, hikâyeyi ben seçtim, sonucu ben onayladım.',
      tanikCta: 'Filmi izle',
      tanikAlt: 'Fırtınalı bir gecede fenerin şalterine uzanan, yün bereli yaşlı fener bekçisi',
      tanikAria: 'Tanık: Fener interaktif filmini yeni sekmede aç',
      shiftLabel: 'Kısa film · 5:29',
      shiftTitle: 'Sisifos Vardiyası',
      shiftDesc: 'Sisifos miti, mesaili bir iş olarak. Gri bir sanayi kasabasında işçiler her sabah kart basıp kayalarını tepeye itiyor, düdük çalınca kayalar geri yuvarlanıyor. İçlerinden biri bunun farkına varıyor.',
      shiftNote: 'Fikir ve yönlendirme benim; görüntüler, klipler, sesler ve müzik yapay zekâ araçlarıyla üretildi.',
      shiftCta: 'Filmi oynat',
      shiftAlt: 'Gri bir tepenin eteğinde, kayasının yanında duran hardal tulumlu ve turkuaz atkılı işçi',
      shiftAria: 'Sisifos Vardiyası kısa filmini sesli oynat',

      plShortsTitle: 'Animasyon Kısa Filmler ve Lirik Video',
      plMethodNote: 'Remotion = kodla animasyon · Blender = 3B',

      vHayyamAria: 'Ömer Hayyam lirik videosunu sessiz oynat',
      vHayyamTitle: 'Ömer Hayyam — Lirik Video',
      vHayyamDesc: 'Wegh’in Ömer Hayyam şarkısı için resmî olmayan lirik video, burada sessiz. Blender’da 3B sahne ve kinetik yazı.',

      vSisifosAria: 'Sisifos kısa filmini sesli oynat',
      vSisifosTitle: 'Sisifos',
      vSisifosDesc: 'Çizgi adam tarzı felsefe kısa filmi. Remotion ile kodla animasyon, yapay zekâ seslendirme ve müzik.',

      vMagaraAria: 'Platon’un Mağara alegorisi kısa filmini sesli oynat',
      vMagaraTitle: 'Platon’un Mağara Alegorisi',
      vMagaraDesc: 'Aynı çizgi adam felsefe serisinden bir kısa film, Remotion ile üretildi.',

      vTheseusAria: 'Theseus’un Gemisi kısa filmini sesli oynat',
      vTheseusTitle: 'Theseus’un Gemisi',
      vTheseusDesc: 'Aynı çizgi adam felsefe serisinden bir kısa film, Remotion ile üretildi.',

      plLoopsTitle: '3B Blender Döngüleri',
      plLoopsNote: '8 saniyelik kusursuz döngüler · büyütmek için tıklayın',

      vBalinaAria: 'Vitray balina 3B döngüsünü büyüt',
      vBalinaTitle: 'Vitray Balina',
      vBalinaDesc: 'Blender’da 3B vitray balina, kusursuz döngü.',

      vParaAria: 'Altın para ve sıvı ayna 3B döngüsünü büyüt',
      vParaTitle: 'Altın Para ve Sıvı Ayna',
      vParaDesc: 'Blender’da işlemeli altın para ve sıvı ayna, döngü.',

      vNeonAria: 'Yağmurlu gecede neon tabela 3B döngüsünü büyüt',
      vNeonTitle: 'Yağmurda Neon Tabela',
      vNeonDesc: 'Blender’da yağmurlu gece sokağında neon tabela.',

      vKulaklikAria: 'Antika kulaklık 3B döngüsünü büyüt',
      vKulaklikTitle: 'Antika Kulaklık',
      vKulaklikDesc: 'Blender’da müze ortamında antika kulaklık.',

      diskAria: 'Disk Haritası arayüz görüntüsünü büyüt',
      diskAlt: 'Disk kullanımını renkli kutu haritasıyla gösteren ve silinebilir alanları listeleyen Disk Haritası uygulaması',
      diskLabel: 'Yerel Araç',
      diskTitle: 'Disk Haritası',
      diskDesc: 'WizTree benzeri, diskteki yeri kutu haritasıyla gösteren, neyin güvenle silinebileceğini bilen ve yalnız Geri Dönüşüm Kutusu’na taşıyan yerel uygulama. Bir gecede yapıldı; kendi bilgisayarımda yaklaşık 143 GB açan temizliği onunla planladım.',

      expEyebrow: '03 · Deneyim',
      expHeading: 'Saha deneyimi',

      exp1Date: '2023 – 2026',
      exp1Org: 'Dimi Reklam ve Organizasyon · İstanbul (Yarı zamanlı)',
      exp1Role: 'Etkinlik Süpervizörü ve İngilizce Tercüman',
      exp1Bullet1: 'Turkcell Basketbol Gelişim Merkezi’nde düzenlenen PUBG Global Championship’te, PUBG eğlence alanında 30 kişilik ekibi yönettim.',
      exp1Bullet2: 'İstanbul Festivali, Oktoberfest İstanbul ve iki yıl üst üste WinterFest Uludağ’da 10–15 kişilik ekipleri koordine ettim; işe operasyon elemanı olarak başlamıştım.',
      exp1Bullet3: 'Daha önceki bir PUBG Global Championship’te ve bir Honor of Kings turnuvasında, yabancı prodüksiyon ekibiyle Türk ışık ve ses ekipleri arasında canlı tercümanlık yaptım.',

      exp3Date: '09/2023 – 01/2025',
      exp3Org: 'Uluslararası Öğrenci Topluluğu, İstanbul Üniversitesi',
      exp3Role: 'Başkan Yardımcısı',
      exp3Desc: 'Erasmus öğrencileri için uyum etkinlikleri düzenledim ve değişim programına başvuran öğrencilere mentorluk yaptım.',

      eduEyebrow: '04 · Eğitim ve Diller',
      eduHeading: 'Eğitim',
      edu1School: 'İstanbul Üniversitesi',
      edu1Program: 'İşletme (İngilizce)',
      edu1Date: '09/2022 – Haziran 2027 (beklenen)',
      edu2School: 'Frankfurt University of Applied Sciences (Erasmus+)',
      edu2Program: 'Uluslararası İşletme',
      edu2Date: '03/2026 – 07/2026',

      langHeading: 'Diller',
      langTrName: 'Türkçe',
      langTrLevel: 'Ana dil',
      langEnName: 'İngilizce',
      langEnLevel: 'C1 okuma ve dinleme, B2 konuşma ve yazma',
      langDeName: 'Almanca',
      langDeLevel: 'A1',

      closingEyebrow: '05 · Ne Arıyorum',
      closingStatement: 'İşletme öğrencisiyim, staj arıyorum.',

      footerText: 'Salih Efe Koyuncu · İstanbul',
      lightboxClose: 'Kapat'
    }
  };

  let currentLang = 'en';
  let activeTrigger = null;
  let lastFocused = null;
  const visibleLoops = new Set();

  const metaDesc = document.querySelector('meta[name="description"]');
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxStage = document.getElementById('lightbox-stage');
  const lightboxClose = document.getElementById('lightbox-close');
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isLightboxOpen() {
    return Boolean(lightbox && (lightbox.open || lightbox.hasAttribute('open')));
  }

  function safeReadLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'tr' || saved === 'en' ? saved : 'en';
    } catch (_) {
      return 'en';
    }
  }

  function safeSaveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors (e.g. strict privacy modes or file:// restrictions).
    }
  }

  function applySerifWord(el, text) {
    const trimmed = String(text || '').trim();
    const lastSpace = trimmed.lastIndexOf(' ');
    if (lastSpace <= 0) {
      el.textContent = text;
      return;
    }

    const prefix = trimmed.slice(0, lastSpace + 1);
    const lastWord = trimmed.slice(lastSpace + 1);
    const em = document.createElement('em');
    em.className = 'accent-serif';
    em.textContent = lastWord;

    el.textContent = '';
    el.appendChild(document.createTextNode(prefix));
    el.appendChild(em);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.pageDescription);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        if (el.getAttribute('data-serif-word') === 'last') {
          applySerifWord(el, dict[key]);
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('alt', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      const isSelected = btn.dataset.lang === currentLang;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.classList.toggle('is-active', isSelected);
    });

    if (isLightboxOpen() && activeTrigger) {
      const titleKey = activeTrigger.dataset.titleKey;
      const descKey = activeTrigger.dataset.descKey;
      if (titleKey && dict[titleKey]) {
        lightboxTitle.textContent = dict[titleKey];
      }
      if (descKey && dict[descKey]) {
        lightboxDesc.textContent = dict[descKey];
      }
      const stageImg = lightboxStage.querySelector('img');
      if (stageImg && titleKey && dict[titleKey]) {
        stageImg.alt = dict[titleKey];
      }
    }

    safeSaveLang(currentLang);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  // Video preview and loop behavior
  const videoTriggers = Array.from(document.querySelectorAll('.video-trigger'));

  function playPreview(trigger) {
    const video = trigger.querySelector('video');
    if (!video || isLightboxOpen()) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          trigger.classList.add('is-playing');
        })
        .catch(() => {
          // Autoplay or abort errors are harmless for silent previews.
        });
    } else {
      trigger.classList.add('is-playing');
    }
  }

  function stopPreview(trigger, resetTime) {
    const video = trigger.querySelector('video');
    if (!video) return;
    video.pause();
    if (resetTime) {
      try {
        video.currentTime = 0;
      } catch (_) {
        // Ignore if metadata is not yet loaded.
      }
    }
    trigger.classList.remove('is-playing');
  }

  function pauseAllGalleryVideos() {
    videoTriggers.forEach((trigger) => {
      stopPreview(trigger, trigger.dataset.loop !== 'true');
    });
  }

  function resumeVisibleLoops() {
    if (prefersReduced || isLightboxOpen()) return;
    visibleLoops.forEach((trigger) => {
      playPreview(trigger);
    });
  }

  videoTriggers.forEach((trigger) => {
    const isLoop = trigger.dataset.loop === 'true';

    if (!isLoop) {
      trigger.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        playPreview(trigger);
      });
      trigger.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'touch') return;
        stopPreview(trigger, true);
      });
    } else if (prefersReduced) {
      trigger.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        playPreview(trigger);
      });
      trigger.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'touch') return;
        stopPreview(trigger, false);
      });
    }
  });

  if (!prefersReduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const trigger = entry.target;
          if (entry.isIntersecting) {
            visibleLoops.add(trigger);
            playPreview(trigger);
          } else {
            visibleLoops.delete(trigger);
            stopPreview(trigger, false);
          }
        });
      },
      { threshold: 0.25 }
    );

    videoTriggers
      .filter((trigger) => trigger.dataset.loop === 'true')
      .forEach((trigger) => observer.observe(trigger));
  }

  // Lightbox modal for videos (with sound) and screenshots
  function openLightbox(trigger) {
    if (!lightbox || !lightboxStage) return;

    activeTrigger = trigger;
    lastFocused = document.activeElement;
    pauseAllGalleryVideos();

    const dict = TRANSLATIONS[currentLang];
    const titleText = dict[trigger.dataset.titleKey] || '';
    const descText = dict[trigger.dataset.descKey] || '';

    lightboxTitle.textContent = titleText;
    lightboxDesc.textContent = descText;
    lightboxStage.innerHTML = '';

    if (trigger.dataset.media === 'video') {
      const video = document.createElement('video');
      video.src = trigger.dataset.src || '';
      if (trigger.dataset.poster) {
        video.poster = trigger.dataset.poster;
      }
      video.controls = true;
      video.playsInline = true;
      video.muted = false;
      video.loop = trigger.dataset.loop === 'true';
      video.setAttribute('aria-label', titleText);
      lightboxStage.appendChild(video);

      if (typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      } else {
        lightbox.setAttribute('open', '');
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // User can press native controls if playback is blocked.
        });
      }
    } else {
      const img = document.createElement('img');
      img.src = trigger.dataset.src || '';
      img.alt = titleText;
      lightboxStage.appendChild(img);

      if (typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      } else {
        lightbox.setAttribute('open', '');
      }
    }
  }

  function cleanupLightbox() {
    if (!lightboxStage) return;
    const video = lightboxStage.querySelector('video');
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    lightboxStage.innerHTML = '';
    activeTrigger = null;

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
    lastFocused = null;
    resumeVisibleLoops();
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute('open');
      cleanupLightbox();
    }
  }

  document.querySelectorAll('.media-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(trigger);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    lightbox.addEventListener('close', cleanupLightbox);
  }

  // Subtle pointer parallax for hero Memphis SVG shapes (max 10 px, respects reduced motion)
  function initHeroParallax() {
    const hero = document.querySelector('.hero');
    const shapes = hero ? Array.from(hero.querySelectorAll('.memphis-shape[data-parallax]')) : [];
    if (!hero || shapes.length === 0 || prefersReduced) return;

    const canHover =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let targetNx = 0;
    let targetNy = 0;

    function clampOffset(value) {
      return Math.max(-10, Math.min(10, value));
    }

    function applyOffsets() {
      rafId = 0;
      shapes.forEach((shape) => {
        const depth = Number(shape.dataset.parallax) || 6;
        const px = clampOffset(targetNx * depth);
        const py = clampOffset(targetNy * depth);
        shape.style.setProperty('--px', `${px.toFixed(2)}px`);
        shape.style.setProperty('--py', `${py.toFixed(2)}px`);
      });
    }

    function resetOffsets() {
      targetNx = 0;
      targetNy = 0;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      shapes.forEach((shape) => {
        shape.style.setProperty('--px', '0px');
        shape.style.setProperty('--py', '0px');
      });
    }

    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || reducedMotionQuery.matches) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetNx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetNy = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyOffsets);
      }
    });

    hero.addEventListener('pointerleave', resetOffsets);

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', (e) => {
        if (e.matches) resetOffsets();
      });
    }
  }

  // Initialize language from storage or default to English
  applyLanguage(safeReadLang());
  initHeroParallax();
})();
