export type VideoCategory = "vlogs" | "horror" | "valorant" | "cs2" | "streams";

export interface CuratedVideo {
  id: string;
  title: string;
  publishedAt: string;
  category: VideoCategory;
  categoryLabel: string;
  url: string;
  thumbnail: string;
  featured?: boolean;
  note?: string;
}

export interface SocialLinkItem {
  id: "twitch" | "instagram" | "youtube" | "telegram";
  name: string;
  handle: string;
  href: string;
  description: string;
  previewImage: string;
  previewAlt: string;
  previewCaption: string;
}

export interface DonateOption {
  id: "donationalerts" | "kzdon";
  name: string;
  href: string;
  regionLabel: string;
  description: string;
  ctaLabel: string;
}

export interface VerifiedFact {
  label: string;
  value: string;
}

/**
 * Централизованная конфигурация сайта Kazaxessa.
 * Все тексты, ссылки, фотографии, палитра и видео редактируются здесь
 * без необходимости переписывать компоненты.
 */
export const siteConfig = {
  brand: {
    nickname: "kazaxessa",
    displayTitle: "KAZAXESSA",
    realName: "Айя",
    jerseyNumber: "18",
    location: "Актобе — Астана, Казахстан",
    copyrightYear: "2026",
  },

  seo: {
    title: "kazaxessa — Айя | Стримы, CS2, Valorant и личное пространство",
    description:
      "Персональный сайт стримерши Kazaxessa (Айя). Прямые эфиры на Twitch, видео с YouTube, Telegram-сообщество и поддержка стримов.",
    ogImage: "/images/kazaxessa/hero-stream.jpg",
    locale: "ru_RU",
  },

  /**
   * Палитра бренда — используется в CSS-переменных (globals.css).
   * Если нужно обновить акцент, достаточно поменять здесь и в :root.
   */
  palette: {
    nightBg: "#0D0C10",
    surfaceBg: "#16131C",
    galleryBg: "#ECEBF0",
    chalkFg: "#F2EEE9",
    mutedFg: "#9C94A8",
    irisAccent: "#C09BF8",
    irisDeep: "#A57BE8",
    blushAccent: "#DF92B8",
  },

  navigation: [
    { label: "О себе", href: "#about" },
    { label: "Эфир", href: "#live" },
    { label: "Видео", href: "#videos" },
    { label: "Соцсети", href: "#socials" },
    { label: "Поддержка", href: "#support" },
    { label: "Telegram", href: "#community" },
  ],

  links: {
    twitch: "https://www.twitch.tv/kazaxessa",
    instagram: "https://www.instagram.com/kazaxessa/",
    youtube: "https://www.youtube.com/channel/UCc3hjQ6iQe-TbrqTlrAgDZw",
    telegram: "https://t.me/kazaxessa",
    faceit: "https://www.faceit.com/ru/players/kazaxessa",
    donationalerts: "https://www.donationalerts.com/r/kazaxessa",
    kzdon: "https://kzdon.kz/kazaxessa",
  },

  faceit: {
    nickname: "kazaxessa",
    profileUrl: "https://www.faceit.com/ru/players/kazaxessa",
    game: "CS2",
    fallback: {
      level: 5,
      elo: 1114,
      region: "EU",
      country: "KZ",
    },
  },

  twitch: {
    channel: "kazaxessa",
    url: "https://www.twitch.tv/kazaxessa",
    sectionHeading: "Прямой эфир",
    liveFallbackHeadline: "Kazaxessa сейчас в прямом эфире",
    liveFallbackCopy:
      "Стрим уже идёт — запускай плеер прямо на сайте или переходи на Twitch, чтобы залететь в чат.",
    unknownHeadline: "Трансляция на Twitch",
    unknownCopy:
      "Открой встроенный плеер прямо здесь — если эфир сейчас идёт, стрим запустится сразу. Анонсы и время старта всегда сначала выходят в Telegram.",
    offlineHeadline: "Сейчас трансляция не идёт",
    offlineCopy:
      "Плеер можно открыть прямо здесь — когда эфир запустится, поток подхватится автоматически. Анонсы и время старта всегда сначала выходят в Telegram.",
    launchPlayerCta: "Открыть плеер здесь",
    openTwitchCta: "Смотреть на Twitch",
    offlineBackdrop: "/images/kazaxessa/arena-front.jpg",
    offlineBackdropAlt: "Айя (kazaxessa) на арене PGL Astana в джерси #18",
  },

  youtube: {
    channelId: "UCc3hjQ6iQe-TbrqTlrAgDZw",
    handle: "@kazaxessaa",
    url: "https://www.youtube.com/channel/UCc3hjQ6iQe-TbrqTlrAgDZw",
    /** Видео, которые не показываются автоматически из RSS на главной */
    excludedIds: ["M79XJ-W9Z0E", "ZW3PmPP_QUQ", "HxRT_cEK5S0"] as string[],
    /** Автоматически подхватывать только новые ролики после этой даты */
    autoSyncAfter: "2025-07-28",
  },

  hero: {
    signature: "Айя",
    lead: "CS2, Valorant и ночные хорроры в прямом эфире. Живые стримы из Астаны — без наигранности, с киберспортом и своим настроением.",
    primaryCta: {
      label: "Смотреть Twitch",
      href: "https://www.twitch.tv/kazaxessa",
    },
    secondaryCta: {
      label: "Поддержать",
      href: "#support",
    },
    mainPhoto: {
      src: "/images/kazaxessa/hero-stream.jpg",
      alt: "Айя (kazaxessa) за микрофоном на стриме",
      width: 800,
      height: 600,
    },
    insetPhoto: {
      src: "/images/kazaxessa/arena-jersey-back.jpg",
      alt: "Джерси #18 с ником kazaxessa на арене PGL Astana",
      caption: "#18 — арена",
      width: 600,
      height: 800,
    },
  },

  about: {
    heading: "Кто за экраном",
    paragraphs: [
      "Меня зовут Айя. Я из Казахстана, стримерша на Twitch.",
      "На эфирах играю в CS2 и Valorant, катаю турнирные и шоу-матчи, а вечером часто переходим в Dead by Daylight, Phasmophobia, Escape the Backrooms или просто смотрим фильмы вместе с чатом.",
      "Это место — не витрина и не пресс-кит. Здесь собрано всё, чем я живу: стримы, видео на память, соцсети и ссылка в наш Telegram.",
    ],
    facts: [
      { label: "Имя", value: "Айя (kazaxessa)" },
      { label: "География", value: "Актобе — Астана, Казахстан" },
      { label: "Основные игры", value: "CS2, Valorant, Dead by Daylight, кооп-хорроры" },
    ] satisfies VerifiedFact[],
    photos: {
      primary: {
        src: "/images/kazaxessa/istanbul-golden.jpg",
        alt: "Айя на закате в Стамбуле",
        caption: "Стамбул, закат",
        width: 533,
        height: 800,
      },
      secondary: {
        src: "/images/kazaxessa/paris-louvre.jpg",
        alt: "Айя на площади у Лувра в Париже",
        caption: "Париж",
        width: 800,
        height: 533,
      },
      fanart: {
        src: "/images/kazaxessa/fanart-1nsomi.jpg",
        alt: "Фан-арт портрет kazaxessa от подписчицы 1nsomi",
        caption: "арт от 1nsomi",
        width: 597,
        height: 800,
      },
    },
  },

  /**
   * Реальные видео с официального канала YouTube UCc3hjQ6iQe-TbrqTlrAgDZw.
   * Используются как курируемая основа и автоматически дополняются свежими
   * роликами из официального YouTube RSS-фида канала.
   */
  videos: {
    heading: "Видео и моменты",
    subheading: "Нарезки с игр, Valorant-монтажи и влоги с канала @kazaxessaa.",
    items: [
      {
        id: "nlRJD0oJcGY",
        title: "girls trip день 1: первая совместная поездка заграницу",
        publishedAt: "2025-07-27",
        category: "vlogs",
        categoryLabel: "Влог",
        url: "https://www.youtube.com/watch?v=nlRJD0oJcGY",
        thumbnail: "https://i.ytimg.com/vi/nlRJD0oJcGY/maxresdefault.jpg",
        featured: true,
        note: "Дорога, Анталья и живые моменты вне стримов.",
      },
      {
        id: "SgSt83_t8yc",
        title: "Фазма нарезОчка",
        publishedAt: "2023-09-22",
        category: "horror",
        categoryLabel: "Хоррор",
        url: "https://www.youtube.com/watch?v=SgSt83_t8yc",
        thumbnail: "https://i.ytimg.com/vi/SgSt83_t8yc/maxresdefault.jpg",
        note: "Phasmophobia в компании друзей.",
      },
      {
        id: "usZXQCaiqMo",
        title: "novocaine || valorant edit",
        publishedAt: "2024-05-18",
        category: "valorant",
        categoryLabel: "Valorant",
        url: "https://www.youtube.com/watch?v=usZXQCaiqMo",
        thumbnail: "https://i.ytimg.com/vi/usZXQCaiqMo/maxresdefault.jpg",
      },
      {
        id: "aqD8wly09gI",
        title: "#EscapeTheBackrooms : РАЗГАДАЛА В СОЛО",
        publishedAt: "2025-01-31",
        category: "horror",
        categoryLabel: "Хоррор",
        url: "https://www.youtube.com/watch?v=aqD8wly09gI",
        thumbnail: "https://i.ytimg.com/vi/aqD8wly09gI/maxresdefault.jpg",
      },
      {
        id: "h9hWS2oPBAA",
        title: "darling, can i be your favorite? || valorant edit",
        publishedAt: "2024-05-18",
        category: "valorant",
        categoryLabel: "Valorant",
        url: "https://www.youtube.com/watch?v=h9hWS2oPBAA",
        thumbnail: "https://i.ytimg.com/vi/h9hWS2oPBAA/maxresdefault.jpg",
      },
      {
        id: "fd3ygB_rfmQ",
        title: "#EscapeTheBackrooms : ПОДЛЯНКА",
        publishedAt: "2025-01-31",
        category: "horror",
        categoryLabel: "Хоррор",
        url: "https://www.youtube.com/watch?v=fd3ygB_rfmQ",
        thumbnail: "https://i.ytimg.com/vi/fd3ygB_rfmQ/maxresdefault.jpg",
      },
      {
        id: "DkokzL3Xbko",
        title: "#Labyrinthine : 7 МИНУТ ИЩЕМ КЛЮЧ",
        publishedAt: "2025-01-29",
        category: "horror",
        categoryLabel: "Хоррор",
        url: "https://www.youtube.com/watch?v=DkokzL3Xbko",
        thumbnail: "https://i.ytimg.com/vi/DkokzL3Xbko/maxresdefault.jpg",
      },
    ] satisfies CuratedVideo[],
  },

  socials: {
    heading: "Где меня найти",
    items: [
      {
        id: "twitch",
        name: "Twitch",
        handle: "twitch.tv/kazaxessa",
        href: "https://www.twitch.tv/kazaxessa",
        description: "Прямые эфиры: CS2, Valorant, Dead by Daylight и вечерние хорроры",
        previewImage: "/images/kazaxessa/hero-stream.jpg",
        previewAlt: "Кадр со стрима kazaxessa",
        previewCaption: "Основная площадка для эфиров",
      },
      {
        id: "instagram",
        name: "Instagram",
        handle: "@kazaxessa",
        href: "https://www.instagram.com/kazaxessa/",
        description: "Фотографии, поездки, сторис и жизнь за пределами экрана",
        previewImage: "/images/kazaxessa/istanbul-skyline.jpg",
        previewAlt: "Портрет Айи в Стамбуле",
        previewCaption: "Фото и поездки",
      },
      {
        id: "youtube",
        name: "YouTube",
        handle: "@kazaxessaa",
        href: "https://www.youtube.com/channel/UCc3hjQ6iQe-TbrqTlrAgDZw",
        description: "Влоги, игровые нарезки и эдиты по Valorant на память",
        previewImage: "/images/kazaxessa/setup-desk.jpg",
        previewAlt: "Игровой сетап kazaxessa с Resident Evil 4",
        previewCaption: "Нарезки, влоги и эдиты",
      },
      {
        id: "telegram",
        name: "Telegram",
        handle: "@kazaxessa",
        href: "https://t.me/kazaxessa",
        description: "Анонсы стримов, кружки, репортажи с турниров и разговоры",
        previewImage: "/images/kazaxessa/istanbul-night-calm.jpg",
        previewAlt: "Вечерний портрет Айи",
        previewCaption: "Самая быстрая связь и анонсы",
      },
    ] satisfies SocialLinkItem[],
  },

  support: {
    heading: "Поддержать стримы",
    copy: "Поддержка помогает развивать канал, обновлять сетап и чаще выходить в эфир. Никакой обязаловки — просто способ сказать спасибо, если тебе близки эти стримы.",
    photo: {
      src: "/images/kazaxessa/istanbul-night-wink.jpg",
      alt: "Айя улыбается на вечернем фото",
      width: 533,
      height: 800,
    },
    options: [
      {
        id: "donationalerts",
        name: "DonationAlerts",
        href: "https://www.donationalerts.com/r/kazaxessa",
        regionLabel: "Международные переводы",
        description: "Удобно для зрителей из любой страны, с отображением сообщения на стриме.",
        ctaLabel: "Поддержать через DonationAlerts",
      },
      {
        id: "kzdon",
        name: "KZDon",
        href: "https://kzdon.kz/kazaxessa",
        regionLabel: "Казахстан, Kaspi",
        description: "Быстрая поддержка через Kaspi для зрителей из Казахстана.",
        ctaLabel: "Поддержать через KZDon",
      },
    ] satisfies DonateOption[],
  },

  community: {
    heading: "Всё самое живое — в Telegram",
    copy: "Когда запускаю поток, во что собираемся вечером, фото с арены и поездок, арты от своих и просто переписки между стримами.",
    ctaLabel: "Перейти в @kazaxessa",
    href: "https://t.me/kazaxessa",
    handwrittenNote: "заходи, тут свои ♡",
    galleryStrip: [
      {
        src: "/images/kazaxessa/arena-smile.jpg",
        alt: "Айя на арене PGL Astana в джерси #18",
        caption: "PGL Astana",
      },
      {
        src: "/images/kazaxessa/showmatch-victory.jpg",
        alt: "Постер победы состава kazaxessa на URSA Showmatch",
        caption: "URSA Showmatch",
      },
      {
        src: "/images/kazaxessa/setup-desk.jpg",
        alt: "Вечерний игровой сетап kazaxessa с Resident Evil 4 на мониторе",
        caption: "вечерний сетап",
      },
    ],
  },

  developer: {
    label: "Авторская разработка",
    name: "Каирбеков Жанат — Создатель сайта",
    href: "https://kairbekoff.netlify.app/",
    logoSrc: "/images/developer-logo.webp",
    logoAlt: "Zhanat Kairbekov - Developer",
  },
} as const;
