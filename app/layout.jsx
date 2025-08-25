import './globals.css'
import Image from 'next/image'
import Link from 'next/link'

export const metadata = { title: 'Pleefy', description: 'AI assistent voor realtime call coaching' }

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <body>
        <div className="min-h-screen flex">
          <aside className="w-64 border-r border-gray-100 p-6 hidden md:block">
            <Link href="/" className="flex items-center gap-3 mb-8">
              <Image src="/logo.svg" alt="Pleefy" width={32} height={32} />
              <span className="font-semibold">Pleefy</span>
            </Link>
            <nav className="space-y-1">
              <Link href="/" className="block px-3 py-2 rounded-xl hover:bg-gray-100">Dashboard</Link>
              <Link href="/conversations" className="block px-3 py-2 rounded-xl hover:bg-gray-100">Gesprekken</Link>
              <Link href="/reports" className="block px-3 py-2 rounded-xl hover:bg-gray-100">Rapportages</Link>
              <Link href="/onboarding" className="block px-3 py-2 rounded-xl hover:bg-gray-100">Onboarding</Link>
              <Link href="/integrations" className="block px-3 py-2 rounded-xl hover:bg-gray-100">Integraties</Link>
              <Link href="/settings" className="block px-3 py-2 rounded-xl hover:bg-gray-100">Instellingen</Link>
            </nav>
          </aside>
          <main className="flex-1">
            <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 bg-white z-10">
              <div className="flex items-center gap-3 md:hidden">
                <Image src="/logo.svg" alt="Pleefy" width={28} height={28} />
                <span className="font-semibold">Pleefy</span>
              </div>
              <div className="flex-1" />
              <div className="flex items-center gap-2">
                <button className="btn btn-ghost">Help</button>
                <button className="btn btn-primary">Upgrade</button>
              </div>
            </div>
            <div className="container-narrow py-8">{children}</div>
          </main>
        </div>
      </body>
    </html>
  )
}
