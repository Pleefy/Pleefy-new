'use client'
import { useState, useEffect } from 'react'
import { loadOnboarding, saveOnboarding } from '@/lib/data'

export default function SettingsPage() {
  const [cfg, setCfg] = useState(null)
  useEffect(() => { setCfg(loadOnboarding() || {}) }, [])
  const update = (e) => setCfg({ ...cfg, [e.target.name]: e.target.value })
  const save = () => saveOnboarding(cfg)
  if (!cfg) return null
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Instellingen</h1>
      <div className="card">
        <div className="card-content space-y-4">
          <div><label className="block text-sm mb-1">Bedrijfsnaam</label><input className="input" name="company" value={cfg.company || ''} onChange={update} /></div>
          <div><label className="block text-sm mb-1">Taal</label>
            <select className="input" name="language" value={cfg.language || 'nl'} onChange={update}>
              <option value="nl">Nederlands</option><option value="en">English</option>
            </select></div>
          <button className="btn btn-primary" onClick={save}>Opslaan</button>
        </div>
      </div>
    </div>
  )
}
