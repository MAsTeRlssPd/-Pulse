"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Lang = "en" | "hi";

const translations: Record<string, Record<Lang, string>> = {
  // Nav
  "nav.community": { en: "Community", hi: "समुदाय" },
  "nav.authority": { en: "Authority Portal", hi: "अधिकारी पोर्टल" },
  "nav.report": { en: "Report Issue", hi: "शिकायत दर्ज करें" },
  
  // Landing
  "hero.badge": { en: "AI-Powered Civic Issue Resolution Platform", hi: "AI-संचालित नागरिक समस्या समाधान मंच" },
  "hero.title1": { en: "Empowering Citizens.", hi: "नागरिकों को सशक्त बनाना।" },
  "hero.title2": { en: "Transforming Cities.", hi: "शहरों को बदलना।" },
  "hero.desc": { en: "Report civic issues instantly. Our platform notifies the right officials securely, and tracks resolution in real-time.", hi: "नागरिक समस्याओं की तुरंत रिपोर्ट करें। हमारा मंच सही अधिकारियों को सूचित करता है और वास्तविक समय में समाधान को ट्रैक करता है।" },
  "hero.cta": { en: "Report an Issue Now", hi: "अभी शिकायत दर्ज करें" },
  "hero.auth": { en: "Authority Login", hi: "अधिकारी लॉगिन" },
  "stats.resolved": { en: "Issues Resolved Recently", hi: "हाल ही में हल की गई समस्याएं" },
  "stats.avg": { en: "Average Resolution Time", hi: "औसत समाधान समय" },
  "stats.sla": { en: "SLA Compliance Rate", hi: "SLA अनुपालन दर" },
  "community.cta.title": { en: "Unresolved Issue? Rally Your Community.", hi: "समस्या हल नहीं हुई? अपने समुदाय को एकजुट करें।" },
  "community.cta.desc": { en: "When officials don't act, your neighbors can. Support open complaints to amplify the pressure and trigger automatic escalation.", hi: "जब अधिकारी कार्रवाई नहीं करते, तो आपके पड़ोसी कर सकते हैं। दबाव बढ़ाने के लिए खुली शिकायतों का समर्थन करें।" },
  "community.cta.btn": { en: "Join the Community Board", hi: "समुदाय बोर्ड से जुड़ें" },

  // Report
  "report.title": { en: "Report an Issue", hi: "शिकायत दर्ज करें" },
  "report.back": { en: "Back to Home", hi: "होम पर वापस जाएं" },
  "report.step1": { en: "1. Category", hi: "1. श्रेणी" },
  "report.step2": { en: "2. Details", hi: "2. विवरण" },
  "report.step3": { en: "3. Location", hi: "3. स्थान" },
  "report.describe": { en: "Describe the issue in detail...", hi: "समस्या का विस्तार से वर्णन करें..." },
  "report.upload": { en: "Upload photo or PDF as evidence", hi: "सबूत के रूप में फोटो या PDF अपलोड करें" },
  "report.gps": { en: "GPS Location acquired automatically.", hi: "GPS स्थान स्वचालित रूप से प्राप्त हुआ।" },
  "report.or_type": { en: "Or type your location manually", hi: "या अपना स्थान मैन्युअल रूप से टाइप करें" },
  "report.location_placeholder": { en: "e.g. Andheri West, Mumbai", hi: "जैसे अंधेरी वेस्ट, मुंबई" },
  "report.continue": { en: "Continue", hi: "जारी रखें" },
  "report.back_btn": { en: "Back", hi: "वापस" },
  "report.submit": { en: "Submit Issue", hi: "शिकायत दर्ज करें" },

  // Track
  "track.ticket": { en: "TICKET ID", hi: "टिकट आईडी" },
  "track.timeline": { en: "Tracking Timeline", hi: "ट्रैकिंग टाइमलाइन" },
  "track.support_title": { en: "Community Support", hi: "समुदाय का समर्थन" },
  "track.support_desc": { en: "people are backing this issue. Add your support to increase pressure on authorities.", hi: "लोग इस मुद्दे का समर्थन कर रहे हैं। अधिकारियों पर दबाव बढ़ाने के लिए अपना समर्थन जोड़ें।" },
  "track.support_btn": { en: "Support This Issue", hi: "इस मुद्दे का समर्थन करें" },
  "track.view_community": { en: "View All Community Issues", hi: "सभी समुदाय के मुद्दे देखें" },
  "track.not_resolved": { en: "Not resolved?", hi: "समस्या हल नहीं हुई?" },
  "track.dispute_desc": { en: "If the issue is still present despite being marked resolved, you can dispute it.", hi: "यदि समस्या हल के रूप में चिह्नित होने के बावजूद अभी भी मौजूद है, तो आप इसे विवादित कर सकते हैं।" },
  "track.dispute_btn": { en: "Dispute Resolution", hi: "विवाद दर्ज करें" },

  // Community
  "comm.title": { en: "Stand Together", hi: "साथ खड़े रहें" },
  "comm.badge": { en: "Community Power", hi: "समुदाय की शक्ति" },
  "comm.desc": { en: "Unresolved issues need your voice. Support complaints in your area to push authorities to act faster.", hi: "अनसुलझी समस्याओं को आपकी आवाज़ की ज़रूरत है। अधिकारियों पर दबाव बनाने के लिए शिकायतों का समर्थन करें।" },
  "comm.all_clear": { en: "All Clear!", hi: "सब ठीक है!" },
  "comm.no_issues": { en: "No unresolved issues right now. Great job, community!", hi: "अभी कोई अनसुलझी समस्या नहीं। शाबाश, समुदाय!" },
  "comm.pressure": { en: "Community Pressure", hi: "समुदाय का दबाव" },
  "comm.supported": { en: "Supported!", hi: "समर्थित!" },
  "comm.support": { en: "Support", hi: "समर्थन" },
  "comm.auto_escalation": { en: "High community pressure — auto-escalation triggered", hi: "उच्च समुदाय दबाव — स्वचालित एस्केलेशन शुरू" },
  "comm.report_new": { en: "Report New Issue", hi: "नई शिकायत दर्ज करें" },
  "comm.celebrations": { en: "Resolved — Community Wins! 🎉", hi: "हल हुई — समुदाय की जीत! 🎉" },
  "comm.celebrations_desc": { en: "These issues were resolved thanks to community pressure. Celebrate the wins!", hi: "ये समस्याएं समुदाय के दबाव से हल हुईं। जीत का जश्न मनाएं!" },
  "comm.resolved_tag": { en: "Resolved", hi: "हल हो गया" },
  "comm.celebrate_btn": { en: "Celebrate!", hi: "जश्न मनाएं!" },
  "comm.celebrated": { en: "Celebrated! 🎊", hi: "जश्न मनाया! 🎊" },

  // Dashboard
  "dash.title": { en: "War Room", hi: "वॉर रूम" },
  "dash.desc": { en: "Real-time overview of active constituent reports.", hi: "सक्रिय नागरिक रिपोर्टों का वास्तविक समय अवलोकन।" },
  "dash.open": { en: "Open Reports", hi: "खुली रिपोर्ट" },
  "dash.resolved": { en: "Resolved Today", hi: "आज हल की गई" },
  "dash.avg_time": { en: "Avg Resolution Time", hi: "औसत समाधान समय" },
  "dash.sla": { en: "SLA Breaches", hi: "SLA उल्लंघन" },
  "dash.queue": { en: "Active Complaint Queue", hi: "सक्रिय शिकायत कतार" },
  "dash.no_complaints": { en: "No active complaints. Excellent!", hi: "कोई सक्रिय शिकायत नहीं। उत्कृष्ट!" },
  "dash.investigate": { en: "Investigate Full Issue", hi: "पूरी जांच करें" },
  "dash.resolve": { en: "Mark Resolved", hi: "हल के रूप में चिह्नित करें" },
  "dash.supporters": { en: "supporters", hi: "समर्थक" },
};

type LangContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  t: (key: string) => key,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("sevapulse_lang") as Lang;
    if (saved) setLang(saved);
  }, []);

  const changeLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("sevapulse_lang", l);
  };

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "hi" : "en")}
      className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold transition-all flex items-center gap-1.5"
    >
      {lang === "en" ? "🇮🇳 हिंदी" : "🇬🇧 English"}
    </button>
  );
}
