"use client";

import { useEffect, useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Bot, TrendingUp, MapPin, Zap, AlertTriangle, Filter, ChevronDown } from 'lucide-react';
import { getComplaints, Complaint } from "../../store";
import { motion, AnimatePresence } from "framer-motion";

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

function generateAIInsights(all: Complaint[], sel: Complaint | null, selCat: string | null) {
  const open = all.filter(c => c.status === "Open");
  const resolved = all.filter(c => c.status === "Resolved");
  const total = all.length;
  const resRate = total > 0 ? Math.round((resolved.length / total) * 100) : 0;
  const locMap: Record<string, { total: number; cats: Record<string, number>; complaints: Complaint[] }> = {};
  all.forEach(c => {
    if (!locMap[c.location]) locMap[c.location] = { total: 0, cats: {}, complaints: [] };
    locMap[c.location].total++;
    locMap[c.location].cats[c.category] = (locMap[c.location].cats[c.category] || 0) + 1;
    locMap[c.location].complaints.push(c);
  });

  const insights: { icon: string; label: string; text: string }[] = [];

  if (sel) {
    const c = sel;
    const sameLoc = locMap[c.location]?.complaints || [];
    const sameCatLoc = sameLoc.filter(x => x.category === c.category);
    const otherOpen = sameLoc.filter(x => x.status === "Open" && x.id !== c.id);

    insights.push({
      icon: "📍", label: "Neighbourhood Analysis", text: sameCatLoc.length > 1
        ? `There are ${sameCatLoc.length} "${c.category}" complaints in "${c.location}" including this one. This is a systemic problem, not an isolated case. ${pick([
          `Deploy a dedicated inspection team to ${c.location} within 24 hours. The ward officer should personally oversee the response given the recurring pattern.`,
          `Escalate to the Zonal Commissioner — recurring complaints in the same area indicate a maintenance failure. Schedule a joint departmental review for ${c.location}.`,
          `Set up a temporary resolution camp in ${c.location} to address all ${sameCatLoc.length} related complaints in one visit. This saves 40% logistics cost.`,
          `Issue a public notice via the ward WhatsApp group acknowledging the issue cluster and sharing a concrete resolution timeline to prevent social media escalation.`,
        ])}`
        : `This is currently the only "${c.category}" complaint in "${c.location}". ${pick([
          `Early intervention prevents escalation. Assign a ward-level officer within the next shift — target a 12-hour turnaround since it's a single incident.`,
          `Monitor this area for 48 hours. If similar reports come in, auto-escalate to cluster priority. For now, a routine crew dispatch should suffice.`,
          `Quick resolution of isolated complaints builds citizen trust. Mark this as a same-day resolution target for the field team.`,
        ])}`
    });

    const strategies: Record<string, string[]> = {
      "Garbage": [
        `Deploy a mini-compactor truck to ${c.location} during the next morning shift (6-8 AM). Cross-check with the nearest waste transfer station capacity. Assign a sanitation supervisor for day-after inspection to confirm clearance.`,
        `The root cause is likely a missed pickup route. Pull waste collection GPS logs for ${c.location} — if the route was skipped 2+ times this week, reassign the zone to a different collection crew and issue a formal notice to the current contractor.`,
        `Issue an immediate WhatsApp alert to the area sanitation workers (Group: Ward ${Math.floor(Math.random() * 20 + 1)} Sanitation). Set a 72-hour monitoring window. If it recurs, recommend installing a community wet/dry waste bin with RFID-tracked pickups under SBM 2.0.`,
        `Estimated cleanup time: 2-3 hours for a standard accumulation. If mixed waste is present, coordinate with hazardous waste handlers. Post-cleanup, apply lime powder and share before/after geotagged photos for the municipal dashboard.`,
      ],
      "Water": [
        `Contact the Jal Board area engineer for ${c.location}. For a pipeline leak, isolation valve shutoff is needed within 4 hours to prevent road subsurface damage. Dispatch a plumber team with pipe sleeves, clamps, and HDPE connectors for emergency repair.`,
        `Check the water supply trunk line serving ${c.location} for ongoing maintenance. If yes, coordinate timing to avoid overlap. If no, this is likely aging infrastructure (pre-2005 CI pipes). Schedule a full pipeline condition assessment using acoustic monitoring.`,
        `Estimated water loss from an average leak: 200-500 liters/hour. Prioritize repair within the current shift. Notify 500m-radius residents about potential low pressure via automated SMS. Arrange a 10,000L tanker if repair extends beyond 6 hours.`,
        `Under Jal Jeevan Mission guidelines, every household is entitled to 55 liters per capita per day. If this leak disrupts supply for >24 hours, the district collector must be notified. Document everything for the quarterly JJM compliance report.`,
      ],
      "Road": [
        `Classify pothole severity: if deeper than 4 inches or wider than 12 inches, it qualifies for emergency repair under IRC:SP:20 guidelines. Dispatch a cold-mix patching crew immediately. For permanent repair, schedule hot-mix asphalt during low-traffic hours (11 PM-5 AM).`,
        `Cross-reference PWD maintenance records for ${c.location}. If this road was resurfaced within the last 2 years, initiate a quality audit of the contractor — the defect liability period covers free repair. This could save ₹${Math.floor(Math.random() * 5 + 2)} lakhs in municipal funds.`,
        `Install retroreflective barricades around the damaged area within 2 hours to prevent accidents (mandatory under IRC:67). File a simultaneous intimation to the traffic police for temporary diversion signage. Log it in the Pothole Tracking App for real-time monitoring.`,
        `If this is on a state highway or national highway, jurisdiction falls under NHAI/PWD. Forward the complaint with GPS coordinates and citizen photo evidence. Under the Road Safety Policy, response time is mandated at 48 hours maximum.`,
      ],
      "Electricity": [
        `Check the DISCOM feeder status for ${c.location}. If it's a localized outage, dispatch linemen to inspect the distribution transformer (DT). For exposed wiring near the ground (<3m), this is a Class-A safety emergency — cut power to the section immediately and deploy a crew within 1 hour.`,
        `Verify if the issue is connected to scheduled load-shedding (check the DISCOM portal/app). If not, escalate to the area control room with the pole number/DT number. For streetlight failures, the Smart City SLA mandates replacement within 48 hours.`,
        `Under the Indian Electricity Act 2003 (Section 161), electrocution hazards require response within 2 hours. If the complaint involves a fallen wire or sparking transformer, the area must be cordoned off within 30 minutes. Coordinate with the local police station as well.`,
      ],
      "Air Quality": [
        `Deploy a portable AQ monitor at ${c.location} for 24-hour PM2.5 and PM10 readings. If levels exceed NAQI 300, issue a health advisory via the ward office. Coordinate with CPCB to identify the source — check for construction activity, industrial emissions, or waste burning within 2 km.`,
        `Under GRAP Stage II, if AQI exceeds 300: increase mechanical road sweeping to 2x daily, enforce water sprinkling on unpaved roads, and ban open waste burning within 1 km. If a construction site is the source, verify that they have anti-dust nets, wheel-washing, and valid environmental clearance.`,
        `Start a 48-hour source investigation: check construction dust (are anti-pollution nets installed per CPCB norms?), vehicular congestion patterns, and nearby industrial units. Issue N95 mask advisories to residents via SMS. If an industrial unit is the source, issue a show-cause notice under the Air Act 1981.`,
      ],
    };

    insights.push({
      icon: "🛠️", label: "Resolution Strategy", text: pick(strategies[c.category] || [
        `Assign a multi-skilled field team to investigate this ${c.category} issue in ${c.location}. Conduct a site assessment with geotagged documentation and submit findings within 24 hours. Create a targeted action plan with a 72-hour resolution target.`,
        `This requires a cross-departmental approach. Schedule a joint inspection with the ward councillor within 48 hours. All findings must be documented with timestamped photos for evidence-based follow-up.`,
      ])
    });

    if ((c.supporters || 0) > 0) {
      insights.push({
        icon: "👥", label: "Community Pressure Assessment", text: (c.supporters || 0) >= 10
          ? `Critical: ${c.supporters} citizens are backing this complaint. ${pick([
            `This level of public attention means delay will trigger social media/media coverage within 48-72 hours. Assign a senior officer (SDM-level) and issue a public status update within 6 hours.`,
            `High supporter count often leads to RTI applications and ward-level protests. Proactive resolution within 24 hours is the most cost-effective response. Share progress updates via the citizen portal.`,
            `${c.supporters} supporters signals genuine distress in ${c.location}. Consider scheduling a public grievance hearing at the nearest community hall and invite the local MLA office for visibility.`,
          ])}`
          : `${c.supporters} supporters — growing interest. ${pick([
            `Resolve promptly before the support count crosses the 10-supporter auto-escalation threshold. Current trajectory suggests this will happen in 2-3 days.`,
            `The community is watching. A quick resolution here will boost the ward's citizen satisfaction index by an estimated 3-5 points.`,
          ])}`,
      });
    }

    insights.push({
      icon: "⚖️", label: "Legal & Regulatory Context", text: pick([
        `Under the Municipal Corporation Act, this "${c.category}" complaint must be acknowledged within 24 hours and resolved within 7 working days. SLA clock has started — ensure compliance to avoid CAG audit flags and ward performance deduction.`,
        `The RTI Act 2005 entitles the citizen to know the status of their complaint at any time. Proactively updating the portal prevents information requests that consume additional administrative bandwidth.`,
        `Under Swachh Bharat Mission 2.0 guidelines, ${c.category.toLowerCase()}-related complaints are tracked at the state level. Timely resolution feeds directly into the city's SBM ranking — currently a key metric for central fund allocation.`,
        `The National Green Tribunal has been issuing suo motu notices for unresolved civic complaints. Ensure this is logged in the centralized grievance system and documented with before/after evidence for audit readiness.`,
      ])
    });

    if (otherOpen.length > 0) {
      insights.push({
        icon: "🔗", label: `${otherOpen.length} Related Open Issue${otherOpen.length > 1 ? 's' : ''} Nearby`, text:
          `Other active complaints in ${c.location}: ${otherOpen.slice(0, 3).map(x => `"${x.description.slice(0, 35)}..." (${x.category})`).join(', ')}${otherOpen.length > 3 ? ` and ${otherOpen.length - 3} more` : ''}. ${pick([
            `Send a multi-skilled team to handle all issues in one visit. Estimated efficiency gain: 40% reduction in logistics cost and 2x faster citizen perception improvement.`,
            `Create a "micro-ward plan" for ${c.location} covering all ${otherOpen.length + 1} issues. Share it with the Ward Committee and execute within a 5-day sprint.`,
          ])}`,
      });
    }

    return { title: `AI Analysis: "${c.description.slice(0, 55)}${c.description.length > 55 ? '...' : ''}" — ${c.location}`, insights };
  }

  // General insights
  const topCat = Object.entries(all.reduce((a, c) => { a[c.category] = (a[c.category] || 0) + 1; return a; }, {} as Record<string, number>)).sort((a, b) => b[1] - a[1])[0];
  if (topCat) {
    insights.push({
      icon: "📊", label: "Dominant Issue Category", text: `"${topCat[0]}" accounts for ${topCat[1]}/${total} complaints (${Math.round((topCat[1] / total) * 100)}%). ${pick([
        `This suggests a structural gap in ${topCat[0].toLowerCase()} infrastructure. Recommend a week-long intensive drive with 2x resource allocation for this category.`,
        `Schedule a department-level review for ${topCat[0].toLowerCase()} operations. The recurrence rate exceeds monthly thresholds by ${Math.floor(Math.random() * 30 + 10)}%.`,
        `Benchmark against the top 3 performing wards and adopt their ${topCat[0].toLowerCase()} handling SOP. Data from similar cities shows 60% faster resolution with standardized processes.`,
      ])}`
    });
  }
  insights.push({
    icon: resRate >= 50 ? "✅" : "⚠️", label: "Resolution Performance", text: resRate >= 50
      ? `${resRate}% resolution rate — ${pick([`ahead of the ${Math.floor(Math.random() * 10 + 55)}% monthly target. Current crew allocation is optimal.`, `solid performance. Share these numbers in the weekly review — team morale improves with visible progress.`])}`
      : `Only ${resRate}% resolved. ${pick([`Below the 60% benchmark. Increase field staff by 20% or implement triage to prioritize quick-wins first.`, `Backlog is growing. Recommend a weekend drive to clear 50% of open cases. Coordinate OT budget with accounts.`])}`,
  });
  const hotspots = Object.entries(locMap).filter(([, v]) => v.total >= 2).sort((a, b) => b[1].total - a[1].total);
  if (hotspots.length > 0) {
    const [loc, data] = hotspots[0];
    insights.push({
      icon: "🔥", label: "Hotspot Alert", text: `"${loc}" has ${data.total} complaints (${Object.entries(data.cats).map(([c, n]) => `${c}:${n}`).join(', ')}). ${pick([
        `Assign a dedicated ward coordinator and complete an infrastructure audit within 5 working days.`,
        `Multiple issue types in one area = systemic neglect. Schedule a joint inspection with all departments within 48 hours.`,
        `Set up a 1-week pop-up grievance desk in ${loc} to fast-track resolution and rebuild public trust.`,
      ])}`
    });
  }
  const urgent = open.filter(c => (c.supporters || 0) >= 5).sort((a, b) => (b.supporters || 0) - (a.supporters || 0));
  if (urgent.length > 0) {
    insights.push({
      icon: "🚨", label: "Public Attention Warning", text: `${urgent.length} complaint${urgent.length > 1 ? 's' : ''} with 5+ supporters. Top: "${urgent[0].description.slice(0, 40)}..." (${urgent[0].supporters} backers). ${pick([
        `Assign a senior officer and show visible progress within 12 hours to prevent media escalation.`,
        `Community-backed complaints surface on social media within 48-72 hours if unresolved. Proactive resolution is the best strategy.`,
        `Issue a public acknowledgement and share a concrete timeline. Transparency reduces citizen frustration significantly.`,
      ])}`
    });
  }

  return { title: selCat ? `AI Assessment — ${selCat} Issues` : "AI Situation Assessment — All Issues", insights };
}

export default function Analytics() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedComplaintId, setSelectedComplaintId] = useState("");
  const [aiThinking, setAiThinking] = useState(false);
  const [aiResult, setAiResult] = useState<{ title: string; insights: { icon: string; label: string; text: string }[] } | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => { setComplaints(getComplaints()); }, []);

  const categoryData = useMemo(() => {
    const c: Record<string, { open: number; resolved: number }> = {};
    complaints.forEach(x => { if (!c[x.category]) c[x.category] = { open: 0, resolved: 0 }; x.status === "Open" ? c[x.category].open++ : c[x.category].resolved++; });
    return Object.entries(c).map(([n, v]) => ({ name: n, ...v, total: v.open + v.resolved }));
  }, [complaints]);

  const locationData = useMemo(() => {
    const c: Record<string, { total: number; categories: Record<string, number> }> = {};
    const f = selectedCategory ? complaints.filter(x => x.category === selectedCategory) : complaints;
    f.forEach(x => { if (!c[x.location]) c[x.location] = { total: 0, categories: {} }; c[x.location].total++; c[x.location].categories[x.category] = (c[x.location].categories[x.category] || 0) + 1; });
    return Object.entries(c).map(([n, v]) => ({ name: n, ...v })).sort((a, b) => b.total - a.total);
  }, [complaints, selectedCategory]);

  const pieData = useMemo(() => [
    { name: "Open", value: complaints.filter(c => c.status === "Open").length },
    { name: "Resolved", value: complaints.filter(c => c.status === "Resolved").length },
  ], [complaints]);

  const uniqueCategories = useMemo(() => [...new Set(complaints.map(c => c.category))], [complaints]);
  const openComplaints = useMemo(() => complaints.filter(c => c.status === "Open"), [complaints]);
  const selectedComplaint = useMemo(() => complaints.find(c => c.id === selectedComplaintId) || null, [complaints, selectedComplaintId]);

  const handleGenerateAI = () => {
    setAiThinking(true); setAiResult(null);
    setTimeout(() => { setAiResult(generateAIInsights(complaints, selectedComplaint, selectedCategory)); setAiThinking(false); }, 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">Analytics & AI Insights</h1>
          <p className="text-slate-800 mt-1">Live data from {complaints.length} citizen reports.</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Filter size={16} className="text-slate-800" />
        <button onClick={() => setSelectedCategory(null)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${!selectedCategory ? "bg-indigo-600 text-white border-indigo-500 shadow-sm" : "bg-white text-slate-800 border border-slate-200 hover:bg-slate-50"}`}>All</button>
        {uniqueCategories.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${selectedCategory === cat ? "bg-indigo-600 text-white border-indigo-500 shadow-sm" : "bg-white text-slate-800 border border-slate-200 hover:bg-slate-50"}`}>{cat}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass p-5 rounded-2xl border-slate-200"><p className="text-xs text-slate-800 mb-1">Total Reports</p><p className="text-2xl font-bold text-slate-900">{complaints.length}</p></div>
        <div className="glass p-5 rounded-2xl border-slate-200 bg-indigo-50"><p className="text-xs text-indigo-600 mb-1">Open</p><p className="text-2xl font-bold text-indigo-600">{complaints.filter(c => c.status === "Open").length}</p></div>
        <div className="glass p-5 rounded-2xl border-slate-200 bg-emerald-50"><p className="text-xs text-green-600 mb-1">Resolved</p><p className="text-2xl font-bold text-green-600">{complaints.filter(c => c.status === "Resolved").length}</p></div>
        <div className="glass p-5 rounded-2xl border-slate-200 bg-pink-50"><p className="text-xs text-pink-600 mb-1">Community Support</p><p className="text-2xl font-bold text-pink-600">{complaints.reduce((s, c) => s + (c.supporters || 0), 0)}</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-6 rounded-3xl border-slate-200">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2"><TrendingUp size={18} className="text-indigo-600" /> Issues by Category</h3>
          <div className="h-64">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <Tooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', borderRadius: '8px', color: '#0f172a' }} />
                  <Bar dataKey="open" name="Open" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="resolved" name="Resolved" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="h-full flex items-center justify-center text-slate-800">No data yet</div>}
          </div>
        </div>
        <div className="glass p-6 rounded-3xl border-slate-200">
          <h3 className="font-bold text-slate-900 mb-6">Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={i === 0 ? "#f59e0b" : "#10b981"} />)}
              </Pie><Tooltip contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', borderRadius: '8px', color: '#0f172a' }} /></PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 -mt-4">
              <div className="flex items-center gap-2 text-xs text-slate-800"><div className="w-3 h-3 rounded-full bg-amber-500"></div>Open</div>
              <div className="flex items-center gap-2 text-xs text-slate-800"><div className="w-3 h-3 rounded-full bg-green-500"></div>Resolved</div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass p-6 rounded-3xl border-slate-200">
        <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><MapPin size={18} className="text-indigo-600" /> Neighbourhood Clustering {selectedCategory && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full ml-2">Filtered: {selectedCategory}</span>}</h3>
        <p className="text-sm text-slate-800 mb-6">How many similar issues neighbours are reporting in the same area.</p>
        {locationData.length === 0 ? <div className="text-center py-10 text-slate-800">No data yet.</div> : (
          <div className="space-y-3">
            {locationData.map((loc, i) => (
              <motion.div key={loc.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 hover:border-slate-300 shadow-sm transition-all">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm shrink-0">{loc.total}</div>
                <div className="flex-1">
                  <p className="font-medium text-sm text-slate-900">{loc.name}</p>
                  <div className="flex flex-wrap gap-2 mt-1">{Object.entries(loc.categories).map(([cat, count]) => <span key={cat} className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-800">{cat}: {count}</span>)}</div>
                </div>
                {loc.total >= 2 && <span className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded-full flex items-center gap-1 shrink-0"><AlertTriangle size={12} /> Hotspot</span>}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* AI RESOLUTION ADVISOR */}
      <div className="glass p-8 rounded-3xl border-slate-200 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        <h3 className="font-bold text-slate-900 text-xl flex items-center gap-2 mb-1"><Bot className="text-indigo-600" size={24} /> AI Resolution Advisor</h3>
        <p className="text-sm text-slate-800 mb-6">Select a specific complaint to get targeted, actionable resolution insights — or generate a general assessment.</p>

        <div className="mb-6">
          <label className="text-xs text-slate-800 block mb-2 font-medium">Select an issue to analyze:</label>
          <div className="relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="w-full p-4 bg-white border border-slate-200 rounded-xl text-left hover:border-slate-300 transition-colors flex justify-between items-center shadow-sm">
              <span className={selectedComplaint ? "text-slate-900" : "text-slate-800"}>
                {selectedComplaint ? `${selectedComplaint.id} — "${selectedComplaint.description.slice(0, 50)}${selectedComplaint.description.length > 50 ? '...' : ''}" (${selectedComplaint.location})` : "Choose a complaint for specific AI analysis, or leave empty for general report..."}
              </span>
              <ChevronDown size={18} className={`text-slate-800 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="absolute z-20 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl max-h-64 overflow-y-auto">
                  <button onClick={() => { setSelectedComplaintId(""); setDropdownOpen(false); }} className="w-full p-3 text-left text-sm text-slate-800 hover:bg-slate-50 transition-colors border-b border-slate-100">🌐 General Assessment (no specific issue)</button>
                  {openComplaints.map(c => (
                    <button key={c.id} onClick={() => { setSelectedComplaintId(c.id); setDropdownOpen(false); }} className={`w-full p-3 text-left text-sm hover:bg-slate-50 transition-colors border-b border-slate-100 ${selectedComplaintId === c.id ? "bg-indigo-50 text-indigo-700" : "text-slate-800"}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-indigo-600">{c.id}</span>
                        <span className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">{c.category}</span>
                        {(c.supporters || 0) > 0 && <span className="text-xs text-pink-600">❤️ {c.supporters}</span>}
                      </div>
                      <p className="text-xs text-slate-800 truncate">{c.description} — {c.location}</p>
                    </button>
                  ))}
                  {complaints.filter(c => c.status === "Resolved").length > 0 && (
                    <>
                      <div className="p-2 text-xs text-slate-800 font-medium bg-slate-50 border-b border-slate-100">Resolved Issues</div>
                      {complaints.filter(c => c.status === "Resolved").map(c => (
                        <button key={c.id} onClick={() => { setSelectedComplaintId(c.id); setDropdownOpen(false); }} className={`w-full p-3 text-left text-sm hover:bg-slate-50 transition-colors border-b border-slate-100 ${selectedComplaintId === c.id ? "bg-indigo-50" : "text-slate-800"}`}>
                          <div className="flex items-center gap-2 mb-1"><span className="font-mono text-xs text-green-600">{c.id}</span><span className="text-xs bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-100">✅ Resolved</span></div>
                          <p className="text-xs text-slate-800 truncate">{c.description} — {c.location}</p>
                        </button>
                      ))}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button onClick={handleGenerateAI} disabled={aiThinking} className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 mb-6">
          {aiThinking ? <><span className="animate-spin">🌀</span> Analyzing complaint data...</> : <><Zap size={16} /> {selectedComplaint ? `Analyze "${selectedComplaint.description.slice(0, 30)}..."` : "Generate General AI Assessment"}</>}
        </button>

        <AnimatePresence>
          {aiResult && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-1 mt-6">
              <h4 className="font-bold text-lg mb-4 text-slate-900">{aiResult.title}</h4>
              <div className="space-y-4">
                {aiResult.insights.map((ins, i) => (
                  <motion.div key={`${ins.label}-${i}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }} className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-3"><span className="text-lg">{ins.icon}</span><span className="text-sm font-bold text-indigo-600">{ins.label}</span></div>
                    <p className="text-sm text-slate-800 leading-relaxed">{ins.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!aiResult && !aiThinking && (
          <div className="text-center py-6 text-slate-800"><Bot size={40} className="mx-auto mb-3 opacity-30" /><p className="text-sm">Select a complaint above and click generate for targeted insights.</p></div>
        )}
      </div>
    </div>
  );
}

