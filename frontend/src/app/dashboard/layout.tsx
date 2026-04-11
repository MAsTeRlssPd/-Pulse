import Link from "next/link";
import { Activity, BarChart3, LayoutDashboard, Settings, Map as MapIcon, Users } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex text-slate-900 selection:bg-indigo-200">
      <aside className="w-64 glass border-r border-slate-200 flex flex-col fixed inset-y-0 z-50">
        <div className="h-20 flex items-center px-6 border-b border-slate-200 bg-white/40">
          <Link href="/" className="font-bold text-xl tracking-tighter flex items-center gap-2">
            <Activity className="text-indigo-600" />
            <span className="text-slate-900">सेवाPulse</span>
            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded ml-2">AUTH</span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 transition-colors text-slate-800 hover:text-slate-900">
            <LayoutDashboard size={20} />
            War Room Dashboard
          </Link>
          <Link href="/dashboard/analytics" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 transition-colors text-slate-800 hover:text-slate-900">
            <BarChart3 size={20} />
            Analytics & Reports
          </Link>
          <div className="pt-6 pb-2 px-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">Management</div>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 transition-colors text-slate-800 hover:text-slate-900 pointer-events-none opacity-50">
            <Users size={20} />
            Field Officers
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 transition-colors text-slate-800 hover:text-slate-900 pointer-events-none opacity-50">
            <MapIcon size={20} />
            Ward Zones
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 transition-colors text-slate-800 hover:text-slate-900 pointer-events-none opacity-50">
            <Settings size={20} />
            Settings
          </Link>
        </div>
        <div className="p-4 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
            <div>
              <div className="font-medium text-sm text-slate-900">A. Sharma</div>
              <div className="text-xs text-slate-800">Tier 2 Authority</div>
            </div>
          </div>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-[-10%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
        {children}
      </main>
    </div>
  );
}

