"use client";

import { use, useEffect, useState } from "react";
import { ArrowLeft, PhoneCall, Bot, MapPin, AlertTriangle, Users, FileText, CheckCircle } from "lucide-react";
import Link from "next/link";
import { getComplaints, resolveComplaint, Complaint } from "../../../store";
import { useRouter } from "next/navigation";

export default function ComplaintDetail({ params }: { params: Promise<{ ticketId: string }> }) {
  const unwrappedParams = use(params);
  const ticketId = unwrappedParams.ticketId;
  const router = useRouter();
  
  const [complaint, setComplaint] = useState<Complaint | null>(null);

  useEffect(() => {
    const data = getComplaints().find(c => c.id === ticketId);
    if(data) setComplaint(data);
  }, [ticketId]);

  if (!complaint) return <div className="p-10">Loading...</div>;

  const handleResolve = () => {
    resolveComplaint(ticketId);
    router.push("/dashboard");
  };

  return (
    <div className="space-y-6">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
             {ticketId}
             <span className={`text-sm px-3 py-1 border rounded-full ${complaint.status === "Open" ? "bg-orange-500/10 text-orange-400 border-orange-500/20" : "bg-green-500/10 text-green-400 border-green-500/20"}`}>
                {complaint.status}
             </span>
          </h1>
          <p className="text-slate-600 mt-2 flex items-center gap-2"><MapPin size={16} /> {complaint.location}</p>
        </div>
        <div className="flex gap-3">
            {complaint.status === "Open" && (
                <button onClick={handleResolve} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-bold shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2">
                <CheckCircle size={18} /> Mark as Resolved
                </button>
            )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
              
              {/* Report Description */}
              <div className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                 <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-indigo-400">
                    <FileText size={20} /> Citizen Report Details
                 </h3>
                 <p className="text-slate-500 leading-relaxed text-sm p-4 bg-white/5 rounded-xl border border-white/5">
                    "{complaint.description}"
                 </p>
                 <div className="flex items-center gap-6 mt-6 pt-6 border-t border-white/10">
                    <div className="flex flex-col">
                       <span className="text-xs text-slate-700">CATEGORY</span>
                       <span className="font-bold">{complaint.category}</span>
                    </div>
                    <div className="flex flex-col">
                       <span className="text-xs text-slate-700">WAIT TIME</span>
                       <span className="font-bold text-orange-400">{complaint.timeOpen}</span>
                    </div>
                 </div>
              </div>

              {/* Call Logs */}
              <div className="glass p-8 rounded-3xl border border-white/10">
                 <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                    <PhoneCall size={20} className="text-indigo-400" /> Automated Escalation Log
                 </h3>
                 <div className="space-y-4">
                     <div className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/5">
                        <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">AI</div>
                        <div>
                           <div className="flex justify-between items-center mb-1">
                               <p className="font-bold text-sm">System Trigger</p>
                               <span className="text-xs text-slate-700">Upon Filing</span>
                           </div>
                           <p className="text-xs text-green-400 font-mono mb-2">Outcome: Logged directly into War Room</p>
                        </div>
                     </div>
                 </div>
              </div>
          </div>
      </div>
    </div>
  );
}
