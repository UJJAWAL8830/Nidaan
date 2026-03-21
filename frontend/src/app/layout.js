import './globals.css'
import { AuthProvider } from '../contexts/AuthContext'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'Aetrix | Health Triage',
  description: 'Unified Triage & Mental Health platform for ASHA workers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-slate-100 min-h-screen selection:bg-blue-500/30">
        <AuthProvider>
          <Navbar />
          <main className="max-w-7xl mx-auto w-full">{children}</main>
        </AuthProvider>
      </body>
    </html>
  )
}
