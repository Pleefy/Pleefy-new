const seed = [
  { id: 'c1', date: '2025-08-15', agent: 'Sanne', duration: 8,  result: 'up' },
  { id: 'c2', date: '2025-08-15', agent: 'Jesse', duration: 11, result: 'down' },
  { id: 'c3', date: '2025-08-16', agent: 'Sanne', duration: 6,  result: 'up' },
  { id: 'c4', date: '2025-08-16', agent: 'Noah',  duration: 9,  result: 'up' },
  { id: 'c5', date: '2025-08-17', agent: 'Lina',  duration: 12, result: 'down' },
  { id: 'c6', date: '2025-08-18', agent: 'Jesse', duration: 7,  result: 'up' },
  { id: 'c7', date: '2025-08-18', agent: 'Noah',  duration: 5,  result: 'down' },
  { id: 'c8', date: '2025-08-19', agent: 'Lina',  duration: 13, result: 'up' }
]

function readLS(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)) } catch { return fallback }
}
function writeLS(key, value) { if (typeof window === 'undefined') return; localStorage.setItem(key, JSON.stringify(value)) }

export function getConversations() {
  const rows = readLS('conversations', null)
  if (!rows) { writeLS('conversations', seed); return seed }
  return rows
}
export function toggleThumb(id, up) {
  const rows = getConversations().map(r => r.id === id ? { ...r, result: up ? 'up' : 'down' } : r)
  writeLS('conversations', rows)
  const history = readLS('thumbs', []); history.push({ id, value: up ? 1 : 0, at: new Date().toISOString() }); writeLS('thumbs', history)
  return rows
}
export function getStoredThumbs(){ return readLS('thumbs', []) }
export function getThumbStats(){
  const rows = getConversations()
  return { up: rows.filter(r => r.result === 'up').length, down: rows.filter(r => r.result === 'down').length }
}
export function getKpis(){
  const rows = getConversations()
  const up = rows.filter(r => r.result === 'up').length
  const conversion = rows.length ? Math.round((up / rows.length) * 100) : 0
  const avgDuration = rows.length ? Math.round(rows.reduce((a,b)=>a+b.duration,0)/rows.length) : 0
  const csat = 4.2
  return { conversion, avgDuration, csat }
}
export function saveOnboarding(data){ writeLS('onboarding', data) }
export function loadOnboarding(){ return readLS('onboarding', null) }
export function toCSV(rows, headers){
  const ks = headers || Object.keys(rows[0] || {})
  const esc = (s) => {
    const str = String(s ?? '')
    if (/[",\n]/.test(str)) return '"' + str.replace(/"/g, '""') + '"'
    return str
  }
  const lines = [ks.join(',')]
  for (const r of rows) lines.push(ks.map(k => esc(r[k])).join(','))
  return lines.join('\n')
}
