import React, { useEffect, useRef, useState } from 'react'
import { colors, entries, eras, regions, reading, spanText, yearText } from './chronology'
import { japanGuide } from './japan'
import { artwork } from './Poster'
import { Icon } from './Icon'

const regionOf = item => regions.find(r => r.id === item.region)
const byTime = (a,b) => a.start - b.start || a.end - b.end
const norm = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const aliases = {
  giza: 'pyramids sphinx pharaoh khufu', writing: 'cuneiform', indus: 'harappan',
  genghis: 'genghis khan', rome: 'rome ancient rome', alexander: 'macedonia', athens: 'ancient greece',
  usa: 'usa united states america', ww1: 'ww1 world war i', ww2: 'ww2 world war ii',
  'norte-chico': 'caral supe', han: 'han china', mongols: 'mongolia genghis khan', apollo: 'moon landing',
  maori: 'new zealand', buddha: 'buddhism', hijra: 'islam', maya: 'mayan civilization',
}
const japan = entries.filter(e => e.jp).sort(byTime)
const shogunates = japan.filter(e => e.bakufu)
const index = entries.map(e => ({
  entry: e,
  title: norm(e.name),
  aliases: norm([aliases[e.id], e.aliases, e.jp, e.jp && '日本 Japanese', e.bakufu && 'bakufu 幕府'].filter(Boolean).join(' ')),
    words: norm([e.label, e.body, e.place || (e.region === 'pacific' ? 'Pacific' : regionOf(e).name),
    spanText(e), ...(e.milestones?.flat() || [])].join(' ')),
}))

function around(year) {
  return entries.filter(e => e.start <= year && year <= e.end)
}
function find(text) {
  const q = norm(text.trim())
  if (!q) return ['giza','stonehenge','indus','han','rome','mali','mongols','inca','apollo']
    .map(id => entries.find(e => id === e.id)).filter(Boolean)
  if (['幕府', 'bakufu', 'shogunate', 'shogunates'].includes(q)) return shogunates
  if (['日本', 'japan', 'japanese', '日本史'].includes(q)) return [japanGuide, ...japan]
  const date = q.match(/^(-?\d{1,4})\s*(bc|bce|ad|ce)?$/)
  if (date) {
    const year = date[2]?.startsWith('b') ? -Math.abs(+date[1]) : +date[1]
    return year ? around(year).sort(byTime) : []
  }
  const parts = q.split(/\s+/)
  const rank = r => r.title.startsWith(q) ? 0 : r.title.includes(q) || r.aliases.includes(q) ? 1 : 2
  return index.filter(r => parts.every(p => r.title.includes(p) || r.aliases.includes(p) || r.words.includes(p)))
    .sort((a,b) => rank(a) - rank(b) || byTime(a.entry,b.entry)).map(r => r.entry)
}

function Rows({ items, select }) {
  return <div className="rows">{items.map(e => <button key={e.id} onClick={() => select(e)}>
    <i style={{ background: colors[e.color || 'red'] }} />
    <span>{e.type === 'guide' ? 'Japan timeline' : e.name}<small>{spanText(e)} · {e.jp ? <span lang="ja">{e.jp}</span> : (e.place || regionOf(e).name)}</small></span>
    {e.art && <img src={artwork(e.art)} alt=""/>}
    <Icon name="right" size={16}/>
  </button>)}</div>
}
function Empty({ saved }) {
  return <div className="empty"><Icon name={saved ? 'saved' : 'search'} size={31}/>
    <h3>{saved ? 'No saved stories yet' : 'No matches'}</h3>
    <p>{saved ? 'Open any story on the timeline and choose Save to find it here.' : 'Try a name, a topic or a year such as 300 BCE.'}</p></div>
}

export function Picker({ picker, saved, jump, close, select }) {
  const dialog = useRef()
  const input = useRef()
  const [query, setQuery] = useState('')
  const search = picker === 'search'
  const list = search ? find(query) : saved.map(id => entries.find(e => e.id === id))
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    input.current?.focus()
    return () => el.close()
  }, [])
  function keys(e) {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'Enter' && e.target === input.current && list.length) select(list[0])
    if (!['ArrowDown','ArrowUp'].includes(e.key)) return
    e.preventDefault()
    const buttons = Array.from(dialog.current.querySelectorAll('.rows button,.era-choice'))
    if (input.current) buttons.unshift(input.current)
    const n = buttons.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)
    buttons[(n + buttons.length) % buttons.length]?.focus()
  }
  return <dialog ref={dialog} onKeyDown={keys} onCancel={close} aria-label={picker === 'eras' ? 'Jump to era' : search ? 'Search history' : 'Saved stories'}
    onClick={e => { if (e.target === dialog.current) close() }}>
    <div className="picker">
      <div className="picker-head">
        {search ? <><Icon name="search" size={22}/><input ref={input} placeholder="Search people, places, topics or years" aria-label="Search history" value={query} onChange={e => {setQuery(e.target.value); dialog.current.querySelector('.choices').scrollTop=0}}/></>
          : <h2>{picker === 'eras' ? 'Jump to era' : 'Saved stories'}</h2>}
        <button className="icon" onClick={close} aria-label="Close"><Icon name="close"/></button>
      </div>
      <div className="choices">
        {picker === 'eras' ? <>
          {eras.map(era => <button key={era.id} onClick={() => jump(era)} className="era-choice">
            {era.name}<small>{spanText(era)}</small><Icon name="arrow" size={17}/>
          </button>)}
          <button className="guide-choice era-choice" onClick={() => select(japanGuide)}>
            Japan timeline<small>Heian to Edo</small><Icon name="arrow" size={17}/>
          </button>
          <details><summary>How to read this timeline</summary>
            <p>Time runs down the page. Select a year to compare regions, a heading to browse its stories, or a band or illustration to read more. Drag to pan, use + and − to zoom, and press / to search.</p>
            <p>Colors help you trace paths. Solid bands show periods. Dotted lines guide the eye through regions and contacts. A connection does not imply direct descent.</p>
            <p>This is a selection of histories. The era names follow the reference chart and fit some regions better than others. Dates marked “c.” are approximate. Captions sit near their dates to keep them legible.</p>
            <p>Stories link to further reading. The illustrations are AI interpretations. The <a href="https://commons.wikimedia.org/wiki/File:World_Map_1855.jpg" target="_blank" rel="noreferrer">1855 background map</a> is decorative.</p>
          </details>
        </> : list.length ? <>
          {search && <h3 className="eyebrow">{query.trim() ? list.length + (list.length === 1 ? ' result' : ' results') : 'Explore the timeline'}</h3>}
          <Rows items={list} select={select}/>
        </> : <Empty saved={!search}/>}
      </div>
    </div>
  </dialog>
}

function Story({ item, select, locate }) {
  const [label, url] = reading(item.ref)
  const center = (item.start + item.end)/2
  const related = item.links ? item.links.map(id => entries.find(e => e.id === id)) :
    entries.filter(e => e.id !== item.id && e.region === item.region)
    .sort((a,b) => Math.abs(a.start - center) - Math.abs(b.start - center)).slice(0, 2)
  const elsewhere = entries.filter(e => e.region !== item.region && e.start <= item.end && e.end >= item.start)
    .sort((a,b) => Math.abs((a.start+a.end)/2 - center) - Math.abs((b.start+b.end)/2 - center))
    .filter((e,i,list) => list.findIndex(r => r.region === e.region) === i).slice(0, 3)
  return <>
    {item.art && <div className="art"><img src={artwork(item.art)} alt={'Illustration for ' + item.name}/></div>}
    <div className="story">
      {item.jp ? <button className="eyebrow japan-link" onClick={() => select(japanGuide)}>
        <i style={{ background: colors[item.color] }}/>Japan timeline<Icon name="right" size={14}/>
      </button> : <div className="eyebrow"><i style={{ background: colors[item.color] }}/>{item.place || regionOf(item).name}</div>}
      <h2>{item.name}</h2>
      <div className="dates"><Icon name="clock" size={16}/>{spanText(item)}{item.jp && <span lang="ja">{item.jp}</span>}</div>
      <p>{item.body}</p>
      {item.milestones && <dl className="milestones">{item.milestones.map(([date, detail]) =>
        <div key={date}><dt>{date}</dt><dd>{detail}</dd></div>)}</dl>}
      <div className="story-actions">
        <button onClick={locate}><Icon name="pin" size={17}/>Show on timeline</button>
        <a href={url} target="_blank" rel="noreferrer" title={label}>Read more<Icon name="link" size={16}/></a>
      </div>
      {item.links && <><h3 className="eyebrow">Follow the story</h3><Rows items={related} select={select}/></>}
      {elsewhere.length > 0 && <><h3 className="eyebrow">Meanwhile, elsewhere</h3><Rows items={elsewhere} select={select}/></>}
      {!item.place && related.length > 0 && <><h3 className="eyebrow">Nearby in time · {item.place || regionOf(item).name}</h3><Rows items={related} select={select}/></>}
      <p className="source">Further reading<br/><a href={url} target="_blank" rel="noreferrer">{label} ↗</a></p>
    </div>
  </>
}

function JapanGuide({ select }) {
  const chapters = japan.filter(e => !e.bakufu && e.start >= japanGuide.start && e.start <= japanGuide.end)
  return <div className="story japan-guide">
    <div className="eyebrow">Heian to Edo · {spanText(japanGuide)}</div>
    <h2>Japan <span lang="ja">日本</span></h2>
    <p>{japanGuide.body}</p>
    <h3 className="eyebrow">The three shogunates</h3>
    <Rows items={shogunates} select={select}/>
    <h3 className="eyebrow">Periods and turning points</h3>
    <Rows items={chapters} select={select}/>
  </div>
}

function Collection({ item, select }) {
  const list = (item.year ? around(item.year) : entries.filter(e => item.body
    ? e.start < item.end && e.end >= item.start || (e.start === 2000 && item.end === 2000)
    : e.region === item.id)).sort(byTime)
  const nearby = item.year ? entries.filter(e => e.type !== 'band' && Math.abs(e.start - item.year) <= 50 && !list.includes(e)).sort(byTime) : []
  return <div className="story">
    <div className="eyebrow">{item.year ? 'Around the world' : item.body ? spanText(item) : 'Regional timeline'}</div>
    <h2>{item.name}</h2>
    {item.body && <p>{item.body}</p>}
    {item.id === 'pacific' && <Rows items={[japanGuide]} select={select}/>}
    <h3 className="eyebrow">{list.length} {list.length === 1 ? 'story' : 'stories'}</h3>
    <Rows items={list} select={select}/>
    {nearby.length > 0 && <><h3 className="eyebrow">Within 50 years</h3><Rows items={nearby} select={select}/></>}
  </div>
}

export function Drawer({ item, saved, toggleSaved, select, close, back, locate }) {
  const marked = saved.includes(item.id)
  const aside = useRef()
  useEffect(() => {
    aside.current.focus({ preventScroll: true })
  }, [])
  return <aside ref={aside} tabIndex={-1} className={item.alignLeft ? 'left' : ''} aria-label={item.name}>
    <div className="drawer-head">
      {back && <button className="icon" onClick={back} aria-label="Back"><Icon name="back"/></button>}
      {item.type && item.type !== 'guide' && <button className="control" onClick={() => toggleSaved(item.id)} aria-pressed={marked}>
        <Icon name="saved" fill={marked} size={17}/>{marked ? 'Saved' : 'Save'}</button>}
      <button className="icon close" onClick={close} aria-label="Close"><Icon name="close"/></button>
    </div>
    <div className="content">
      {item.type === 'guide' ? <JapanGuide select={select}/> : item.type ? <Story {...{ item, select, locate }} /> : <Collection {...{ item, select }}/>}
    </div>
  </aside>
}
