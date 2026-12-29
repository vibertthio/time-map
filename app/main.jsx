import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Poster } from './Poster'
import { entries, GUTTER, HEIGHT, WIDTH, y, spanText, yearText } from './chronology'
import { japanGuide } from './japan'
import { Icon } from './Icon'
import { Drawer, Picker } from './Panels'
import compass from './compass.svg'
import './style.css'

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const savedKey = 'world-history-bookmarks'
function readSaved() {
  try {
    const list = JSON.parse(localStorage.getItem(savedKey))
    return Array.isArray(list) ? list.filter(id => entries.some(e => e.id === id)) : []
  } catch { return [] }
}
function App() {
  const board = useRef(null)
  const [size, setSize] = useState({ w: window.innerWidth - 26, h: window.innerHeight - 83 })
  const [zoom, setZoom] = useState(1)
  const [picker, setPicker] = useState(null)
  const [located, setLocated] = useState(null)
  const [panels, setPanels] = useState([])
  const [saved, setSaved] = useState(readSaved)
  const [tooltip, setTooltip] = useState(null)
  const hoverTimer = useRef()
  const anchor = useRef()
  const beforeFit = useRef()
  const item = panels.at(-1)
  const fit = zoom === 'fit'
  const base = Math.max(size.w < 700 ? .92 : .8, size.w / WIDTH)
  const scale = fit ? Math.min(size.w / WIDTH, size.h / (HEIGHT + 66)) : base * zoom
  const gutter = fit ? GUTTER * scale : Math.min(GUTTER * scale, size.w < 700 ? 82 : 139)
  const head = fit ? 65 * scale : clamp(60 * scale, 42, 68)
  const left = x => gutter + (x - GUTTER) * scale + Math.max(0, size.w - gutter - (WIDTH-GUTTER)*scale) / 2

  function onHover(e, entry) {
    clearTimeout(hoverTimer.current)
    setTooltip(null)
    if (!e || item || e.pointerType !== 'mouse' || e.buttons) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = clamp(rect.x + rect.width/2, 130, window.innerWidth - 130)
    const top = entry.type === 'band' ? e.clientY : rect.top
    const below = top < 195
    const at = below ? (entry.type === 'band' ? e.clientY : rect.bottom) + 15 : top - 14
    hoverTimer.current = setTimeout(() => setTooltip({ entry, x, at, below }), 350)
  }
  function changeZoom(value, focus) {
    onHover(null)
    if (value === zoom) return
    const el = board.current
    if (value === 'fit') {
      beforeFit.current = { zoom, left: el.scrollLeft, top: el.scrollTop }
      open(null)
    }
    if (fit && !focus && beforeFit.current?.zoom === value) {
      anchor.current = { restore: beforeFit.current }
      setZoom(value)
      return
    }
    const center = size.w / 2
    const dist = (size.h - head) / 2
    anchor.current = {
      x: focus?.x ?? GUTTER + (center + el.scrollLeft - left(GUTTER)) / scale,
      y: focus?.y ?? (dist + el.scrollTop) / scale,
      start: !focus && !el.scrollTop,
    }
    setZoom(value)
  }
  function stepZoom(by) {
    const next = fit ? 1 : clamp(Math.round((zoom + by) * 100) / 100, .5, 2.5)
    if (zoom !== next) changeZoom(next)
  }
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      const el = board.current
      setSize({ w: el.clientWidth, h: el.clientHeight })
    })
    observer.observe(board.current)
    return () => observer.disconnect()
  }, [])
  useLayoutEffect(() => {
    const a = anchor.current
    if (!a) return
    if (a.restore) board.current.scrollTo(a.restore.left, a.restore.top)
    else board.current.scrollTo(left(a.x) - size.w/2, a.start ? 0 : a.y * scale - (size.h-head)/2)
    anchor.current = null
  }, [scale, zoom])

  function open(value, trail = [], locate = true) {
    onHover(null)
    setPicker(null)
    setLocated(null)
    const hasRoute = value?.type
    const focus = value && (hasRoute || value.year)
    const el = board.current
    const targetX = hasRoute ? value.x + (value.dx || 0) : null
    const targetY = hasRoute ? (y(value.start) + y(value.end))/2 + (value.dy || 0) : value?.year && y(value.year)
    let alignLeft = false
    if (focus && (fit || zoom < .75)) {
      changeZoom(1, { x: targetX || WIDTH/2, y: targetY })
      alignLeft = targetX > WIDTH * .64
    } else if (focus) {
      if (locate) {
        el.scrollTo(targetX ? left(targetX) - (size.w+gutter)/2 : el.scrollLeft,
          targetY * scale - (size.h - head)/2)
      }
      alignLeft = targetX && left(targetX) - el.scrollLeft > size.w * .59
    }
    setPanels(value ? [...trail.slice(-20), { ...value, alignLeft }] : [])
    const hash = hasRoute ? '#' + value.id : ''
    if (location.hash !== hash) {
      try { history.replaceState(null, '', location.pathname + location.search + hash) } catch { /* local file */ }
    }
  }
  function locate() {
    const x = item.x + (item.dx || 0)
    const cy = (y(item.start) + y(item.end))/2 + (item.dy || 0)
    board.current.scrollTo(left(x) - (size.w+gutter)/2, cy * scale - (size.h-head)/2)
    open(null)
    setLocated(item.id)
    board.current.focus({ preventScroll: true })
  }
  function jump(era) {
    open(null)
    if (fit) changeZoom(1, { x: WIDTH/2, y: y(era.start) + (size.h - 60)/(2*base) - 22 })
    else board.current.scrollTo(board.current.scrollLeft, (y(era.start)-26)*scale)
  }
  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(s => s !== id) : [id, ...saved]
    setSaved(next)
    try { localStorage.setItem(savedKey, JSON.stringify(next)) } catch { /* Keep in memory. */ }
  }
  function showPicker(key) {
    onHover(null)
    setPicker(key)
  }
  const initialized = useRef(false)
  useEffect(() => {
    const route = () => open([japanGuide, ...entries].find(e => '#' + e.id === location.hash))
    if (!initialized.current) {
      initialized.current = true
      if (location.hash) route()
      else if (size.w < 1100) board.current.scrollLeft = left(869) - (size.w + gutter)/2
    }
    window.addEventListener('hashchange', route)
    return () => window.removeEventListener('hashchange', route)
  }, [scale, size.w, size.h])
  useEffect(() => {
    function key(e) {
      if (picker || e.metaKey || e.altKey || e.ctrlKey || e.target.tagName === 'INPUT') return
      if (e.key === '/') { e.preventDefault(); showPicker('search') }
      if (e.key === 'Escape') { if (item) open(null); else if (fit) changeZoom(beforeFit.current.zoom); else setLocated(null) }
      if (e.key === '+' || e.key === '=') stepZoom(.25)
      if (e.key === '-') stepZoom(-.25)
      if (e.key === '0') changeZoom(1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  function onCentury(year) { open({ year, name: yearText(year), id: 'year-' + year }, [], false) }
  return <>
    <header>
      <div className="brand"><img src={compass} alt=""/><h1>World History</h1></div>
      <button className="search" onClick={() => showPicker('search')} aria-label="Search history">
        <Icon name="search"/><span>Search history…</span><kbd>/</kbd>
      </button>
      <nav className="tools" aria-label="Timeline controls">
        <button className="control" onClick={() => showPicker('eras')} aria-label="Jump to era"><Icon name="eras"/><span>Jump to era</span><Icon name="down" size={16}/></button>
        <button className="control" onClick={() => showPicker('saved')} aria-label="Saved"><Icon name="saved" fill={saved.length > 0}/><span>Saved{saved.length ? ' (' + saved.length + ')' : ''}</span></button>
        <hr/>
        <div className="zoom">
          <button onClick={() => stepZoom(-.25)} disabled={fit || zoom <= .5} aria-label="Zoom out"><Icon name="minus" size={17}/></button>
          <button className="reset" title="Reset zoom" aria-label="Reset zoom" onClick={() => changeZoom(1)}>{Math.round(scale/base*100)}%</button>
          <button onClick={() => stepZoom(.25)} disabled={zoom >= 2.5} aria-label="Zoom in"><Icon name="plus" size={17}/></button>
        </div>
        <button className="icon" onClick={() => changeZoom(fit ? beforeFit.current.zoom : 'fit')} title={fit ? 'Return to full size' : 'Fit entire timeline'} aria-label={fit ? 'Return to full size' : 'Fit entire timeline'}><Icon name={fit ? 'fit' : 'expand'}/></button>
      </nav>
    </header>
    <Poster {...{ board, scale, gutter, head, fit, onHover, onCentury }} onScroll={() => onHover(null)}
      active={item?.id || located} onPick={entry => open(entry, [], false)} onList={open}
      focusAt={(x, cy) => changeZoom(1, { x, y: cy })} clear={() => open(null)} />
    {tooltip && <div className={'tooltip' + (tooltip.below ? ' below' : '')} style={{ left: tooltip.x, top: tooltip.at }}>
      <strong>{tooltip.entry.name}</strong><span>{spanText(tooltip.entry)}</span>
    </div>}
    {item && <Drawer key={item.id} {...{ item, saved, toggleSaved }} close={() => open(null)}
      select={v => open(v, panels)} back={panels.length > 1 ? () => open(panels.at(-2), panels.slice(0, -2)) : null}
      locate={locate}/>}
    {picker && <Picker {...{ picker, saved, jump }} close={() => setPicker(null)} select={open}/>}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
