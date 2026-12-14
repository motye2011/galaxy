/**
 * Ajustes de la experiencia.
 *
 * ── FOTO CENTRAL ──────────────────────────────────────────────
 * Coloca una foto en `public/` (por ejemplo `public/nosotros.jpg`)
 * y escribe aquí `centerPhoto: '/nosotros.jpg'`.
 * Si lo dejas vacío, el centro del corazón muestra un sigilo
 * luminoso en su lugar.
 */
export const CONFIG = {
  centerPhoto: '',

  title: 'TE AMARÍA INCLUSO EN MIL UNIVERSOS OSCUROS.',
  subtitle:
    'Si el universo tuviera infinitas formas de decir te amo, encontraría una diferente para ti en cada estrella.',
  hint: 'Explora el universo y descubre todas las formas en las que te amo.',
  counterLabel: 'Estrellas descubiertas',
  randomLabel: 'Descubrir una estrella al azar',

  finaleTitle:
    'DE TODOS LOS UNIVERSOS POSIBLES, MI FAVORITO SIEMPRE SERÁ AQUEL EN EL QUE EXISTES TÚ.',
  finaleSubtitle:
    'Te amo más allá del tiempo, del espacio y de todas las estrellas. 🖤',
  restartLabel: 'Volver a comenzar',

  storageKey: 'universo-dark-romance:descubiertas',
} as const
