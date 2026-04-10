"use client";

import { useState, useRef } from "react";
import { Mic, ArrowRight, Upload, MapPin, CheckCircle, ArrowLeft, FileText, X, Navigation } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { addComplaint } from "../store";
import { useLang, LangToggle } from "../lang";

const categories = [
  { id: "Garbage", icon: "🗑️", hi: "कचरा" },
  { id: "Water", icon: "💧", hi: "पानी" },
  { id: "Road", icon: "🚧", hi: "सड़क" },
  { id: "Electricity", icon: "⚡", hi: "बिजली" },
  { id: "Air Quality", icon: "💨", hi: "हवा गुणवत्ता" },
  { id: "Other", icon: "❓", hi: "अन्य" },
];

export default function ReportPage() {
  const { t, lang } = useLang();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState("");
  const [locationMode, setLocationMode] = useState<"gps" | "manual">("gps");
  const [manualLocation, setManualLocation] = useState("");
  const [gpsAcquired, setGpsAcquired] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleMicClick = () => {
    setIsRecording(true);
    setTimeout(() => {
      const mockText = lang === "hi" 
        ? " मेरे मोहल्ले में गंभीर समस्या है।"
        : " There is a severe issue in my neighborhood.";
      setDescription(prev => prev + mockText);
      setIsRecording(false);
    }, 2000);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleGPS = () => {
    setGpsAcquired(true);
    // In real app would use navigator.geolocation
  };

  const getLocation = (): string => {
    if (locationMode === "manual" && manualLocation.trim()) {
      return manualLocation.trim();
    }
    return "GPS - Auto Detected";
  };

  const submitComplaint = async () => {
    setIsSubmitting(true);
    const newId = `SP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    
    addComplaint({
      id: newId,
      category: category,
      description: description,
      status: "Open",
      location: getLocation(),
      timeOpen: "0h",
      supporters: 0,
      fileName: fileName || undefined,
    });

    setTimeout(() => {
        setIsSubmitting(false);
        router.push(`/track/${newId}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 selection:bg-indigo-500/30">
      <div className="flex justify-between items-center mb-12">
        <Link href="/" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          <ArrowLeft size={20} />
          {t("report.back")}
        </Link>
        <LangToggle />
      </div>

      <div className="max-w-2xl mx-auto glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />

        {/* Step indicator */}
        <div className="flex justify-between items-center mb-10 text-sm font-medium text-gray-500">
          <span className={step >= 1 ? "text-indigo-400" : ""}>{t("report.step1")}</span>
          <span className={step >= 2 ? "text-indigo-400" : ""}>{t("report.step2")}</span>
          <span className={step >= 3 ? "text-indigo-400" : ""}>{t("report.step3")}</span>
        </div>

        <h1 className="text-3xl font-bold mb-8">{t("report.title")}</h1>

        <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-4 hover:scale-105 active:scale-95 ${
                  category === c.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/10 hover:border-white/20 bg-white/5"
                }`}
              >
                <span className="text-4xl">{c.icon}</span>
                <span className="font-medium text-sm">{lang === "hi" ? c.hi : c.id}</span>
              </button>
            ))}
            <div className="col-span-full mt-8">
              <button
                disabled={!category}
                onClick={() => setStep(2)}
                className="w-full py-4 bg-white text-black font-semibold rounded-xl disabled:opacity-50 hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
              >
                {t("report.continue")}
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="space-y-6">
            <div className="relative">
              <textarea
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("report.describe")}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                autoFocus
              />
              <button
                onClick={handleMicClick}
                className={`absolute bottom-4 right-4 p-3 rounded-full transition-all ${
                  isRecording ? "bg-red-500/20 text-red-500 animate-pulse" : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <Mic size={20} />
              </button>
            </div>

            {/* File Upload - NOW WORKING */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*,.pdf"
              className="hidden"
              onChange={handleFileSelect}
            />
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-white/20 rounded-xl p-8 hover:bg-white/5 transition-colors cursor-pointer text-center"
            >
              {fileName ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText className="text-indigo-400" size={24} />
                  <span className="text-sm text-white font-medium">{fileName}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setFileName(""); }}
                    className="p-1 rounded-full hover:bg-white/10"
                  >
                    <X size={16} className="text-gray-400" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-400">{t("report.upload")}</p>
                  <p className="text-xs text-gray-600 mt-1">JPG, PNG, PDF</p>
                </>
              )}
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="px-6 py-4 rounded-xl border border-white/10 hover:bg-white/5 font-medium transition-colors">
                {t("report.back_btn")}
              </button>
              <button
                disabled={!description}
                onClick={() => setStep(3)}
                className="flex-1 py-4 bg-white text-black font-semibold rounded-xl disabled:opacity-50 hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
              >
                {t("report.continue")}
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="space-y-6">
            
            {/* Location mode toggle */}
            <div className="flex rounded-xl overflow-hidden border border-white/10">
              <button
                onClick={() => { setLocationMode("gps"); handleGPS(); }}
                className={`flex-1 py-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${locationMode === "gps" ? "bg-indigo-600 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
              >
                <Navigation size={16} /> GPS / {lang === "hi" ? "वर्तमान स्थान" : "Current Location"}
              </button>
              <button
                onClick={() => setLocationMode("manual")}
                className={`flex-1 py-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${locationMode === "manual" ? "bg-indigo-600 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
              >
                <MapPin size={16} /> {lang === "hi" ? "मैन्युअल" : "Type Manually"}
              </button>
            </div>

            {locationMode === "gps" ? (
              <>
                <div className="flex items-center gap-4 bg-indigo-500/10 text-indigo-400 p-4 rounded-xl border border-indigo-500/20">
                  <MapPin className="animate-bounce" />
                  <p className="text-sm font-medium">{t("report.gps")}</p>
                </div>
                <div className="rounded-xl overflow-hidden h-48 bg-white/5 border border-white/10 relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-indigo-900/30 opacity-70"></div>
                  <MapPin size={48} className="text-indigo-500 drop-shadow-lg z-10" />
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-gray-400">{t("report.or_type")}</p>
                <input
                  type="text"
                  value={manualLocation}
                  onChange={(e) => setManualLocation(e.target.value)}
                  placeholder={t("report.location_placeholder")}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  autoFocus
                />
              </>
            )}

            <div className="flex gap-4">
              <button onClick={() => setStep(2)} className="px-6 py-4 rounded-xl border border-white/10 hover:bg-white/5 font-medium transition-colors">
                {t("report.back_btn")}
              </button>
              <button
                onClick={submitComplaint}
                disabled={isSubmitting || (locationMode === "manual" && !manualLocation.trim())}
                className="flex-1 py-4 bg-indigo-600 text-white font-semibold rounded-xl disabled:opacity-50 hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
              >
                {isSubmitting ? (
                    <span className="animate-spin">🌀</span>
                ) : (
                    <>{t("report.submit")} <CheckCircle size={20} /></>
                )}
              </button>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
