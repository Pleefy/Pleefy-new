'use client'
import { useState, useEffect } from 'react'
import { saveOnboarding, loadOnboarding } from '@/lib/data'

export default function OnboardingPage() {
  const [form, setForm] = useState({ doelgroep:'', doelen:'', bezwaren:'', usps:'', tone:'professioneel' })
  const [saved, setSaved] = useState(false)

  useEffect(() => { const i = loadOnboarding(); if (i) setForm(i) }, [])
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSave = () => { saveOnboarding(form); setSaved(true); setTimeout(()=>setSaved(false), 1500) }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Onboarding</h1>
      <div className="card">
        <div className="card-content space-y-4">
          <div><label className="block text-sm font-medium mb-1">Doelgroep</label><textarea className="input min-h-[88px]" name="doelgroep" value={form.doelgroep} onChange={handleChange} /></div>
          <div><label className="block text-sm font-medium mb-1">Doelen</label><textarea className="input min-h-[88px]" name="doelen" value={form.doelen} onChange={handleChange} /></div>
          <div><label className="block text-sm font-medium mb-1">Veelvoorkomende bezwaren</label><textarea className="input min-h-[88px]" name="bezwaren" value={form.bezwaren} onChange={handleChange} /></div>
          <div><label className="block text-sm font-medium mb-1">USP’s</label><textarea className="input min-h-[88px]" name="usps" value={form.usps} onChange={handleChange} /></div>
          <div><label className="block text-sm font-medium mb-1">Tone of voice</label>
            <select className="input" name="tone" value={form.tone} onChange={handleChange}>
              <option value="professioneel">Professioneel</option>
              <option value="vriendelijk">Vriendelijk</option>
              <option value="enthousiast">Enthousiast</option>
            </select></div>
          <div className="flex gap-3"><button className="btn btn-primary" onClick={handleSave}>Opslaan</button>{saved && <span className="text-green-700">Opgeslagen ✓</span>}</div>
          <p className="text-sm text-gray-600">Deze gegevens voeden PLEEFY voor betere realtime coaching. Later altijd aanpasbaar.</p>
        </div>
      </div>
    </div>
  )
}
