import React from 'react'

const glyphs = {
  search: <><circle cx="10.6" cy="10.6" r="7.1"/><path d="m16 16 5 5"/></>,
  saved: <path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>,
  eras: <><path d="M4 4v16M9 5h11M9 12h7M9 19h11"/><path strokeWidth="3" d="M4 5h.1M4 12h.1M4 19h.1"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  plus: <path d="M5 12h14m-7-7v14"/>,
  minus: <path d="M5 12h14"/>,
  expand: <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>,
  fit: <path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>,
  close: <path d="M5 5l14 14M5 19 19 5"/>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H4m6-6-6 6 6 6"/>,
  right: <path d="m9 6 6 6-6 6"/>,
  link: <path d="M10 5H5v14h14v-5M11 13 21 3M13 3h8v8"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
  pin: <><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3m14 0h3"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
}
export function Icon({ name, size = 19, fill = false }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" strokeWidth="1.8" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">{glyphs[name]}</svg>
}
