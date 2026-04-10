import Link from "next/link";
import { Activity, BarChart3, LayoutDashboard, Settings, Map as MapIcon, Users } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-black text-white selection:bg-indigo-500/30">
      <aside className="w-64 glass border-r border-white/10 flex flex-col fixed inset-y-0 z-50">
        <div className="h-20 flex items-center px-6 border-b border-white/10 bg-black/40">
          <Link href="/" className="font-bold text-xl tracking-tighter flex items-center gap-2">
            <Activity className="text-indigo-500" />
            <span>सेवाPulse</span>
            <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded ml-2">AUTH</span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-gray-300 hover:text-white">
            <LayoutDashboard size={20} />
            War Room Dashboard
          </Link>
          <Link href="/dashboard/analytics" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-gray-300 hover:text-white">
            <BarChart3 size={20} />
            Analytics & Reports
          </Link>
          <div className="pt-6 pb-2 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Management</div>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-gray-300 hover:text-white pointer-events-none opacity-50">
            <Users size={20} />
            Field Officers
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-gray-300 hover:text-white pointer-events-none opacity-50">
            <MapIcon size={20} />
            Ward Zones
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-gray-300 hover:text-white pointer-events-none opacity-50">
            <Settings size={20} />
            Settings
          </Link>
        </div>
        <div className="p-4 border-t border-white/10 bg-black/20">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
                <div>
                   <div className="font-medium text-sm">A. Sharma</div>
                   <div className="text-xs text-gray-500">Tier 2 Authority</div>
                </div>
            </div>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-[-10%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
        {children}
      </main>
    </div>
  );
}
