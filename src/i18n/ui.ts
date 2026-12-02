import type { Locale } from '../types/i18n';

/**
 * Arayüz metinleri. İçerik (projeler, hakkımda vb.) src/data/*.json içinde { tr, en } olarak durur.
 * `{x}` biçimli yer tutucular istemci betiklerinde doldurulur; fonksiyonlar sunucuda çalışır.
 */
const tr = {
  htmlLang: 'tr',
  ogLocale: 'tr_TR',
  skipLink: 'İçeriğe geç',
  langLabel: 'Dil',
  switchTo: { tr: 'Türkçe’ye geç', en: 'Switch to English' } as Record<Locale, string>,

  nav: {
    projects: 'Projeler',
    about: 'Hakkımda',
    contact: 'İletişim',
    main: 'Ana gezinme',
    mobile: 'Mobil gezinme',
    menuOpen: 'Menü',
    menuClose: 'Kapat',
    home: (name: string) => `${name}, ana sayfa`,
  },

  meta: {
    homeTitle: (name: string) => `${name} — Oyun ve yazılım geliştirici`,
    homeDescription:
      'Oyun ve yazılım projelerim: hareketi hissettiren oyunlar, sade ve hızlı web uygulamaları, geliştirici araçları.',
    projectTitle: (title: string, name: string) => `${title} — ${name}`,
    jobTitle: 'Oyun ve yazılım geliştirici',
    defaultDescription: 'Oyun ve yazılım geliştirici portfolyosu.',
  },

  hero: {
    role: 'Oyun & yazılım geliştirici',
    location: 'Konum',
    status: 'Şu an',
    cue: 'Kaydır',
    cueAria: 'Projelere kaydır',
  },

  projects: {
    eyebrow: 'Seçilmiş işler',
    title: 'Projeler',
    filterGroup: 'Projeleri filtrele',
    all: 'Tümü',
    games: 'Oyunlar',
    software: 'Yazılım',
    statusTemplate: '{label}: {n} proje gösteriliyor',
    type: { game: 'Oyun', software: 'Yazılım' } as Record<'game' | 'software', string>,
  },

  about: {
    eyebrow: 'Hakkımda',
    title: 'Küçük detayların peşinde.',
    panelAria: 'Durum paneli',
    panel: 'Durum',
    experience: 'Deneyim',
    years: (n: number) => `${n}+ yıl`,
    education: 'Eğitim',
    tools: 'Ana araçlar',
    now: 'Şu an',
    location: 'Konum',
  },

  stack: { title: 'Teknolojiler' },

  contact: {
    eyebrow: 'İletişim',
    title: 'Birlikte bir şey yapalım.',
    subtitle: 'Oyun, yazılım ya da yeni bir fikir için doğrudan mail atabilirsin.',
    copyAria: (email: string) => `E-posta adresini kopyala: ${email}`,
    hint: 'Kopyalamak için tıkla',
    openMail: 'Mail uygulamasında aç',
    copied: 'Adres kopyalandı',
    copyFailed: 'Kopyalanamadı, adres seçildi. Ctrl+C ile kopyala',
  },

  footer: {
    sign: (year: number) => `Elle yazıldı. Son kayıt noktası: ${year}.`,
    top: 'Başa dön',
    cv: 'CV (PDF)',
    cvAria: 'CV’yi PDF olarak indir',
  },

  project: {
    back: 'Tüm projeler',
    type: 'Tür',
    year: 'Yıl',
    role: 'Rol',
    stack: 'Teknolojiler',
    coverAlt: (title: string) => `${title} kapak görseli`,
    links: 'Bağlantılar',
    demo: 'Canlı Dene',
    itch: 'itch.io',
    steam: 'Steam',
    github: 'Kaynak Kodu',
    newTab: ' (yeni sekmede açılır)',
    videoRegion: (title: string) => `${title} videosu`,
    play: (title: string) => `Videoyu oynat: ${title}`,
    screenshots: 'Ekran görüntüleri',
    galleryAria: (title: string) => `${title} ekran görüntüleri, yatay kaydırılabilir`,
    shotAlt: (title: string, i: number, n: number) => `${title}: ekran görüntüsü ${i} / ${n}`,
    next: 'Sonraki proje',
  },
};

type Dict = typeof tr;

const en: Dict = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  skipLink: 'Skip to content',
  langLabel: 'Language',
  switchTo: { tr: 'Türkçe’ye geç', en: 'Switch to English' },

  nav: {
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    main: 'Main navigation',
    mobile: 'Mobile navigation',
    menuOpen: 'Menu',
    menuClose: 'Close',
    home: (name) => `${name}, home`,
  },

  meta: {
    homeTitle: (name) => `${name} — Game & software developer`,
    homeDescription:
      'My game and software projects: games that feel good to play, clean and fast web apps, and developer tools.',
    projectTitle: (title, name) => `${title} — ${name}`,
    jobTitle: 'Game and software developer',
    defaultDescription: 'Game and software developer portfolio.',
  },

  hero: {
    role: 'Game & software developer',
    location: 'Location',
    status: 'Now',
    cue: 'Scroll',
    cueAria: 'Scroll to projects',
  },

  projects: {
    eyebrow: 'Selected work',
    title: 'Projects',
    filterGroup: 'Filter projects',
    all: 'All',
    games: 'Games',
    software: 'Software',
    statusTemplate: '{label}: showing {n} projects',
    type: { game: 'Game', software: 'Software' },
  },

  about: {
    eyebrow: 'About',
    title: 'Chasing the small details.',
    panelAria: 'Status panel',
    panel: 'Status',
    experience: 'Experience',
    years: (n) => `${n}+ years`,
    education: 'Education',
    tools: 'Main tools',
    now: 'Right now',
    location: 'Location',
  },

  stack: { title: 'Stack' },

  contact: {
    eyebrow: 'Contact',
    title: 'Let’s build something.',
    subtitle: 'Drop an email for games, software, or new ideas.',
    copyAria: (email) => `Copy email address: ${email}`,
    hint: 'Click to copy',
    openMail: 'Open in mail app',
    copied: 'Address copied',
    copyFailed: 'Could not copy, address selected. Press Ctrl+C to copy',
  },

  footer: {
    sign: (year) => `Written by hand. Last save point: ${year}.`,
    top: 'Back to top',
    cv: 'CV (PDF)',
    cvAria: 'Download CV as PDF',
  },

  project: {
    back: 'All projects',
    type: 'Type',
    year: 'Year',
    role: 'Role',
    stack: 'Technologies',
    coverAlt: (title) => `${title} cover image`,
    links: 'Links',
    demo: 'Try it live',
    itch: 'itch.io',
    steam: 'Steam',
    github: 'Source code',
    newTab: ' (opens in a new tab)',
    videoRegion: (title) => `${title} video`,
    play: (title) => `Play video: ${title}`,
    screenshots: 'Screenshots',
    galleryAria: (title) => `${title} screenshots, horizontally scrollable`,
    shotAlt: (title, i, n) => `${title}: screenshot ${i} of ${n}`,
    next: 'Next project',
  },
};

export const ui: Record<Locale, Dict> = { tr, en };
