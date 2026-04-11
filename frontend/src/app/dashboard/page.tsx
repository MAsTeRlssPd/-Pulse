"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Clock, MapPin, Activity, AlertCircle, CheckCircle, Heart } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getComplaints, resolveComplaint, Complaint } from "../store";

export default function Dashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      const local = getComplaints();
      try {
        const res = await fetch("http://localhost:8000/api/dashboard/queue");
        if (res.ok) {
          const live = await res.json();
          const mappedLive = live.map((r: any) => ({
            id: r.ticket_id,
            category: r.category,
            description: r.description,
            status: "Open" as const,
            location: "Telegram Live",
            timeOpen: "0h",
            initialDaysOpen: 0,
            supporters: r.cluster_size
          }));
          // Filter out duplicates if ID matches
          const existingIds = new Set(local.map(l => l.id));
          const newLive = mappedLive.filter((m: any) => !existingIds.has(m.id));
          setComplaints([...newLive, ...local]);
        } else {
          setComplaints(local);
        }
      } catch (e) {
        setComplaints(local);
      }
    };

    loadData();
    const interval = setInterval(loadData, 3000); // 3 sec live updates
    return () => clearInterval(interval);
  }, [refresh]);

  const handleResolve = (id: string) => {
    resolveComplaint(id);
    setRefresh(r => r + 1); // trigger re-render
  };

  const openComplaints = complaints.filter(c => c.status === "Open");
  const resolvedComplaints = complaints.filter(c => c.status === "Resolved");

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">War Room</h1>
          <p className="text-slate-800 mt-1">Real-time overview of active constituent reports.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          System Live
        </div>
      </div>

      {/* Top row cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all bg-indigo-500/5">
          <div className="flex justify-between items-start mb-4">
            <p className="text-indigo-400 font-medium">Open Reports</p>
            <Activity className="text-indigo-400 opacity-50" size={20} />
          </div>
          <p className="text-3xl font-bold text-indigo-400">{openComplaints.length}</p>
          <p className="text-sm text-green-400 mt-2">Active items in queue</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all bg-green-500/5">
          <div className="flex justify-between items-start mb-4">
            <p className="text-green-400 font-medium">Resolved Today</p>
            <CheckCircle className="text-green-400 opacity-50" size={20} />
          </div>
          <p className="text-3xl font-bold text-green-400">{resolvedComplaints.length}</p>
          <p className="text-sm text-green-400/80 mt-2">Great progress</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-800 font-medium">Avg Resolution Time</p>
            <Clock className="text-indigo-400 opacity-50" size={20} />
          </div>
          <p className="text-3xl font-bold">4.5h</p>
          <p className="text-sm text-green-400 mt-2">Well within 24h SLA</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-800 font-medium">SLA Breaches</p>
            <AlertCircle className="text-red-400 opacity-50" size={20} />
          </div>
          <p className="text-3xl font-bold text-red-500">0</p>
          <p className="text-sm text-green-400 mt-2">100% SLA Compliance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Map Panel Layout is visually kept as an aesthetic placeholder */}
        <div className="lg:col-span-1 glass rounded-3xl overflow-hidden border border-white/10 relative h-[650px] flex items-center justify-center">
          <div className="absolute inset-0 bg-indigo-900/40 bg-cover bg-center opacity-70"></div>
          <div className="text-center p-6 relative z-10 glass rounded-xl border border-white/10">
            <MapPin className="w-12 h-12 text-indigo-500 mx-auto mb-2 animate-bounce" />
            <h3 className="font-bold text-white">Live Ward Map (Offline mode)</h3>
            <p className="text-xs text-slate-800 mt-1">Simulating generic area view without hardcoded clusters.</p>
          </div>
        </div>

        {/* Priority Queue Panel */}
        <div className="lg:col-span-2 glass rounded-3xl border border-white/10 flex flex-col h-[650px]">
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/20">
            <h3 className="font-bold">Active Complaint Queue</h3>
            <span className="bg-white/10 px-2 py-1 rounded text-xs text-slate-800 font-mono">Real-time</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <AnimatePresence>
              {openComplaints.length === 0 ? (
                <div className="text-center py-20 text-gray-700">No active complaints. Excellent!</div>
              ) : (
                openComplaints.map((item, i) => (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} key={item.id} className="bg-white/5 border border-white/5 hover:border-white/10 p-5 rounded-2xl transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full bg-orange-500 animate-pulse`}></span>
                        <span className="font-mono text-sm">{item.id}</span>
                        <span className="bg-white/10 px-2 py-0.5 rounded text-xs font-mono">{item.category}</span>
                      </div>
                      <span className="text-xs text-slate-800 font-medium">{item.timeOpen}</span>
                    </div>
                    <p className="text-sm font-medium mb-3 mt-4 text-slate-700">"{item.description}"</p>
                    <div className="flex items-center gap-3 mb-4">
                      <p className="text-xs text-slate-800 flex items-center gap-1"><MapPin size={12} />{item.location}</p>
                      {(item.supporters || 0) > 0 && (
                        <span className="text-xs text-pink-400 flex items-center gap-1 bg-pink-500/10 px-2 py-0.5 rounded-full">
                          <Heart size={10} className="fill-pink-400" /> {item.supporters} supporters
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/dashboard/complaint/${item.id}`} className="flex-1 text-center py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-colors">
                        Investigate Full Issue
                      </Link>
                      <button onClick={() => handleResolve(item.id)} className="flex-1 flex justify-center items-center gap-1 py-2 bg-green-500/20 border border-green-500/30 hover:bg-green-500/30 text-green-400 rounded-lg text-xs font-bold transition-all">
                        <CheckCircle size={14} /> Mark Resolved
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

