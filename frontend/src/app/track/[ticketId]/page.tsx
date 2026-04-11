"use client";

import { useState, use, useEffect } from "react";
import { CheckCircle, Clock, AlertTriangle, MessageSquare, PhoneCall, ArrowLeft, Shield, MapPin, Heart, Users } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getComplaints, supportComplaint, Complaint } from "../../store";
import { useLang, LangToggle } from "../../lang";

export default function TrackPage({ params }: { params: Promise<{ ticketId: string }> }) {
  const unwrappedParams = use(params);
  const ticketId = unwrappedParams.ticketId;
  const { t } = useLang();
  const [complaint, setComplaint] = useState<Complaint | null>(null);

  useEffect(() => {
    const fetchIt = () => {
      const all = getComplaints();
      const found = all.find(c => c.id === ticketId);
      if (found) setComplaint(found);
    }
    fetchIt();
    // Poll for changes so it updates if resolved via dashboard in another tab
    const interval = setInterval(fetchIt, 2000);
    return () => clearInterval(interval);
  }, [ticketId]);

  const [isDisputed, setIsDisputed] = useState(false);

  // Fallbacks if not found yet
  const status = complaint?.status || "Analyzing";
  const category = complaint?.category || "Unknown Category";

  const timeline = [
    { title: "Issue Reported", date: "Just now", desc: "Citizen initiated the report via web portal.", icon: <AlertTriangle size={20} />, done: true },
    { title: "Logged in System", date: "Just now", desc: "Category recorded. War room notified.", icon: <CheckCircle size={20} />, done: true },
    { title: "Resolved", date: "-", desc: "Authority marked the issue as resolved.", icon: <CheckCircle size={20} />, done: status === "Resolved" },
    ...(isDisputed && status === "Resolved" ? [{ title: "Disputed & Re-escalated", date: "Just now", desc: "Citizen disputed resolution. Escaping to Tier 2 Authority.", icon: <MessageSquare size={20} />, done: true }] : []),
  ];

  const handleDispute = () => {
    setIsDisputed(true);
  };

  if (!complaint) return <div className="p-12 text-white">Loading ticket data...</div>;

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />

      <Link href="/" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium mb-8 transition-colors">
        <ArrowLeft size={20} />
        Home
      </Link>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Left Col - Details */}
        <div className="flex-1 space-y-6">
          <div className="glass p-8 rounded-3xl">
            <p className="text-sm text-slate-600 font-mono tracking-wider mb-2">TICKET ID</p>
            <h1 className="text-3xl font-bold mb-4">{ticketId}</h1>
            
            <div className="flex items-center gap-3 mt-6">
              <span className={`px-4 py-1 rounded-full text-sm font-bold border ${status === 'Open' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : 'bg-green-500/10 text-green-400 border-green-500/20'}`}>
                {status}
              </span>
              <span className="px-4 py-1 rounded-full text-sm font-medium border border-white/10 bg-white/5">
                {category}
              </span>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <h3 className="text-xl font-semibold mb-6">Tracking Timeline</h3>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:to-white/10">
                {timeline.map((item, i) => (
                  <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:i*0.1}} key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-black z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                      {item.done ? <span className="text-indigo-500">{item.icon}</span> : <Clock className="text-slate-700"/>}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-4 rounded-xl border border-white/10">
                       {/* Highlighting active or done steps nicely */}
                      <div className="flex justify-between items-center mb-1 text-sm font-bold">
                         <span className={item.done ? "text-white" : "text-slate-700"}>{item.title}</span>
                         <span className="text-xs text-slate-700 font-mono">{item.done ? item.date : "Pending"}</span>
                      </div>
                      <p className={`text-sm mt-2 ${item.done ? 'text-slate-600' : 'text-slate-800'}`}>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Col - Map & Actions */}
        <div className="w-full md:w-80 space-y-6">
          <div className="glass rounded-3xl overflow-hidden border border-white/10 h-64 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-indigo-900/30 bg-cover bg-center opacity-80 mix-blend-screen"></div>
            <MapPin size={40} className="text-indigo-500 drop-shadow-[0_0_15px_rgba(99,102,241,1)] z-10" />
            <div className="absolute bottom-4 left-4 right-4 glass px-4 py-2 rounded-lg text-xs font-medium text-center border-white/10 backdrop-blur-xl">
              {complaint.location}
            </div>
          </div>

          <div className="glass p-6 rounded-3xl border border-white/10">
            <h4 className="font-semibold flex items-center gap-2 mb-4 text-indigo-400">
              <Shield size={18} /> Component Details
            </h4>
            <p className="text-sm text-slate-600 mb-4 italic">
              "{complaint.description}"
            </p>
          </div>

          {/* Community Support Card */}
          {status === "Open" && (
            <div className="glass p-6 rounded-3xl border border-purple-500/20 bg-purple-500/5">
              <h4 className="font-bold mb-2 flex items-center gap-2 text-purple-400">
                <Heart size={18} /> Community Support
              </h4>
              <p className="text-sm text-slate-600 mb-4">
                {(complaint.supporters || 0)} people are backing this issue. Add your support to increase pressure on authorities.
              </p>
              <button
                onClick={() => {
                  supportComplaint(ticketId);
                  // Refresh complaint
                  const all = getComplaints();
                  const found = all.find(c => c.id === ticketId);
                  if (found) setComplaint(found);
                }}
                className="w-full py-3 px-4 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border border-purple-500/30 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
              >
                <Heart size={16} /> Support This Issue ({complaint.supporters || 0})
              </button>
              <Link href="/community" className="w-full mt-3 py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 text-slate-500">
                <Users size={16} /> View All Community Issues
              </Link>
            </div>
          )}

          {status === "Resolved" && !isDisputed && (
            <div className="glass p-6 rounded-3xl border-red-500/20 bg-red-500/5">
              <h4 className="font-bold mb-2">Not resolved?</h4>
              <p className="text-sm text-slate-600 mb-4">If the issue is still present despite being marked resolved, you can dispute it.</p>
              <button onClick={handleDispute} className="w-full py-3 px-4 bg-white/10 hover:bg-red-500/20 hover:text-red-400 border border-white/10 hover:border-red-500/20 rounded-xl text-sm font-bold transition-all">
                Dispute Resolution
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
