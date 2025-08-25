export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Integraties</h1>
      <div className="card">
        <div className="card-content space-y-4">
          <div className="flex items-center justify-between"><div><div className="font-medium">HubSpot</div><div className="text-sm text-gray-600">Koppel contacten en deals.</div></div><button className="btn btn-primary">Verbind</button></div>
          <div className="flex items-center justify-between"><div><div className="font-medium">Salesforce</div><div className="text-sm text-gray-600">Synchroniseer leads en activiteiten.</div></div><button className="btn btn-primary">Verbind</button></div>
        </div>
      </div>
    </div>
  )
}
