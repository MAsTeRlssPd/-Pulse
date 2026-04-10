"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Info, BarChart3, Users, Building2, MapPin, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useLang, LangToggle } from "./lang";

export default function Home() {
  const { t } = useLang();

  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-600/10 blur-[120px] animate-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[120px] animate-glow" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 md:px-12 max-w-7xl mx-auto backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">S</div>
          <span className="text-xl font-black tracking-tighter">SevaPulse</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/community" className="hidden md:block text-sm font-medium text-gray-400 hover:text-white transition-colors">
            {t("nav.community")}
          </Link>
          <Link href="/dashboard" className="hidden md:block text-sm font-medium text-gray-400 hover:text-white transition-colors">
            {t("nav.authority")}
          </Link>
          <div className="w-px h-4 bg-white/10 hidden md:block" />
          <LangToggle />
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 pt-16 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center sm:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
              <Shield size={16} />
              {t("hero.badge")}
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              <span className="block text-white">{t("hero.title1")}</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-300% animate-gradient">
                {t("hero.title2")}
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
              {t("hero.desc")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/report"
                className="group flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-2xl shadow-indigo-600/20 hover:scale-[1.02]"
              >
                {t("hero.cta")}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-2xl text-lg font-bold transition-all"
              >
                <Building2 size={20} />
                {t("hero.auth")}
              </Link>
            </div>
          </motion.div>

          {/* Stats & Visuals Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
             {/* Mock Map View */}
             <div className="glass-card rounded-[2.5rem] p-8 aspect-square relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/72.8777,19.0760,11,0/600x600@2x?access_token=pk.mock')] bg-cover opacity-40 group-hover:scale-110 transition-transform duration-1000"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                
                {/* Floating Stat Cards */}
                <div className="relative z-10 grid grid-cols-2 gap-4 h-full content-end">
                   <div className="glass p-4 rounded-2xl border border-white/10">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle size={16} className="text-green-500" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t("stats.resolved")}</span>
                      </div>
                      <div className="text-2xl font-black">1,482+</div>
                   </div>
                   <div className="glass p-4 rounded-2xl border border-white/10">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap size={16} className="text-amber-500" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t("stats.sla")}</span>
                      </div>
                      <div className="text-2xl font-black">98.4%</div>
                   </div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 space-y-4">
                    <div className="w-4 h-4 rounded-full bg-red-500/80 animate-ping" />
                    <div className="w-12 h-12 rounded-full bg-indigo-500/20 backdrop-blur-xl border border-indigo-500/40 flex items-center justify-center">
                        <MapPin className="text-indigo-400" size={24} />
                    </div>
                </div>
             </div>
          </motion.div>
        </div>
      </main>

      {/* Community CTA Section */}
      <section className="px-6 md:px-12 pb-32 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-16 rounded-[3rem] border border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Users size={120} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center relative z-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                {t("community.cta.title")}
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
                {t("community.cta.desc")}
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Link
                href="/community"
                className="group flex items-center gap-3 bg-white text-black px-8 py-5 rounded-2xl text-lg font-bold transition-all hover:bg-gray-200"
              >
                {t("community.cta.btn")}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>© 2024 SevaPulse Civic Platform. Made for a Smarter Digital Pune.</p>
      </footer>
    </div>
  );
}
