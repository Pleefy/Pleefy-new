'use client'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useMemo } from 'react'
import { getKpis, getThumbStats } from '@/lib/data'

const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false })
const LineChart = dynamic(() => import('recharts').then(m => m.LineChart), { ssr: false })
const Line = dynamic(() => import('recharts').then(m => m.Line), { ssr: false })
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false })
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false })
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false })
const PieChart = dynamic(() => import('recharts').then(m => m.PieChart), { ssr: false })
const Pie = dynamic(() => import('recharts').then(m => m.Pie), { ssr: false })
const Cell = dynamic(() => import('recharts').then(m => m.Cell), { ssr: false })

export default function Page() {
  const kpis = getKpis()
  const thumbs = getThumbStats()

  const data = useMemo(() => [
    { name: 'Ma', waarde: 14 }, { name: 'Di', waarde: 16 }, { name: 'Wo', waarde: 12 },
    { name: 'Do', waarde: 18 }, { name: 'Vr', waarde: 21 }, { name: 'Za', waarde: 9 }, { name: 'Zo', waarde: 10 },
  ], [])

  const pieData = [
    { name: '👍 Succes', value: thumbs.up },
    { name: '👎 Niet behaald', value: thumbs.down }
  ]

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card"><div className="card-header"><div className="text-sm text-gray-600">Conversieratio</div></div><div className="card-content"><div className="text-3xl font-semibold">{kpis.conversion}%</div></div></div>
        <div className="card"><div className="card-header"><div className="text-sm text-gray-600">Gem. gespreksduur</div></div><div className="card-content"><div className="text-3xl font-semibold">{kpis.avgDuration} min</div></div></div>
        <div className="card"><div className="card-header"><div className="text-sm text-gray-600">CSAT</div></div><div className="card-content"><div className="text-3xl font-semibold">{kpis.csat}/5</div></div></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header"><div className="font-semibold">Volume (7 dagen)</div></div>
          <div className="card-content" style={{height: 320}}>
            <ResponsiveContainer>
              <LineChart data={data}>
                <XAxis dataKey="name" /><YAxis /><Tooltip />
                <Line type="monotone" dataKey="waarde" stroke="#111111" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="font-semibold">Succes vs Niet</div></div>
          <div className="card-content" style={{height: 320}}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={110}>
                  {pieData.map((entry, index) => (<Cell key={index} fill={index === 0 ? '#111111' : '#e5e7eb'} />))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Link href="/onboarding" className="btn btn-primary">Onboarding starten</Link>
        <Link href="/reports" className="btn btn-ghost">Bekijk rapportages</Link>
      </div>
    </div>
  )
}
