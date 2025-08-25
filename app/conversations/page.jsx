'use client'
import { useState } from 'react'
import { getConversations, toggleThumb } from '@/lib/data'

export default function ConversationsPage() {
  const [items, setItems] = useState(getConversations())
  const handleThumb = (id, up) => setItems(toggleThumb(id, up))

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Gesprekken</h1>
      <div className="card">
        <div className="card-content">
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Datum</th><th>Medewerker</th><th>Duur</th><th>Resultaat</th><th>Actie</th></tr></thead>
              <tbody>
                {items.map(row => (
                  <tr key={row.id}>
                    <td>{row.date}</td><td>{row.agent}</td><td>{row.duration} min</td><td>{row.result || '-'}</td>
                    <td className="space-x-2">
                      <button className="btn btn-ghost" onClick={() => handleThumb(row.id, true)}>👍</button>
                      <button className="btn btn-ghost" onClick={() => handleThumb(row.id, false)}>👎</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
