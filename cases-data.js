/*
  Данные всех кейсов. Чтобы добавить проект:
  1. Добавь объект в массив ниже (slug — латиницей, станет адресом cases/<slug>.html).
  2. Скопируй любой файл из папки cases/ и поменяй в нём data-case="<slug>" и <title>.

  media — лента кейса сверху вниз. Каждый элемент:
    "max_3840_webp/abc.png"        — картинка с Behance (путь после /project_modules/)
    "./assets/cases/mellow/01.png" — локальная картинка из репозитория
    "./assets/video/name.mp4"      — видео из репозитория (рядом лежит name.jpg — первый кадр)
    "v:953095448:1.753"            — видео Vimeo: id и соотношение сторон (ширина / высота)
    { type: "pair", items: [a, b] } — две картинки в ряд

  sections — где показывать карточку: "projects" и/или "canvas" — секции главной страницы.
  cover    — обложка карточки (лучше всего логотип проекта).
  hover    — картинка, которая проявляется при наведении на карточку.
  chips    — 2–3 коротких тега, которые всплывают на карточке при наведении.
  article  — кейс в формате статьи: блоки { h }, { p }, { list }, { quote, by }, { img, cap } (img может быть .mp4).
  medium   — ссылка на статью на Medium.
*/
window.CASES = [
  {
    slug: "redgevity",
    country: "Германия",
    chips: { ru: ["UI/UX", "Дизайн-система", "AI"], en: ["UI/UX", "Design system", "AI"] },
    sections: ["projects"],
    hover: "./assets/video/redgevity-sequence.mp4",
    title: "Redgevity Master",
    year: "2026",
    cover: "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*PACJ6IupgmkZFKLtFkHhwA.png",
    subtitle: { ru: "UI/UX и дизайн-система", en: "UI/UX & Design System" },
    tags: { ru: ["UI/UX", "CJM", "Дизайн-система", "AI"], en: ["UI/UX", "CJM", "Design system", "AI"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "Luminous Labs",
    website: "https://www.luminouslabs.health/commercial",
    behance: "",
    medium: "https://medium.com/embacy/the-market-moves-faster-than-your-roadmap-cd4a60db27c1",
    summary: {
      ru: "Redgevity Master 4608 — система светотерапии всего тела от Luminous Labs, которая работает в лонжевити-клиниках, отелях и спа по всей Европе. Мы собрали путь пользователя, интерфейсы для трёх ролей, мобильное приложение и дизайн-систему, по которой команда клиента развивает продукт вместе с AI.",
      en: "Redgevity Master 4608 is a full-body light therapy system by Luminous Labs, running in longevity clinics, hotels and spas across Europe. We built the customer journey, interfaces for three roles, a mobile companion and a design system the client's team now extends with AI.",
    },
    credits: [
      ["CEO", "Asya Pevets"],
      ["Design Director", "Elisey Soloviev"],
      ["Producer", "Irina Savchenko"],
      ["Designer", "Tamirlan Azisov"],
      ["Production Manager", "Anastasia Starodubtseva"],
      ["Webflow Production", "Artem Kuznetsov"],
      ["Story & Copy", "Maria Roshka"],
    ],
    media: [],
    article: [
      { img: "./assets/video/redgevity-sequence.mp4" },
      { h: { ru: "Задача", en: "The challenge" } },
      { p: { ru: "Устройство вышло год назад, и спрос быстро задал темп. Luminous Labs решили продавать не просто аппарат, а целую систему вокруг него и всерьёз пойти в B2B. А B2B-продукт живёт пользовательским опытом: отель или клиника покупают не железо, а то, чем каждый день будут пользоваться гости, управлять сотрудники и зарабатывать владельцы.", en: "The hardware launched a year earlier and demand quickly set the pace. Luminous Labs shifted from selling a device to building a system around it, with a serious push into B2B. And a B2B product lives on experience: a hotel or a clinic isn't buying hardware, it's buying something guests use, staff run and owners monetize every day." } },
      { p: { ru: "Интерфейс устройств собирали экран за экраном, чтобы проверить идею. Он работал, но под ним не было системы, которая позволила бы продукту выглядеть цельно, масштабироваться и меняться со скоростью рынка.", en: "The device interface had been built screen by screen to prove the concept. It worked, but there was no system underneath that would let the product feel whole, scale and keep changing at the pace of the market." } },
      { img: "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*e3dRWw_MD4H0fM5z40Pa0A.png", cap: { ru: "Панель владельца: все устройства на одном экране", en: "Owner dashboard: the fleet at a glance" } },
      { h: { ru: "Сначала путь пользователя, потом экраны", en: "Journey first, screens second" } },
      { p: { ru: "Мы начали не с интерфейса, а с CJM: какой путь проходит человек, какие действия и в каком порядке. Так ушли перегруженные дашборды, а дорога к важным экранам стала короткой. У продукта три очень разных пользователя:", en: "We started with the journey, not the interface: the path a person takes, which actions and in what order. That's where overloaded dashboards got cut and routes to the screens that matter got short. The product has three very different users:" } },
      { list: { ru: ["гость — ему нужен спокойный сеанс по шаблону без лишних действий;", "персонал — нужен понятный операционный контроль;", "владелец — нужен технический и бизнесовый слой."], en: ["the guest, who wants a calm, guided session with zero friction;", "the staff, who need something operational and controllable;", "the owner, who needs the technical, business-facing layer."] } },
      { p: { ru: "Для гостей сделали мобильное приложение: сканируешь QR-код, выбираешь протокол и отправляешь его на устройство. Это первая точка входа будущей экосистемы, которая свяжет сеанс на месте с домашней рутиной.", en: "For guests we built a mobile companion: scan a QR code, pick a protocol and push it to the device. It's the first entry point of a larger ecosystem that will connect the on-site session with the at-home routine." } },
      { img: "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*5YdIeZini9HGx-n8RpO8jg.png", cap: { ru: "Мобильное приложение: от входа до выбора протокола", en: "The mobile companion, from login to protocol selection" } },
      { img: "./assets/video/redgevity-timer.mp4" },
      { h: { ru: "Дизайн-система, которую понимает AI", en: "A design system built for AI" } },
      { p: { ru: "UI-кит мы собрали последним — после того как проверили сценарии и роли. Команда Luminous разрабатывает с помощью AI, поэтому вместе с китом мы написали инструкцию для AI: правила, токены, логику компонентов и смысл за ними. Новые экраны, которые генерирует AI, вписываются в систему, а не спорят с ней.", en: "The UI kit came last, after flows and roles were validated. The Luminous team develops with AI assistance, so alongside the kit we wrote a guide for the AI: rules, tokens, component logic and the intent behind them. New screens generated with AI fit the system instead of fighting it." } },
      { img: "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*0Aapki2WAu4AUNEsq_44dA.png" },
      { quote: { ru: "Новые программы теперь выходят почти вдвое быстрее, время персонала на один сеанс сократилось на 85%, одна локация проводит до 30 сеансов в день, и 21 локация работает на одной системе.", en: "New programs now ship almost twice as fast; staff time per session is down 85%; a single location runs up to 30 sessions a day; and 21 locations are live on one consistent system." }, by: { ru: "Томас Лехнер, сооснователь Luminous Labs", en: "Thomas Lechner, Co-founder at Luminous Labs" } },
      { img: "https://miro.medium.com/v2/resize:fit:2000/1*aGkFw4SdW-6PRCJ6cXkxiw.png" },
      { img: "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*yqhWgENWxfoZSoGaEhQJTw.png" },
    ],
  },
  {
    slug: "comply-control",
    ribbons: ["ui-ux"],
    chips: { ru: ["Айдентика", "Веб", "UI/UX"], en: ["Identity", "Web", "UI/UX"] },
    sections: ["projects"],
    hover: "./assets/video/comply-display.mp4",
    title: "Comply Control",
    year: "2025",
    cover: "./assets/cases-figma/project-card-02-source.png",
    subtitle: { ru: "Айдентика, сайт и UI/UX", en: "Brand Identity, Website & UI/UX" },
    tags: { ru: ["Айдентика", "Сайт", "UI/UX", "AI"], en: ["Identity", "Website", "UI/UX", "AI"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "ComplyControl",
    website: "https://complycontrol.ai/",
    behance: "https://www.behance.net/gallery/226297935/Comply-Control-Brand-Identity-Website-UIUX",
    summary: {
      ru: "ComplyControl — AI-платформа комплаенса для финансового сектора: мониторинг в реальном времени, умные проверки и выявление мошенничества в одной масштабируемой системе.",
      en: "ComplyControl is a cutting-edge AI compliance platform for the financial world — combining real-time monitoring, smart checks and fraud detection in one scalable system.",
    },
    credits: [],
    media: [
      "max_3840_webp/e0223c226297935.683f1fcc7af4b.png",
      "./assets/video/comply-logo.mp4",
      "max_3840_webp/bf2a2c226297935.683f1fcc76d43.png",
      "max_3840_webp/2534fd226297935.683f1fcc7c975.png",
      "./assets/video/comply-display.mp4",
      "fs/42c2c2226297935.683f0df9b62e4.gif",
      "max_3840_webp/146bae226297935.683f1fcc7bea5.png",
      "max_3840_webp/9f0c73226297935.683f29f07b819.png",
      "./assets/video/comply-generate.mp4",
      "max_3840_webp/15c004226297935.683f1fcc77a63.png",
      "fs_webp/9b9cae226297935.683ee65599bb7.png",
      "max_3840_webp/ef7ed4226297935.683f29f07b253.png",
      "./assets/video/comply-gradient.mp4",
      "fs/edc630226297935.683f0df9b6b3e.gif",
      "max_3840_webp/2e8849226297935.683f1fcc7a7d5.png",
      "max_3840_webp/9d052a226297935.683f29f07ab1c.png",
      "max_3840_webp/02439d226297935.683f1fcc7a01b.png",
      "max_3840_webp/3e6bbc226297935.683f1fcc79543.png",
      "max_3840_webp/e002ed226297935.683f29f0799dc.png",
      "max_3840_webp/7ccfab226297935.683f29f07a34f.png",
      "max_3840_webp/9075c3226297935.683f1fcc7c418.png",
      "max_3840_webp/89d252226297935.683f28f9eb07f.png",
      "max_3840_webp/f50011226297935.683f1fcc7905d.png",
      "max_3840_webp/8a5d08226297935.683f1fcc780a7.png",
      "max_3840_webp/a77bbe226297935.683f1fcc7647f.png",
      "max_3840_webp/b4ccb4226297935.683f289fc694a.png",
      "max_3840_webp/90ae54226297935.6840132c29038.png",
    ],
  },
  {
    slug: "mellow",
    chips: { ru: ["Айдентика", "Веб"], en: ["Identity", "Web"] },
    sections: ["projects"],
    hover: "./assets/video/mellow-logo.mp4",
    title: "Mellow",
    year: "2024",
    cover: "./assets/cases-figma/project-mellow.webp",
    subtitle: { ru: "Айдентика и сайт", en: "Brand Identity & Website" },
    tags: { ru: ["Айдентика", "Сайт", "B2B"], en: ["Identity", "Website", "B2B"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "Mellow",
    website: "https://www.mellow.io/",
    behance: "https://www.behance.net/gallery/200129363/Mellow-Brand-Identity-Website",
    summary: {
      ru: "Mellow соединяет компании с фрилансерами по всему миру: онбординг внештатных специалистов, постановка задач, выплаты в 100+ странах, подписание NDA и передача прав на результат работы.",
      en: "Mellow connects companies with freelancers around the world: onboarding contingent workers, assigning tasks, making payments in 100+ countries, signing NDAs and obtaining IP rights for the work.",
    },
    credits: [
      ["General Producer", "Anastasiya Pevets"],
      ["Design Director", "Elisey Soloviev"],
      ["Creative Producer", "Nikita Void"],
      ["Designers", "Tamirlan Azisov, Julia Arkhipova"],
      ["Case Production & Animation", "Maria Roshka"],
      ["Showcase", "Anton Maydurov, Maria Roshka"],
    ],
    media: [
      "max_3840_webp/4665af200129363.665da3c36de9f.png",
      "./assets/video/mellow-logo.mp4",
      "max_3840_webp/1f6fd6200129363.665dad099b3c2.png",
      "max_3840_webp/977d93200129363.665da3c370101.png",
      "fs/e164b1200129363.665da3c36ece3.gif",
      "max_3840_webp/3a3761200129363.665db07a9fe4b.png",
      "fs/1c70ab200129363.665da3c370886.gif",
      "max_3840_webp/92d4ad200129363.665db07a9f60e.png",
      "max_3840_webp/1cd5bd200129363.665da3c370d84.png",
      "max_3840_webp/306887200129363.665da3c36cca2.png",
      "max_3840_webp/86b5ad200129363.665da3c371563.png",
      "max_3840_webp/d31daa200129363.665da3c36d5bb.png",
      "max_3840_webp/2b6816200129363.665da3c371a43.png",
      "max_3840_webp/9df976200129363.665da3c36f280.png",
      "max_3840_webp/ebcb71200129363.665da9f5e4964.png",
    ],
  },
  {
    slug: "haqq",
    ribbons: ["ui-ux"],
    chips: { ru: ["Айдентика", "Веб", "Motion"], en: ["Identity", "Web", "Motion"] },
    sections: ["projects"],
    hover: "./assets/video/haqq-screen.mp4",
    title: "HAQQ",
    year: "2025",
    cover: "fs_webp/3e94f3219589137.67b4b4576ef76.png",
    subtitle: { ru: "Айдентика и сайт", en: "Brand Identity & Website" },
    tags: { ru: ["Айдентика", "Сайт", "Web3"], en: ["Identity", "Website", "Web3"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "HAQQ Network",
    website: "https://www.haqq.network/",
    behance: "https://www.behance.net/gallery/219589137/HAQQ-Brand-Identity-Website",
    summary: {
      ru: "HAQQ — этичная web3-сеть для разработчиков, валидаторов и open-source-контрибьюторов, которым важна устойчивость, а также для мусульманских инноваторов в сфере устойчивых финансов.",
      en: "HAQQ is an ethics-first web3 network that welcomes sustainability-centered developers, validators and open source contributors as well as Muslim innovators in sustainable finance.",
    },
    credits: [
      ["General Producer", "Anastasiya Pevets"],
      ["Design Director", "Elisey Soloviev"],
      ["Creative Producer", "Nikita Void"],
      ["Designers", "Tamirlan Azisov, Anastasia Murashkevich, Julie Arkhipova, Daria Shpylyk, Michael Daniliuk"],
      ["3D Modelling", "Irina Novikova"],
      ["Webflow Production", "Artem Kopytok, Anastasia Starodubtseva"],
      ["Case Production", "Maria Roshka, Almaz Zinnurov"],
    ],
    media: [
      "max_3840_webp/50e05f219589137.67bc63aad23df.png",
      "./assets/video/haqq-cube.mp4",
      "max_3840_webp/3e94f3219589137.67b4b4576ef76.png",
      "max_3840_webp/f817d7219589137.67b4b4577270b.png",
      "max_3840_webp/f05feb219589137.67bc61b39e766.png",
      "./assets/video/haqq-screen.mp4",
      "max_3840_webp/92eea8219589137.67bc72378ee01.png",
      "max_3840_webp/a8ce57219589137.67b4b45771a69.png",
      "max_3840_webp/dc5f6a219589137.67bc71d329803.png",
      "max_3840_webp/e94971219589137.67bc6722af4e1.png",
      "max_3840_webp/5d62a8219589137.67b4b4577220f.png",
      "max_3840_webp/7c14db219589137.67b4b45771590.png",
      "max_3840_webp/fee801219589137.67b4b4577042d.png",
      "max_3840_webp/b94d98219589137.67b4b45770e00.png",
      "max_3840_webp/ac934e219589137.67b4b45773b78.png",
    ],
  },
  {
    slug: "pt1",
    country: "Россия",
    chips: { ru: ["Айдентика", "Веб", "Разработка"], en: ["Identity", "Web", "Dev"] },
    sections: ["projects"],
    hover: "fs_webp/92aeac257775127.6ae336d74c64f.png",
    title: "PT1",
    year: "2026",
    cover: "./assets/cases/pt1-logo.webp",
    subtitle: { ru: "Айдентика, сайт и разработка", en: "Brand Identity, Website & Development" },
    tags: { ru: ["Айдентика", "Сайт", "Разработка", "VC"], en: ["Identity", "Website", "Development", "VC"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "PT1",
    website: "https://www.pt1.vc/",
    behance: "https://www.behance.net/gallery/257775127/PT1-Brand-Identity-Website-Development",
    summary: {
      ru: "PT1 — европейский венчурный фонд, который инвестирует на стадиях pre-seed и seed в основателей, перестраивающих физическую инфраструктуру Европы: энергосети, площадки и инфраструктуру. Капитал, отраслевая экспертиза и сеть операторов и владельцев активов.",
      en: "PT1 is a European venture capital fund investing at pre-seed and seed in the founders rebuilding Europe’s physical layer: its grids, its sites, its infrastructure. Capital, domain expertise, and a network of operators and asset owners.",
    },
    credits: [],
    media: [
      "max_3840_webp/92aeac257775127.6ae336d74c64f.png",
      "max_3840_webp/41b433257775127.6ae336d74f8b2.png",
      "max_3840_webp/af5e2d257775127.6ae336d74cf5c.png",
      "max_3840_webp/0fc07b257775127.6ae336d74f06c.png",
      "max_3840_webp/a36778257775127.6ae336d74e81b.png",
      "max_3840_webp/ac56d8257775127.6ae336d74fca4.png",
      "max_3840_webp/a0da39257775127.6ae336d7514c9.png",
      "max_3840_webp/0632df257775127.6ae336d74ec61.png",
      "max_3840_webp/5c77f7257775127.6ae336d74f479.png",
      "max_3840_webp/36fcb6257775127.6ae33eefc53dd.png",
      "max_3840_webp/7a1e74257775127.6ae336d74cae6.png",
      "max_3840_webp/5fea6c257775127.6ae336d74d43d.png",
      "max_3840_webp/5ea4d4257775127.6ae336d75048c.png",
      "max_3840_webp/3688e8257775127.6ae336d74e368.png",
      "max_3840_webp/3034ba257775127.6ae336d74d95d.png",
      "max_3840_webp/386b14257775127.6ae336d74c0e4.png",
      "max_3840_webp/4c72fb257775127.6ae336d74dec8.png",
      "max_3840_webp/a1c09a257775127.6ae336d750e91.png",
      "max_3840_webp/9da246257775127.6ae336d7508d8.png",
      "max_3840_webp/95b758257775127.6ae37797456d1.png",
    ],
  },
  {
    slug: "kinescope",
    country: "Россия",
    chips: { ru: ["Айдентика", "Веб"], en: ["Identity", "Web"] },
    sections: ["projects"],
    hover: "./assets/video/kinescope-hero.mp4",
    title: "Kinescope 2.0",
    year: "2025",
    cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/38daba240130525.Y3JvcCwxNjE2LDEyNjQsMCww.png",
    subtitle: { ru: "Айдентика и сайт", en: "Brand Identity & Website" },
    tags: { ru: ["Айдентика", "Ребрендинг", "Сайт"], en: ["Identity", "Rebranding", "Website"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "Kinescope",
    website: "https://www.kinescope.com/",
    behance: "https://www.behance.net/gallery/240130525/Kinescope-20-Brand-Identity-Website",
    summary: {
      ru: "Kinescope — видеоплатформа для e-commerce, EdTech, продакшн-команд и авторов: одно место, чтобы хранить, встраивать и транслировать видео, управлять доступом и анализировать результаты.",
      en: "Kinescope is a video platform for e-commerce, EdTech, production teams, and solo creators – a single place to store, embed, stream, control access, and analyze performance. One powerful tool for everything video.",
    },
    credits: [],
    media: [
      "max_3840_webp/e24be4240130525.69382c95b15d2.png",
      "./assets/video/kinescope-hero.mp4",
      "max_3840_webp/9f81e1240130525.69382c95b7170.png",
      "max_3840_webp/e10d34240130525.69382c95b5ae4.png",
      "max_3840_webp/1ca5a2240130525.6939e03c308be.png",
      "max_3840_webp/369b7e240130525.69382c95b203e.png",
      "max_3840_webp/14a02e240130525.69382c95b8815.png",
      "max_3840_webp/855d5e240130525.69382c95b47de.png",
      "max_3840_webp/10704b240130525.69382c95b8035.png",
      "max_3840_webp/89a763240130525.69382c95b51a6.png",
      "max_3840_webp/5f1d16240130525.69382c95b2916.png",
      "max_3840_webp/79620b240130525.69382c95b95e1.png",
      "max_3840_webp/6965b6240130525.694bccc26ab8b.png",
      "max_3840_webp/aa71d8240130525.69382c95b337e.png",
      "max_3840_webp/1b2c12240130525.69382c95b8ef2.png",
      "max_3840_webp/f0f96f240130525.69382c95b62a8.png",
      "max_3840_webp/ddd386240130525.69382c95b9fea.png",
      "max_3840_webp/3f2ece240130525.694bcc40868c5.png",
    ],
  },
  {
    slug: "luminous-labs",
    country: "Германия",
    ribbons: ["best"],
    chips: { ru: ["Айдентика", "Веб", "3D"], en: ["Identity", "Web", "3D"] },
    sections: ["projects"],
    hover: "./assets/video/luminous-watch.mp4",
    title: "Luminous Labs",
    year: "2024",
    cover: "fs_webp/e0989f215296101.67689b0d861b5.png",
    subtitle: { ru: "Айдентика и сайт", en: "Brand Identity & Website" },
    tags: { ru: ["Айдентика", "Сайт", "3D", "Health tech"], en: ["Identity", "Website", "3D", "Health tech"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "Luminous Labs",
    website: "https://www.luminouslabs.health/",
    behance: "https://www.behance.net/gallery/215296101/Luminous-Labs-Brand-Identity-Website",
    summary: {
      ru: "Luminous Labs выпускает лампы для красной светотерапии, которые помогают поддерживать здоровье и восстанавливаться с помощью световых технологий.",
      en: "Luminous Labs specializes in high-quality red light therapy lamps designed to support wellness and promote natural healing through innovative light technology.",
    },
    credits: [
      ["General Producer", "Asya Pevets"],
      ["Design Director", "Elisey Soloviev"],
      ["Producers", "Andrew Kravtsov, Alyona Belyakova"],
      ["Designers", "Anna Alimova, Daria Shpylyk, Tamirlan Azisov"],
      ["3D Modelling", "Ira Novikova, Anton Denisov"],
      ["Webflow Production", "Artem Kuznetsov, Anna Kuznetsova, Anastasia Starodubtseva"],
      ["Case Production", "Maria Roshka"],
    ],
    media: [
      "max_3840_webp/e0989f215296101.67689b0d861b5.png",
      "./assets/video/luminous-watch.mp4",
      "max_3840_webp/5f6801215296101.67689b0d803c9.png",
      "max_3840_webp/6897b0215296101.67689b0d86f2d.png",
      "max_3840_webp/054437215296101.67689b0d876e4.png",
      "max_3840_webp/4171fd215296101.67689b0d813aa.png",
      "max_3840_webp/aab393215296101.67689b0d8a56c.png",
      "max_3840_webp/d24945215296101.67689b0d825e5.png",
      "max_3840_webp/177954215296101.67689b0d869b7.png",
      "max_3840_webp/06ca8b215296101.67689b0d8c20a.png",
      "max_3840_webp/01fa7d215296101.67689b0d832b7.png",
      "max_3840_webp/e983ed215296101.67689b0d84f2e.png",
      "max_3840_webp/151f64215296101.67689b0d82090.png",
      "max_3840_webp/71e731215296101.67689b0d8826a.png",
      "max_3840_webp/9b4252215296101.67689b0d856c5.png",
      "max_3840_webp/7c4dfe215296101.67689b0d8bc93.png",
      "max_3840_webp/dbad4e215296101.67689b0d83a90.png",
      "max_3840_webp/eb2d8b215296101.67689b0d849c5.png",
      "max_3840_webp/26bbb4215296101.67689b0d894f8.png",
      "max_3840_webp/a9eb25215296101.67689b0d81b43.png",
      "max_3840_webp/5d445e215296101.67689b0d85bea.png",
      "max_3840_webp/81cd07215296101.67689b0d7fb8b.png",
      "max_3840_webp/108351215296101.67689b0d82d59.png",
      "max_3840_webp/ead6d7215296101.67689b0d80bbc.png",
      "max_3840_webp/a2a7b3215296101.67689b0d88cd0.png",
      "max_3840_webp/49d128215296101.67689b0d84256.png",
      "max_3840_webp/b72272215296101.67689b0d8878b.png",
      "max_3840_webp/a6d461215296101.67689b0d89a3c.png",
      "max_3840_webp/7fca2e215296101.67689b0d8c77b.png",
      "max_3840_webp/8d4e2d215296101.67689b0d87c61.png",
      "max_3840_webp/7689c6215296101.67689b0d8d4b0.png",
      "max_3840_webp/82059e215296101.67689b0d8df7c.png",
      "max_3840_webp/c10069215296101.67689b0d8da10.png",
      "max_3840_webp/276b4a215296101.67689b0d8cf08.png",
      "max_3840_webp/d8ff03215296101.67689b0d8b3ae.png",
    ],
  },
  {
    slug: "monite",
    country: "Германия",
    chips: { ru: ["Айдентика", "Веб", "Motion"], en: ["Identity", "Web", "Motion"] },
    sections: ["projects"],
    hover: "./assets/video/monite-logo.mp4",
    title: "Monite",
    year: "2024",
    cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/af7179208382331.Y3JvcCwzMjMyLDI1MjgsMCww.png",
    subtitle: { ru: "Айдентика и сайт", en: "Brand Identity & Website" },
    tags: { ru: ["Айдентика", "Сайт", "Fintech"], en: ["Identity", "Website", "Fintech"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "Monite",
    website: "https://monite.com/",
    behance: "https://www.behance.net/gallery/208382331/Monite-Brand-Identity-Website",
    summary: {
      ru: "Малый и средний бизнес всё ещё ведёт финансы на бумаге, в Excel и в 5+ сторонних сервисах и теряет на этом до 5% выручки. Monite превращает B2B-платформы, необанки и финтехи в суперприложения с автоматическим выставлением счетов, оплатой счетов и B2B-платежами.",
      en: "SMBs still manage their finance on paper, Excel and 5+ external tools, resulting in 5% revenue loss. Monite wants to turn B2B platforms, neobanks, and fintechs into super-apps that solve this problem with automated invoicing, payables, and B2B payments.",
    },
    credits: [
      ["General Producer", "Anastasiya Pevets"],
      ["Design Director", "Elisey Soloviev"],
      ["Creative Producer", "Andrew Kravtsov"],
      ["Designers", "Daria Shpylyk, Anna Alimova, Tamirlan Azisov, Irina Novikova, Julia Arkhipova"],
      ["Case Production & Animation", "Maria Roshka, Almaz Zinnurov"],
    ],
    media: [
      "max_3840_webp/183a3b208382331.670fb1ffdeb1c.png",
      "./assets/video/monite-logo.mp4",
      "max_3840_webp/44fb8a208382331.670fb1ffde5d8.png",
      "max_3840_webp/54c3d7208382331.670fb1ffdde54.png",
      "max_3840_webp/fdd2f2208382331.66ed797f34eff.png",
      "max_3840_webp/3e7e2c208382331.670fb3fd25e18.png",
      "max_3840_webp/96f6b9208382331.66ed797f32d06.png",
      "max_3840_webp/ca8321208382331.66ed797f3164e.png",
      "max_3840_webp/d9f689208382331.670f85f414cab.png",
      "max_3840_webp/ccd17f208382331.670f85f4145ae.png",
      "max_3840_webp/0543ec208382331.670f85f412153.png",
      "max_3840_webp/2cff63208382331.670f85f4151f2.png",
      "max_3840_webp/d5d643208382331.670f85f412f3a.png",
      "max_3840_webp/b6900c208382331.670f85f413e9e.png",
      "max_3840_webp/086978208382331.670f85f415904.png",
      "max_3840_webp/d65158208382331.66ed797f31d3c.png",
    ],
  },
  {
    slug: "jeniqo",
    chips: { ru: ["Айдентика", "Логотип"], en: ["Identity", "Logo"] },
    sections: ["projects"],
    hover: "./assets/cases/jeniqo-hover.webp",
    title: "Jeniqo",
    year: "2025",
    cover: "./assets/cases/jeniqo-cover.webp",
    subtitle: { ru: "Айдентика для видеоблога", en: "Identity for a video blog" },
    tags: { ru: ["Айдентика", "Логотип", "Гайдлайн"], en: ["Identity", "Logo", "Guidelines"] },
    role: { ru: "Дизайнер", en: "Designer" },
    client: "Jeniqo",
    website: "",
    behance: "",
    telegram: "https://t.me/meelk_tea/1227",
    summary: {
      ru: "Фирменный стиль для Жени — автора лайв-влогов на YouTube и видеографа, который снимает и монтирует проекты для брендов. Вместе придумали логотип, цвета, шрифт и его обработку, а также систему тегов для превью и постов.",
      en: "An identity for Zhenya, a YouTube live-vlogger and videographer who shoots and edits projects for brands. Together we came up with the logo, colours, type treatment and a system of tags for thumbnails and posts.",
    },
    credits: [],
    media: [],
    article: [
      { img: "./assets/cases/jeniqo-1.webp" },
      { p: { ru: "Женя снимает живые влоги на YouTube и делает видео для брендов. Проект получился коротким и очень лёгким: скорее отдых, чем работа, и, кажется, это видно по результату.", en: "Zhenya shoots live vlogs on YouTube and makes videos for brands. The project was short and easy-going, more of a break than a job, and I think it shows in the result." } },
      { img: "./assets/cases/jeniqo-5.webp", cap: { ru: "Настроение: плёнка, улица, кофе, велосипед", en: "Mood: film, streets, coffee, bikes" } },
      { h: { ru: "Логотип", en: "Logo" } },
      { p: { ru: "Мягкий рукописный логотип и знак — силуэт в кепке. Сокращённую версию выравниваем вручную, чтобы она смотрелась ровно в квадратных и круглых форматах.", en: "A soft hand-drawn wordmark and a sign: a silhouette in a cap. The short version is aligned by eye so it sits right in square and round formats." } },
      { img: "./assets/cases/jeniqo-2.webp" },
      { img: "./assets/cases/jeniqo-slide-6.webp" },
      { img: "./assets/cases/jeniqo-slide-17.webp" },
      { h: { ru: "Теги", en: "Tags" } },
      { p: { ru: "Для разных форматов канала — свои теги: vlog, live, podcast. Они собираются из того же знака и работают на превью, в постах и сторис.", en: "Each format of the channel gets its own tag: vlog, live, podcast. They are built from the same sign and work on thumbnails, posts and stories." } },
      { img: "./assets/cases/jeniqo-6.webp" },
      { img: "./assets/cases/jeniqo-slide-8.webp" },
      { h: { ru: "Шрифт и применение", en: "Type and usage" } },
      { p: { ru: "Единственный шрифт — Inter. Для превью придумали простую обработку: крупный заголовок, плотный трекинг и правило, как вписывать графику внутрь текста.", en: "Inter is the only typeface. For thumbnails we set up a simple treatment: a large headline, tight tracking and a rule for placing graphics inside the text." } },
      { img: "./assets/cases/jeniqo-slide-10.webp" },
      { img: "./assets/cases/jeniqo-slide-13.webp" },
      { img: "./assets/cases/jeniqo-slide-12.webp" },
      { img: "./assets/cases/jeniqo-3.webp" },
      { img: "./assets/cases/jeniqo-slide-15.webp" },
    ],
  },
  {
    slug: "isptech",
    country: "Россия",
    chips: { ru: ["Айдентика", "Веб"], en: ["Identity", "Web"] },
    sections: ["projects"],
    hover: "./assets/cases/isptech-hover.webp",
    title: "ISPTECH",
    year: "2025",
    cover: "./assets/cases-figma/project-isptech.webp",
    subtitle: { ru: "Айдентика и сайт", en: "Brand Identity & Website" },
    tags: { ru: ["Айдентика", "Сайт", "Гайдлайн", "Space tech"], en: ["Identity", "Website", "Guidelines", "Space tech"] },
    role: { ru: "Дизайнер в команде Embacy", en: "Designer at Embacy" },
    client: "ISPTech",
    website: "https://www.isptech.space/",
    behance: "",
    summary: {
      ru: "ISPTech разрабатывает двигательные установки для спутников и космических аппаратов эпохи NewSpace: на нетоксичном топливе, надёжные и с короткими сроками поставки. Мы собрали айдентику вокруг идеи движения по орбите — знак-траектория, глубокий космос и свечение атмосферы, — сделали сайт и гайдлайн, по которому команда развивает бренд дальше.",
      en: "ISPTech builds propulsion systems for satellites and spacecraft of the NewSpace age: non-toxic propellants, robust technology and short lead times. We built the identity around the idea of orbital motion — a trajectory mark, deep space and the glow of the atmosphere — and designed the website and the guidelines the team uses to grow the brand.",
    },
    credits: [],
    media: [
      "./assets/cases/isptech-home.webp",
      {
        type: "grid",
        items: [
          "./assets/cases/isptech-web.webp",
          "./assets/cases/isptech-web-grid.webp",
          "./assets/cases/isptech-web-mobile.webp",
          "./assets/cases/isptech-phone.webp",
          "./assets/cases/isptech-instagram.webp",
          "./assets/cases/isptech-event.webp",
          "./assets/cases/isptech-s-logo.webp",
          "./assets/cases/isptech-s-logo-options.webp",
          "./assets/cases/isptech-s-color.webp",
          "./assets/cases/isptech-s-type.webp",
          "./assets/cases/isptech-s-graphics.webp",
          "./assets/cases/isptech-s-marketing.webp",
        ],
      },
    ],
  },
{
  "slug": "in-between",
  "chips": {
    "ru": [
      "Видео",
      "Личное"
    ],
    "en": [
      "Film",
      "Personal"
    ]
  },
  "sections": [
    "canvas"
  ],
  "hover": "./assets/video/in-between/bosphorus-preview.mp4",
  "hoverPoster": "./assets/video/in-between/bosphorus.webp",
  "title": "Между делом",
  "titleEn": "In Between",
  "previewStack": ["./assets/canvas-stacks/in-between-left-square.webp", "./assets/canvas-stacks/in-between-center.webp", "./assets/canvas-stacks/in-between-right.webp"],
  "year": "",
  "cover": "./assets/video/in-between/bosphorus.webp",
  "subtitle": {
    "ru": "Личный видеодневник",
    "en": "A personal video diary"
  },
  "tags": {
    "ru": [
      "Видео",
      "Съёмка",
      "Монтаж",
      "Цвет"
    ],
    "en": [
      "Film",
      "Cinematography",
      "Editing",
      "Colour"
    ]
  },
  "role": {
    "ru": "Съёмка и монтаж",
    "en": "Filming & editing"
  },
  "client": {
    "ru": "Личный проект",
    "en": "Personal project"
  },
  "website": "",
  "behance": "",
  "summary": {
    "ru": "Между работой и повседневными делами снимаю то, что хочется запомнить: свет на воде, улицы незнакомого города, дорогу и маленькие паузы. Здесь — короткие видеозарисовки из поездок. Без большого сюжета, просто моменты и настроение.",
    "en": "Between work and everyday life, I film things I want to remember: light on the water, unfamiliar streets, the road and small pauses. A collection of short films from my travels. No big story, just moments and a feeling."
  },
  "credits": [],
  "media": [
    {
      "type": "film-grid",
      "items": [
        {
          "src": "./assets/video/in-between/last-light.mp4",
          "poster": "./assets/video/in-between/last-light.webp",
          "title": {
            "ru": "Последний свет",
            "en": "Last light"
          },
          "duration": "0:15",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/bosphorus.mp4",
          "poster": "./assets/video/in-between/bosphorus.webp",
          "title": {
            "ru": "Босфор",
            "en": "Bosphorus"
          },
          "duration": "0:11",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/yellow-taxis.mp4",
          "poster": "./assets/video/in-between/yellow-taxis.webp",
          "title": {
            "ru": "Жёлтые такси",
            "en": "Yellow taxis"
          },
          "duration": "0:12",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/through-the-streets.mp4",
          "poster": "./assets/video/in-between/through-the-streets.webp",
          "title": {
            "ru": "Между улиц",
            "en": "Between streets"
          },
          "duration": "0:13",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/by-the-water.mp4",
          "poster": "./assets/video/in-between/by-the-water.webp",
          "title": {
            "ru": "У воды",
            "en": "By the water"
          },
          "duration": "0:24",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/passing-ships.mp4",
          "poster": "./assets/video/in-between/passing-ships.webp",
          "title": {
            "ru": "Проходящие корабли",
            "en": "Passing ships"
          },
          "duration": "0:11",
          "portrait": true
        },
        {
          "src": "./assets/video/in-between/fishermen.mp4",
          "poster": "./assets/video/in-between/fishermen.webp",
          "title": {
            "ru": "Рыбаки",
            "en": "Fishermen"
          },
          "duration": "0:11",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/neighbourhood.mp4",
          "poster": "./assets/video/in-between/neighbourhood.webp",
          "title": {
            "ru": "По соседству",
            "en": "Around the corner"
          },
          "duration": "0:12",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/evening-mosque.mp4",
          "poster": "./assets/video/in-between/evening-mosque.webp",
          "title": {
            "ru": "Вечер у мечети",
            "en": "Evening by the mosque"
          },
          "duration": "0:09",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/from-the-ferry.mp4",
          "poster": "./assets/video/in-between/from-the-ferry.webp",
          "title": {
            "ru": "С парома",
            "en": "From the ferry"
          },
          "duration": "0:09",
          "portrait": true
        },
        {
          "src": "./assets/video/in-between/ferry-tea.mp4",
          "poster": "./assets/video/in-between/ferry-tea.webp",
          "title": {
            "ru": "Чай на пароме",
            "en": "Tea on the ferry"
          },
          "duration": "0:06",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/coffee-break.mp4",
          "poster": "./assets/video/in-between/coffee-break.webp",
          "title": {
            "ru": "На кофе",
            "en": "Coffee break"
          },
          "duration": "0:18",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/courtyard.mp4",
          "poster": "./assets/video/in-between/courtyard.webp",
          "title": {
            "ru": "Во дворе",
            "en": "In the courtyard"
          },
          "duration": "0:11",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/under-the-dome.mp4",
          "poster": "./assets/video/in-between/under-the-dome.webp",
          "title": {
            "ru": "Под куполом",
            "en": "Under the dome"
          },
          "duration": "0:12",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/above-the-city.mp4",
          "poster": "./assets/video/in-between/above-the-city.webp",
          "title": {
            "ru": "Над городом",
            "en": "Above the city"
          },
          "duration": "0:11",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/after-dark.mp4",
          "poster": "./assets/video/in-between/after-dark.webp",
          "title": {
            "ru": "После заката",
            "en": "After sunset"
          },
          "duration": "0:19",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/night-walk.mp4",
          "poster": "./assets/video/in-between/night-walk.webp",
          "title": {
            "ru": "Ночная прогулка",
            "en": "Night walk"
          },
          "duration": "0:24",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/side-streets.mp4",
          "poster": "./assets/video/in-between/side-streets.webp",
          "title": {
            "ru": "Переулки",
            "en": "Side streets"
          },
          "duration": "0:09",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/across-the-strait.mp4",
          "poster": "./assets/video/in-between/across-the-strait.webp",
          "title": {
            "ru": "Через пролив",
            "en": "Across the strait"
          },
          "duration": "0:13",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/waves.mp4",
          "poster": "./assets/video/in-between/waves.webp",
          "title": {
            "ru": "Волны",
            "en": "Waves"
          },
          "duration": "0:19",
          "portrait": false
        },
        {
          "src": "./assets/video/in-between/on-the-road.mp4",
          "poster": "./assets/video/in-between/on-the-road.webp",
          "title": {
            "ru": "В дороге",
            "en": "On the road"
          },
          "duration": "0:31",
          "portrait": false
        }
      ]
    }
  ]
},
  {
    slug: "overlock",
    previewStack: ["./assets/canvas-stacks/overlock-left-square.webp", "./assets/canvas-stacks/overlock-center.webp", "./assets/canvas-stacks/overlock-right.webp"],
    chips: { ru: ["Брендинг", "UI", "AI"], en: ["Branding", "UI", "AI"] },
    sections: ["canvas"],
    hover: "./assets/cases/malbert-overlock-card.png",
    title: "OVERLOCK",
    year: "2025",
    cover: "fs_webp/e0ca6e225316107.681b1c4acfe13.png",
    subtitle: { ru: "Брендинг игры и UI", en: "Game Branding & UI" },
    tags: { ru: ["Личный проект", "Брендинг", "UI", "AI"], en: ["Personal", "Branding", "UI", "AI"] },
    role: { ru: "Автор проекта", en: "Solo project" },
    client: { ru: "Личный проект", en: "Personal project" },
    website: "",
    behance: "https://www.behance.net/gallery/225316107/OVERLOCK-Game-Branding-UI",
    summary: {
      ru: "Хотелось выйти за рамки привычных задач и попробовать совершенно новую область — брендинг игры. Логотип, персонажи, интерфейсы, AI-визуалы и анимация: проект про расширение границ собственного мышления и поиск новых идей.",
      en: "The goal was to step outside my usual design tasks and explore an entirely new area — game branding. Logo, characters, UI, AI visuals and animation: a project about pushing the boundaries of my creative thinking and finding new ideas.",
    },
    credits: [],
    media: [
      "fs_webp/503adb225316107.681b1c4ad0a18.png",
      "fs_webp/89e96c225316107.681b1c4ace1bd.png",
      "fs_webp/8d969c225316107.681b1c4ad2ebd.png",
      "fs_webp/ffabaf225316107.681b1c4acf4da.png",
      "fs_webp/4a5df2225316107.681b1c4ad1a4a.png",
      "fs_webp/175881225316107.681b1c4ad0571.png",
      "fs_webp/e0ca6e225316107.681b1c4acfe13.png",
      "fs_webp/5f0e4f225316107.681b1c4acdaa6.png",
      "fs_webp/5cc749225316107.681b1c4acf96a.png",
      "fs_webp/2ea472225316107.681b1c4ad2323.png",
      "fs_webp/dadbfd225316107.681b1c4ad15c9.png",
      "fs_webp/e2a7d0225316107.681b1c4ad3aa1.png",
      "fs_webp/ca1b36225316107.681b254850c0f.png",
      "fs_webp/7090f8225316107.681b1c4ad1126.png",
      "fs_webp/7f0efc225316107.681b1c4acd2b1.png",
      "fs_webp/9203b4225316107.681b1c4ad1eb5.png",
      "fs_webp/ad3b35225316107.681b1c4ad278b.png",
      "fs_webp/4e4f36225316107.681b1c4ad3354.png",
      "fs_webp/b350ad225316107.681b1c4ace8a9.png",
    ],
  },
  {
    slug: "turk",
    country: "Россия",
    previewStack: ["./assets/canvas-stacks/turk-left-square.webp", "./assets/canvas-stacks/turk-center.webp", "./assets/canvas-stacks/turk-right.webp"],
    chips: { ru: ["AI", "Motion"], en: ["AI", "Motion"] },
    sections: ["canvas"],
    hover: "./assets/cases/turk-hover.mp4",
    title: "Turk",
    year: "2026",
    cover: "./assets/cases/malbert-turk-card.webp",
    subtitle: { ru: "AI-фильм", en: "AI short film" },
    tags: { ru: ["Личный проект", "Midjourney", "Seedance"], en: ["Personal", "Midjourney", "Seedance"] },
    role: { ru: "Автор проекта", en: "Solo project" },
    client: { ru: "Личный проект", en: "Personal project" },
    website: "",
    behance: "",
    telegram: "https://t.me/meelk_tea/1313",
    summary: {
      ru: "Короткий фильм про всадника с беркутом. Весь январь тестировал Midjourney: собрал серию кадров в одной стилистике, а затем анимировал их в Seedance 1.0. Не все детали совпадают от кадра к кадру, но общее настроение получилось цельным.",
      en: "A short film about a rider with a golden eagle. I spent January testing Midjourney: built a series of frames in one style, then animated them with Seedance 1.0. Not every detail matches from shot to shot, but the overall mood holds together.",
    },
    credits: [],
    media: [
      "./assets/cases/turk-film.mp4",
      "./assets/cases/turk-rider.webp",
      { type: "pair", items: ["./assets/cases/turk-frame-2.webp", "./assets/cases/turk-frame-14.webp"] },
      { type: "pair", items: ["./assets/cases/turk-frame-20.webp", "./assets/cases/turk-frame-25.webp"] },
    ],
  },
  {
    slug: "icons-challenge",
    country: "Россия",
    previewStack: ["./assets/canvas-stacks/icons-left-square.webp", "./assets/canvas-stacks/icons-center.webp", "./assets/canvas-stacks/icons-right.webp"],
    chips: { ru: ["Иконки"], en: ["Icons"] },
    sections: ["canvas"],
    hover: "",
    title: "Icons Challenge",
    year: "2024",
    cover: "./assets/cases/icons-challenge-cover.webp",
    subtitle: { ru: "Иконки приложений", en: "App icons" },
    tags: { ru: ["Личный проект", "Иконки"], en: ["Personal", "Icons"] },
    role: { ru: "Автор проекта", en: "Solo project" },
    client: { ru: "Личный проект", en: "Personal project" },
    website: "",
    behance: "",
    summary: {
      ru: "Челлендж: 30 иконок приложений в разных стилях — от стекла и металла до плоских и объёмных форм.",
      en: "A challenge: 30 app icons in different styles, from glass and metal to flat and dimensional shapes.",
    },
    credits: [],
    media: [{ type: "grid", variant: "icons", cols: 6, items: [
        "./assets/cases/icons/icon-01.webp",
        "./assets/cases/icons/icon-02.webp",
        "./assets/cases/icons/icon-03.webp",
        "./assets/cases/icons/icon-04.webp",
        "./assets/cases/icons/icon-05.webp",
        "./assets/cases/icons/icon-06.webp",
        "./assets/cases/icons/icon-07.webp",
        "./assets/cases/icons/icon-08.webp",
        "./assets/cases/icons/icon-09.webp",
        "./assets/cases/icons/icon-10.webp",
        "./assets/cases/icons/icon-11.webp",
        "./assets/cases/icons/icon-12.webp",
        "./assets/cases/icons/icon-13.webp",
        "./assets/cases/icons/icon-14.webp",
        "./assets/cases/icons/icon-15.webp",
        "./assets/cases/icons/icon-16.webp",
        "./assets/cases/icons/icon-17.webp",
        "./assets/cases/icons/icon-18.webp",
        "./assets/cases/icons/icon-19.webp",
        "./assets/cases/icons/icon-20.webp",
        "./assets/cases/icons/icon-21.webp",
        "./assets/cases/icons/icon-22.webp",
        "./assets/cases/icons/icon-23.webp",
        "./assets/cases/icons/icon-24.webp",
        "./assets/cases/icons/icon-25.webp",
        "./assets/cases/icons/icon-26.webp",
        "./assets/cases/icons/icon-27.webp",
        "./assets/cases/icons/icon-28.webp",
        "./assets/cases/icons/icon-29.webp",
        "./assets/cases/icons/icon-30.webp",
      ] }],
  },
];
