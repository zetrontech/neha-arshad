import * as __m43476 from 'react/jsx-runtime'
import * as __m71645 from 'react'
import * as __m74080 from 'react-dom'
import * as __m69872 from './m69872.js'
import * as __m93874 from './m93874.js'
import * as __m92914 from './m92914.js'
import * as __m74870 from './m74870.js'
import * as __m75157 from './m75157.js'
import ZtCredit from '../Credit.jsx'
;('use strict')
var t = __m43476,
  i = __m71645,
  n = __m74080,
  r = __m69872,
  o = __m93874,
  a = __m92914,
  s = __m74870,
  l = __m75157
let d = '#020f22',
  c = '#08193a',
  p = '#12305a',
  h = '#d1a677',
  m = '#efd7b0',
  x = '#a8814f',
  g = '#f3ecdc',
  f = '#d9d1c2',
  u = '/images/celestial-veil-frame.webp',
  y = 941 / 1672,
  b = "'Cinzel','Cormorant Garamond',Georgia,serif",
  v = "'Cormorant Garamond','Noto Serif',Georgia,serif",
  j = "'Pinyon Script','Great Vibes',cursive",
  w = "'Noto Naskh Arabic','Amiri',serif",
  S = `
@import url('https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap');
@keyframes cv-rise    { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: translateY(0) } }
@keyframes cv-fade    { from { opacity: 0 } to { opacity: 1 } }
@keyframes cv-seal-strike { 0% { opacity: 0; transform: scale(1.5) } 60% { opacity: 1; transform: scale(.94) } 100% { opacity: 1; transform: scale(1) } }
@keyframes cv-seal-breathe { 0%,100% { transform: scale(1) } 50% { transform: scale(1.045) } }
@keyframes cv-twinkle { 0%,100% { opacity: .22; transform: scale(.8) } 50% { opacity: 1; transform: scale(1.15) } }
@keyframes cv-shoot   { 0% { opacity: 0; transform: translate(0,0) rotate(-32deg) } 4% { opacity: 1 } 16% { opacity: 0; transform: translate(-52vw,34vw) rotate(-32deg) } 100% { opacity: 0; transform: translate(-52vw,34vw) rotate(-32deg) } }
@keyframes cv-sway    { 0%,100% { transform: rotate(-1.2deg) } 50% { transform: rotate(1.2deg) } }
@keyframes cv-orbit   { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
@keyframes cv-orbit-r { from { transform: rotate(0deg) } to { transform: rotate(-360deg) } }
@keyframes cv-tick    { 0% { transform: scale(1); filter: brightness(1) } 30% { transform: scale(1.08); filter: brightness(1.5) } 100% { transform: scale(1); filter: brightness(1) } }
@keyframes cv-sweep   { 0% { top: 0; opacity: 0 } 10% { opacity: 1 } 88% { opacity: .85 } 100% { top: 100%; opacity: 0 } }
`
function _(e = 0.14) {
  let t = (0, i.useRef)(null),
    [n, r] = (0, i.useState)(!1)
  return (
    (0, i.useEffect)(() => {
      let i = t.current
      if (!i) return
      let n = new IntersectionObserver(
        ([e]) => {
          e.isIntersecting && (r(!0), n.disconnect())
        },
        { threshold: e },
      )
      return (n.observe(i), () => n.disconnect())
    }, [e]),
    { ref: t, inView: n }
  )
}
function k() {
  let [e, t] = (0, i.useState)(null)
  return (
    (0, i.useEffect)(() => {
      let e = () => t({ w: window.innerWidth, h: window.innerHeight })
      return (e(), window.addEventListener('resize', e), () => window.removeEventListener('resize', e))
    }, []),
    e
  )
}
let $ = (e) => String(e).padStart(2, '0')
function z(e) {
  let t = ['th', 'st', 'nd', 'rd'],
    i = e % 100
  return `${e}${t[(i - 20) % 10] || t[i] || t[0]}`
}
function T({ size: e = 12, color: i = m, style: n }) {
  return (0, t.jsx)('svg', {
    width: e,
    height: e,
    viewBox: '0 0 20 20',
    style: { display: 'block', ...n },
    'aria-hidden': !0,
    children: (0, t.jsx)('path', {
      d: 'M10 0 C10.6 6.2 13.8 9.4 20 10 C13.8 10.6 10.6 13.8 10 20 C9.4 13.8 6.2 10.6 0 10 C6.2 9.4 9.4 6.2 10 0 Z',
      fill: i,
    }),
  })
}
function C({ size: e = 8, color: i = h, style: n }) {
  return (0, t.jsx)('svg', {
    width: e,
    height: e,
    viewBox: '0 0 10 10',
    style: { display: 'block', ...n },
    'aria-hidden': !0,
    children: (0, t.jsx)('path', { d: 'M5 0 L10 5 L5 10 L0 5 Z', fill: i }),
  })
}
function L({ width: e = 46, color: i = h, style: n }) {
  return (0, t.jsxs)('svg', {
    width: e,
    height: 0.42 * e,
    viewBox: '0 0 100 42',
    style: { display: 'block', ...n },
    'aria-hidden': !0,
    children: [
      (0, t.jsx)('path', { d: 'M50 4 L57 21 L50 38 L43 21 Z', fill: i }),
      (0, t.jsx)('path', {
        d: 'M38 21 C30 12 18 12 12 21 C8 27 14 32 19 28 C22 25 19 20 15 22',
        fill: 'none',
        stroke: i,
        strokeWidth: '1.6',
        strokeLinecap: 'round',
      }),
      (0, t.jsx)('path', {
        d: 'M62 21 C70 12 82 12 88 21 C92 27 86 32 81 28 C78 25 81 20 85 22',
        fill: 'none',
        stroke: i,
        strokeWidth: '1.6',
        strokeLinecap: 'round',
      }),
      (0, t.jsx)('circle', { cx: '28', cy: '21', r: '1.6', fill: i }),
      (0, t.jsx)('circle', { cx: '72', cy: '21', r: '1.6', fill: i }),
    ],
  })
}
function F({ size: e = 48, style: i }) {
  return (0, t.jsxs)('svg', {
    width: e,
    height: e,
    viewBox: '0 0 40 40',
    style: { display: 'block', ...i },
    'aria-hidden': !0,
    children: [
      (0, t.jsx)('defs', {
        children: (0, t.jsxs)('linearGradient', {
          id: 'cv-moon-g',
          x1: '0',
          y1: '0',
          x2: '1',
          y2: '1',
          children: [
            (0, t.jsx)('stop', { offset: '0', stopColor: m }),
            (0, t.jsx)('stop', { offset: '.55', stopColor: h }),
            (0, t.jsx)('stop', { offset: '1', stopColor: x }),
          ],
        }),
      }),
      (0, t.jsx)('path', {
        d: 'M24 5 A14.5 14.5 0 1 0 34.5 30.5 A11.5 11.5 0 1 1 24 5 Z',
        fill: 'url(#cv-moon-g)',
      }),
      (0, t.jsx)('path', {
        d: 'M31 8 l1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3 Z',
        fill: m,
      }),
      (0, t.jsx)('path', {
        d: 'M35.5 20 l.9 2.2 2.2 .9 -2.2 .9 -.9 2.2 -.9 -2.2 -2.2 -.9 2.2 -.9 Z',
        fill: m,
      }),
    ],
  })
}
function W({ width: e = 120, color: i = h, style: n }) {
  return (0, t.jsxs)('div', {
    'aria-hidden': !0,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      width: e,
      margin: '0 auto',
      ...n,
    },
    children: [
      (0, t.jsx)('div', {
        style: { flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${i})` },
      }),
      (0, t.jsx)('div', { style: { width: 3, height: 3, borderRadius: '50%', background: i } }),
      (0, t.jsx)(C, { size: 7, color: i }),
      (0, t.jsx)('div', { style: { width: 3, height: 3, borderRadius: '50%', background: i } }),
      (0, t.jsx)('div', {
        style: { flex: 1, height: 1, background: `linear-gradient(90deg,${i},transparent)` },
      }),
    ],
  })
}
function I({ style: e }) {
  return (0, t.jsxs)('svg', {
    width: '160',
    height: '18',
    viewBox: '0 0 160 18',
    style: { display: 'block', margin: '0 auto', ...e },
    'aria-hidden': !0,
    children: [
      (0, t.jsx)('path', {
        d: 'M8 12 L44 6 L80 11 L116 5 L152 10',
        fill: 'none',
        stroke: h,
        strokeOpacity: '.6',
        strokeWidth: '.8',
      }),
      [
        [8, 12],
        [44, 6],
        [80, 11],
        [116, 5],
        [152, 10],
      ].map(([e, i], n) =>
        (0, t.jsx)('circle', { cx: e, cy: i, r: 2 === n ? 2.4 : 1.6, fill: 2 === n ? m : h }, n),
      ),
    ],
  })
}
function D({ size: e = 104 }) {
  let i = (e, i, n, r, o) =>
    Array.from({ length: n }, (a, s) => {
      let l = (((360 * s) / n) * Math.PI) / 180,
        d = s % r == 0,
        c = d ? o : i
      return (0, t.jsx)(
        'line',
        {
          x1: 50 + e * Math.cos(l),
          y1: 50 + e * Math.sin(l),
          x2: 50 + c * Math.cos(l),
          y2: 50 + c * Math.sin(l),
          stroke: h,
          strokeOpacity: d ? 0.9 : 0.5,
          strokeWidth: d ? 0.9 : 0.5,
        },
        s,
      )
    })
  return (0, t.jsxs)('svg', {
    width: e,
    height: e,
    viewBox: '0 0 100 100',
    style: { display: 'block', margin: '0 auto', overflow: 'visible' },
    'aria-hidden': !0,
    children: [
      (0, t.jsx)('circle', {
        cx: '50',
        cy: '50',
        r: '47',
        fill: 'none',
        stroke: h,
        strokeOpacity: '.7',
        strokeWidth: '.7',
      }),
      (0, t.jsxs)('g', {
        style: { transformOrigin: '50px 50px', animation: 'cv-orbit 120s linear infinite' },
        children: [
          (0, t.jsx)('circle', {
            cx: '50',
            cy: '50',
            r: '42',
            fill: 'none',
            stroke: h,
            strokeOpacity: '.35',
            strokeWidth: '.5',
          }),
          i(42, 44.5, 72, 6, 47),
        ],
      }),
      (0, t.jsxs)('g', {
        style: { transformOrigin: '50px 50px', animation: 'cv-orbit-r 80s linear infinite' },
        children: [
          (0, t.jsx)('circle', {
            cx: '50',
            cy: '50',
            r: '30',
            fill: 'none',
            stroke: h,
            strokeOpacity: '.6',
            strokeWidth: '.6',
            strokeDasharray: '1.5 2.5',
          }),
          i(26, 28.5, 24, 6, 30),
        ],
      }),
      (0, t.jsx)('path', {
        d: 'M50 30 C51.2 42.4 57.6 48.8 70 50 C57.6 51.2 51.2 57.6 50 70 C48.8 57.6 42.4 51.2 30 50 C42.4 48.8 48.8 42.4 50 30 Z',
        fill: m,
      }),
      (0, t.jsx)('circle', { cx: '50', cy: '50', r: '2', fill: c }),
      [
        ['N', 50, 14.5],
        ['E', 86.5, 52.5],
        ['S', 50, 90],
        ['W', 13.5, 52.5],
      ].map(([e, i, n]) =>
        (0, t.jsx)(
          'text',
          {
            x: i,
            y: n,
            textAnchor: 'middle',
            fontFamily: v,
            fontSize: '7',
            fontWeight: '700',
            fill: h,
            letterSpacing: '.5',
            children: e,
          },
          e,
        ),
      ),
    ],
  })
}
function A({ children: e, flip: i = !1, full: n = !0, style: r, sectionRef: o }) {
  return (0, t.jsxs)('section', {
    ref: o,
    style: {
      position: 'relative',
      zIndex: 1,
      minHeight: n ? '100svh' : void 0,
      overflow: 'hidden',
      background: d,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'clamp(56px,12vw,90px) 18px',
      ...r,
    },
    children: [
      (0, t.jsx)('img', {
        src: '/images/celestial-veil-sky.webp',
        alt: '',
        'aria-hidden': !0,
        loading: 'lazy',
        decoding: 'async',
        style: {
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          transform: i ? 'scaleY(-1)' : void 0,
          pointerEvents: 'none',
          display: 'block',
        },
      }),
      (0, t.jsx)('div', {
        style: { position: 'relative', zIndex: 1, width: '100%', maxWidth: 560 },
        children: e,
      }),
    ],
  })
}
let H = {
    padding: 'clamp(30px,8vw,52px) clamp(20px,6vw,40px)',
    background:
      'radial-gradient(ellipse closest-side at 50% 50%, rgba(3,10,28,.72) 0%, rgba(3,10,28,.46) 52%, rgba(3,10,28,0) 100%)',
  },
  M = [
    [5, 8, 9, 0],
    [12, 22, 6, 1.3],
    [8, 47, 7, 2.1],
    [4, 71, 10, 0.6],
    [11, 88, 6, 1.8],
    [16, 36, 5, 2.6],
    [7, 60, 5, 3.2],
    [88, 6, 8, 0.8],
    [93, 25, 6, 3.1],
    [84, 45, 5, 1.7],
    [95, 60, 8, 0.4],
    [90, 78, 10, 1.4],
    [86, 92, 6, 2.7],
    [80, 16, 5, 1.2],
  ]
function E() {
  return (0, t.jsxs)('div', {
    'aria-hidden': !0,
    style: { position: 'fixed', inset: 0, zIndex: 2, overflow: 'hidden', pointerEvents: 'none' },
    children: [
      M.map(([e, i, n, r], o) =>
        (0, t.jsx)(
          T,
          {
            size: n,
            color: o % 3 == 0 ? m : h,
            style: {
              position: 'absolute',
              left: `${e}%`,
              top: `${i}%`,
              animation: `cv-twinkle ${3.2 + (o % 5) * 0.7}s ease-in-out ${r}s infinite`,
              filter: `drop-shadow(0 0 3px ${m}88)`,
            },
          },
          o,
        ),
      ),
      (0, t.jsx)('div', {
        style: {
          position: 'absolute',
          left: '82%',
          top: '9%',
          width: 150,
          height: 1.5,
          transformOrigin: 'left center',
          background: `linear-gradient(90deg, ${m}, ${h} 40%, transparent)`,
          boxShadow: `0 0 6px ${m}`,
          animation: 'cv-shoot 11s cubic-bezier(.2,.6,.4,1) 4s infinite',
        },
      }),
    ],
  })
}
function B({ children: e, delay: i = 0, style: n }) {
  let { ref: r, inView: o } = _(0.12)
  return (0, t.jsxs)('div', {
    ref: r,
    style: { position: 'relative', ...n },
    children: [
      (0, t.jsx)('div', {
        style: {
          clipPath: o ? 'inset(-6% -4% -6% -4%)' : 'inset(0 0 100% 0)',
          transition: `clip-path 1.15s cubic-bezier(.65,0,.35,1) ${i}s`,
        },
        children: e,
      }),
      (0, t.jsx)('div', {
        'aria-hidden': !0,
        style: {
          position: 'absolute',
          left: '3%',
          right: '3%',
          top: 0,
          height: 1,
          pointerEvents: 'none',
          background: `linear-gradient(90deg, transparent, ${m}, transparent)`,
          boxShadow: `0 0 12px 1px ${m}99`,
          opacity: 0,
          animation: o ? `cv-sweep 1.15s cubic-bezier(.65,0,.35,1) ${i}s both` : 'none',
        },
      }),
    ],
  })
}
function O({ children: e, style: i, pad: n, moon: r = !1 }) {
  return (0, t.jsxs)('div', {
    style: {
      position: 'relative',
      background: 'rgba(5,14,36,.72)',
      border: `1px solid ${h}aa`,
      padding: n ?? 'clamp(40px,9vw,56px) clamp(20px,5.5vw,38px) clamp(32px,7.5vw,48px)',
      boxShadow: '0 22px 60px rgba(0,0,0,.42), inset 0 0 60px rgba(2,15,34,.5)',
      ...i,
    },
    children: [
      (0, t.jsx)('div', {
        'aria-hidden': !0,
        style: { position: 'absolute', inset: 6, border: `1px solid ${h}55`, pointerEvents: 'none' },
      }),
      [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ].map(([e, i], n) =>
        (0, t.jsxs)(
          'div',
          {
            'aria-hidden': !0,
            style: {
              position: 'absolute',
              left: e ? 'auto' : -7,
              right: e ? -7 : 'auto',
              top: i ? 'auto' : -7,
              bottom: i ? -7 : 'auto',
              width: 14,
              height: 14,
              display: 'grid',
              placeItems: 'center',
            },
            children: [
              (0, t.jsx)(C, { size: 14, color: d, style: { position: 'absolute', inset: 0 } }),
              (0, t.jsx)(C, { size: 9, style: { position: 'relative' } }),
            ],
          },
          n,
        ),
      ),
      (0, t.jsx)('div', {
        'aria-hidden': !0,
        style: { position: 'absolute', top: 9, left: '50%', transform: 'translateX(-50%)' },
        children: (0, t.jsx)(L, { width: 40 }),
      }),
      r &&
        (0, t.jsx)('div', {
          'aria-hidden': !0,
          style: { position: 'absolute', top: 16, left: 16, filter: `drop-shadow(0 0 6px ${m}88)` },
          children: (0, t.jsx)(F, { size: 40 }),
        }),
      (0, t.jsx)('div', { style: { position: 'relative' }, children: e }),
    ],
  })
}
function R({ bw: e, bh: i, contained: n, gap: r, children: o, sectionRef: a, after: s }) {
  return (0, t.jsxs)('div', {
    ref: a,
    style: { position: 'relative', zIndex: 1, height: i, overflow: 'hidden', background: d },
    children: [
      (0, t.jsx)('div', { 'aria-hidden': !0, className: 'cv-hero-art' }),
      (0, t.jsx)('div', {
        style: {
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: e,
          height: i,
          transform: 'translate(-50%,-50%)',
          backgroundImage: `url('${u}')`,
          backgroundSize: '100% 100%',
          boxShadow: n ? '0 30px 90px rgba(0,0,0,.6)' : 'none',
        },
        children: (0, t.jsx)('div', {
          style: {
            position: 'absolute',
            left: '12%',
            right: '12%',
            top: '17%',
            bottom: '16%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: r,
          },
          children: o,
        }),
      }),
      s,
    ],
  })
}
let G = [
  {
    clip: 'polygon(0 0, 52% 0, 46% 22%, 55% 45%, 47% 68%, 53% 100%, 0 100%)',
    to: 'translate(-16%,9%) rotate(-19deg)',
  },
  {
    clip: 'polygon(52% 0, 100% 0, 100% 100%, 53% 100%, 47% 68%, 55% 45%, 46% 22%)',
    to: 'translate(16%,11%) rotate(21deg)',
  },
]
function U({ wedding: e, onDone: n }) {
  let r = k(),
    [o, s] = (0, i.useState)(!1),
    [l, m] = (0, i.useState)(!1),
    [f, w] = (0, i.useState)(!1),
    [_, $] = (0, i.useState)(!1),
    z = (0, i.useRef)(!1),
    T = e.custom_config || {},
    C = T.cover_envelope_image || '/images/celestial-veil-envelope.webp',
    L = T.envelope_card_image || u,
    F = (0, a.getOccasionConfig)(T.occasion_type),
    W = T.ceremony_label?.trim() || F.label,
    I = T.envelope_intro?.trim() || 'You are cordially invited',
    D = T.envelope_subtitle?.trim() || `${W} Invitation`,
    A = T.cover_cta?.trim() || 'Tap to open',
    H = T.swap_names ? e.groom_name : e.bride_name,
    M = T.swap_names ? e.bride_name : e.groom_name,
    E = T.names_joiner?.trim() || 'and',
    B = !0 === T.envelope_names || 'true' === T.envelope_names,
    O = (e) => (e || '').trim().replace(/^(mohd|md|mohammad|mohammed|muhammad|muhammed)\.?\s+/i, '').charAt(0).toUpperCase(),
    R = r ? Math.min(r.w, r.h * y) : 390,
    N = R / y,
    P = Math.max(H.length, (M || '').length),
    Z = R * (P > 16 ? 0.048 : P > 11 ? 0.058 : 0.07),
    Y = (0, i.useCallback)(() => {
      z.current ||
        ((z.current = !0),
        s(!0),
        setTimeout(() => m(!0), 800),
        setTimeout(() => w(!0), 1800),
        setTimeout(() => $(!0), 1850),
        setTimeout(() => {
          ;(document.dispatchEvent(new CustomEvent('app:ready')), n())
        }, 2700))
    }, [n]),
    V = { position: 'absolute', inset: 0, backgroundImage: `url('${C}')`, backgroundSize: '100% 100%' },
    K = (e, t = h, i = '.3em') => ({
      fontFamily: v,
      fontWeight: 600,
      fontSize: e,
      letterSpacing: i,
      paddingLeft: i,
      textTransform: 'uppercase',
      color: t,
      margin: 0,
      lineHeight: 1.5,
    }),
    q = `calc(50% + ${(-0.06 * N).toFixed(1)}px)`,
    X = 0.2 * R
  return (0, t.jsxs)('div', {
    onClick: Y,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      cursor: 'pointer',
      overflow: 'hidden',
      opacity: +!_,
      transition: _ ? 'opacity .85s ease' : void 0,
      background: `radial-gradient(ellipse at 50% 45%, ${p} 0%, ${c} 48%, ${d} 100%)`,
    },
    children: [
      (0, t.jsx)('style', { children: S }),
      r &&
        (0, t.jsxs)('div', {
          style: {
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: R,
            height: N,
            transform: 'translate(-50%,-50%)',
            perspective: 1400,
            transformStyle: 'preserve-3d',
            filter: 'drop-shadow(0 22px 54px rgba(0,0,0,.6))',
          },
          children: [
            (0, t.jsx)('div', {
              'aria-hidden': !0,
              style: {
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(180deg, ${d} 0%, #061428 45%, ${c} 100%)`,
              },
            }),
            (0, t.jsx)('div', {
              'aria-hidden': !0,
              style: {
                position: 'absolute',
                left: '8%',
                width: '84%',
                top: '30%',
                height: '62%',
                background: d,
                padding: 3,
                border: `1px solid ${x}`,
                boxShadow: '0 -8px 30px rgba(0,0,0,.5)',
                transform: f
                  ? 'translateY(-42%) scale(1.6)'
                  : l
                    ? 'translateY(-42%) scale(1)'
                    : 'translateY(0) scale(1)',
                transformOrigin: 'center 55%',
                transition: f
                  ? 'transform 1s cubic-bezier(.3,.7,.3,1)'
                  : l
                    ? 'transform 1.1s cubic-bezier(.22,1,.36,1)'
                    : 'none',
                zIndex: 3 * !!f,
              },
              children: (0, t.jsx)('div', {
                style: {
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('${L}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center top',
                },
              }),
            }),
            (0, t.jsx)('div', {
              'aria-hidden': !0,
              style: {
                ...V,
                clipPath:
                  'polygon(0% 20.6%, 46.5% 42.6%, 48.5% 44%, 51.5% 44%, 53.5% 42.6%, 100% 20.6%, 100% 100%, 0% 100%)',
                zIndex: 1,
              },
            }),
            (0, t.jsxs)('div', {
              style: {
                position: 'absolute',
                top: '60%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '78%',
                textAlign: 'center',
                zIndex: 2,
                color: g,
                textShadow: '0 1px 12px rgba(0,0,0,.55)',
                opacity: +!l,
                transition: l ? 'opacity .45s ease' : void 0,
              },
              children: [
                B
                  ? (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)('p', {
                          style: {
                            fontFamily: b,
                            fontWeight: 400,
                            fontSize: Z,
                            letterSpacing: '.2em',
                            paddingLeft: '.2em',
                            textTransform: 'uppercase',
                            margin: 0,
                            lineHeight: 1.25,
                          },
                          children: H,
                        }),
                        M &&
                          (0, t.jsxs)(t.Fragment, {
                            children: [
                              (0, t.jsx)('p', {
                                style: {
                                  fontFamily: j,
                                  fontSize: 1.05 * Z,
                                  color: h,
                                  margin: `${0.002 * R}px 0`,
                                  lineHeight: 1.1,
                                },
                                children: E,
                              }),
                              (0, t.jsx)('p', {
                                style: {
                                  fontFamily: b,
                                  fontWeight: 400,
                                  fontSize: Z,
                                  letterSpacing: '.2em',
                                  paddingLeft: '.2em',
                                  textTransform: 'uppercase',
                                  margin: 0,
                                  lineHeight: 1.25,
                                },
                                children: M,
                              }),
                            ],
                          }),
                      ],
                    })
                  : (0, t.jsxs)('div', {
                      style: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 0.045 * R,
                      },
                      children: [
                        (0, t.jsx)('span', {
                          style: {
                            fontFamily: b,
                            fontWeight: 400,
                            fontSize: 0.17 * R,
                            lineHeight: 1,
                            letterSpacing: '.04em',
                          },
                          children: O(H),
                        }),
                        M &&
                          (0, t.jsxs)(t.Fragment, {
                            children: [
                              (0, t.jsx)('span', {
                                'aria-hidden': !0,
                                style: { width: 1, height: 0.155 * R, background: `${h}aa` },
                              }),
                              (0, t.jsx)('span', {
                                style: {
                                  fontFamily: b,
                                  fontWeight: 400,
                                  fontSize: 0.17 * R,
                                  lineHeight: 1,
                                  letterSpacing: '.04em',
                                },
                                children: O(M),
                              }),
                            ],
                          }),
                      ],
                    }),
                (0, t.jsx)('div', {
                  'aria-hidden': !0,
                  style: {
                    width: 0.12 * R,
                    height: 1,
                    background: `${h}aa`,
                    margin: `${0.04 * R}px auto ${0.03 * R}px`,
                  },
                }),
                (0, t.jsx)('p', { style: K(0.026 * R, h, '.32em'), children: D }),
              ],
            }),
            (0, t.jsx)('div', {
              'aria-hidden': !0,
              style: {
                ...V,
                clipPath:
                  'polygon(0% 0%, 100% 0%, 100% 20.6%, 53.5% 42.6%, 51.5% 44%, 48.5% 44%, 46.5% 42.6%, 0% 20.6%)',
                zIndex: 2,
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                transform: o ? 'rotateX(-168deg)' : 'rotateX(0deg)',
                transition: o ? 'transform 1.05s cubic-bezier(.5,0,.35,1) .3s' : 'none',
              },
              children: (0, t.jsx)('div', {
                style: {
                  position: 'absolute',
                  top: '16%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '64%',
                  textAlign: 'center',
                  textShadow: '0 1px 12px rgba(0,0,0,.55)',
                  opacity: +!o,
                  transition: o ? 'opacity .3s ease' : void 0,
                },
                children: (0, t.jsx)('p', { style: K(0.026 * R, g, '.34em'), children: I }),
              }),
            }),
          ],
        }),
      r &&
        (0, t.jsx)('div', {
          'aria-hidden': !0,
          style: {
            position: 'absolute',
            left: '50%',
            top: q,
            zIndex: 6,
            width: X,
            height: X,
            transform: 'translate(-50%,-50%)',
            filter: 'drop-shadow(0 3px 7px rgba(0,0,0,.55))',
          },
          children: (0, t.jsxs)('div', {
            style: {
              position: 'absolute',
              inset: 0,
              animation: o
                ? 'none'
                : 'cv-seal-strike .72s cubic-bezier(.3,1.4,.5,1) .35s both, cv-seal-breathe 3.4s ease-in-out 1.2s infinite',
            },
            children: [
              G.map((e, i) =>
                (0, t.jsx)(
                  'div',
                  {
                    style: {
                      position: 'absolute',
                      inset: 0,
                      clipPath: e.clip,
                      borderRadius: '48% 52% 51% 49% / 50% 47% 53% 50%',
                      background: 'radial-gradient(circle at 34% 28%, #e6c58a 0%, #c49a5a 42%, #8a6230 100%)',
                      boxShadow: 'inset 0 1px 2px rgba(255,236,196,.6), inset 0 -2px 5px rgba(60,36,4,.55)',
                      transform: o ? e.to : 'none',
                      opacity: +!o,
                      transition: o ? 'transform .8s cubic-bezier(.3,0,.5,1), opacity .8s ease .18s' : 'none',
                    },
                  },
                  i,
                ),
              ),
              (0, t.jsxs)('svg', {
                viewBox: '0 0 24 24',
                style: {
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  opacity: +!o,
                  transition: o ? 'opacity .22s ease' : 'none',
                },
                children: [
                  (0, t.jsx)('path', {
                    d: 'M12 17.6s-4.9-3.2-6.3-6.1c-1-2 .1-4.3 2.3-4.6 1.6-.2 2.9.8 4 2.2 1.1-1.4 2.4-2.4 4-2.2 2.2.3 3.3 2.6 2.3 4.6-1.4 2.9-6.3 6.1-6.3 6.1z',
                    fill: '#6d4510',
                    opacity: '.62',
                  }),
                  (0, t.jsx)('path', {
                    d: 'M12 16.9s-4.9-3.2-6.3-6.1c-1-2 .1-4.3 2.3-4.6 1.6-.2 2.9.8 4 2.2 1.1-1.4 2.4-2.4 4-2.2 2.2.3 3.3 2.6 2.3 4.6-1.4 2.9-6.3 6.1-6.3 6.1z',
                    fill: '#f3dcae',
                    opacity: '.34',
                  }),
                ],
              }),
            ],
          }),
        }),
      (0, t.jsx)('p', {
        style: {
          position: 'absolute',
          bottom: '5.5%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: v,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '.36em',
          textTransform: 'uppercase',
          color: h,
          margin: 0,
          opacity: 0.85 * !o,
          transition: 'opacity .4s ease',
        },
        children: A,
      }),
    ],
  })
}
function N({ value: e, label: i, index: n, chain: r, tick: o = !1 }) {
  return (0, t.jsxs)('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      transformOrigin: 'top center',
      animation: `cv-sway ${4.4 + 0.55 * n}s ease-in-out ${0.4 * n}s infinite`,
      flex: '1 1 0',
      minWidth: 0,
    },
    children: [
      (0, t.jsxs)('svg', {
        width: '12',
        height: r,
        viewBox: `0 0 12 ${r}`,
        style: { display: 'block' },
        'aria-hidden': !0,
        children: [
          (0, t.jsx)('line', {
            x1: '6',
            y1: '0',
            x2: '6',
            y2: r,
            stroke: h,
            strokeWidth: '1',
            strokeDasharray: '2 3.5',
            strokeOpacity: '.85',
          }),
          (0, t.jsx)('path', {
            d: `M6 ${0.38 * r - 3} L8.5 ${0.38 * r} L6 ${0.38 * r + 3} L3.5 ${0.38 * r} Z`,
            fill: h,
          }),
          (0, t.jsx)('path', {
            d: `M6 ${0.72 * r - 3} L8.5 ${0.72 * r} L6 ${0.72 * r + 3} L3.5 ${0.72 * r} Z`,
            fill: h,
          }),
        ],
      }),
      (0, t.jsx)(T, {
        size: 14,
        style: { marginTop: -2, marginBottom: -3, filter: `drop-shadow(0 0 4px ${m})` },
      }),
      (0, t.jsx)(
        'div',
        {
          style: {
            width: 'clamp(56px,15.5vw,74px)',
            aspectRatio: '1',
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            border: `1px solid ${h}`,
            boxShadow: `inset 0 0 0 3px ${c}, inset 0 0 0 4px ${h}77, 0 0 22px rgba(209,166,119,.28)`,
            background: `radial-gradient(circle at 38% 34%, ${p}, ${c} 72%)`,
            animation: o ? 'cv-tick .6s ease-out both' : 'none',
          },
          children: (0, t.jsx)('span', {
            style: {
              fontFamily: b,
              fontSize: 'clamp(19px,5.6vw,27px)',
              color: g,
              lineHeight: 1,
              letterSpacing: '.02em',
            },
            children: $(e),
          }),
        },
        o ? e : 'still',
      ),
      (0, t.jsx)('span', {
        style: {
          fontFamily: v,
          fontWeight: 600,
          fontSize: 'clamp(8.5px,2.4vw,10px)',
          letterSpacing: '.3em',
          paddingLeft: '.3em',
          textTransform: 'uppercase',
          color: h,
          marginTop: 10,
        },
        children: i,
      }),
    ],
  })
}
function P({ shots: e, onOpen: n }) {
  let [r, o] = (0, i.useState)(0),
    a = e.slice(0, 7),
    s = a.length
  return (0, t.jsxs)('div', {
    className: 'cv-orbit-stage',
    style: { position: 'relative', width: 'min(86vw,420px)', aspectRatio: '1', margin: '0 auto' },
    children: [
      (0, t.jsxs)('svg', {
        viewBox: '0 0 100 100',
        style: { position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' },
        'aria-hidden': !0,
        children: [
          (0, t.jsx)('circle', {
            cx: '50',
            cy: '50',
            r: '43.5',
            fill: 'none',
            stroke: h,
            strokeOpacity: '.5',
            strokeWidth: '.35',
            strokeDasharray: '1.1 2.1',
          }),
          (0, t.jsx)('circle', {
            cx: '50',
            cy: '50',
            r: '27',
            fill: 'none',
            stroke: h,
            strokeOpacity: '.25',
            strokeWidth: '.3',
          }),
        ],
      }),
      (0, t.jsx)('button', {
        type: 'button',
        onClick: () => n(r),
        'aria-label': 'Open photo',
        style: {
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: '46%',
          aspectRatio: '1',
          transform: 'translate(-50%,-50%)',
          borderRadius: '50%',
          border: `1px solid ${h}`,
          padding: 0,
          background: d,
          cursor: 'pointer',
          boxShadow: `0 0 0 5px ${d}, 0 0 0 6px ${h}66, 0 0 48px rgba(209,166,119,.3)`,
          overflow: 'hidden',
        },
        children: a.map((e, i) =>
          (0, t.jsx)(
            'img',
            {
              src: e.url,
              alt: '',
              loading: 'lazy',
              style: {
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '50%',
                opacity: +(i === r),
                transition: 'opacity .9s ease',
                transform: i === r ? 'scale(1)' : 'scale(1.06)',
              },
            },
            e.url,
          ),
        ),
      }),
      (0, t.jsx)('div', {
        className: 'cv-spin',
        style: { position: 'absolute', inset: 0, animation: 'cv-orbit 96s linear infinite' },
        children: a.map((e, i) => {
          let n = ((-90 + (360 * i) / s) * Math.PI) / 180,
            a = 50 + 43.5 * Math.cos(n),
            l = 50 + 43.5 * Math.sin(n),
            c = i === r
          return (0, t.jsx)(
            'button',
            {
              type: 'button',
              onClick: () => o(i),
              'aria-label': `Show photo ${i + 1}`,
              style: {
                position: 'absolute',
                left: `${a}%`,
                top: `${l}%`,
                width: '17.5%',
                aspectRatio: '1',
                transform: 'translate(-50%,-50%)',
                padding: 0,
                border: 0,
                background: 'transparent',
                cursor: 'pointer',
              },
              children: (0, t.jsx)('div', {
                className: 'cv-spin-r',
                style: {
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  padding: 3,
                  background: d,
                  border: `1px solid ${c ? m : `${h}99`}`,
                  boxShadow: c ? `0 0 16px ${h}` : `0 0 0 2px ${d}`,
                  animation: 'cv-orbit-r 96s linear infinite',
                  transition: 'box-shadow .5s ease, border-color .5s ease',
                },
                children: (0, t.jsx)('img', {
                  src: e.url,
                  alt: '',
                  loading: 'lazy',
                  style: {
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    display: 'block',
                  },
                }),
              }),
            },
            e.url,
          )
        }),
      }),
    ],
  })
}
function Z({ shots: e, index: r, onClose: o, onStep: a }) {
  if (
    ((0, i.useEffect)(() => {
      let e = (e) => {
        ;('Escape' === e.key && o(), 'ArrowRight' === e.key && a(1), 'ArrowLeft' === e.key && a(-1))
      }
      window.addEventListener('keydown', e)
      let t = document.body.style.overflow
      return (
        (document.body.style.overflow = 'hidden'),
        () => {
          ;(window.removeEventListener('keydown', e), (document.body.style.overflow = t))
        }
      )
    }, [o, a]),
    'u' < typeof document)
  )
    return null
  let s = e[r],
    l = {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      width: 44,
      height: 44,
      borderRadius: '50%',
      border: `1px solid ${h}`,
      background: 'rgba(2,15,34,.7)',
      color: m,
      fontSize: 22,
      cursor: 'pointer',
      display: 'grid',
      placeItems: 'center',
    }
  return (0, n.createPortal)(
    (0, t.jsxs)('div', {
      onClick: o,
      role: 'dialog',
      'aria-modal': !0,
      style: {
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(2,15,34,.96)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'cv-fade .3s ease both',
      },
      children: [
        (0, t.jsx)('style', { children: S }),
        (0, t.jsx)('button', {
          type: 'button',
          onClick: o,
          'aria-label': 'Close',
          style: {
            position: 'absolute',
            top: 18,
            right: 18,
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: `1px solid ${h}`,
            background: 'transparent',
            color: m,
            fontSize: 18,
            cursor: 'pointer',
          },
          children: '✕',
        }),
        e.length > 1 &&
          (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)('button', {
                type: 'button',
                onClick: (e) => {
                  ;(e.stopPropagation(), a(-1))
                },
                'aria-label': 'Previous',
                style: { ...l, left: 12 },
                children: '‹',
              }),
              (0, t.jsx)('button', {
                type: 'button',
                onClick: (e) => {
                  ;(e.stopPropagation(), a(1))
                },
                'aria-label': 'Next',
                style: { ...l, right: 12 },
                children: '›',
              }),
            ],
          }),
        (0, t.jsxs)('figure', {
          onClick: (e) => e.stopPropagation(),
          style: { margin: 0, textAlign: 'center', maxWidth: '92vw' },
          children: [
            (0, t.jsx)('div', {
              style: {
                padding: 6,
                border: `1px solid ${h}`,
                background: d,
                boxShadow: '0 30px 80px rgba(0,0,0,.6)',
                display: 'inline-block',
              },
              children: (0, t.jsx)('img', {
                src: s.url,
                alt: s.caption ?? '',
                style: { display: 'block', maxWidth: '88vw', maxHeight: '74vh', objectFit: 'contain' },
              }),
            }),
            (0, t.jsxs)('figcaption', {
              style: { marginTop: 14 },
              children: [
                s.caption &&
                  (0, t.jsx)('p', {
                    style: { fontFamily: v, fontStyle: 'italic', fontSize: 17, color: g, margin: '0 0 6px' },
                    children: s.caption,
                  }),
                (0, t.jsxs)('p', {
                  style: {
                    fontFamily: v,
                    fontWeight: 600,
                    fontSize: 10,
                    letterSpacing: '.3em',
                    textTransform: 'uppercase',
                    color: h,
                    margin: 0,
                  },
                  children: [r + 1, ' of ', e.length],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    document.body,
  )
}
function Y({ label: e, children: i }) {
  return (0, t.jsxs)('div', {
    style: { textAlign: 'center' },
    children: [
      (0, t.jsx)('p', {
        style: {
          fontFamily: v,
          fontWeight: 700,
          fontSize: 10.5,
          letterSpacing: '.34em',
          paddingLeft: '.34em',
          textTransform: 'uppercase',
          color: h,
          margin: '0 0 7px',
        },
        children: e,
      }),
      (0, t.jsx)('div', {
        style: {
          fontFamily: v,
          fontWeight: 600,
          fontSize: 11.5,
          letterSpacing: '.16em',
          paddingLeft: '.16em',
          textTransform: 'uppercase',
          color: g,
          lineHeight: 1.95,
        },
        children: i,
      }),
    ],
  })
}
function V({
  bw: e,
  bh: i,
  contained: n,
  label: o,
  heading: a,
  headingSize: s,
  date: d,
  endDate: c,
  timeOverride: p,
  timeCaption: x,
  venue: u,
  address: y,
  mapsUrl: S,
  mapsLabel: _ = 'View Location →',
  calendarEvent: k,
  calendarFile: $,
  schedule: sc,
  qr: qr,
  couples: cp,
  couplesNote: cn,
  whenText: wt,
}) {
  let hs = Array.isArray(sc) && sc.length > 0,
    cm = hs || (Array.isArray(cp) && cp.length > 0),
    z = { timeZone: 'Asia/Kolkata' },
    T = (e) =>
      e.toLocaleTimeString('en-US', { ...z, hour: 'numeric', minute: '2-digit', hour12: !0 }).toUpperCase(),
    C = d ? (0, l.parseEventDate)(d) : null,
    L = c ? (0, l.parseEventDate)(c) : null,
    F = C ? C.toLocaleDateString('en-GB', { ...z, weekday: 'long' }) : '',
    I = C ? Number(C.toLocaleDateString('en-GB', { ...z, day: 'numeric' })) : null,
    D = C
      ? `${C.toLocaleDateString('en-GB', { ...z, month: 'long' })} ${C.toLocaleDateString('en-GB', { ...z, year: 'numeric' })}`
      : '',
    A = p || (C ? (L ? `${T(C)} – ${T(L)}` : T(C)) : ''),
    H = (e, t = h, i = '.3em', n = 600) => ({
      fontFamily: v,
      fontWeight: n,
      fontSize: e,
      letterSpacing: i,
      paddingLeft: i,
      textTransform: 'uppercase',
      color: t,
      margin: 0,
      lineHeight: 1.6,
    })
  return (0, t.jsx)(R, {
    bw: e,
    bh: i,
    contained: n,
    gap: 0.02 * e,
    children: (0, t.jsx)(B, {
      style: { width: '100%' },
      children: (0, t.jsxs)('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: (cm ? 0.011 : 0.02) * e,
          textAlign: 'center',
        },
        children: [
          (0, t.jsx)('p', { style: H(0.026 * e, h, '.36em', 700), children: o }),
          /[\u0600-\u06FF]/.test(a)
            ? (0, t.jsx)('p', {
                dir: 'rtl',
                lang: 'ar',
                style: {
                  fontFamily: w,
                  fontSize: 0.9 * s,
                  color: h,
                  margin: `${-(0.006 * e)}px 0 0`,
                  lineHeight: 1.5,
                  textShadow: `0 0 18px ${h}44`,
                },
                children: a,
              })
            : (0, t.jsx)('p', {
                style: {
                  fontFamily: j,
                  fontSize: s,
                  color: h,
                  margin: `${-(0.01 * e)}px 0 0`,
                  lineHeight: 1.1,
                  textShadow: `0 0 18px ${h}44`,
                },
                children: a,
              }),
          (0, t.jsx)(W, { width: 0.28 * e }),
          Array.isArray(cp) &&
            cp.length > 0 &&
            (0, t.jsxs)('div', {
              style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.004 * e, margin: 0 },
              children: [
                (0, t.jsx)('p', { style: H(0.021 * e, f, '.3em'), children: 'In honour of' }),
                ...cp.map((c, ix) =>
                  (0, t.jsxs)(
                    'div',
                    {
                      style: { display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: ix ? 0.008 * e : 0 },
                      children: [
                        (0, t.jsx)('p', { style: { fontFamily: j, fontSize: 0.064 * e, color: g, margin: 0, lineHeight: 1.1 }, children: c.groom }),
                        (0, t.jsx)('p', { style: { ...H(0.017 * e, h, '.3em'), lineHeight: 1.2 }, children: 'with' }),
                        (0, t.jsx)('p', { style: { fontFamily: j, fontSize: 0.064 * e, color: g, margin: 0, lineHeight: 1.1 }, children: c.bride }),
                      ],
                    },
                    ix,
                  ),
                ),
                cn && (0, t.jsx)('p', { style: { ...H(0.019 * e, f, '.14em'), lineHeight: 1.7, marginTop: 0.008 * e, textTransform: 'none' }, children: cn }),
              ],
            }),
          wt &&
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)('p', { style: { ...H(0.024 * e, g, '.18em', 700), lineHeight: 1.6, whiteSpace: 'pre-line' }, children: wt }),
                (0, t.jsx)(W, { width: 0.22 * e, style: { margin: 0 } }),
              ],
            }),
          C &&
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)('p', {
                  style: { ...H(0.026 * e, h, '.36em', 700), marginTop: 0.01 * e },
                  children: F,
                }),
                (0, t.jsx)('p', {
                  style: {
                    fontFamily: b,
                    fontWeight: 400,
                    fontSize: (hs ? 0.14 : 0.19) * e,
                    color: g,
                    margin: `${-(0.012 * e)}px 0`,
                    lineHeight: 1,
                    textShadow: '0 2px 22px rgba(0,0,0,.45)',
                  },
                  children: I,
                }),
                (0, t.jsx)('p', { style: H(0.026 * e, g, '.36em', 700), children: D }),
                !hs && (0, t.jsx)('div', {
                  'aria-hidden': !0,
                  style: {
                    width: 1,
                    height: 0.06 * e,
                    background: `linear-gradient(180deg,transparent,${h},transparent)`,
                    margin: `${0.012 * e}px 0`,
                  },
                }),
                !hs && (0, t.jsx)('p', {
                  style: {
                    fontFamily: b,
                    fontWeight: 400,
                    fontSize: e * (A.length > 12 ? 0.048 : 0.058),
                    letterSpacing: '.12em',
                    paddingLeft: '.12em',
                    color: g,
                    margin: 0,
                    lineHeight: 1.2,
                    whiteSpace: 'nowrap',
                  },
                  children: A,
                }),
                x && (0, t.jsx)('p', { style: H(0.022 * e, h, '.3em'), children: x }),
                Array.isArray(sc) &&
                  sc.length > 0 &&
                  (0, t.jsx)('div', {
                    style: { marginTop: 0.006 * e, display: 'grid', gap: 0.008 * e, width: 'min(100%, ' + 0.74 * e + 'px)' },
                    children: sc.map((it, ix) =>
                      (0, t.jsxs)(
                        'div',
                        {
                          style: { display: 'flex', alignItems: 'baseline', gap: 0.014 * e },
                          children: [
                            (0, t.jsx)('span', { style: { ...H(0.03 * e, f, '.12em'), whiteSpace: 'nowrap' }, children: it.label }),
                            (0, t.jsx)('span', { 'aria-hidden': !0, style: { flex: 1, borderBottom: `1px dotted ${h}88`, transform: 'translateY(-0.3em)' } }),
                            (0, t.jsx)('span', { style: { ...H(0.032 * e, g, '.08em', 700), whiteSpace: 'nowrap' }, children: it.time }),
                          ],
                        },
                        ix,
                      ),
                    ),
                  }),
                (0, t.jsx)(W, { width: 0.22 * e, style: { margin: `${(cm ? 0.004 : 0.012) * e}px auto` } }),
              ],
            }),
          (0, t.jsx)('p', { style: H(0.024 * e, h, '.36em', 700), children: 'Venue' }),
          (0, t.jsx)('p', { style: H(0.028 * e, g, '.22em', 700), children: u }),
          y &&
            'N/A' !== y &&
            (0, t.jsx)('p', {
              style: { ...H(0.021 * e, f, '.14em'), lineHeight: 1.8, marginTop: -(0.008 * e) },
              children: y,
            }),
          S &&
            !qr &&
            (0, t.jsx)('a', {
              href: S,
              target: '_blank',
              rel: 'noopener noreferrer',
              onClick: (e) => e.stopPropagation(),
              style: {
                ...H(0.022 * e, m, '.26em', 700),
                textDecoration: 'underline',
                textDecorationColor: `${h}99`,
                textUnderlineOffset: 5,
              },
              children: _,
            }),
          qr &&
            (0, t.jsxs)('div', {
              style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.04 * e, marginTop: (cm ? 0.004 : 0.012) * e },
              children: [
                (0, t.jsx)('a', {
                  href: S || void 0,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  onClick: (e) => e.stopPropagation(),
                  'aria-label': 'Scan or tap for the venue location',
                  children: (0, t.jsx)('img', {
                    src: qr,
                    alt: 'QR code for the venue location',
                    style: { width: (cm ? 0.15 : 0.17) * e, height: (cm ? 0.15 : 0.17) * e, display: 'block', borderRadius: 6, border: `1px solid ${h}`, boxShadow: `0 0 14px ${h}33` },
                  }),
                }),
                (0, t.jsxs)('div', {
                  style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0.012 * e, textAlign: 'left' },
                  children: [
                    (0, t.jsx)('span', { style: { ...H(0.019 * e, f, '.22em'), paddingLeft: 0 }, children: 'Scan for location' }),
                    S &&
                      (0, t.jsx)('a', {
                        href: S,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        onClick: (e) => e.stopPropagation(),
                        style: { ...H(0.022 * e, m, '.22em', 700), paddingLeft: 0, textDecoration: 'underline', textDecorationColor: `${h}99`, textUnderlineOffset: 5 },
                        children: _,
                      }),
                  ],
                }),
              ],
            }),
          k &&
            (0, t.jsx)('div', {
              style: { marginTop: (cm ? 0.002 : 0.016) * e },
              children: (0, t.jsx)(r.AddToCalendar, {
                event: k,
                fileName: $.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'invitation',
                accent: h,
                color: m,
              }),
            }),
        ],
      }),
    }),
  })
}
function K({ wedding: e, photos: n, isGuest: p, ready: F }) {
  let M = k(),
    [G, U] = (0, i.useState)(!1)
  ;(0, i.useEffect)(() => U(!0), [])
  let q = (0, i.useRef)(null)
  ;(0, i.useEffect)(() => {
    if (!p || !F) return
    let e = !1,
      t = () => {
        ;((e = !0), i())
      },
      i = () => {
        ;(window.removeEventListener('wheel', t, { capture: !0 }),
          window.removeEventListener('touchmove', t, { capture: !0 }),
          window.removeEventListener('keydown', t, { capture: !0 }))
      }
    ;(window.addEventListener('wheel', t, { capture: !0, passive: !0 }),
      window.addEventListener('touchmove', t, { capture: !0, passive: !0 }),
      window.addEventListener('keydown', t, { capture: !0 }))
    let n = setTimeout(() => {
      if (e) return
      if ((window.scrollY || document.body.scrollTop || document.documentElement.scrollTop) > 80)
        return void i()
      let t = q.current
      if (!t) return
      let n = t.nextElementSibling
      for (; n && 0 === n.offsetHeight;) n = n.nextElementSibling
      ;((n ?? t).scrollIntoView({ behavior: 'smooth', block: 'start' }), i())
    }, 3e3)
    return () => {
      ;(clearTimeout(n), i())
    }
  }, [p, F])
  let X = e.custom_config || {},
    J = (0, a.getOccasionConfig)(X.occasion_type),
    Q = X.ceremony_label?.trim() || J.label,
    ee = (0, s.getReligiousOpening)(X),
    et = (0, s.getSecondCeremony)(X),
    ei = (0, l.parseEventDate)(e.event_date),
    en = { timeZone: 'Asia/Kolkata' },
    er = ei.toLocaleDateString('en-GB', { ...en, weekday: 'long' }),
    eo = Number(ei.toLocaleDateString('en-GB', { ...en, day: 'numeric' })),
    ea = ei.toLocaleDateString('en-GB', { ...en, month: 'long' }),
    es = ei.toLocaleDateString('en-GB', { ...en, year: 'numeric' }),
    el = Number(ei.toLocaleTimeString('en-GB', { ...en, hour: 'numeric', hour12: !0 }).replace(/\D.*$/, '')),
    ed = Number(ei.toLocaleTimeString('en-GB', { ...en, minute: '2-digit' })),
    ec = ei
      .toLocaleTimeString('en-US', { ...en, hour: 'numeric', hour12: !0 })
      .replace(/^[\d:\s]+/, '')
      .toUpperCase(),
    ep = X.time_subtitle?.trim() || (0 === ed ? `At ${el} o'clock` : `At ${el}:${$(ed)} ${ec}`),
    eh = `${el}:${$(ed)} ${ec}`,
    em = `${er}, ${z(eo)} ${ea} ${es}`,
    ex = X.swap_names ? e.groom_name : e.bride_name,
    eg = X.swap_names ? e.bride_name : e.groom_name,
    ef = X.swap_names ? X.groom_parents : X.bride_parents,
    eu = X.swap_names ? X.bride_parents : X.groom_parents,
    ey = X.swap_names ? 'S/O' : 'D/O',
    eb = X.swap_names ? 'D/O' : 'S/O',
    ev = (X.swap_names ? X.groom_grandparents : X.bride_grandparents)?.trim(),
    ej = (X.swap_names ? X.bride_grandparents : X.groom_grandparents)?.trim(),
    ew = (X.swap_names ? X.groom_house : X.bride_house)?.trim(),
    eS = (X.swap_names ? X.bride_house : X.groom_house)?.trim(),
    e_ = X.swap_names ? 'Grandson of' : 'Granddaughter of',
    ek = X.swap_names ? 'Granddaughter of' : 'Grandson of',
    e$ = X.names_joiner?.trim() || 'and',
    ez = (e) => (e || '').trim().split(/\s+/)[0] || e,
    eT = X.footer_names?.trim() || (eg ? `${ez(ex)} & ${ez(eg)}` : ez(ex)),
    eC = (!0 !== X.show_hero_date && 'true' !== X.show_hero_date) || !!X.hide_hero_date,
    eL = !0 === X.show_bismillah || 'true' === X.show_bismillah,
    eF = !0 === X.host_page || 'true' === X.host_page,
    eW = eL ? 'bismillah' : eF ? 'host' : 'hero',
    eI = !0 === X.show_map || 'true' === X.show_map,
    eD = (e, t) =>
      `https://maps.google.com/?q=${encodeURIComponent((t && 'N/A' !== t ? `${e}, ${t}` : e).trim())}`,
    eA =
      X.venue_maps_url ||
      (null != e.venue_lat && null != e.venue_lng
        ? `https://maps.google.com/?q=${e.venue_lat},${e.venue_lng}`
        : null) ||
      (e.venue_name ? eD(e.venue_name, e.venue_address) : null),
    eH = X.host_label?.trim() || 'You are cordially invited by',
    eM = X.hosted_by?.trim(),
    eE = X.host_intro?.trim(),
    eB = X.bismillah_meaning?.trim(),
    eO = (eL || eF) && (ee.arabic || ee.text || ee.ref) ? ee : null,
    eR = X.welcome_label?.trim() || 'With Love',
    eG = (X.ceremony_heading || X.main_ceremony_label)?.trim() || 'The Ceremony',
    eU = (0, r.mainCeremonyCalendarEvent)(e, Q),
    eN = X.reception_heading?.trim() || (et ? `The ${et.label}` : ''),
    eP = et ? (0, r.secondCeremonyCalendarEvent)(e, et) : null,
    eZ =
      !!et?.date &&
      (0, l.parseEventDate)(et.date).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata' }) ===
        (0, l.parseEventDate)(e.event_date).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata' }),
    eY = X.welcome_heading?.trim(),
    eV =
      X.welcome_note ||
      eE ||
      J.welcomePresets[0] ||
      'With joy in our hearts, we invite you to share in the celebration of our special day. Your presence means the world to us.',
    eK = X.dress_code?.trim(),
    eq = (X.registration_url || X.virtual_link)?.trim(),
    eX = X.countdown_label?.trim() || 'Counting the Stars',
    eJ = X.story_label?.trim() || 'Written in the Stars',
    eQ = X.album_label?.trim() || 'Our Constellation',
    e0 = X.venue_maps_url,
    e1 = !!(e.venue_lat && e.venue_lng) || !!e.venue_name,
    e2 = X.rsvp_by?.trim(),
    e5 = n.map((e) => ({ url: e.url, caption: e.caption ?? null })),
    [e4, e6] = (0, i.useState)(null),
    e3 = (0, i.useCallback)((e) => e6(e), []),
    e8 = (0, i.useCallback)(() => e6(null), []),
    e7 = (0, i.useCallback)((e) => e6((t) => (null == t ? t : (t + e + e5.length) % e5.length)), [e5.length]),
    e9 = (function (e) {
      let t = (0, i.useCallback)(() => {
          let t = Math.max(0, (0, l.parseEventDate)(e).getTime() - Date.now())
          return {
            days: Math.floor(t / 864e5),
            hours: Math.floor((t % 864e5) / 36e5),
            minutes: Math.floor((t % 36e5) / 6e4),
            seconds: Math.floor((t % 6e4) / 1e3),
          }
        }, [e]),
        [n, r] = (0, i.useState)(() => ({ days: 0, hours: 0, minutes: 0, seconds: 0 }))
      return (
        (0, i.useEffect)(() => {
          r(t())
          let e = setInterval(() => r(t()), 1e3)
          return () => clearInterval(e)
        }, [t]),
        n
      )
    })(e.event_date),
    te = _(0.3),
    tt = M ? Math.min(M.w, M.h * y) : 390,
    ti = tt / y,
    tn = Math.max(ex.length, (eg || '').length),
    tr = tt * (tn > 18 ? 0.042 : tn > 14 ? 0.05 : tn > 9 ? 0.064 : 0.082),
    to = 1.35 * tr,
    ta = 0.9 * to,
    ts = (e, t = h, i = '.3em', n = 600) => ({
      fontFamily: v,
      fontWeight: n,
      fontSize: e,
      letterSpacing: i,
      paddingLeft: i,
      textTransform: 'uppercase',
      color: t,
      margin: 0,
      lineHeight: 1.6,
    }),
    tl = (e) => ({ animation: `cv-rise 1s cubic-bezier(.16,1,.3,1) ${e}s both` }),
    td = {
      fontFamily: j,
      fontSize: to,
      color: h,
      textAlign: 'center',
      margin: 0,
      lineHeight: 1.15,
      textShadow: `0 0 18px ${h}44`,
    },
    tc = {
      fontFamily: v,
      fontWeight: 700,
      fontSize: 10,
      letterSpacing: '.38em',
      paddingLeft: '.38em',
      textTransform: 'uppercase',
      color: h,
      textAlign: 'center',
      margin: 0,
    },
    tp = {
      fontFamily: v,
      fontStyle: 'italic',
      fontWeight: 400,
      fontSize: 'clamp(13.5px,3.7vw,16px)',
      color: g,
      lineHeight: 1.75,
      textAlign: 'center',
      margin: 0,
      whiteSpace: 'pre-line',
    },
    th = 0,
    tm = () => th++ % 2 == 1,
    tx = !!M && tt < M.w,
    tg = eF
      ? null
      : (0, t.jsx)(A, {
          flip: tm(),
          children: (0, t.jsx)(B, {
            children: (0, t.jsxs)('div', {
              style: { ...H, textAlign: 'center' },
              children: [
                (0, t.jsx)('p', { style: tc, children: eF ? Q : `${ex}${eg ? ` & ${eg}` : ''}` }),
                (0, t.jsx)('p', { style: { ...td, marginTop: 8 }, children: eR }),
                (0, t.jsx)(W, { width: 110, style: { margin: '20px auto 28px' } }),
                eY &&
                  (0, t.jsx)('p', {
                    style: {
                      ...tp,
                      fontStyle: 'normal',
                      fontWeight: 500,
                      fontSize: 'clamp(17px,4.8vw,20px)',
                      color: m,
                      marginBottom: 14,
                    },
                    children: eY,
                  }),
                (0, t.jsx)('p', { style: tp, children: eV }),
                (eK || eq) &&
                  (0, t.jsxs)('div', {
                    className: 'cv-details',
                    style: { marginTop: 34 },
                    children: [
                      eK &&
                        (0, t.jsx)(Y, {
                          label: 'Dress code',
                          children: (0, t.jsx)('span', { children: eK }),
                        }),
                      eq &&
                        (0, t.jsx)(Y, {
                          label: 'For more information',
                          children: (0, t.jsx)('a', {
                            href: eq,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                              color: m,
                              textDecoration: 'underline',
                              textDecorationColor: `${h}88`,
                              textUnderlineOffset: 4,
                            },
                            children: eq.replace(/^https?:\/\//, '').replace(/\/$/, ''),
                          }),
                        }),
                    ],
                  }),
              ],
            }),
          }),
        })
  return (0, t.jsxs)('div', {
    className: 'cv-root',
    style: { position: 'relative', minHeight: '100vh', background: d, color: g },
    children: [
      (0, t.jsx)('style', {
        children: `
        ${S}
        .cv-orbit-stage:hover .cv-spin, .cv-orbit-stage:hover .cv-spin-r { animation-play-state: paused }
        .cv-hero-art { position:absolute; inset:0; background-image:url('${u}'); background-size:cover; background-position:center; filter:blur(26px) brightness(.5) saturate(1.1); transform:scale(1.12) }
        .cv-details { display:grid; grid-template-columns:1fr; gap:clamp(20px,5vw,28px) }
        @media (min-width: 560px) { .cv-details { grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)) } }
        /* The shared RsvpForm ships the app's grey .input / sage .btn-primary —
           restyled to the reference's "M ______" reply lines. Scoped to
           .cv-root so no other template is touched. */
        .cv-root .input {
          background: transparent !important; border: 0 !important; border-bottom: 1px solid ${h}88 !important;
          border-radius: 0 !important; color: ${g} !important; font-family: ${v} !important; font-size: 16px !important;
          padding: 8px 4px !important; box-shadow: none !important;
        }
        .cv-root .input:focus { outline: none !important; border-bottom-color: ${m} !important; box-shadow: 0 1px 0 ${m} !important; }
        .cv-root select.input { color: ${g} !important; }
        .cv-root select.input option { background: ${c}; color: ${g}; }
        .cv-root .input::placeholder { color: ${f}; opacity: .5; }
        .cv-root .label { color: ${h} !important; font-family: ${v} !important; font-weight: 700 !important; font-size: 10px !important; letter-spacing: .3em !important; text-transform: uppercase !important; }
        .cv-root .btn-primary {
          background: linear-gradient(135deg, ${m} 0%, ${h} 45%, ${x} 100%) !important; color: ${d} !important;
          font-family: ${v} !important; font-weight: 700 !important; font-size: 11px !important; letter-spacing: .3em !important;
          text-transform: uppercase !important; border-radius: 0 !important; padding: 14px 24px !important; border: 0 !important;
          box-shadow: 0 6px 22px rgba(209,166,119,.28) !important;
        }
        .cv-root .btn-primary:hover { filter: brightness(1.06); }
        .cv-root .font-headline { font-family: ${j} !important; font-style: normal !important; color: ${h} !important; }
        .cv-root .text-red-600 { color: #f0a9a9 !important; }
      `,
      }),
      (0, t.jsx)(E, {}),
      eL &&
        (0, t.jsxs)(R, {
          bw: tt,
          bh: ti,
          contained: tx,
          gap: 0.05 * tt,
          sectionRef: q,
          after: (0, t.jsx)(r.ScrollHint, { color: `${h}bb`, style: { zIndex: 2 } }),
          children: [
            (0, t.jsx)('div', {
              style: tl(0.1),
              children: (0, t.jsx)('p', {
                dir: 'rtl',
                lang: 'ar',
                style: {
                  fontFamily: w,
                  fontSize: ta,
                  color: m,
                  margin: 0,
                  lineHeight: 1.75,
                  whiteSpace: 'nowrap',
                  textShadow: `0 0 22px ${h}55`,
                },
                children: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
              }),
            }),
            eB &&
              (0, t.jsx)('p', {
                style: { ...tl(0.35), ...ts(0.026 * tt, h, '.26em'), lineHeight: 1.9, maxWidth: '92%' },
                children: eB,
              }),
            (0, t.jsx)('div', { style: tl(0.6), children: (0, t.jsx)(W, { width: 0.3 * tt }) }),
          ],
        }),
      eF &&
        (0, t.jsx)(A, {
          flip: tm(),
          sectionRef: 'host' === eW ? q : void 0,
          children: (0, t.jsx)(B, {
            children: (0, t.jsxs)('div', {
              style: { ...H, textAlign: 'center' },
              children: [
                (0, t.jsx)('p', { style: tc, children: eH }),
                eM &&
                  (0, t.jsx)('p', {
                    style: {
                      fontFamily: b,
                      fontWeight: 400,
                      fontSize: tr,
                      letterSpacing: '.14em',
                      paddingLeft: '.14em',
                      textTransform: 'uppercase',
                      color: g,
                      margin: '18px 0 0',
                      lineHeight: 1.6,
                      textShadow: '0 2px 18px rgba(0,0,0,.45)',
                    },
                    children: eM
                      .split(/\s*&\s*/)
                      .map((e, n, r) =>
                        (0, t.jsxs)(
                          i.default.Fragment,
                          {
                            children: [
                              e,
                              n < r.length - 1 &&
                                (0, t.jsxs)(t.Fragment, {
                                  children: [
                                    (0, t.jsx)('br', {}),
                                    (0, t.jsx)('span', {
                                      style: {
                                        fontFamily: j,
                                        textTransform: 'none',
                                        letterSpacing: 0,
                                        color: h,
                                        fontSize: '1.2em',
                                        lineHeight: 1,
                                      },
                                      children: '&',
                                    }),
                                    (0, t.jsx)('br', {}),
                                  ],
                                }),
                            ],
                          },
                          n,
                        ),
                      ),
                  }),
                (0, t.jsx)(W, { width: 110, style: { margin: '22px auto 26px' } }),
                (0, t.jsx)('p', { style: tp, children: eE || eV }),
              ],
            }),
          }),
        }),
      (0, t.jsxs)(R, {
        bw: tt,
        bh: ti,
        contained: tx,
        gap: tt * (eC ? 0.03 : 0.034),
        sectionRef: 'hero' === eW ? q : void 0,
        after: 'hero' === eW ? (0, t.jsx)(r.ScrollHint, { color: `${h}bb`, style: { zIndex: 2 } }) : void 0,
        children: [
          eO
            ? (0, t.jsxs)('div', {
                style: {
                  ...tl(0.1),
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 0.012 * tt,
                },
                children: [
                  eO.arabic &&
                    (0, t.jsx)('p', {
                      dir: 'rtl',
                      lang: 'ar',
                      style: {
                        fontFamily: w,
                        fontSize: ta,
                        color: m,
                        margin: 0,
                        lineHeight: 1.8,
                        textShadow: `0 0 18px ${h}44`,
                      },
                      children: eO.arabic,
                    }),
                  eO.text &&
                    (0, t.jsx)('p', {
                      style: { ...tp, fontWeight: 500, color: f, lineHeight: 1.6, maxWidth: '96%' },
                      children: eO.text,
                    }),
                  eO.ref && (0, t.jsx)('p', { style: ts(0.022 * tt, h, '.28em'), children: eO.ref }),
                ],
              })
            : ee.any
              ? (0, t.jsx)('div', {
                  style: tl(0.1),
                  children: (0, t.jsx)(r.ReligiousBlock, {
                    wedding: e,
                    accent: h,
                    color: g,
                    marginBottom: 0,
                    marginTop: 0,
                    maxWidth: Math.round(0.74 * tt),
                  }),
                })
              : (0, t.jsx)('p', {
                  style: { ...tl(0.1), ...ts(0.026 * tt, h, '.32em') },
                  children: 'Together with their families',
                }),
          (0, t.jsxs)('div', {
            style: { ...tl(0.3), marginTop: 0.01 * tt },
            children: [
              (0, t.jsx)('h1', {
                style: {
                  fontFamily: b,
                  fontWeight: 400,
                  fontSize: tr,
                  letterSpacing: '.18em',
                  paddingLeft: '.18em',
                  textTransform: 'uppercase',
                  color: g,
                  margin: 0,
                  lineHeight: 1.2,
                  textShadow: '0 2px 18px rgba(0,0,0,.45)',
                },
                children: ex,
              }),
              ef &&
                (0, t.jsxs)('p', {
                  style: { ...ts(0.021 * tt, f, '.2em'), marginTop: 0.01 * tt },
                  children: [ey, ' ', ef],
                }),
              ev &&
                (0, t.jsxs)('p', {
                  style: { ...ts(0.019 * tt, f, '.16em'), opacity: 0.85 },
                  children: [e_, ' ', ev],
                }),
              ew && (0, t.jsx)('p', { style: { ...ts(0.018 * tt, h, '.16em'), opacity: 0.9 }, children: ew }),
            ],
          }),
          eg &&
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)('p', {
                  style: {
                    ...tl(0.45),
                    fontFamily: j,
                    fontSize: 1.2 * tr,
                    color: h,
                    margin: `${-(0.012 * tt)}px 0`,
                    lineHeight: 1.1,
                    textShadow: `0 0 16px ${h}55`,
                  },
                  children: e$,
                }),
                (0, t.jsxs)('div', {
                  style: tl(0.6),
                  children: [
                    (0, t.jsx)('h1', {
                      style: {
                        fontFamily: b,
                        fontWeight: 400,
                        fontSize: tr,
                        letterSpacing: '.18em',
                        paddingLeft: '.18em',
                        textTransform: 'uppercase',
                        color: g,
                        margin: 0,
                        lineHeight: 1.2,
                        textShadow: '0 2px 18px rgba(0,0,0,.45)',
                      },
                      children: eg,
                    }),
                    eu &&
                      (0, t.jsxs)('p', {
                        style: { ...ts(0.021 * tt, f, '.2em'), marginTop: 0.01 * tt },
                        children: [eb, ' ', eu],
                      }),
                    ej &&
                      (0, t.jsxs)('p', {
                        style: { ...ts(0.019 * tt, f, '.16em'), opacity: 0.85 },
                        children: [ek, ' ', ej],
                      }),
                    eS &&
                      (0, t.jsx)('p', {
                        style: { ...ts(0.018 * tt, h, '.16em'), opacity: 0.9 },
                        children: eS,
                      }),
                  ],
                }),
              ],
            }),
          (0, t.jsx)('div', {
            style: { ...tl(0.8), marginTop: 0.01 * tt },
            children: (0, t.jsx)(W, { width: 0.3 * tt }),
          }),
          !eC &&
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsxs)('div', {
                  style: {
                    ...tl(0.95),
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) auto minmax(0,1fr)',
                    alignItems: 'center',
                    gap: 0.03 * tt,
                    width: '100%',
                  },
                  children: [
                    (0, t.jsxs)('div', {
                      style: { textAlign: 'right', whiteSpace: 'nowrap' },
                      children: [
                        (0, t.jsx)('p', { style: ts(0.024 * tt, h, '.18em'), children: er }),
                        (0, t.jsx)('p', { style: ts(0.024 * tt, h, '.18em'), children: ea }),
                      ],
                    }),
                    (0, t.jsxs)('div', {
                      style: { display: 'flex', alignItems: 'center', gap: 0.03 * tt },
                      children: [
                        (0, t.jsx)('div', {
                          style: {
                            width: 1,
                            height: 0.13 * tt,
                            background: `linear-gradient(180deg,transparent,${h},transparent)`,
                          },
                        }),
                        (0, t.jsx)('span', {
                          style: {
                            fontFamily: b,
                            fontWeight: 400,
                            fontSize: 0.14 * tt,
                            color: g,
                            lineHeight: 1,
                            textShadow: '0 2px 18px rgba(0,0,0,.45)',
                          },
                          children: eo,
                        }),
                        (0, t.jsx)('div', {
                          style: {
                            width: 1,
                            height: 0.13 * tt,
                            background: `linear-gradient(180deg,transparent,${h},transparent)`,
                          },
                        }),
                      ],
                    }),
                    (0, t.jsxs)('div', {
                      style: { textAlign: 'left', whiteSpace: 'nowrap' },
                      children: [
                        (0, t.jsx)('p', { style: ts(0.024 * tt, h, '.18em'), children: ep }),
                        (0, t.jsx)('p', { style: ts(0.024 * tt, h, '.18em'), children: es }),
                      ],
                    }),
                  ],
                }),
                et &&
                  eZ &&
                  (0, t.jsxs)('p', {
                    style: {
                      ...tl(1.1),
                      fontFamily: j,
                      fontSize: 0.08 * tt,
                      color: h,
                      margin: 0,
                      lineHeight: 1.1,
                    },
                    children: X.reception_hero_note?.trim() || [et.label, ' to Follow'],
                  }),
                (0, t.jsx)('div', { style: tl(1.2), children: (0, t.jsx)(W, { width: 0.3 * tt }) }),
              ],
            }),
        ],
      }),
      !eF && tg,
      (0, t.jsx)(V, {
        bw: tt,
        bh: ti,
        contained: tx,
        headingSize: to,
        label: Q,
        heading: eG,
        date: e.event_date,
        endDate: X.event_end_date || null,
        timeOverride: X.time_subtitle?.trim(),
        timeCaption: X.time_label?.trim(),
        schedule: X.schedule,
        qr: X.venue_qr,
        venue: e.venue_name,
        address: e.venue_address,
        mapsUrl: eA,
        mapsLabel: X.venue_cta_label?.trim() || 'View Location →',
        calendarEvent: eU,
        calendarFile: Q,
      }),
      et &&
        (0, t.jsx)(V, {
          bw: tt,
          bh: ti,
          contained: tx,
          headingSize: to,
          label: et.label,
          heading: eN,
          date: X.reception_when ? null : et.date,
          endDate: et.endDate,
          whenText: X.reception_when,
          venue: et.venue,
          address: et.address,
          mapsUrl: et.mapsUrl || eD(et.venue, et.address),
          mapsLabel: X.venue_cta_label?.trim() || 'View Location →',
          calendarEvent: eP,
          calendarFile: et.label,
          schedule: X.reception_schedule,
          qr: X.reception_qr,
          couples: X.reception_couples,
          couplesNote: X.reception_couples_note,
        }),
      !1 !== X.show_countdown &&
        (0, t.jsx)(A, {
          flip: tm(),
          children: (0, t.jsx)(B, {
            delay: 0.05,
            children: (0, t.jsxs)('div', {
              style: { ...H, textAlign: 'center' },
              children: [
                (0, t.jsx)('p', { style: tc, children: 'Until the blessed day' }),
                (0, t.jsx)('p', { style: { ...td, marginTop: 8 }, children: eX }),
                (0, t.jsxs)('div', {
                  ref: te.ref,
                  style: { marginTop: 'clamp(22px,5vw,30px)' },
                  children: [
                    (0, t.jsxs)('div', {
                      'aria-hidden': !0,
                      style: {
                        position: 'relative',
                        height: 1,
                        background: `linear-gradient(90deg,transparent,${h},${h},transparent)`,
                        margin: '0 4%',
                      },
                      children: [
                        (0, t.jsx)(C, { size: 7, style: { position: 'absolute', left: 0, top: -3 } }),
                        (0, t.jsx)(C, { size: 7, style: { position: 'absolute', right: 0, top: -3 } }),
                      ],
                    }),
                    (0, t.jsxs)('div', {
                      style: {
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'flex-start',
                        gap: 'clamp(4px,2vw,16px)',
                        opacity: +!!te.inView,
                        transition: 'opacity 1s ease .3s',
                      },
                      children: [
                        (0, t.jsx)(N, { value: e9.days, label: 'Days', index: 0, chain: 38 }),
                        (0, t.jsx)(N, { value: e9.hours, label: 'Hours', index: 1, chain: 62 }),
                        (0, t.jsx)(N, { value: e9.minutes, label: 'Minutes', index: 2, chain: 46 }),
                        (0, t.jsx)(N, { value: e9.seconds, label: 'Seconds', index: 3, chain: 70, tick: !0 }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)('p', {
                  style: {
                    ...tp,
                    fontSize: 'clamp(13px,3.6vw,15px)',
                    color: f,
                    marginTop: 'clamp(24px,5vw,30px)',
                  },
                  children: X.countdown_subtitle?.trim() || `${em} \xb7 ${eh}`,
                }),
              ],
            }),
          }),
        }),
      e.story &&
        !1 !== X.show_story &&
        (0, t.jsx)(A, {
          flip: tm(),
          children: (0, t.jsx)(B, {
            children: (0, t.jsxs)('div', {
              style: { ...H, textAlign: 'center' },
              children: [
                (0, t.jsxs)('p', { style: tc, children: [ex, eg ? ` & ${eg}` : ''] }),
                (0, t.jsx)('p', { style: { ...td, marginTop: 8 }, children: eJ }),
                (0, t.jsx)(I, { style: { margin: '18px auto 26px' } }),
                (0, t.jsx)('p', { style: tp, children: e.story }),
              ],
            }),
          }),
        }),
      e5.length > 0 &&
        !1 !== X.show_album &&
        (0, t.jsxs)(A, {
          flip: tm(),
          children: [
            (0, t.jsxs)(B, {
              children: [
                (0, t.jsx)('p', { style: tc, children: 'Moments' }),
                (0, t.jsx)('p', { style: { ...td, marginTop: 8 }, children: eQ }),
                (0, t.jsx)(W, { width: 110, style: { margin: '20px auto 34px' } }),
                (0, t.jsx)(P, { shots: e5, onOpen: e3 }),
                (0, t.jsx)('p', {
                  style: { ...tc, fontSize: 9, opacity: 0.75, marginTop: 28 },
                  children: 'Tap a star to bring it closer',
                }),
                e5.length > 7 &&
                  (0, t.jsx)('div', {
                    style: { textAlign: 'center', marginTop: 18 },
                    children: (0, t.jsxs)('button', {
                      type: 'button',
                      onClick: () => e3(0),
                      style: {
                        fontFamily: v,
                        fontWeight: 700,
                        fontSize: 10.5,
                        letterSpacing: '.3em',
                        textTransform: 'uppercase',
                        color: m,
                        background: 'rgba(3,10,28,.55)',
                        border: `1px solid ${h}`,
                        padding: '11px 22px',
                        cursor: 'pointer',
                      },
                      children: ['View all ', e5.length, ' photos'],
                    }),
                  }),
              ],
            }),
            null != e4 && (0, t.jsx)(Z, { shots: e5, index: e4, onClose: e8, onStep: e7 }),
          ],
        }),
      e1 &&
        eI &&
        (0, t.jsx)(A, {
          flip: tm(),
          children: (0, t.jsxs)(B, {
            children: [
              (0, t.jsx)(D, {}),
              (0, t.jsx)('p', { style: { ...tc, marginTop: 18 }, children: 'By the stars' }),
              (0, t.jsx)('p', {
                style: { ...td, marginTop: 8 },
                children: X.venue_label?.trim() || (et ? 'Venues' : 'Find Us'),
              }),
              et && (0, t.jsx)('p', { style: { ...tc, marginTop: 26, marginBottom: 12 }, children: Q }),
              (0, t.jsx)(O, {
                pad: '14px',
                style: { marginTop: 26 * !et },
                children: (0, t.jsx)(r.MapBlock, {
                  venueName: e.venue_name,
                  venueAddress: e.venue_address,
                  accent: h,
                  venueLat: e.venue_lat,
                  venueLng: e.venue_lng,
                  mapsDirectUrl: e0 ?? null,
                  ctaLabel: X.venue_cta_label?.trim() || 'Directions →',
                }),
              }),
              et &&
                (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)('p', {
                      style: { ...tc, marginTop: 30, marginBottom: 12 },
                      children: et.label,
                    }),
                    (0, t.jsx)(O, {
                      pad: '14px',
                      children: (0, t.jsx)(r.MapBlock, {
                        venueName: et.venue,
                        venueAddress: et.address,
                        accent: h,
                        mapsDirectUrl: et.mapsUrl,
                        ctaLabel: X.venue_cta_label?.trim() || 'Directions →',
                      }),
                    }),
                  ],
                }),
            ],
          }),
        }),
      p &&
        !1 !== X.show_rsvp &&
        (0, t.jsx)(A, {
          flip: tm(),
          children: (0, t.jsx)(B, {
            children: (0, t.jsxs)(O, {
              moon: !0,
              children: [
                (0, t.jsx)('p', {
                  style: {
                    fontFamily: b,
                    fontWeight: 400,
                    fontSize: tr,
                    letterSpacing: '.22em',
                    paddingLeft: '.22em',
                    color: g,
                    textAlign: 'center',
                    margin: 0,
                    lineHeight: 1.1,
                  },
                  children: X.rsvp_label?.trim() || 'RSVP',
                }),
                (0, t.jsx)(W, { width: 110, style: { margin: '16px auto 18px' } }),
                (0, t.jsx)('p', {
                  style: { ...tc, lineHeight: 1.9 },
                  children: e2
                    ? (0, t.jsxs)(t.Fragment, {
                        children: [
                          'Kindly reply by',
                          (0, t.jsx)('br', {}),
                          (0, t.jsx)('span', { style: { color: g }, children: e2 }),
                        ],
                      })
                    : 'The favour of a reply is requested',
                }),
                (0, t.jsx)('div', {
                  style: { textAlign: 'left', marginTop: 26 },
                  children: (0, t.jsx)(o.default, { weddingId: e.id, bare: !0 }),
                }),
              ],
            }),
          }),
        }),
      p && (0, t.jsx)(r.ScrollIndicatorMarker, {}),
      (0, t.jsx)(A, {
        flip: tm(),
        full: !1,
        style: { padding: 'clamp(48px,10vw,72px) 18px 44px' },
        children: (0, t.jsxs)('div', {
          style: { ...H, textAlign: 'center' },
          children: [
            !1 !== X.show_love_from &&
              X.with_love_from &&
              (0, t.jsxs)(B, {
                style: { marginBottom: 'clamp(36px,8vw,52px)' },
                children: [
                  (0, t.jsx)(T, {
                    size: 16,
                    style: { margin: '0 auto', filter: `drop-shadow(0 0 5px ${m})` },
                  }),
                  (0, t.jsx)('p', {
                    style: { ...tc, marginTop: 12 },
                    children: X.love_from_label?.trim() || 'Best wishes',
                  }),
                  (0, t.jsx)('p', {
                    style: { ...tp, fontSize: 18, marginTop: 10 },
                    children: X.with_love_from,
                  }),
                ],
              }),
            !1 &&
              (0, t.jsxs)(B, {
                style: { marginBottom: 'clamp(36px,8vw,52px)' },
                children: [
                  null,
                  (0, t.jsx)('a', {
                    href: `/?utm_source=invitation&utm_medium=promo_strip&utm_campaign=${encodeURIComponent(e.slug ?? e.id)}`,
                    style: {
                      fontFamily: v,
                      fontSize: 9.5,
                      fontWeight: 700,
                      letterSpacing: '.28em',
                      paddingLeft: '.28em',
                      textTransform: 'uppercase',
                      color: h,
                      opacity: 0.75,
                      textDecoration: 'underline',
                      textDecorationColor: `${h}66`,
                      textUnderlineOffset: 5,
                    },
                    children: 'Create yours',
                  }),
                ],
              }),
            (0, t.jsx)(L, { width: 40, style: { margin: '0 auto 10px' } }),
            (0, t.jsx)('div', {
              'aria-hidden': !0,
              style: { height: 1, background: `linear-gradient(90deg,transparent,${h},transparent)` },
            }),
            (0, t.jsx)('p', {
              style: {
                fontFamily: b,
                fontWeight: 400,
                fontSize: tr,
                letterSpacing: '.2em',
                paddingLeft: '.2em',
                textTransform: 'uppercase',
                color: g,
                margin: '30px 0 0',
                lineHeight: 1.6,
              },
              children: eT
                .split(/\s*&\s*/)
                .map((e, n, r) =>
                  (0, t.jsxs)(
                    i.default.Fragment,
                    {
                      children: [
                        (0, t.jsx)('span', { style: { whiteSpace: 'nowrap' }, children: e }),
                        n < r.length - 1 &&
                          (0, t.jsx)('span', {
                            style: {
                              fontFamily: j,
                              textTransform: 'none',
                              letterSpacing: 0,
                              color: h,
                              fontSize: '1.1em',
                              padding: '0 .35em',
                            },
                            children: '&',
                          }),
                      ],
                    },
                    n,
                  ),
                ),
            }),
            (0, t.jsx)('p', { style: { ...tc, marginTop: 12 }, children: G ? `${z(eo)} ${ea} ${es}` : '' }),
            (0, t.jsxs)('p', {
              style: {
                fontFamily: v,
                fontWeight: 600,
                fontSize: 10,
                letterSpacing: '.22em',
                textTransform: 'uppercase',
                color: f,
                opacity: 0.8,
                margin: '30px 0 0',
              },
              children: [(0, t.jsx)(ZtCredit, {})],
            }),
          ],
        }),
      }),
      p && (0, t.jsx)(r.ScrollIndicator, { color: m, bottom: 72, scale: 1.35 }),
    ],
  })
}
export default function ({ wedding: e, photos: n = [], children: r, isGuest: o = !0 }) {
  let [a, s] = (0, i.useState)(!o),
    [l, d] = (0, i.useState)(!o)
  return (0, t.jsxs)(t.Fragment, {
    children: [
      o &&
        !a &&
        (0, t.jsx)(U, {
          wedding: e,
          onDone: function () {
            ;(s(!0), requestAnimationFrame(() => requestAnimationFrame(() => d(!0))))
          },
        }),
      a &&
        (0, t.jsx)('div', {
          style: { opacity: +!!l, transition: 'opacity .9s ease' },
          children: (0, t.jsx)(K, { wedding: e, photos: n, isGuest: o, ready: a }),
        }),
    ],
  })
}
