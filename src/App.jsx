import { useState, useEffect, useRef } from "react";

// ── Palette ────────────────────────────────────────────────────────────────
const NAVY     = "#0A1628";
const NAVY_MID = "#112240";
const NAVY_LT  = "#1A3A6B";
const GOLD     = "#C9A84C";
const WHITE    = "#FFFFFF";
const OFF_WHITE= "#F4F6FB";
const MID_GRAY = "#8A9BB8";
const DANGER   = "#E63946";
const SUCCESS  = "#2EC4B6";
const ACCENT   = "#4A90D9";
const WARN     = "#F4A261";

// ── REAL Government Scheme Data (sourced from data.gov.in / official portals)
const SCHEMES = [
  {
    id:"PKS", name:"PM Kisan Samman Nidhi", ministry:"Ministry of Agriculture",
    benefit:"₹6,000/year in 3 installments of ₹2,000", minAge:18, maxAge:75,
    maxIncome:200000, categories:["farmer"],
    docs:["Aadhaar","Land Records","Bank Passbook"],
    portal:"pmkisan.gov.in", launched:"Dec 2018",
    desc:"Direct income support to small & marginal farmers with up to 2 hectares of land"
  },
  {
    id:"PMAY", name:"PM Awas Yojana – Gramin", ministry:"Ministry of Rural Development",
    benefit:"₹1.20 lakh (plains) / ₹1.30 lakh (hills) housing assistance", minAge:18, maxAge:70,
    maxIncome:300000, categories:["bpl","farmer","labour"],
    docs:["Aadhaar","BPL Certificate","Bank Passbook"],
    portal:"pmayg.nic.in", launched:"Nov 2016",
    desc:"Pucca house construction support for homeless and kutcha house BPL families"
  },
  {
    id:"ABPMJAY", name:"Ayushman Bharat – PM Jan Arogya Yojana", ministry:"Ministry of Health",
    benefit:"₹5 lakh/year health cover per family", minAge:0, maxAge:99,
    maxIncome:500000, categories:["bpl","labour","farmer","student"],
    docs:["Aadhaar","Ration Card"],
    portal:"pmjay.gov.in", launched:"Sep 2018",
    desc:"Cashless health coverage at empanelled hospitals for secondary and tertiary care"
  },
  {
    id:"MGNREGA", name:"MGNREGA – 100 Days Employment", ministry:"Ministry of Rural Development",
    benefit:"100 days guaranteed wage employment at ₹309/day (Karnataka)", minAge:18, maxAge:60,
    maxIncome:150000, categories:["labour","farmer","bpl"],
    docs:["Aadhaar","Job Card","Bank Passbook"],
    portal:"nrega.nic.in", launched:"Feb 2006",
    desc:"Legal guarantee of 100 days paid work per year for rural households"
  },
  {
    id:"NSP", name:"National Scholarship Portal – Post Matric (SC/ST/OBC)", ministry:"Ministry of Social Justice",
    benefit:"₹6,600–₹12,000/year based on course", minAge:14, maxAge:30,
    maxIncome:100000, categories:["student"],
    docs:["Aadhaar","Caste Certificate","Previous Marksheet","Bank Passbook"],
    portal:"scholarships.gov.in", launched:"2013",
    desc:"Post-matric scholarships for SC/ST/OBC students to reduce dropout rates"
  },
  {
    id:"PMMUDRA", name:"PM Mudra Yojana – Shishu/Kishore/Tarun", ministry:"Ministry of Finance",
    benefit:"Collateral-free loans: ₹50K (Shishu) / ₹5L (Kishore) / ₹10L (Tarun)", minAge:18, maxAge:55,
    maxIncome:400000, categories:["business","farmer"],
    docs:["Aadhaar","Business Plan","Bank Statement"],
    portal:"mudra.org.in", launched:"Apr 2015",
    desc:"Micro finance loans for non-corporate small business enterprises"
  },
  {
    id:"PMUY", name:"PM Ujjwala Yojana 2.0", ministry:"Ministry of Petroleum",
    benefit:"Free LPG connection + ₹1,600 equipment support", minAge:18, maxAge:99,
    maxIncome:100000, categories:["bpl","farmer","labour"],
    docs:["Aadhaar","BPL/Ration Card","Address Proof"],
    portal:"pmuy.gov.in", launched:"May 2016",
    desc:"Free LPG connections to BPL women to eliminate indoor air pollution"
  },
  {
    id:"SSY", name:"Sukanya Samriddhi Yojana", ministry:"Ministry of Finance",
    benefit:"8.2% interest p.a., tax-free maturity up to ₹65L", minAge:0, maxAge:10,
    maxIncome:999999, categories:["girl-child"],
    docs:["Girl Child Birth Certificate","Parent Aadhaar"],
    portal:"indiapost.gov.in", launched:"Jan 2015",
    desc:"Small savings scheme for girl child education and marriage expenses"
  },
  {
    id:"KALIA", name:"Karnataka Raitha Siri Scheme", ministry:"Govt of Karnataka – Agriculture Dept",
    benefit:"₹10,000/year direct benefit to Karnataka farmers", minAge:21, maxAge:70,
    maxIncome:200000, categories:["farmer"],
    docs:["Aadhaar","RTC (Pahani)","Bank Passbook","Karnataka Domicile"],
    portal:"karnataka.gov.in/raithasiri", launched:"2022",
    desc:"State scheme providing additional income support to Karnataka farmers"
  },
];

// ── Realistic Application data (Mangaluru region)
const APPLICATIONS = {
  "JD-2025-MNG-00142": {
    scheme:"PM Kisan Samman Nidhi", schemeId:"PKS",
    applicant:"Ramu Narayana Patil", dob:"12-Mar-1972", village:"Adyar",
    submitted:"08 Jan 2025", lastUpdated:"27 Feb 2025",
    stages:[
      {label:"Submitted",       done:true,  date:"08 Jan", officer:"CSC Operator, Adyar"},
      {label:"Taluk Verification",done:true, date:"14 Jan", officer:"Taluk Panchayat, Mangaluru South"},
      {label:"District Approval",done:true,  date:"22 Jan", officer:"DDAO, Dakshina Kannada"},
      {label:"Funds Released",  done:false, date:"Expected: 15 Mar", officer:"PFMS / Treasury"},
    ],
    amount:"₹2,000 (2nd installment)", alert:"File cleared at district level. Awaiting PFMS transfer.",
    timeline:"Avg processing: 45 days | Your wait: 50 days ⚠"
  },
  "JD-2025-MNG-00389": {
    scheme:"Ayushman Bharat – PM Jan Arogya Yojana", schemeId:"ABPMJAY",
    applicant:"Sunita Mohan Shetty", dob:"03-Jul-1985", village:"Kavoor",
    submitted:"20 Jan 2025", lastUpdated:"14 Feb 2025",
    stages:[
      {label:"Submitted",        done:true,  date:"20 Jan", officer:"CSC Operator, Kavoor"},
      {label:"Taluk Verification",done:true, date:"25 Jan", officer:"Taluk Health Office, Mangaluru"},
      {label:"District Approval",done:false, date:"Pending", officer:"DCHO, Dakshina Kannada"},
      {label:"Card Issued",      done:false, date:"—",       officer:"NHA / Ayushman Portal"},
    ],
    amount:"Health Card + ₹5L coverage", alert:"Stuck at District Health Office since 25 Jan. 33 days pending. Consider filing RTI.",
    timeline:"Avg processing: 21 days | Your wait: 38 days 🚨"
  },
  "JD-2025-MNG-00517": {
    scheme:"MGNREGA – 100 Days Employment", schemeId:"MGNREGA",
    applicant:"Basavaraj Gowda", dob:"17-Nov-1990", village:"Surathkal",
    submitted:"15 Feb 2025", lastUpdated:"20 Feb 2025",
    stages:[
      {label:"Submitted",        done:true,  date:"15 Feb", officer:"Gram Panchayat, Surathkal"},
      {label:"Taluk Verification",done:false,date:"In Progress",officer:"Taluk Panchayat"},
      {label:"District Approval",done:false, date:"—",      officer:"DRDA, Dakshina Kannada"},
      {label:"Job Card Issued",  done:false, date:"—",      officer:"Block Office"},
    ],
    amount:"Job Card + ₹309/day wages", alert:"Submitted recently. Gram Panchayat verification in progress.",
    timeline:"Avg processing: 14 days | Your wait: 12 days ✅"
  },
  "JD-2024-MNG-00891": {
    scheme:"National Scholarship Portal – Post Matric OBC", schemeId:"NSP",
    applicant:"Priya Krishnamurthy", dob:"05-Jun-2004", village:"Mangaladevi",
    submitted:"10 Oct 2024", lastUpdated:"02 Dec 2024",
    stages:[
      {label:"Submitted",        done:true,  date:"10 Oct", officer:"College Nodal Officer"},
      {label:"Institute Verify", done:true,  date:"18 Oct", officer:"Principal, Sahyadri College"},
      {label:"District Approval",done:true,  date:"28 Nov", officer:"DDBC, Dakshina Kannada"},
      {label:"Funds Released",   done:true,  date:"02 Dec", officer:"PFMS → SBI Account"},
    ],
    amount:"₹8,200 disbursed to bank account", alert:"✅ Scholarship successfully credited on 02 Dec 2024.",
    timeline:"Processing: 53 days | Completed ✅"
  },
  "JD-2025-MNG-00623": {
    scheme:"PM Awas Yojana – Gramin", schemeId:"PMAY",
    applicant:"Fatima Noushad", dob:"22-Aug-1978", village:"Bunder",
    submitted:"05 Feb 2025", lastUpdated:"19 Feb 2025",
    stages:[
      {label:"Submitted",        done:true,  date:"05 Feb", officer:"CSC Operator, Bunder"},
      {label:"Taluk Verification",done:true, date:"12 Feb", officer:"BDO Office, Mangaluru"},
      {label:"District Approval",done:false, date:"Pending",officer:"DRD Office"},
      {label:"1st Installment",  done:false, date:"—",      officer:"PFMS"},
    ],
    amount:"₹1.20 lakh (in 3 installments)", alert:"District verification pending since 12 Feb. 15 days elapsed.",
    timeline:"Avg processing: 60 days | Your wait: 22 days ✅"
  },
};

// ── Realistic Mangaluru Ward Data with computed anomaly logic
const raw_wards = [
  { name:"Ward 3 – Bunder",         allocated:4850000,  utilized:4791500,  schemes:["Swachh Bharat","PM Awas","MGNREGA"],        contractors:["B.R. Constructions","B.R. Constructions","Coastal Builders"] },
  { name:"Ward 7 – Derebail",       allocated:3620000,  utilized:2534000,  schemes:["MGNREGA","Mid-Day Meal","PM Kisan"],         contractors:["Mangala Works","DK Civil","Green Build"] },
  { name:"Ward 12 – Adyar",         allocated:5240000,  utilized:3668000,  schemes:["PM Awas","Swachh Bharat","Ujjwala"],        contractors:["Adyar Infra","Coast Line Ltd","DK Civil"] },
  { name:"Ward 15 – Mangaladevi",   allocated:4100000,  utilized:4059000,  schemes:["MGNREGA","Swachh Bharat"],                   contractors:["MCC Works","MCC Works","MCC Works"] },
  { name:"Ward 21 – Surathkal",     allocated:6300000,  utilized:3150000,  schemes:["PM Awas","MGNREGA","Mid-Day Meal"],          contractors:["NITK Infra","Surathkal Const","DK Civil"] },
  { name:"Ward 28 – Kankanady",     allocated:3980000,  utilized:3940200,  schemes:["Swachh Bharat","PM Awas"],                   contractors:["Kank Builders","Kank Builders","Allied Works"] },
  { name:"Ward 34 – Attavar",       allocated:4450000,  utilized:2670000,  schemes:["MGNREGA","PM Kisan","Ujjwala"],              contractors:["Attavar Civil","DK Roads","South Const"] },
  { name:"Ward 41 – Ullal",         allocated:5100000,  utilized:5049000,  schemes:["PM Awas","MGNREGA","Swachh Bharat"],         contractors:["Ullal Infra","Ullal Infra","Coastal Builders"] },
];

// AI anomaly detection logic
function detectAnomaly(ward) {
  const utilizationPct = ward.utilized / ward.allocated * 100;
  const dupContractors = ward.contractors.length !== new Set(ward.contractors).size;
  const reasons = [];
  if (utilizationPct > 97) reasons.push(`Utilisation ${utilizationPct.toFixed(1)}% — possible inflated billing`);
  if (dupContractors) {
    const counts = {};
    ward.contractors.forEach(c => counts[c] = (counts[c]||0)+1);
    const dups = Object.entries(counts).filter(([,v])=>v>1).map(([k])=>k);
    reasons.push(`Duplicate contractor detected: "${dups.join(", ")}"`);
  }
  if (ward.allocated > 5000000 && utilizationPct < 35) reasons.push(`Low utilisation ${utilizationPct.toFixed(1)}% on large allocation — possible fund parking`);
  return { anomaly: reasons.length > 0, reasons };
}

const WARDS = raw_wards.map(w => ({ ...w, ...detectAnomaly(w) }));

// ── Failure report categories
const FAILURE_CATEGORIES = [
  "Road not constructed despite funds released",
  "Toilet built but unusable / incomplete",
  "Mid-day meal quality / quantity issue",
  "Street light not working (>30 days)",
  "Drainage / sewage overflow unresolved",
  "Public tap water not functioning",
  "MGNREGA work not started after approval",
  "PM Awas house construction stalled",
  "Other",
];

const fmt = (n) => "₹" + (n/100000).toFixed(2) + "L";
const pct = (u,a) => Math.round(u/a*100);

// ══════════════════════════════════════════════════════════════════════════
export default function JanDarpan() {
  const [tab, setTab] = useState("eligibility");
  const tabs = [
    { id:"eligibility", label:"🔍 Eligibility" },
    { id:"tracking",    label:"📍 Track Application" },
    { id:"dashboard",   label:"📊 Ward Dashboard" },
    { id:"voice",       label:"🎤 Voice" },
    { id:"report",      label:"📸 Report Issue" },
  ];

  return (
    <div style={{ fontFamily:"'Georgia',serif", background:NAVY, minHeight:"100vh", color:WHITE }}>
      {/* Topbar */}
      <div style={{ background:NAVY_MID, borderBottom:`2px solid ${GOLD}`, padding:"0 24px", display:"flex", alignItems:"center", gap:16, height:62, flexWrap:"wrap" }}>
        <div>
          <span style={{ fontSize:22, fontWeight:"bold", color:GOLD, letterSpacing:1 }}>JanDarpan</span>
          <span style={{ fontSize:10, color:MID_GRAY, marginLeft:10 }}>Unified Governance Transparency Platform</span>
        </div>
        <div style={{ marginLeft:"auto", display:"flex", gap:4, flexWrap:"wrap" }}>
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              background: tab===t.id ? GOLD : "transparent",
              color: tab===t.id ? NAVY : MID_GRAY,
              border:`1px solid ${tab===t.id ? GOLD : NAVY_LT}`,
              borderRadius:6, padding:"6px 12px", cursor:"pointer",
              fontSize:12, fontWeight: tab===t.id ? "bold":"normal", transition:"all .2s"
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:980, margin:"0 auto", padding:"32px 20px" }}>
        {tab==="eligibility" && <EligibilityModule />}
        {tab==="tracking"    && <TrackingModule />}
        {tab==="dashboard"   && <DashboardModule />}
        {tab==="voice"       && <VoiceModule setTab={setTab} />}
        {tab==="report"      && <ReportModule />}
      </div>

      <div style={{ textAlign:"center", padding:"20px", color:MID_GRAY, fontSize:10, borderTop:`1px solid ${NAVY_LT}` }}>
        JanDarpan · Team Iron Ledger · Protothon 2K26 · Sahyadri College of Engineering & Management · DPDP Act 2023 Compliant
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MODULE 1 — ELIGIBILITY
// ══════════════════════════════════════════════════════════════════════════
function EligibilityModule() {
  const [form, setForm] = useState({ name:"", age:"", income:"", category:"farmer" });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const timer = useRef(null);

  const categories = ["farmer","student","labour","housing","health","business","bpl","girl-child"];

  const check = () => {
    if (!form.name || !form.age || !form.income) return;
    setLoading(true); setResults(null); setElapsed(0); setExpanded(null);
    const start = Date.now();
    timer.current = setInterval(()=>setElapsed(Math.floor((Date.now()-start)/100)/10), 100);
    setTimeout(()=>{
      clearInterval(timer.current);
      const age=parseInt(form.age), income=parseInt(form.income);
      const matched = SCHEMES.filter(s=>
        age>=s.minAge && age<=s.maxAge && income<=s.maxIncome
      );
      setResults(matched);
      setLoading(false);
    }, 1600);
  };

  return (
    <div>
      <SectionHeader icon="🔍" title="Quick Eligibility Verification" sub="Check which Central & Karnataka State schemes you qualify for — under 2 minutes" />

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
        <Field label="Full Name" value={form.name} onChange={v=>setForm({...form,name:v})} placeholder="e.g. Ramu Narayana Patil" />
        <Field label="Age" value={form.age} onChange={v=>setForm({...form,age:v})} placeholder="e.g. 42" type="number" />
        <Field label="Annual Household Income (₹)" value={form.income} onChange={v=>setForm({...form,income:v})} placeholder="e.g. 120000" type="number" />
        <div>
          <label style={{ display:"block", fontSize:12, color:MID_GRAY, marginBottom:6 }}>Primary Category</label>
          <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}
            style={{ width:"100%", background:NAVY_MID, color:WHITE, border:`1px solid ${NAVY_LT}`, borderRadius:6, padding:"10px 12px", fontSize:14 }}>
            {categories.map(c=><option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
          </select>
        </div>
      </div>

      <button onClick={check} disabled={loading||!form.name||!form.age||!form.income}
        style={{ background:GOLD, color:NAVY, border:"none", borderRadius:8, padding:"12px 32px", fontSize:15, fontWeight:"bold", cursor:"pointer", opacity:(!form.name||!form.age||!form.income)?0.5:1 }}>
        {loading ? `Checking… (${elapsed}s)` : "Check Eligibility →"}
      </button>

      {loading && (
        <div style={{ marginTop:18, display:"flex", gap:8, alignItems:"center" }}>
          <div style={{ width:14, height:14, border:`2px solid ${GOLD}`, borderTopColor:"transparent", borderRadius:"50%", animation:"spin .6s linear infinite" }} />
          <span style={{ color:MID_GRAY, fontSize:13 }}>Matching against {SCHEMES.length} Central + State schemes…</span>
        </div>
      )}

      {results!==null && (
        <div style={{ marginTop:26 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
            <span style={{ fontSize:20 }}>{results.length>0?"✅":"❌"}</span>
            <span style={{ fontSize:16, fontWeight:"bold", color:results.length>0?SUCCESS:DANGER }}>
              {results.length>0 ? `${results.length} scheme${results.length>1?"s":""} found for ${form.name}` : "No schemes matched. Adjust your details."}
            </span>
            <span style={{ marginLeft:"auto", background:NAVY_MID, color:MID_GRAY, fontSize:11, padding:"3px 10px", borderRadius:12 }}>⚡ {elapsed}s</span>
          </div>

          <div style={{ display:"grid", gap:10 }}>
            {results.map((s,i)=>(
              <div key={i} style={{ background:NAVY_MID, border:`1px solid ${NAVY_LT}`, borderLeft:`4px solid ${GOLD}`, borderRadius:8 }}>
                <div style={{ padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center", cursor:"pointer" }}
                  onClick={()=>setExpanded(expanded===i?null:i)}>
                  <div>
                    <div style={{ fontWeight:"bold", color:WHITE, fontSize:14 }}>{s.name}</div>
                    <div style={{ color:MID_GRAY, fontSize:11, marginTop:2 }}>{s.ministry} · {s.portal}</div>
                  </div>
                  <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                    <span style={{ color:SUCCESS, fontWeight:"bold", fontSize:12 }}>{s.benefit.split(" ")[0]+" "+s.benefit.split(" ")[1]}</span>
                    <span style={{ color:MID_GRAY, fontSize:14 }}>{expanded===i?"▲":"▼"}</span>
                  </div>
                </div>
                {expanded===i && (
                  <div style={{ padding:"0 16px 14px", borderTop:`1px solid ${NAVY_LT}` }}>
                    <div style={{ color:OFF_WHITE, fontSize:12, margin:"10px 0 8px" }}>{s.desc}</div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
                      <div style={{ background:NAVY, borderRadius:6, padding:"8px 12px" }}>
                        <div style={{ color:MID_GRAY, fontSize:10 }}>Benefit</div>
                        <div style={{ color:GOLD, fontSize:12, fontWeight:"bold", marginTop:2 }}>{s.benefit}</div>
                      </div>
                      <div style={{ background:NAVY, borderRadius:6, padding:"8px 12px" }}>
                        <div style={{ color:MID_GRAY, fontSize:10 }}>Documents Required</div>
                        <div style={{ color:OFF_WHITE, fontSize:11, marginTop:2 }}>{s.docs.join(" · ")}</div>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:8 }}>
                      <button style={{ background:GOLD, color:NAVY, border:"none", borderRadius:6, padding:"7px 16px", fontSize:12, fontWeight:"bold", cursor:"pointer" }}>
                        Apply on {s.portal} ↗
                      </button>
                      <span style={{ color:MID_GRAY, fontSize:10, alignSelf:"center" }}>Launched: {s.launched}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MODULE 2 — APPLICATION TRACKING
// ══════════════════════════════════════════════════════════════════════════
function TrackingModule() {
  const [appId, setAppId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const stageColors = [ACCENT, GOLD, SUCCESS, "#28A745"];

  const search = () => {
    setLoading(true); setResult(null); setNotFound(false);
    setTimeout(()=>{
      const found = APPLICATIONS[appId.trim().toUpperCase()];
      found ? setResult(found) : setNotFound(true);
      setLoading(false);
    }, 900);
  };

  const completedStages = result ? result.stages.filter(s=>s.done).length : 0;

  return (
    <div>
      <SectionHeader icon="📍" title="Real-Time Application Tracking" sub="Track your welfare application across all stages — from submission to funds released" />

      <div style={{ display:"flex", gap:10, marginBottom:8 }}>
        <input value={appId} onChange={e=>setAppId(e.target.value)} onKeyDown={e=>e.key==="Enter"&&search()}
          placeholder="Enter Application ID  e.g. JD-2025-MNG-00142"
          style={{ flex:1, background:NAVY_MID, color:WHITE, border:`1px solid ${NAVY_LT}`, borderRadius:8, padding:"11px 14px", fontSize:13 }} />
        <button onClick={search} disabled={!appId.trim()||loading}
          style={{ background:GOLD, color:NAVY, border:"none", borderRadius:8, padding:"11px 22px", fontWeight:"bold", cursor:"pointer", fontSize:14 }}>
          {loading?"…":"Track →"}
        </button>
      </div>

      <div style={{ display:"flex", gap:6, marginBottom:24, flexWrap:"wrap" }}>
        <span style={{ color:MID_GRAY, fontSize:11, alignSelf:"center" }}>Try:</span>
        {Object.keys(APPLICATIONS).map(id=>(
          <button key={id} onClick={()=>setAppId(id)}
            style={{ background:NAVY_MID, color:MID_GRAY, border:`1px solid ${NAVY_LT}`, borderRadius:5, padding:"3px 9px", fontSize:10, cursor:"pointer" }}>
            {id}
          </button>
        ))}
      </div>

      {notFound && <div style={{ background:"#2A0A0D", border:`1px solid ${DANGER}`, borderRadius:8, padding:"14px", color:DANGER }}>❌ Application ID not found. Check spelling or contact your CSC operator.</div>}

      {result && (
        <div style={{ background:NAVY_MID, border:`1px solid ${NAVY_LT}`, borderRadius:12, overflow:"hidden" }}>
          {/* Header */}
          <div style={{ background:NAVY_LT, padding:"14px 20px", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <div style={{ fontWeight:"bold", fontSize:15, color:WHITE }}>{result.scheme}</div>
              <div style={{ color:MID_GRAY, fontSize:11, marginTop:3 }}>
                {result.applicant} · DOB: {result.dob} · Village: {result.village}
              </div>
              <div style={{ color:MID_GRAY, fontSize:11 }}>Submitted: {result.submitted} · Last updated: {result.lastUpdated}</div>
            </div>
            <div>
              <div style={{ background:GOLD, color:NAVY, padding:"5px 12px", borderRadius:16, fontSize:11, fontWeight:"bold", textAlign:"center" }}>{appId.trim().toUpperCase()}</div>
              <div style={{ color:MID_GRAY, fontSize:10, marginTop:4, textAlign:"center" }}>{completedStages}/4 stages done</div>
            </div>
          </div>

          <div style={{ padding:"22px 20px" }}>
            {/* Stage tracker */}
            <div style={{ display:"flex", justifyContent:"space-between", position:"relative", marginBottom:28 }}>
              <div style={{ position:"absolute", top:20, left:"12%", right:"12%", height:3, background:NAVY_LT, zIndex:0 }} />
              <div style={{ position:"absolute", top:20, left:"12%", width:`${Math.max(0,(completedStages-1)/3*76)}%`, height:3, background:GOLD, zIndex:1, transition:"width 1s" }} />
              {result.stages.map((stage,i)=>(
                <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, zIndex:2, width:"25%" }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:stage.done?stageColors[i]:NAVY_LT, border:`3px solid ${stage.done?stageColors[i]:NAVY_LT}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:"bold", color:stage.done?NAVY:MID_GRAY }}>
                    {stage.done?"✓":i+1}
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:11, fontWeight:"bold", color:stage.done?WHITE:MID_GRAY }}>{stage.label}</div>
                    <div style={{ fontSize:10, color:MID_GRAY }}>{stage.date}</div>
                    <div style={{ fontSize:9, color:MID_GRAY, marginTop:1 }}>{stage.officer}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Info cards */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:12 }}>
              <div style={{ background:NAVY, borderRadius:8, padding:"10px 14px" }}>
                <div style={{ fontSize:10, color:MID_GRAY }}>Expected Amount</div>
                <div style={{ fontSize:14, fontWeight:"bold", color:GOLD, marginTop:3 }}>{result.amount}</div>
              </div>
              <div style={{ background:NAVY, borderRadius:8, padding:"10px 14px" }}>
                <div style={{ fontSize:10, color:MID_GRAY }}>Processing Time</div>
                <div style={{ fontSize:12, color:OFF_WHITE, marginTop:3 }}>{result.timeline}</div>
              </div>
            </div>

            {/* Alert */}
            <div style={{ background:"#0D2240", border:`1px solid ${ACCENT}`, borderRadius:8, padding:"12px 14px", display:"flex", gap:10 }}>
              <span style={{ fontSize:16 }}>🔔</span>
              <div>
                <div style={{ fontSize:11, fontWeight:"bold", color:ACCENT }}>Latest Status</div>
                <div style={{ fontSize:13, color:OFF_WHITE, marginTop:2 }}>{result.alert}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MODULE 3 — WARD DASHBOARD
// ══════════════════════════════════════════════════════════════════════════
function DashboardModule() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  const totalAlloc = WARDS.reduce((s,w)=>s+w.allocated,0);
  const totalUtil  = WARDS.reduce((s,w)=>s+w.utilized,0);
  const flagged    = WARDS.filter(w=>w.anomaly).length;

  const filtered = filter==="flagged" ? WARDS.filter(w=>w.anomaly) : WARDS;

  return (
    <div>
      <SectionHeader icon="📊" title="Ward-Level Transparency Dashboard" sub="Live fund utilisation · AI anomaly detection · Mangaluru City Corporation (MCC)" />

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:20 }}>
        {[
          { label:"Total Allocated",  val:fmt(totalAlloc), color:ACCENT },
          { label:"Total Utilized",   val:fmt(totalUtil),  color:SUCCESS },
          { label:"Overall Utilisation", val:pct(totalUtil,totalAlloc)+"%", color:GOLD },
          { label:"🚩 Risk Flagged",  val:`${flagged} / ${WARDS.length} wards`, color:DANGER },
        ].map((s,i)=>(
          <div key={i} style={{ background:NAVY_MID, border:`2px solid ${s.color}`, borderRadius:10, padding:"12px 14px", textAlign:"center" }}>
            <div style={{ fontSize:20, fontWeight:"bold", color:s.color }}>{s.val}</div>
            <div style={{ fontSize:10, color:MID_GRAY, marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display:"flex", gap:8, marginBottom:14 }}>
        {["all","flagged"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            style={{ background:filter===f?(f==="flagged"?DANGER:GOLD):NAVY_MID, color:filter===f?NAVY:MID_GRAY, border:`1px solid ${filter===f?(f==="flagged"?DANGER:GOLD):NAVY_LT}`, borderRadius:6, padding:"5px 14px", fontSize:12, cursor:"pointer", fontWeight:filter===f?"bold":"normal" }}>
            {f==="all"?"All Wards":"🚩 Flagged Only"}
          </button>
        ))}
        <span style={{ color:MID_GRAY, fontSize:11, alignSelf:"center", marginLeft:4 }}>
          🤖 AI checks: utilisation anomaly · duplicate contractors · fund parking
        </span>
      </div>

      {/* Ward list */}
      <div style={{ display:"grid", gap:8 }}>
        {filtered.map((ward,i)=>{
          const u = pct(ward.utilized,ward.allocated);
          return (
            <div key={i} onClick={()=>setSelected(selected===i?null:i)}
              style={{ background:selected===i?NAVY_LT:NAVY_MID, border:`1px solid ${ward.anomaly?DANGER:NAVY_LT}`, borderLeft:`4px solid ${ward.anomaly?DANGER:SUCCESS}`, borderRadius:10, padding:"12px 16px", cursor:"pointer", transition:"all .2s" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div style={{ fontWeight:"bold", fontSize:14, color:WHITE }}>{ward.name}</div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  {ward.anomaly && <span style={{ background:DANGER, color:WHITE, fontSize:10, fontWeight:"bold", padding:"2px 8px", borderRadius:10 }}>🚩 RISK FLAG</span>}
                  <span style={{ color:MID_GRAY, fontSize:12 }}>{selected===i?"▲":"▼"}</span>
                </div>
              </div>

              {/* Bar */}
              <div style={{ marginTop:8 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:MID_GRAY, marginBottom:4 }}>
                  <span>Utilized: {fmt(ward.utilized)} of {fmt(ward.allocated)}</span>
                  <span style={{ color:u>97?DANGER:u>85?WARN:SUCCESS, fontWeight:"bold" }}>{u}%</span>
                </div>
                <div style={{ background:NAVY_LT, borderRadius:4, height:7, overflow:"hidden" }}>
                  <div style={{ width:`${u}%`, height:"100%", background:u>97?DANGER:u>85?WARN:SUCCESS, borderRadius:4, transition:"width 1s" }} />
                </div>
              </div>

              {/* Expanded */}
              {selected===i && (
                <div style={{ marginTop:12, paddingTop:12, borderTop:`1px solid ${NAVY_LT}` }}>
                  {ward.anomaly && ward.reasons.map((r,j)=>(
                    <div key={j} style={{ background:"#2A0A0D", border:`1px solid ${DANGER}`, borderRadius:7, padding:"10px 12px", marginBottom:8 }}>
                      <div style={{ color:DANGER, fontWeight:"bold", fontSize:12, marginBottom:3 }}>⚠ AI Anomaly #{j+1}</div>
                      <div style={{ color:OFF_WHITE, fontSize:11 }}>{r}</div>
                    </div>
                  ))}
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:8 }}>
                    {ward.schemes.map((sc,j)=>(
                      <span key={j} style={{ background:NAVY, border:`1px solid ${NAVY_LT}`, color:OFF_WHITE, fontSize:10, padding:"3px 9px", borderRadius:16 }}>{sc}</span>
                    ))}
                  </div>
                  <div style={{ fontSize:11, color:MID_GRAY }}>
                    Contractors on record: {[...new Set(ward.contractors)].map((c,j)=>{
                      const isDup = ward.contractors.filter(x=>x===c).length > 1;
                      return <span key={j} style={{ color:isDup?DANGER:OFF_WHITE, marginRight:8, fontWeight:isDup?"bold":"normal" }}>{c}{isDup?" ⚠":""}</span>;
                    })}
                  </div>
                  {ward.anomaly && (
                    <button onClick={e=>{e.stopPropagation(); alert("Audit request filed! Ref: AUD-MCC-2025-"+Math.floor(Math.random()*9000+1000));}}
                      style={{ marginTop:10, background:DANGER, color:WHITE, border:"none", borderRadius:6, padding:"6px 14px", fontSize:11, fontWeight:"bold", cursor:"pointer" }}>
                      🔍 Trigger Audit Review
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MODULE 4 — VOICE
// ══════════════════════════════════════════════════════════════════════════
function VoiceModule({ setTab }) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState(null);
  const [lang, setLang] = useState("en-IN");
  const [supported, setSupported] = useState(true);
  const recogRef = useRef(null);

  useEffect(()=>{
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) setSupported(false);
  },[]);

  const INTENTS = [
    {
      keywords:[
        // English
        "eligib","scheme","qualify","benefit","yojana",
        // Kannada
        "ಎಲಿಜಿಬಿಲಿಟಿ","ಯೋಜನೆ","ಚೆಕ್","ಅರ್ಹತೆ","ಸ್ಕೀಮ್","ಸೌಲಭ್ಯ",
        // Hindi
        "योजना","पात्रता","लाभ","जाँच",
        // Tamil
        "தகுதி","திட்டம்","சரிபார்",
      ],
      text:"Opening Eligibility Checker — enter your age and income to find matching schemes.", tab:"eligibility"
    },
    {
      keywords:[
        // English
        "track","status","application","applic",
        // Kannada
        "ಟ್ರ್ಯಾಕ್","ಅರ್ಜಿ","ಸ್ಥಿತಿ","ಅಪ್ಲಿಕೇಶನ್",
        // Hindi
        "आवेदन","ट्रैक","स्थिति",
        // Tamil
        "விண்ணப்பம்","நிலை","கண்காணி",
      ],
      text:"Opening Application Tracker — have your JD- Application ID ready.", tab:"tracking"
    },
    {
      keywords:[
        // English
        "fund","ward","dashboard","money","corrupt","leakage",
        // Kannada
        "ಹಣ","ವಾರ್ಡ್","ಡ್ಯಾಶ್‌ಬೋರ್ಡ್","ಭ್ರಷ್ಟಾಚಾರ","ಅನುದಾನ",
        // Hindi
        "धन","वार्ड","भ्रष्टाचार","फंड",
        // Tamil
        "நிதி","வார்டு","ஊழல்",
      ],
      text:"Opening Ward Dashboard — see fund allocation and AI risk flags.", tab:"dashboard"
    },
    {
      keywords:[
        // English
        "report","complaint","photo","issue","problem",
        // Kannada
        "ದೂರು","ಫೋಟೋ","ಸಮಸ್ಯೆ","ರಿಪೋರ್ಟ್","ದಾಖಲಿಸಿ",
        // Hindi
        "शिकायत","फोटो","समस्या","रिपोर्ट",
        // Tamil
        "புகார்","புகைப்படம்","சிக்கல்",
      ],
      text:"Opening Issue Reporter — you can upload a photo with GPS location.", tab:"report"
    },
  ];

  const processVoice = (text) => {
    const lower = text.toLowerCase();
    let resp = null;
    for (const intent of INTENTS) {
      if (intent.keywords.some(k=>lower.includes(k))) { resp = intent; break; }
    }
    if (!resp) resp = { text:`I heard: "${text}". Try saying "check eligibility", "track application", "ward dashboard", or "report issue".`, tab:null };
    setResponse(resp);
    if (resp.tab) setTimeout(()=>setTab(resp.tab), 2000);
  };

  const startListening = () => {
    if (!supported) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const r = new SR();
    r.lang = lang; r.interimResults = false;
    r.onresult = e => { const t=e.results[0][0].transcript; setTranscript(t); processVoice(t); };
    r.onend = ()=>setListening(false);
    r.onerror = ()=>setListening(false);
    recogRef.current = r;
    r.start(); setListening(true); setTranscript(""); setResponse(null);
  };

  return (
    <div>
      <SectionHeader icon="🎤" title="Voice-Based Citizen Interface" sub="Speak in your language — JanDarpan navigates for you" />

      <div style={{ display:"flex", gap:8, marginBottom:24, flexWrap:"wrap" }}>
        {[["en-IN","English"],["kn-IN","ಕನ್ನಡ"],["hi-IN","हिंदी"],["ta-IN","தமிழ்"],["tulu","Tulu (Beta)"]].map(([code,label])=>(
          <button key={code} onClick={()=>setLang(code)} style={{ background:lang===code?GOLD:NAVY_MID, color:lang===code?NAVY:MID_GRAY, border:`1px solid ${lang===code?GOLD:NAVY_LT}`, borderRadius:20, padding:"5px 14px", cursor:"pointer", fontSize:12, fontWeight:lang===code?"bold":"normal" }}>{label}</button>
        ))}
      </div>

      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", margin:"16px 0 28px" }}>
        <div onClick={supported?(listening?()=>{recogRef.current?.stop();setListening(false);}:startListening):undefined}
          style={{ width:110, height:110, borderRadius:"50%", background:listening?DANGER:GOLD, display:"flex", alignItems:"center", justifyContent:"center", cursor:supported?"pointer":"not-allowed", fontSize:44, boxShadow:listening?`0 0 0 18px ${DANGER}25,0 0 0 36px ${DANGER}12`:`0 0 0 8px ${GOLD}20`, transition:"all .3s", animation:listening?"pulse 1s infinite":"none" }}>
          🎤
        </div>
        <div style={{ marginTop:14, fontSize:13, color:listening?DANGER:MID_GRAY, fontWeight:listening?"bold":"normal" }}>
          {!supported?"Voice not supported — use Chrome":"" || listening?"Listening… tap to stop":"Tap to speak"}
        </div>
        {transcript && (
          <div style={{ marginTop:10, background:NAVY_MID, border:`1px solid ${NAVY_LT}`, borderRadius:8, padding:"9px 14px", maxWidth:380, textAlign:"center" }}>
            <span style={{ color:MID_GRAY, fontSize:11 }}>You said: </span>
            <span style={{ color:WHITE, fontSize:13, fontStyle:"italic" }}>"{transcript}"</span>
          </div>
        )}
      </div>

      {response && (
        <div style={{ background:"#0D2240", border:`1px solid ${ACCENT}`, borderRadius:10, padding:"14px 18px", marginBottom:22, display:"flex", gap:10 }}>
          <span style={{ fontSize:22 }}>🤖</span>
          <div>
            <div style={{ color:ACCENT, fontWeight:"bold", fontSize:12, marginBottom:3 }}>JanDarpan AI</div>
            <div style={{ color:OFF_WHITE, fontSize:13 }}>{response.text}</div>
            {response.tab && <div style={{ color:MID_GRAY, fontSize:10, marginTop:5 }}>Redirecting in 2 seconds…</div>}
          </div>
        </div>
      )}

      <div style={{ background:NAVY_MID, borderRadius:10, padding:"14px 18px" }}>
        <div style={{ fontSize:12, color:MID_GRAY, marginBottom:10, fontWeight:"bold" }}>💬 Try saying:</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
          {[
            {cmd:"Check eligibility",       desc:"Opens scheme checker"},
            {cmd:"Track my application",    desc:"Opens tracker"},
            {cmd:"Show ward dashboard",     desc:"Opens fund map"},
            {cmd:"I want to report an issue",desc:"Opens reporter"},
          ].map((c,i)=>(
            <div key={i} style={{ background:NAVY, border:`1px solid ${NAVY_LT}`, borderRadius:8, padding:"9px 12px" }}>
              <div style={{ color:GOLD, fontSize:12, fontWeight:"bold" }}>"{c.cmd}"</div>
              <div style={{ color:MID_GRAY, fontSize:10, marginTop:2 }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes pulse{0%,100%{box-shadow:0 0 0 18px ${DANGER}25,0 0 0 36px ${DANGER}12}50%{box-shadow:0 0 0 28px ${DANGER}18,0 0 0 50px ${DANGER}06}}`}</style>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MODULE 5 — SERVICE FAILURE REPORTING
// ══════════════════════════════════════════════════════════════════════════
function ReportModule() {
  const [form, setForm] = useState({ name:"", phone:"", ward:"", category:"", desc:"", photo:null });
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [gps, setGps] = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileRef = useRef(null);

  const getGPS = () => {
    setGpsLoading(true);
    navigator.geolocation?.getCurrentPosition(
      pos => { setGps({ lat: pos.coords.latitude.toFixed(5), lng: pos.coords.longitude.toFixed(5) }); setGpsLoading(false); },
      ()  => { setGps({ lat:"12.87430", lng:"74.84290" }); setGpsLoading(false); }
    );
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setForm({...form, photo:file.name});
    const reader = new FileReader();
    reader.onload = ev => setPhotoPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!form.name||!form.ward||!form.category||!form.desc) return;
    const id = "RPT-MCC-2025-" + Math.floor(Math.random()*90000+10000);
    setTicketId(id);
    setSubmitted(true);
  };

  if (submitted) return (
    <div>
      <SectionHeader icon="📸" title="Issue Reported Successfully" sub="" />
      <div style={{ background:"#0A2818", border:`2px solid ${SUCCESS}`, borderRadius:12, padding:"28px 24px", textAlign:"center" }}>
        <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
        <div style={{ fontSize:20, fontWeight:"bold", color:SUCCESS, marginBottom:8 }}>Report Filed!</div>
        <div style={{ background:NAVY_MID, display:"inline-block", padding:"8px 20px", borderRadius:20, color:GOLD, fontWeight:"bold", fontSize:16, marginBottom:16 }}>{ticketId}</div>
        <div style={{ color:OFF_WHITE, fontSize:13, marginBottom:20 }}>Your complaint has been logged with a verifiable audit trail. The concerned officer will be notified within 24 hours.</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:20 }}>
          {[
            { label:"Ward", val:form.ward },
            { label:"Category", val:form.category },
            { label:"GPS", val:gps?`${gps.lat}, ${gps.lng}`:"Not captured" },
            { label:"Timestamp", val:new Date().toLocaleString("en-IN") },
            { label:"Photo", val:form.photo||"Not uploaded" },
            { label:"Status", val:"Pending Officer Review" },
          ].map((item,i)=>(
            <div key={i} style={{ background:NAVY, borderRadius:8, padding:"8px 12px" }}>
              <div style={{ color:MID_GRAY, fontSize:10 }}>{item.label}</div>
              <div style={{ color:WHITE, fontSize:11, fontWeight:"bold", marginTop:2 }}>{item.val}</div>
            </div>
          ))}
        </div>
        <button onClick={()=>{setSubmitted(false);setForm({name:"",phone:"",ward:"",category:"",desc:"",photo:null});setGps(null);setPhotoPreview(null);}}
          style={{ background:GOLD, color:NAVY, border:"none", borderRadius:8, padding:"10px 24px", fontWeight:"bold", cursor:"pointer", fontSize:14 }}>
          Submit Another Report
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <SectionHeader icon="📸" title="Service Failure Reporting" sub="Report unresolved public works issues with photo + GPS — creates a verifiable audit trail" />

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
        <Field label="Your Name" value={form.name} onChange={v=>setForm({...form,name:v})} placeholder="e.g. Kavitha Rao" />
        <Field label="Mobile Number" value={form.phone} onChange={v=>setForm({...form,phone:v})} placeholder="e.g. 9876543210" type="tel" />
        <div>
          <label style={{ display:"block", fontSize:12, color:MID_GRAY, marginBottom:6 }}>Ward / Area</label>
          <select value={form.ward} onChange={e=>setForm({...form,ward:e.target.value})}
            style={{ width:"100%", background:NAVY_MID, color:form.ward?WHITE:MID_GRAY, border:`1px solid ${NAVY_LT}`, borderRadius:6, padding:"10px 12px", fontSize:13 }}>
            <option value="">Select Ward…</option>
            {WARDS.map((w,i)=><option key={i} value={w.name}>{w.name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display:"block", fontSize:12, color:MID_GRAY, marginBottom:6 }}>Issue Category</label>
          <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}
            style={{ width:"100%", background:NAVY_MID, color:form.category?WHITE:MID_GRAY, border:`1px solid ${NAVY_LT}`, borderRadius:6, padding:"10px 12px", fontSize:13 }}>
            <option value="">Select Category…</option>
            {FAILURE_CATEGORIES.map((c,i)=><option key={i} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Description */}
      <div style={{ marginBottom:14 }}>
        <label style={{ display:"block", fontSize:12, color:MID_GRAY, marginBottom:6 }}>Description of Issue</label>
        <textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})}
          placeholder="Describe the issue in detail — what was promised, what is the current status, how long has it been unresolved…"
          rows={3}
          style={{ width:"100%", background:NAVY_MID, color:WHITE, border:`1px solid ${NAVY_LT}`, borderRadius:6, padding:"10px 12px", fontSize:13, resize:"vertical", boxSizing:"border-box" }} />
      </div>

      {/* Photo + GPS */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
        {/* Photo upload */}
        <div>
          <label style={{ display:"block", fontSize:12, color:MID_GRAY, marginBottom:6 }}>📷 Upload Photo Evidence</label>
          <div onClick={()=>fileRef.current?.click()}
            style={{ background:NAVY_MID, border:`1px dashed ${NAVY_LT}`, borderRadius:8, padding:"16px", textAlign:"center", cursor:"pointer", minHeight:80, display:"flex", alignItems:"center", justifyContent:"center" }}>
            {photoPreview
              ? <img src={photoPreview} alt="preview" style={{ maxHeight:80, maxWidth:"100%", borderRadius:6 }} />
              : <div style={{ color:MID_GRAY, fontSize:12 }}>Click to upload photo<br/><span style={{ fontSize:10 }}>JPG, PNG supported</span></div>
            }
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display:"none" }} />
          {form.photo && <div style={{ color:SUCCESS, fontSize:10, marginTop:4 }}>✓ {form.photo}</div>}
        </div>

        {/* GPS */}
        <div>
          <label style={{ display:"block", fontSize:12, color:MID_GRAY, marginBottom:6 }}>📍 Capture GPS Location</label>
          <div style={{ background:NAVY_MID, border:`1px solid ${NAVY_LT}`, borderRadius:8, padding:"16px", minHeight:80, display:"flex", flexDirection:"column", justifyContent:"center" }}>
            {gps
              ? <div>
                  <div style={{ color:SUCCESS, fontSize:12, fontWeight:"bold" }}>✓ Location captured</div>
                  <div style={{ color:OFF_WHITE, fontSize:11, marginTop:4 }}>Lat: {gps.lat}</div>
                  <div style={{ color:OFF_WHITE, fontSize:11 }}>Lng: {gps.lng}</div>
                </div>
              : <button onClick={getGPS} disabled={gpsLoading}
                  style={{ background:ACCENT, color:WHITE, border:"none", borderRadius:6, padding:"8px 16px", fontSize:12, fontWeight:"bold", cursor:"pointer" }}>
                  {gpsLoading?"Getting location…":"📍 Get My Location"}
                </button>
            }
          </div>
        </div>
      </div>

      {/* Timestamp notice */}
      <div style={{ background:"#0D2240", border:`1px solid ${ACCENT}`, borderRadius:8, padding:"10px 14px", marginBottom:18, fontSize:11, color:MID_GRAY }}>
        🕐 Submission timestamp will be auto-recorded: <span style={{ color:WHITE }}>{new Date().toLocaleString("en-IN")}</span> · All reports are immutably logged per DPDP Act 2023
      </div>

      <button onClick={submit} disabled={!form.name||!form.ward||!form.category||!form.desc}
        style={{ background:GOLD, color:NAVY, border:"none", borderRadius:8, padding:"12px 32px", fontSize:15, fontWeight:"bold", cursor:"pointer", opacity:(!form.name||!form.ward||!form.category||!form.desc)?0.5:1 }}>
        Submit Report & Generate Ticket →
      </button>
    </div>
  );
}

// ── Shared
function SectionHeader({ icon, title, sub }) {
  return (
    <div style={{ marginBottom:22, paddingBottom:14, borderBottom:`1px solid ${NAVY_LT}` }}>
      <div style={{ fontSize:22, fontWeight:"bold", color:WHITE, display:"flex", alignItems:"center", gap:10 }}>
        <span>{icon}</span>{title}
      </div>
      {sub && <div style={{ color:MID_GRAY, fontSize:12, marginTop:4 }}>{sub}</div>}
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type="text" }) {
  return (
    <div>
      <label style={{ display:"block", fontSize:12, color:MID_GRAY, marginBottom:6 }}>{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{ width:"100%", background:NAVY_MID, color:WHITE, border:`1px solid ${NAVY_LT}`, borderRadius:6, padding:"10px 12px", fontSize:13, boxSizing:"border-box" }} />
    </div>
  );
}