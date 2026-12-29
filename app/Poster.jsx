import React, { memo, useRef } from 'react'
import { colors, entries, eras, FIRST, GUTTER, HEIGHT, regions, STEP, WIDTH, y, yearText, spanText } from './chronology'
import { paths } from './paths'

const assets = import.meta.glob('./art/*.webp', { eager: true, import: 'default' })
export const artwork = key => assets['./art/' + key + '.webp']
export const centuries = Array.from({ length: 54 }, (_, i) => FIRST + i * 100 || 1)

const Lines = memo(function Lines() {
  return <svg className="routes" width={WIDTH} height={HEIGHT} aria-hidden="true">
    {paths.map(([color, ...points], i) => {
      const solid = color.startsWith('+')
      return <polyline key={i} points={points.map(([x, year]) => x + ',' + y(year)).join(' ')}
        stroke={colors[color.replace('+', '')]} strokeWidth={solid ? 6 : 2.2}
        strokeDasharray={solid ? undefined : '1 4.2'} opacity={solid ? .96 : .84} />
    })}
  </svg>
})

function Mark({ entry, active, onPick, onHover }) {
  const { id, type, color, label, name, start, end, width, x, dx = 0, dy = 0, font, above, side, size, art, sub } = entry
  const band = type === 'band'
  const height = y(end) - y(start)
  const style = {
    width, left: x + dx - width / 2, top: y(start) + dy,
    '--tone': colors[color], fontSize: font,
  }
  if (band) {
    style.height = height
    style.fontSize = font || Math.min(20, Math.max(13, width * .57))
  }
  return <button type="button" className={['mark', type, active ? 'chosen' : '', side ? 'side' : above ? 'above' : ''].join(' ')}
    style={style} data-id={id} aria-label={name + ', ' + spanText(entry)}
    onClick={() => onPick(entry)} onPointerEnter={e => onHover(e, entry)}
    onPointerLeave={() => onHover(null)} onBlur={() => onHover(null)}>
    {size && <img width={size} src={artwork(art)} alt="" draggable="false" />}
    <span className="label">{label}</span>
    {sub && <span className="sub">{sub}</span>}
  </button>
}

export function Poster({ board, scale, gutter, head, fit, focusAt, clear, active, onPick, onHover, onList, onCentury, onScroll }) {
  const drag = useRef(null)
  const w = gutter + (WIDTH - GUTTER) * scale
  const h = HEIGHT * scale
  function pointerDown(e) {
    if (e.button || e.pointerType !== 'mouse') return
    drag.current = { x: e.clientX, y: e.clientY, left: board.current.scrollLeft, top: board.current.scrollTop }
  }
  function pointerMove(e) {
    const at = drag.current
    if (!at || !e.buttons) return
    const dx = e.clientX - at.x, dy = e.clientY - at.y
    if (!at.grab && Math.hypot(dx, dy) > 5) {
      at.grab = true
      board.current.setPointerCapture(e.pointerId)
      board.current.classList.add('grabbing')
      onHover(null)
    }
    if (at.grab) board.current.scrollTo(at.left - dx, at.top - dy)
  }
  function release() {
    board.current.classList.remove('grabbing')
    drag.current = null
  }
  function blankClick(e) {
    if (e.target.closest('button')) return
    if (fit && e.target.closest('.chart')) {
      const rect = e.target.closest('.chart').getBoundingClientRect()
      focusAt((e.clientX - rect.x)/scale, (e.clientY - rect.y)/scale)
    } else if (active && e.target !== board.current) clear()
  }
  return <div className={fit ? 'board overview' : 'board'} ref={board} onClick={blankClick} onScroll={onScroll} role="region" aria-label="World history timeline" tabIndex="0"
    onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={release} onPointerCancel={release}
    onPointerLeave={release}>
    <div className="sheet" style={{ width: w, height: head + h, '--gutter': gutter + 'px', '--scale': scale, '--head': head + 'px' }}>
      <div className="headers">
        <div className="corner"><span>Year</span><svg width="12" height="15" viewBox="0 0 12 15" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 1v12m-4-4 4 4 4-4" /></svg></div>
        {regions.map(region => <button key={region.id} className="region"
          style={{ left: gutter + (region.x - GUTTER) * scale, '--tone': colors[region.color] }}
          onClick={() => onList(region)} title={'Explore ' + region.name}>{region.label}</button>)}
      </div>
      <div className="axis" style={{ height: h }}>
        {eras.map(era => {
          const top = era.start === FIRST ? 0 : y(era.start)
          return <button key={era.id} className="era" onClick={() => onList(era)}
            style={{ top: top * scale, height: (y(era.end) - top) * scale }}>{era.name}</button>
        })}
        {centuries.map(year => <button key={year} className="year" style={{ top: y(year) * scale }}
          onClick={() => onCentury(year)} title={'Explore ' + yearText(year)}>
          {Math.abs(year)} <small>{year < 0 ? 'BCE' : 'CE'}</small>
        </button>)}
      </div>
      <div className="paper" style={{ width: w - gutter, height: h }}>
        <div className="chart" style={{ width: WIDTH, height: HEIGHT, left: -GUTTER * scale, transform: 'scale(' + scale + ')', '--step': STEP + 'px' }}>
          <div className="atlas"/>
          {eras.slice(1).map(era => <div className="era-rule" key={era.id} style={{ top: y(era.start) }}/>)}
          {centuries.map(year => <div className={'rule' + (active === 'year-' + year ? ' active' : '')} key={year} style={{ top: y(year) }}/>)}
          <Lines />
          {entries.map(entry => <Mark key={entry.id} entry={entry} active={active === entry.id} onPick={onPick} onHover={onHover}/>)}
        </div>
      </div>
    </div>
  </div>
}
