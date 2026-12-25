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
      kvLabel: 'Mobile web app · In private use',
      kvTitle: 'kaççovv',
      kvDesc: 'A shared travel map for two people. Every city you visit lights up on a dark map, and each one keeps its own photos, letters and song. Both phones stay in sync.',
      kvBullet1: 'Opens from the iPhone home screen like an app, with no App Store needed, and keeps working offline.',
      kvBullet2: 'Poke: send the other phone an emoji and a short note; it arrives as a notification.',
      kvBullet3: 'Secret picks: each person privately marks places to go, and a place is revealed only when both have chosen it.',
      kvBullet5: 'Us in numbers: total distance, busiest months, the two farthest cities and year summaries.',
      kvBullet6: 'Wish list, trip plans and letters that open on a chosen date.',
      kvBullet4: 'I set the idea, the features and the look; AI agents wrote the code and I approved each release.',
      kvNote: 'Interface in Turkish. The screens show sample data and AI-generated images, not real trips.',
      kvShot1Title: 'World map',
      kvShot1Desc: 'Visited cities glow on the map.',
      kvShot1Alt: 'A dark world map with visited cities glowing as points of light.',
      kvShot1Aria: 'Open World map screenshot',
      kvShot2Title: 'Country view',
      kvShot2Desc: 'Visited provinces are filled in, planned ones are outlined.',
      kvShot2Alt: 'A country map with visited provinces filled in and planned ones drawn as dashed outlines.',
      kvShot2Aria: 'Open Country view screenshot',
      kvShot3Title: 'City page',
      kvShot3Desc: 'Photos, letters and a song for each city.',
      kvShot3Alt: 'A city page showing photos, letters and a song for one city.',
      kvShot3Aria: 'Open City page screenshot',
      kvShot4Title: 'City shelf',
      kvShot4Desc: 'All cities, sorted by year.',
      kvShot4Alt: 'All cities listed on a shelf, sorted by year.',
      kvShot4Aria: 'Open City shelf screenshot',
      kvShot5Title: 'Poke',
      kvShot5Desc: 'An emoji and a short note, sent in one tap.',
      kvShot5Alt: 'A poke screen with a grid of twelve emojis, a note field and the pokes sent so far.',
      kvShot5Aria: 'Open Poke screenshot',
      kvShot6Title: 'Secret picks',
      kvShot6Desc: 'Matches appear only when both choose the same place.',
      kvShot6Alt: 'Secret picks screen: Tokyo is listed under both of you chose it, and Samsun under only you.',
      kvShot6Aria: 'Open Secret picks screenshot',
      kvShot7Title: 'Us in numbers',
      kvShot7Desc: 'Distance, busiest months and the two farthest cities.',
      kvShot7Alt: 'Us in numbers: 9,940 km in total, a bar chart by month, and Florence to Trabzon as the farthest pair at 2,362 km.',
      kvShot7Aria: 'Open Us in numbers screenshot',
      kvShot8Title: 'Year summary',
      kvShot8Desc: 'One year of trips on a single page.',
      kvShot8Alt: '2025 year summary: four cities, a bar chart by month and four city covers.',
      kvShot8Aria: 'Open Year summary screenshot',
      kvSecTitle: 'Security layers',
      kvSec1Title: 'End-to-end encryption',
      kvSec1Desc: 'Photos, letters, voice notes, plans and pokes are encrypted on the phone. The server cannot read them; it only sees sync details such as city names and dates.',
      kvSec2Title: 'The key stays on the phones',
      kvSec2Desc: 'It is created on the first phone and typed into the second by hand. It is never sent to the server.',
      kvSec3Title: 'Invite only',
      kvSec3Desc: 'There is no sign-up. Entry is by single-use codes that expire after seven days.',
      kvSec4Title: 'Device control',
      kvSec4Desc: 'Signed-in phones are listed and can be removed from the app.',
      ftLabel: 'Personal finance · Local app',
      ftTitle: 'Finans Takip',
      ftDesc: 'A finance tracker that shows how much can safely be spent today, after upcoming statements and fixed payments are set aside.',
      ftBullet1: 'Accounts, credit cards and instalments, statements, subscriptions, budgets, foreign currency and gold in one place.',
      ftBullet2: 'Data stays at home: laptop and phone sync over the local network, with no cloud service and no bank connection.',
      ftBullet3: 'Card numbers, IBANs and passwords are never requested.',
      ftBullet4: 'Calculations are covered by automated tests; an independent AI review found errors the first tests had missed, and they were fixed.',
      hpLabel: 'Planner · Desktop widget + phone',
      hpTitle: 'Hayat Panosu',
      hpDesc: 'A paper-style planner that keeps classes, appointments, tasks, deadlines and notes in one place.',
      hpBullet1: 'Quick entry in Turkish: type “tomorrow 14.30 statistics homework #class !” and the date, time, tag and priority are filled in.',
      hpBullet2: 'A Windows desktop widget shows the day; the iPhone version opens from the home screen.',
      hpBullet3: 'Works offline, then syncs over the local network when the devices meet.',
      hpBullet4: 'Reads the daily spending limit from Finans Takip, but cannot change anything there.',
      duoNote: 'Interface in Turkish; all data on screen is made up. I set the scope and approved the result; AI agents wrote the code.',
      ftShot1Title: 'Home screen',
      ftShot1Desc: 'Daily spending limit, balances and upcoming statements.',
      ftShot1Alt: 'Finance app home screen with the daily spending limit, account balances and upcoming statements.',
      ftShot1Aria: 'Open Home screen screenshot',
      ftShot2Title: 'Banks and cards',
      ftShot2Desc: 'Accounts and card usage by bank.',
      ftShot2Alt: 'Banks and cards page listing accounts and a credit card usage bar, with action buttons.',
      ftShot2Aria: 'Open Banks and cards screenshot',
      ftShot3Title: 'Charts',
      ftShot3Desc: 'Six months of spending and net position.',
      ftShot3Alt: 'Two charts: six months of spending as bars and the net position as a line.',
      ftShot3Aria: 'Open Charts screenshot',
      hpShot1Title: 'Today and quick entry',
      hpShot1Desc: 'One typed line becomes a dated, tagged task.',
      hpShot1Alt: 'Today view with a quick-entry line, a timed agenda and tasks due today.',
      hpShot1Aria: 'Open Today and quick entry screenshot',
      hpShot2Title: 'Weekly calendar',
      hpShot2Desc: 'Classes, meetings and deadlines in one week.',
      hpShot2Alt: 'Weekly calendar with classes and meetings placed in time slots, and deadlines at the top.',
      hpShot2Aria: 'Open Weekly calendar screenshot',
      hpShot3Title: 'Night lamp',
      hpShot3Desc: 'The same page in dark mode.',
      hpShot3Alt: 'The today view in a dark brown theme, with agenda and tasks.',
      hpShot3Aria: 'Open Night lamp screenshot',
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
      kvLabel: 'Mobil web uygulaması · Özel kullanımda',
      kvTitle: 'kaççovv',
      kvDesc: 'İki kişilik ortak gezi haritası. Gidilen her şehir karanlık haritada ışık olarak yanar; her şehir kendi fotoğraflarını, mektuplarını ve şarkısını saklar. İki telefon birbirini takip eder.',
      kvBullet1: 'iPhone ana ekranından uygulama gibi açılır, App Store gerekmez; internet yokken de çalışır.',
      kvBullet2: 'Dürt: öteki telefona emoji ve kısa not gönderilir, bildirim olarak düşer.',
      kvBullet3: 'Gizli seçimler: herkes gitmek istediği yeri gizlice seçer; yer ancak ikisi de seçince ortaya çıkar.',
      kvBullet5: 'Rakamlarla biz: toplam kilometre, en çok gezilen aylar, en uzak iki şehir ve yıl özetleri.',
      kvBullet6: 'Gidilecekler listesi, gezi planları ve seçilen günde açılan mektuplar.',
      kvBullet4: 'Fikri, özellikleri ve görünümü ben belirledim; kodu yapay zekâ ajanları yazdı, her sürümü ben onayladım.',
      kvNote: 'Ekranlarda örnek veri ve yapay zekâ ile üretilmiş görseller var; gerçek geziler değil.',
      kvShot1Title: 'Dünya haritası',
      kvShot1Desc: 'Gidilen şehirler haritada ışık olarak yanar.',
      kvShot1Alt: 'Karanlık dünya haritasında gidilen şehirler ışık gibi yanıyor.',
      kvShot1Aria: 'Dünya haritası görüntüsünü büyüt',
      kvShot2Title: 'Ülke görünümü',
      kvShot2Desc: 'Gidilen iller dolu, sırada olanlar kesik çizgili.',
      kvShot2Alt: 'Gidilen illerin dolu, sırada olanların kesik çizgili göründüğü ülke haritası.',
      kvShot2Aria: 'Ülke görünümü görüntüsünü büyüt',
      kvShot3Title: 'Şehir sayfası',
      kvShot3Desc: 'Her şehrin fotoğrafları, mektupları ve şarkısı.',
      kvShot3Alt: 'Tek bir şehrin fotoğraflarını, mektuplarını ve şarkısını gösteren sayfa.',
      kvShot3Aria: 'Şehir sayfası görüntüsünü büyüt',
      kvShot4Title: 'Şehirler',
      kvShot4Desc: 'Bütün şehirler, yıllara göre.',
      kvShot4Alt: 'Bütün şehirlerin yıllara göre sıralandığı raf görünümü.',
      kvShot4Aria: 'Şehirler görüntüsünü büyüt',
      kvShot5Title: 'Dürt',
      kvShot5Desc: 'Tek dokunuşla emoji ve kısa not.',
      kvShot5Alt: 'Dürt ekranı: on iki emojilik ızgara, not alanı ve şimdiye kadar gönderilen dürtmeler.',
      kvShot5Aria: 'Dürt görüntüsünü büyüt',
      kvShot6Title: 'Gizli seçimler',
      kvShot6Desc: 'İkisi de aynı yeri seçince eşleşme görünür.',
      kvShot6Alt: 'Gizli seçimler ekranı: Tokyo ikiniz de dediniz altında, Samsun yalnız sen altında.',
      kvShot6Aria: 'Gizli seçimler görüntüsünü büyüt',
      kvShot7Title: 'Rakamlarla biz',
      kvShot7Desc: 'Kilometre, en çok gezilen aylar ve en uzak iki şehir.',
      kvShot7Alt: 'Rakamlarla biz: toplam 9.940 km, aylara göre çubuk grafik ve 2.362 km ile en uzak iki şehir, Floransa ve Trabzon.',
      kvShot7Aria: 'Rakamlarla biz görüntüsünü büyüt',
      kvShot8Title: 'Yıl özeti',
      kvShot8Desc: 'Bir yılın gezileri tek sayfada.',
      kvShot8Alt: '2025 yıl özeti: dört şehir, aylara göre çubuk grafik ve dört şehir kapağı.',
      kvShot8Aria: 'Yıl özeti görüntüsünü büyüt',
      kvSecTitle: 'Güvenlik katmanları',
      kvSec1Title: 'Uçtan uca şifreleme',
      kvSec1Desc: 'Fotoğraflar, mektuplar, sesli notlar, planlar ve dürtmeler telefonda şifrelenir. Sunucu bunların içini okuyamaz; yalnız şehir adları ve tarihler gibi eşitleme bilgilerini görür.',
      kvSec2Title: 'Anahtar telefonlarda',
      kvSec2Desc: 'İlk telefonda üretilir, ikincisine elle girilir. Sunucuya hiç gönderilmez.',
      kvSec3Title: 'Yalnız davetle',
      kvSec3Desc: 'Kayıt olma yok. Giriş, yedi gün geçerli tek kullanımlık kodlarla.',
      kvSec4Title: 'Cihaz denetimi',
      kvSec4Desc: 'Giriş yapmış telefonlar listelenir ve uygulamadan çıkarılabilir.',
      ftLabel: 'Kişisel finans · Yerel uygulama',
      ftTitle: 'Finans Takip',
      ftDesc: 'Yaklaşan ekstreler ve sabit ödemeler ayrıldıktan sonra bugün ne kadar harcanabileceğini gösteren finans takip uygulaması.',
      ftBullet1: 'Hesaplar, kredi kartları ve taksitler, ekstreler, abonelikler, bütçe, döviz ve altın tek yerde.',
      ftBullet2: 'Veri evde kalır: laptop ve telefon yerel ağda eşitlenir; bulut ve banka bağlantısı yoktur.',
      ftBullet3: 'Kart numarası, IBAN ve şifre istenmez.',
      ftBullet4: 'Hesaplar otomatik testlerle denetleniyor; bağımsız bir yapay zekâ incelemesi ilk testlerin kaçırdığı hataları buldu, düzeltildi.',
      hpLabel: 'Ajanda · Masaüstü widget’ı + telefon',
      hpTitle: 'Hayat Panosu',
      hpDesc: 'Ders programını, randevuları, görevleri, son tarihleri ve notları tek yerde tutan, kâğıt ajanda görünümlü uygulama.',
      hpBullet1: 'Türkçe hızlı giriş: “yarın 14.30 istatistik ödevi #ders !” yazınca tarih, saat, etiket ve öncelik kendiliğinden dolar.',
      hpBullet2: 'Windows masaüstü widget’ı günü gösterir; iPhone’da ana ekrandan açılır.',
      hpBullet3: 'İnternetsiz çalışır, cihazlar yerel ağda buluşunca eşitlenir.',
      hpBullet4: 'Finans Takip’ten günlük harcama sınırını okur, orada hiçbir şeyi değiştiremez.',
      duoNote: 'Ekrandaki bütün veriler uydurmadır. Kapsamı ben belirledim, sonucu ben onayladım; kodu yapay zekâ ajanları yazdı.',
      ftShot1Title: 'Ana ekran',
      ftShot1Desc: 'Günlük harcama sınırı, bakiyeler ve yaklaşan ekstreler.',
      ftShot1Alt: 'Finans uygulamasının ana ekranı: günlük harcama sınırı, bakiyeler ve yaklaşan ekstreler.',
      ftShot1Aria: 'Ana ekran görüntüsünü büyüt',
      ftShot2Title: 'Bankalar ve kartlar',
      ftShot2Desc: 'Banka banka hesaplar ve kart kullanımı.',
      ftShot2Alt: 'Bankalar ve kartlar sayfası: hesaplar, kredi kartı kullanım çubuğu ve işlem düğmeleri.',
      ftShot2Aria: 'Bankalar ve kartlar görüntüsünü büyüt',
      ftShot3Title: 'Grafikler',
      ftShot3Desc: 'Altı aylık harcama ve net durum.',
      ftShot3Alt: 'İki grafik: altı aylık harcama çubukları ve net durum çizgisi.',
      ftShot3Aria: 'Grafikler görüntüsünü büyüt',
      hpShot1Title: 'Bugün ve hızlı giriş',
      hpShot1Desc: 'Yazılan tek satır, tarihli ve etiketli göreve dönüşür.',
      hpShot1Alt: 'Bugün görünümü: hızlı giriş satırı, saat akışı ve bugün biten görevler.',
      hpShot1Aria: 'Bugün ve hızlı giriş görüntüsünü büyüt',
      hpShot2Title: 'Haftalık takvim',
      hpShot2Desc: 'Dersler, toplantılar ve son tarihler tek haftada.',
      hpShot2Alt: 'Haftalık takvim: saatlere yerleşmiş dersler ve toplantılar, üstte son tarihler.',
      hpShot2Aria: 'Haftalık takvim görüntüsünü büyüt',
      hpShot3Title: 'Gece lambası',
      hpShot3Desc: 'Aynı sayfanın karanlık görünümü.',
      hpShot3Alt: 'Aynı Bugün görünümünün koyu kahverengi temada hali, ajanda ve görevlerle.',
      hpShot3Aria: 'Gece lambası görüntüsünü büyüt',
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
