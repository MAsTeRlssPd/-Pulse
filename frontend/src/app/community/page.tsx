"use client";

import { useState, useEffect, useRef } from "react";
import { Users, MapPin, ArrowLeft, Heart, CheckCircle, PartyPopper, Sparkles, Megaphone, FileText, Bell, X, Eye, Clock } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getComplaints, supportComplaint, triggerProtest, raiseRti, Complaint } from "../store";
import { useLang, LangToggle } from "../lang";

export default function CommunityPage() {
  const { t } = useLang();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [supported, setSupported] = useState<Set<string>>(new Set());
  const [celebrated, setCelebrated] = useState<Set<string>>(new Set());
  const [refresh, setRefresh] = useState(0);
  const [confettiId, setConfettiId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ title: string; desc: string } | null>(null);
  const [viewDoc, setViewDoc] = useState<string | null>(null);
  
  // Simulation Clock: 1 real min = 1 simulation day
  const [elapsedDays, setElapsedDays] = useState(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    setComplaints(getComplaints());
    const prev = sessionStorage.getItem("sevapulse_supported");
    if (prev) setSupported(new Set(JSON.parse(prev)));
    const prevCeleb = sessionStorage.getItem("sevapulse_celebrated");
    if (prevCeleb) setCelebrated(new Set(JSON.parse(prevCeleb)));

    // Init Simulation Time
    const sessionStart = sessionStorage.getItem("sevapulse_sim_start");
    if (!sessionStart) {
      const now = Date.now();
      sessionStorage.setItem("sevapulse_sim_start", now.toString());
      startTimeRef.current = now;
    } else {
      startTimeRef.current = parseInt(sessionStart);
    }

    const interval = setInterval(() => {
      if (startTimeRef.current) {
        const diffMs = Date.now() - startTimeRef.current;
        const days = Math.floor(diffMs / 60000); // 1 min = 1 day
        setElapsedDays(days);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [refresh]);

  const handleSupport = (id: string) => {
    if (supported.has(id)) return;
    supportComplaint(id);
    const newSet = new Set(supported);
    newSet.add(id);
    setSupported(newSet);
    sessionStorage.setItem("sevapulse_supported", JSON.stringify([...newSet]));
    setRefresh(r => r + 1);
  };

  const handleCelebrate = (id: string) => {
    const newSet = new Set(celebrated);
    newSet.add(id);
    setCelebrated(newSet);
    sessionStorage.setItem("sevapulse_celebrated", JSON.stringify([...newSet]));
    setConfettiId(id);
    setTimeout(() => setConfettiId(null), 3000);
  };

  const handleProtest = (id: string) => {
    triggerProtest(id);
    setNotification({
      title: "Protest Initiated!",
      desc: "Everyone in your neighborhood has been notified. Strength in numbers!"
    });
    setRefresh(r => r + 1);
    setTimeout(() => setNotification(null), 5000);
  };

  const handleRti = (id: string) => {
    raiseRti(id);
    setNotification({
      title: "RTI Application Filed",
      desc: "Official inquiry sent to the municipal department under Right to Information Act."
    });
    setRefresh(r => r + 1);
    setTimeout(() => setNotification(null), 5000);
  };

  const openComplaints = complaints.filter(c => c.status === "Open");
  const resolvedComplaints = complaints.filter(c => c.status === "Resolved");

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 relative overflow-hidden selection:bg-indigo-500/30">
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none" />

      {/* Confetti overlay */}
      {confettiId && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="text-8xl"
          >
            🎉
          </motion.div>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              initial={{
                x: 0, y: 0, opacity: 1,
              }}
              animate={{
                x: (Math.random() - 0.5) * 600,
                y: (Math.random() - 0.5) * 600,
                opacity: 0,
                rotate: Math.random() * 360,
              }}
              transition={{ duration: 2, delay: Math.random() * 0.5 }}
            >
              {[ "🎊", "⭐", "🌟", "✨", "🎉", "💚"][i % 6]}
            </motion.div>
          ))}
        </div>
      )}

      <nav className="flex justify-between items-center mb-12">
        <Link href="/" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          <ArrowLeft size={20} />
          Home
        </Link>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs shadow-inner">
            <Clock size={16} className="text-amber-400 animate-pulse" />
            <div className="flex flex-col">
              <span className="text-gray-500 font-mono text-[8px] tracking-widest text-white/40">SIMULATION TIME</span>
              <span className="font-bold text-amber-200">Day {elapsedDays + 1}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LangToggle />
            <Link href="/report" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-indigo-500/20">
              {t("comm.report_new")}
            </Link>
          </div>
        </div>
      </nav>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-10 left-1/2 z-[100] w-[90vw] max-w-md bg-indigo-600 border border-indigo-400 p-4 rounded-2xl shadow-2xl shadow-indigo-500/40 flex items-start gap-3"
          >
            <div className="bg-white/20 p-2 rounded-full shrink-0">
              <Bell size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-white leading-tight">{notification.title}</h4>
              <p className="text-indigo-100 text-sm">{notification.desc}</p>
            </div>
            <button onClick={() => setNotification(null)} className="text-white/60 hover:text-white">
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Document Modal */}
      <AnimatePresence>
        {viewDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            onClick={() => setViewDoc(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl shadow-indigo-500/20"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setViewDoc(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors z-10"
              >
                <X size={20} />
              </button>
              <div className="max-h-[85vh] overflow-y-auto">
                <img src="/gov-resolution.png" alt="Official resolution document" className="w-full h-auto" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm mb-6">
            <Users size={16} />
            {t("comm.badge")}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            {t("comm.title")}
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            {t("comm.desc")}
          </p>
        </motion.div>

        {/* OPEN ISSUES */}
        {openComplaints.length === 0 ? (
          <div className="glass p-12 rounded-3xl text-center mb-12">
            <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">{t("comm.all_clear")}</h3>
            <p className="text-gray-400">{t("comm.no_issues")}</p>
          </div>
        ) : (
          <div className="space-y-6 mb-16">
            {openComplaints.map((item, i) => {
              const alreadySupported = supported.has(item.id);
              const currentTotalDays = (item.initialDaysOpen || 0) + elapsedDays;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass p-6 rounded-3xl border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">{item.id}</span>
                        <span className="text-xs font-medium bg-white/10 px-2 py-1 rounded">{item.category}</span>
                      </div>
                      <p className="text-gray-200 font-medium mb-2">"{item.description}"</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin size={12} /> {item.location} • <Clock size={12} className="ml-1" /> Open for {currentTotalDays} day(s) 
                      </p>
                    </div>
                    <div className="flex flex-col items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleSupport(item.id)}
                        disabled={alreadySupported}
                        className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all border ${
                          alreadySupported
                            ? "bg-pink-500/20 border-pink-500/30 text-pink-400 cursor-default"
                            : "bg-white/5 border-white/10 hover:bg-pink-500/10 hover:border-pink-500/30 hover:text-pink-400 hover:scale-110 active:scale-95"
                        }`}
                      >
                        <Heart size={24} className={alreadySupported ? "fill-pink-400" : ""} />
                        <span className="text-lg font-bold">{item.supporters || 0}</span>
                      </button>
                      <span className="text-xs text-gray-500">
                        {alreadySupported ? t("comm.supported") : t("comm.support")}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/5 space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-gray-500 mb-2">
                        <span>{t("comm.pressure")}</span>
                        <span>{Math.min((item.supporters || 0) * 10, 100)}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-pink-500 to-red-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((item.supporters || 0) * 10, 100)}%` }}
                          transition={{ duration: 0.8, delay: i * 0.1 }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {(item.supporters || 0) >= 2 && !item.isProtestActive && (
                        <button
                          onClick={() => handleProtest(item.id)}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold hover:bg-red-500/20 transition-all"
                        >
                          <Megaphone size={14} />
                          Protest Issue
                        </button>
                      )}
                      
                      {item.isProtestActive && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold animate-pulse">
                          <Megaphone size={14} />
                          Protest Ongoing
                        </div>
                      )}

                      {/* RTI Feature: Unlock at 5 days */}
                      {currentTotalDays >= 5 && !item.isRtiRaised && (
                        <button
                          onClick={() => handleRti(item.id)}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold hover:bg-indigo-500/20 transition-all"
                        >
                          <FileText size={14} />
                          Raise RTI
                        </button>
                      )}

                      {item.isRtiRaised && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold">
                          <FileText size={14} />
                          RTI File Published
                        </div>
                      )}
                    </div>

                    {(item.supporters || 0) >= 20 && (
                      <p className="text-xs text-red-400 mt-2 font-medium animate-pulse">
                        🔥 {t("comm.auto_escalation")}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* RESOLVED - CELEBRATIONS SECTION */}
        {resolvedComplaints.length > 0 && (
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-4">
                <Sparkles size={16} />
                {t("comm.celebrations")}
              </div>
              <p className="text-gray-400 text-sm max-w-md mx-auto">{t("comm.celebrations_desc")}</p>
            </motion.div>

            <div className="space-y-4">
              {resolvedComplaints.map((item, i) => {
                const alreadyCelebrated = celebrated.has(item.id);
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="glass p-6 rounded-3xl border border-green-500/10 bg-green-500/5 hover:border-green-500/20 transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xs font-mono text-green-400 bg-green-500/10 px-2 py-1 rounded">{item.id}</span>
                          <span className="text-xs font-medium bg-green-500/10 text-green-400 px-2 py-1 rounded border border-green-500/20">
                            ✅ {t("comm.resolved_tag")}
                          </span>
                          <span className="text-xs font-medium bg-white/10 px-2 py-1 rounded">{item.category}</span>
                        </div>
                        <p className="text-gray-300 font-medium mb-2">"{item.description}"</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={12} /> {item.location}
                          {item.supporters > 0 && (
                            <span className="ml-2 text-pink-400">• ❤️ {item.supporters} {t("comm.support")}</span>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleCelebrate(item.id)}
                          disabled={alreadyCelebrated}
                          className={`px-6 py-3 rounded-2xl flex items-center justify-center gap-3 transition-all border text-sm font-bold ${
                            alreadyCelebrated
                              ? "bg-green-500/20 border-green-500/30 text-green-400 cursor-default"
                              : "bg-white/5 border-white/10 hover:bg-green-500/10 hover:border-green-500/30 hover:text-green-400 hover:scale-105 active:scale-95"
                          }`}
                        >
                          <PartyPopper size={20} className={alreadyCelebrated ? "text-green-400" : ""} />
                          {alreadyCelebrated ? t("comm.celebrated") : t("comm.celebrate_btn")}
                        </button>
                        <button
                          onClick={() => setViewDoc(item.id)}
                          className="px-6 py-3 rounded-2xl flex items-center justify-center gap-2 transition-all border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-bold hover:bg-indigo-500/20 shadow-lg shadow-indigo-500/5 hover:scale-105 active:scale-95"
                        >
                          <Eye size={18} />
                          Resolution Doc
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        .glass {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
      `}</style>
    </div>
  );
}
