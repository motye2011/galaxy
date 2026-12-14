export type LovePhrase = {
  id: number
  text: string
  roman?: string
  language: string
  flag: string
  rtl?: boolean
  line: string
}

const LINES = [
  'En todos los idiomas, en todos los universos y en todas las vidas, siempre te elegiría a ti.',
  'No importa cuántas veces lo diga el mundo: ninguna palabra alcanza lo que siento.',
  'Si el amor tuviera voz, hablaría con tu nombre.',
  'Te amo con la calma de lo eterno y la urgencia de lo inevitable.',
  'Cada lengua es solo otra manera de pronunciar tu nombre.',
  'Hay infinitas formas de decirlo y todas terminan en ti.',
  'Ni el tiempo ni la distancia saben cómo dejar de quererte.',
  'Te amaría igual si el universo se apagara mañana.',
  'Eres la única certeza en un cielo que no deja de moverse.',
  'Lo digo en cada idioma porque uno solo no me alcanza.',
]

const RAW: Array<Omit<LovePhrase, 'id' | 'line'> & { line?: string }> = [
  { text: 'TE AMO', language: 'Español', flag: '🇪🇸' },
  { text: 'I LOVE YOU', language: 'Inglés', flag: '🇬🇧' },
  { text: "JE T'AIME", language: 'Francés', flag: '🇫🇷' },
  { text: 'TI AMO', language: 'Italiano', flag: '🇮🇹' },
  { text: 'EU TE AMO', language: 'Portugués', flag: '🇧🇷' },
  { text: 'ICH LIEBE DICH', language: 'Alemán', flag: '🇩🇪' },
  { text: 'IK HOU VAN JOU', language: 'Neerlandés', flag: '🇳🇱' },
  { text: 'JAG ÄLSKAR DIG', language: 'Sueco', flag: '🇸🇪' },
  { text: 'JEG ELSKER DEG', language: 'Noruego', flag: '🇳🇴' },
  { text: 'JEG ELSKER DIG', language: 'Danés', flag: '🇩🇰' },
  { text: 'RAKASTAN SINUA', language: 'Finés', flag: '🇫🇮' },
  { text: 'ÉG ELSKA ÞIG', language: 'Islandés', flag: '🇮🇸' },
  { text: 'IS BREÁ LIOM THÚ', language: 'Irlandés', flag: '🇮🇪' },
  { text: 'KOCHAM CIĘ', language: 'Polaco', flag: '🇵🇱' },
  { text: 'MILUJI TĚ', language: 'Checo', flag: '🇨🇿' },
  { text: 'ĽÚBIM ŤA', language: 'Eslovaco', flag: '🇸🇰' },
  { text: 'SZERETLEK', language: 'Húngaro', flag: '🇭🇺' },
  { text: 'TE IUBESC', language: 'Rumano', flag: '🇷🇴' },
  { text: 'ОБИЧАМ ТЕ', roman: 'obicham te', language: 'Búlgaro', flag: '🇧🇬' },
  { text: "Σ' ΑΓΑΠΩ", roman: 's’ agapó', language: 'Griego', flag: '🇬🇷' },
  { text: 'Я ТЕБЯ ЛЮБЛЮ', roman: 'ya tebya lyublyu', language: 'Ruso', flag: '🇷🇺' },
  { text: 'Я ТЕБЕ КОХАЮ', roman: 'ya tebe kokhayu', language: 'Ucraniano', flag: '🇺🇦' },
  { text: 'ВОЛИМ ТЕ', roman: 'volim te', language: 'Serbio', flag: '🇷🇸' },
  { text: 'VOLIM TE', language: 'Croata', flag: '🇭🇷' },
  { text: 'LJUBIM TE', language: 'Esloveno', flag: '🇸🇮' },
  { text: 'TË DUA', language: 'Albanés', flag: '🇦🇱' },
  { text: 'SENİ SEVİYORUM', language: 'Turco', flag: '🇹🇷' },
  {
    text: 'أُحِبُّكَ',
    roman: 'uḥibbuka',
    language: 'Árabe',
    flag: '🇸🇦',
    rtl: true,
  },
  {
    text: 'אני אוהב אותך',
    roman: 'ani ohev otakh',
    language: 'Hebreo',
    flag: '🇮🇱',
    rtl: true,
  },
  {
    text: 'دوستت دارم',
    roman: 'doostet daram',
    language: 'Persa',
    flag: '🇮🇷',
    rtl: true,
  },
  {
    text: 'मैं तुमसे प्यार करता हूँ',
    roman: 'main tumse pyaar karta hoon',
    language: 'Hindi',
    flag: '🇮🇳',
  },
  {
    text: 'আমি তোমাকে ভালোবাসি',
    roman: 'ami tomake bhalobashi',
    language: 'Bengalí',
    flag: '🇧🇩',
  },
  {
    text: 'நான் உன்னை காதலிக்கிறேன்',
    roman: 'naan unnai kaadhalikkiren',
    language: 'Tamil',
    flag: '🇮🇳',
  },
  {
    text: 'నేను నిన్ను ప్రేమిస్తున్నాను',
    roman: 'nenu ninnu premistunnanu',
    language: 'Telugu',
    flag: '🇮🇳',
  },
  {
    text: 'ฉันรักคุณ',
    roman: 'chan rak khun',
    language: 'Tailandés',
    flag: '🇹🇭',
  },
  { text: 'ANH YÊU EM', language: 'Vietnamita', flag: '🇻🇳' },
  { text: 'AKU CINTA KAMU', language: 'Indonesio', flag: '🇮🇩' },
  { text: 'SAYA CINTA KAMU', language: 'Malayo', flag: '🇲🇾' },
  { text: 'MAHAL KITA', language: 'Filipino', flag: '🇵🇭' },
  { text: '我爱你', roman: 'wǒ ài nǐ', language: 'Chino', flag: '🇨🇳' },
  { text: '愛してる', roman: 'aishiteru', language: 'Japonés', flag: '🇯🇵' },
  { text: '사랑해', roman: 'saranghae', language: 'Coreano', flag: '🇰🇷' },
  {
    text: 'მიყვარხარ',
    roman: 'mikvarxar',
    language: 'Georgiano',
    flag: '🇬🇪',
  },
  {
    text: 'Ես քեզ սիրում եմ',
    roman: 'yes k’ez sirum yem',
    language: 'Armenio',
    flag: '🇦🇲',
  },
  { text: 'NAKUPENDA', language: 'Suajili', flag: '🇰🇪' },
  { text: 'NGIYAKUTHANDA', language: 'Zulú', flag: '🇿🇦' },
  { text: 'EK IS LIEF VIR JOU', language: 'Afrikáans', flag: '🇿🇦' },
  {
    text: 'እወድሃለሁ',
    roman: 'ewedihalehu',
    language: 'Amárico',
    flag: '🇪🇹',
  },
  { text: 'MI AMAS VIN', language: 'Esperanto', flag: '🌍' },
  { text: 'TE AMO', language: 'Latín', flag: '🏛️' },
]

export const LOVE_PHRASES: LovePhrase[] = RAW.map((p, i) => ({
  ...p,
  id: i,
  line: p.line ?? LINES[i % LINES.length],
}))

export const TOTAL_STARS = LOVE_PHRASES.length
