'use client'
import dynamic from 'next/dynamic'
import { useMemo } from 'react'
import { getConversations, getThumbStats, toCSV } from '@/lib/data'

const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false })
const BarChart = dynamic(() => import('recharts').then(m => m.BarChart), { ssr: false })
const Bar = dynamic(() => import('recharts').then(m => m.Bar), { ssr: false })
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false })
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false })
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false })

export default function ReportsPage() {
  const conversations = getConversations()
  const thumbs = getThumbStats()

  const byAgent = useMemo(() => {
    const map = {}
    conversations.forEach(c => {
      map[c.agent] = (map[c.agent] || 0) + (c.result === 'up' ? 1 : 0)
    })
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  }, [conversations])

  const handleExport = () => {
    const csv = toCSV(conversations, ['id','date','agent','duration','result'])
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'pleefy-rapport.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Rapportages</h1>
        <button className="btn btn-primary" onClick={handleExport}>Exporteer CSV</button>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header"><div className="font-semibold">👍 per medewerker</div></div>
          <div className="card-content" style={{height: 320}}>
            <ResponsiveContainer>
              <BarChart data={byAgent}>
                <XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="font-semibold">Totaal resultaat</div></div>
          <div className="card-content">
            <div className="text-gray-700">👍 Succes: <span className="font-semibold">{thumbs.up}</span></div>
            <div className="text-gray-700">👎 Niet behaald: <span className="font-semibold">{thumbs.down}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
