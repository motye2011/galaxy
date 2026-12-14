# Un universo de amor — Dark Romance

Una experiencia inmersiva a pantalla completa: una nebulosa gigante con forma de corazón,
cincuenta estrellas que guardan «te amo» en cincuenta idiomas y un final cinematográfico.

Construida con **React + TypeScript + Vite + Tailwind CSS + Three.js / React Three Fiber + Framer Motion**.
Todo el universo se genera por código (partículas, shaders y formas), sin imágenes de fondo.

**En vivo:** https://motye2011.github.io/galaxy/

---

## Cómo arrancar

```bash
npm install
npm run dev       # http://localhost:5178
npm run build     # genera /dist
npm run preview   # sirve la build
```

> Requiere Node 18 o superior.

---

## Publicación

El sitio se publica solo en GitHub Pages con el workflow `.github/workflows/deploy.yml`:
cada push a `main` compila con `BASE_PATH=/galaxy/` y sube `dist/`.

Para que la URL sea `.../galaxy/`, Vite recibe la base por la variable `BASE_PATH`
(por defecto `/`, para local). Si cambias el nombre del repo, actualiza esa variable
en el workflow.

---

## Cómo personalizarla

### 1. La foto del centro

Coloca la foto dentro de `public/` (por ejemplo `public/nosotros.jpg`) y edita `src/config.ts`:

```ts
export const CONFIG = {
  centerPhoto: '/nosotros.jpg',
  ...
}
```

Si lo dejas vacío, el centro muestra un sigilo de corazón luminoso que late, que es lo que
viene por defecto.

### 2. Los textos

Todo el copy está en `src/config.ts`: título, subtítulo, pista inferior, mensaje final y
etiquetas de los botones.

### 3. Las 50 frases

En `src/data/phrases.ts`. Cada entrada tiene:

```ts
{
  text: 'TE AMO',        // el mensaje tal cual se muestra
  roman: 'uḥibbuka',     // opcional: transliteración
  language: 'Árabe',     // nombre del idioma en español
  flag: '🇸🇦',           // bandera (emoji)
  rtl: true,             // opcional: escritura de derecha a izquierda
  line: '...',           // la frase poética de la tarjeta (opcional)
}
```

Si una frase no trae `line`, se le asigna una del pool poético automáticamente.
Puedes añadir, quitar o reordenar frases: el contador y el final se ajustan solos
(`TOTAL_STARS` se calcula a partir de la lista).

---

## Cómo está hecho

```
src/
├─ scene/                 # el universo 3D
│  ├─ Universe.tsx        # <Canvas>, encuadre responsive
│  ├─ HeartNebula.tsx     # nebulosa, orla, núcleo, niebla y halos
│  ├─ CenterHeart.tsx     # sigilo latiendo + foto opcional
│  ├─ LoveStars.tsx       # las 50 estrellas interactivas (raycasting)
│  ├─ Backdrop.tsx        # campo estelar y polvo cósmico
│  ├─ Meteors.tsx         # estrellas fugaces
│  ├─ CameraRig.tsx       # parallax de cámara y acercamiento a la estrella
│  └─ Particles.tsx       # shader reutilizable de partículas
├─ ui/                    # interfaz (framer-motion)
│  ├─ Header.tsx          # título cinematográfico
│  ├─ Hud.tsx             # contador, pista y botón aleatorio
│  ├─ StarCard.tsx        # tarjeta glassmorphism oscura
│  ├─ Finale.tsx          # corazón de partículas en canvas 2D
│  ├─ Petals.tsx          # pétalos de rosa
│  ├─ Ornaments.tsx       # filigrana, divisores y sigilo
│  ├─ Bursts.tsx          # explosión de partículas y corazones
│  └─ Tooltip.tsx         # idioma al pasar el cursor
├─ lib/
│  ├─ heart.ts            # matemática del corazón, muestreo y paleta
│  └─ bus.ts              # eventos de la explosión
├─ state/UniverseContext.tsx
├─ data/phrases.ts
└─ config.ts
```

### Detalles técnicos

- **La silueta del corazón** sale de la curva implícita `(x² + y² − 1)³ − x²y³ = 0`.
  Sobre ella se muestrean la niebla, las nubes, la orla y las estrellas, de modo que
  la forma emerge del gas y no de un dibujo.
- **Todo el render de partículas** usa shaders propios (`points` con `AdditiveBlending`),
  con parpadeo, deriva y tamaño por atributo. Unas 25.000–40.000 partículas en escritorio
  y cerca de la mitad en móvil.
- **Las estrellas interactivas** son mallas con raycasting: hover, clic y táctil.
  Al descubrirlas se les añade un anillo plateado y quedan marcadas durante la sesión
  (`sessionStorage`).
- **El final** dibuja ~3.800 partículas en un `<canvas>` 2D que convergen formando un corazón.
- **Rendimiento**: `dpr` limitado a 1.75, `antialias`, sin postprocesado (el bloom es aditivo),
  y conteos de partículas reducidos por debajo de 820 px de ancho.

---

## Atajos de la experiencia

| Acción | Resultado |
|---|---|
| Mover el cursor | La galaxia responde con parallax |
| Pasar sobre una estrella | Aparece el idioma |
| Clic / toque en una estrella | Explosión, tarjeta y contador |
| Botón inferior | Viaja a una estrella al azar |
| `Esc` | Cierra la tarjeta |
| Descubrir las 50 | Final con corazón de partículas |

---

## Notas

- Las banderas son emoji: se ven a color en iOS, iPadOS, macOS y Android. En Windows
  Chrome se muestran como las siglas del país (por ejemplo «ES»), es una limitación del
  sistema, no de la página.
- La foto central es opcional y se carga sólo si la defines en `src/config.ts`.
