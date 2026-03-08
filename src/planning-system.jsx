import { useState } from "react";

const T = {
  bg:"#F1F2F4", surf:"#FFFFFF", high:"#F8F9FA", border:"#E2E4E9",
  accent:"#6366F1", accentG:"rgba(99,102,241,0.12)", accentS:"rgba(99,102,241,0.08)",
  ok:"#059669", okS:"rgba(5,150,105,0.09)",
  warn:"#D97706", warnS:"rgba(217,119,6,0.09)",
  err:"#DC2626", errS:"rgba(220,38,38,0.08)",
  tx:"#111827", sub:"#4B5563", mu:"#9CA3AF", dim:"#D1D5DB",
};

const S = {
  app:{ minHeight:"100vh", background:T.bg, color:T.tx, fontFamily:"'DM Sans','Helvetica Neue',sans-serif" },
  hdr:{ borderBottom:`1px solid ${T.border}`, padding:"0 24px", display:"flex", alignItems:"stretch", justifyContent:"space-between", background:T.surf, position:"sticky", top:0, zIndex:200, boxShadow:"0 1px 3px rgba(0,0,0,0.08)" },
  logo:{ fontSize:"14px", fontWeight:"800", letterSpacing:"0.12em", textTransform:"uppercase", color:T.accent },
  main:{ maxWidth:"1060px", margin:"0 auto", padding:"28px 32px" },
  card:{ background:T.surf, border:`1px solid ${T.border}`, borderRadius:"12px", padding:"22px", marginBottom:"14px", boxShadow:"0 1px 3px rgba(0,0,0,0.05)" },
  glow:{ background:T.surf, border:`1px solid ${T.accent}55`, borderRadius:"12px", padding:"22px", marginBottom:"14px", boxShadow:`0 0 0 1px ${T.accent}22, 0 4px 24px ${T.accentG}` },
  inner:{ background:T.high, border:`1px solid ${T.border}`, borderRadius:"9px", padding:"16px", marginBottom:"10px", boxShadow:"inset 0 1px 2px rgba(0,0,0,0.03)" },
  h1:{ fontSize:"23px", fontWeight:"800", letterSpacing:"-0.02em", color:T.tx, marginBottom:"5px" },
  h2:{ fontSize:"15px", fontWeight:"700", color:T.tx, marginBottom:"3px" },
  h3:{ fontSize:"10px", fontWeight:"700", color:T.mu, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:"10px" },
  lbl:{ display:"block", fontSize:"10px", fontWeight:"700", color:T.sub, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"5px" },
  inp:{ width:"100%", background:T.high, border:`1px solid ${T.border}`, borderRadius:"7px", padding:"8px 12px", color:T.tx, fontSize:"13px", outline:"none", boxSizing:"border-box", fontFamily:"inherit" },
  ta:{ width:"100%", background:T.high, border:`1px solid ${T.border}`, borderRadius:"7px", padding:"8px 12px", color:T.tx, fontSize:"13px", outline:"none", resize:"vertical", boxSizing:"border-box", fontFamily:"inherit", lineHeight:"1.6" },
  sel:{ width:"100%", background:T.high, border:`1px solid ${T.border}`, borderRadius:"7px", padding:"8px 12px", color:T.tx, fontSize:"13px", outline:"none", boxSizing:"border-box", fontFamily:"inherit", cursor:"pointer" },
  g2:{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" },
  g3:{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"12px" },
  divider:{ borderTop:`1px solid ${T.border}`, margin:"16px 0" },
};

const bBase = { padding:"8px 18px", borderRadius:"7px", fontSize:"12px", fontWeight:"600", cursor:"pointer", border:"none", transition:"all 0.15s", display:"inline-flex", alignItems:"center", gap:"5px" };
const BV = {
  primary:{ background:T.accent, color:"#fff" },
  success:{ background:T.ok, color:"#FFFFFF", fontWeight:"700" },
  secondary:{ background:T.high, color:T.sub, border:`1px solid ${T.border}` },
  ghost:{ background:"transparent", color:T.mu, border:`1px solid ${T.border}` },
  danger:{ background:T.errS, color:T.err, border:`1px solid ${T.err}44` },
};

function Btn({ v="primary", onClick, disabled, children, style={} }) {
  return (
    <button
      style={{ ...bBase, ...BV[v], opacity:disabled?0.38:1, ...style }}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Tag({ col, children }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", padding:"2px 7px", borderRadius:"4px", fontSize:"9px", fontWeight:"700", letterSpacing:"0.05em", background:col+"1A", color:col, border:`1px solid ${col}33` }}>
      {children}
    </span>
  );
}

function IB({ col=T.accent, children }) {
  return (
    <div style={{ padding:"9px 13px", background:col+"12", border:`1px solid ${col}33`, borderRadius:"7px", fontSize:"12px", color:col, lineHeight:"1.55", marginBottom:"10px" }}>
      {children}
    </div>
  );
}

function extractJSON(raw) {
  try { return JSON.parse(raw.trim()); } catch(e) {}
  const stripped = raw.replace(/```(?:json)?[\s\S]*?```/g, s => s.replace(/```(?:json)?/g,"").replace(/```/g,""));
  try { return JSON.parse(stripped.trim()); } catch(e) {}
  const start = raw.indexOf("{"), end = raw.lastIndexOf("}");
  if (start !== -1 && end !== -1) { try { return JSON.parse(raw.slice(start, end+1)); } catch(e) {} }
  throw new Error("No valid JSON");
}

// ---------------------------------------------------------------------------
// MOCK AI RESPONSES -- replace callClaude with curated Helio-specific data
// ---------------------------------------------------------------------------

function getMockObjFb() {
  return {
    issues: [
      { type:"warning", text:"Obj 2 (host supply) reads as a metric, not a qualitative objective -- reframe as an inspiring destination." },
      { type:"warning", text:"No explicit continuity from Q1 GMV miss -- risk of team whiplash if strategic pivot is not named." },
      { type:"info",    text:"North Star is tightly scoped to GMV and repeat rate -- avoids the 'everything matters' trap." },
      { type:"info",    text:"Ownership coverage is strong: each objective has a named exec sponsor." },
    ]
  };
}

function getMockKrFb(oi) {
  const feedback = [
    // Obj 0 -- GMV growth
    { issues: [
      { type:"warning", text:"KR1 lacks a baseline -- '55% forecast accuracy' needs a current-state anchor to be meaningful." },
      { type:"warning", text:"KR3 is output-oriented (launch take rate test) not outcome-oriented -- tie to conversion or GMV impact." },
      { type:"info",    text:"KR2 ($28M GMV) is specific, time-bound, and binary -- sets a clear success bar." },
    ]},
    // Obj 1 -- host supply
    { issues: [
      { type:"info",    text:"KR1 (500 net new hosts) is measurable and directly tied to the supply gap identified in Q1." },
      { type:"warning", text:"KR2 host satisfaction score is lagging -- add a leading indicator like onboarding completion rate." },
      { type:"info",    text:"Ownership across KRs is well-distributed between Ops and Product." },
    ]},
    // Obj 2 -- team & ops
    { issues: [
      { type:"warning", text:"KR1 ramp time target (60 days) is ambitious -- validate with Eng and GTM leads before locking." },
      { type:"warning", text:"Three KRs for this objective may be under-weighted vs GMV -- confirm leadership prioritization is intentional." },
      { type:"info",    text:"QBR cadence KR is a good forcing function for cross-functional alignment." },
    ]},
    // Obj 3
    { issues: [
      { type:"info",    text:"Conversion rate KR (3.2% to 4.5%) is ambitious but grounded in the checkout funnel data." },
      { type:"warning", text:"Search relevance score KR needs a defined measurement methodology before Sprint 1." },
      { type:"info",    text:"KR ownership maps cleanly to Engineering and Product leads." },
    ]},
    // Obj 4
    { issues: [
      { type:"warning", text:"Supply acquisition cost KR ($45 CAC) lacks a current-state baseline -- add Q1 actuals." },
      { type:"info",    text:"Repeat booking rate KR (28% to 35%) is outcome-oriented and directly tied to revenue compounding." },
      { type:"warning", text:"Two KRs have the same owner (Marcus Webb) -- creates single point of failure risk." },
    ]},
  ];
  return feedback[oi % feedback.length];
}

function getMockEval(dept, projects, avail) {
  // Hardcoded above/below decisions per dept -- 65-75% above line, 70-80% capacity
  const plans = {
    Product: {
      aboveNames: ["Mobile Checkout Redesign","Post-Booking Engagement Layer","Host Dashboard Redesign","Loyalty & Credits Program","Host Quality Badging System","Smart Pricing Recommendations"],
      summary: "Strong plan with clear GMV and retention focus. 6 of 8 projects advance to the line at 78% capacity.",
      flags: ["Career Ladders & Leveling deferred -- high People ops value but no direct GMV path this cycle.","Gift Cards & Gifting Flow deferred -- high effort (20pw) for unproven demand signal; revisit in Q3."],
      scores: { "Mobile Checkout Redesign":9, "Post-Booking Engagement Layer":8, "Host Dashboard Redesign":7, "Loyalty & Credits Program":7, "Career Ladders & Leveling":5, "Host Quality Badging System":7, "Gift Cards & Gifting Flow":5, "Smart Pricing Recommendations":8 },
      deps: { "Mobile Checkout Redesign":"Medium", "Post-Booking Engagement Layer":"Low", "Host Dashboard Redesign":"Low", "Loyalty & Credits Program":"Medium", "Career Ladders & Leveling":"None", "Host Quality Badging System":"None", "Gift Cards & Gifting Flow":"Low", "Smart Pricing Recommendations":"High" },
      rationales: { "Mobile Checkout Redesign":"Highest conversion impact; 7-to-3 step reduction is the clearest ROI project on the board.", "Post-Booking Engagement Layer":"Strong retention multiplier; feeds directly into repeat rate KR.", "Host Dashboard Redesign":"Unblocks host self-serve, reducing Ops load and improving NPS.", "Loyalty & Credits Program":"Repeat rate lever; scores well on impact but execution complexity is high.", "Career Ladders & Leveling":"People value is real but does not move GMV or host supply this cycle.", "Host Quality Badging System":"Signals trust to buyers; dependency on scoring engine is manageable.", "Gift Cards & Gifting Flow":"Demand hypothesis unvalidated; deprioritize until Q3 user research confirms.", "Smart Pricing Recommendations":"High-leverage for host earnings and GMV; dependency on data layer is a risk." }
    },
    Growth: {
      aboveNames: ["Paid Supply Acquisition Program","SEO & Content Flywheel","Buyer Lifecycle Email Program","Conversion Rate Optimization Program","Host Partnership Program"],
      summary: "Focused plan. 5 of 8 projects cleared at 72% capacity -- deferred items are expansion bets better suited for post-PMF validation.",
      flags: ["Market Expansion Playbook deferred -- requires supply density Helio does not yet have in new geos; premature at current GMV.","Affiliate & Influencer Program deferred -- CAC payback period unclear; sequence after lifecycle program proves unit economics."],
      scores: { "Paid Supply Acquisition Program":9, "SEO & Content Flywheel":8, "Buyer Lifecycle Email Program":9, "Referral Program Launch":6, "Conversion Rate Optimization Program":7, "Market Expansion Playbook":5, "Host Partnership Program":8, "Affiliate & Influencer Program":5 },
      deps: { "Paid Supply Acquisition Program":"Low", "SEO & Content Flywheel":"Low", "Buyer Lifecycle Email Program":"Medium", "Referral Program Launch":"Medium", "Conversion Rate Optimization Program":"Low", "Market Expansion Playbook":"High", "Host Partnership Program":"Low", "Affiliate & Influencer Program":"Low" },
      rationales: { "Paid Supply Acquisition Program":"Direct supply gap response; highest leverage use of Growth budget this cycle.", "SEO & Content Flywheel":"Compounding CAC reduction; low cost, high ceiling.", "Buyer Lifecycle Email Program":"Repeat rate is the #1 GMV lever; email is the fastest channel to activate.", "Referral Program Launch":"Solid mechanic but sequencing risk -- lifecycle program should prove retention first.", "Conversion Rate Optimization Program":"Incremental but reliable; pairs with Engineering checkout work.", "Market Expansion Playbook":"Geo expansion requires supply density Helio does not have yet.", "Host Partnership Program":"High-quality supply at lower CAC; strong Q2 timing with conference season.", "Affiliate & Influencer Program":"CAC model unproven; test with lifecycle results before scaling." }
    },
    Engineering: {
      aboveNames: ["Booking Funnel Rebuild","Host Quality Scoring Engine","Host Supply API & Integrations","Booking Flow Uptime & Reliability","Fraud Detection System","Host Payout Speed Improvement"],
      summary: "Disciplined plan. Largest bets (Personalization, Search Overhaul) moved below line -- both require data foundations not yet in place.",
      flags: ["Personalization & Recommendation Engine deferred -- 40pw investment requires CRM data layer that is not yet complete; sequence after Q3.","Search & Discovery Overhaul deferred -- high value but 32pw scope competes directly with Booking Funnel; cannot parallelize at this headcount."],
      scores: { "Booking Funnel Rebuild":9, "Host Quality Scoring Engine":8, "Personalization & Recommendation Engine":6, "Host Supply API & Integrations":7, "Search & Discovery Overhaul":7, "Buyer Retention & CRM Data Layer":6, "Booking Flow Uptime & Reliability":8, "Fraud Detection System":8, "Host Payout Speed Improvement":7 },
      deps: { "Booking Funnel Rebuild":"Low", "Host Quality Scoring Engine":"Medium", "Personalization & Recommendation Engine":"High", "Host Supply API & Integrations":"Medium", "Search & Discovery Overhaul":"Low", "Buyer Retention & CRM Data Layer":"Low", "Booking Flow Uptime & Reliability":"None", "Fraud Detection System":"Low", "Host Payout Speed Improvement":"Low" },
      rationales: { "Booking Funnel Rebuild":"Conversion foundation for the entire GTM plan; must ship in Sprint 1.", "Host Quality Scoring Engine":"Unlocks badging and ranking; high leverage for both supply and demand.", "Personalization & Recommendation Engine":"Right vision, wrong timing -- data layer prerequisite missing.", "Host Supply API & Integrations":"Unblocks partner supply channels; strong force multiplier for Growth.", "Search & Discovery Overhaul":"High value but 32pw competes with Funnel Rebuild for same senior ICs.", "Buyer Retention & CRM Data Layer":"Foundation work; important but can slot into Q3 with Q2 data seeding.", "Booking Flow Uptime & Reliability":"Non-negotiable at Series B -- 99.5% SLA must be in place before fundraise.", "Fraud Detection System":"Chargeback rate is a fundraise risk; must resolve before new investor diligence.", "Host Payout Speed Improvement":"Direct host NPS lever; relatively contained scope." }
    },
    Operations: {
      aboveNames: ["Host Onboarding Playbook v2","GMV Forecasting & Rev Model","Take Rate Optimization Analysis","Host Dispute Resolution System","Marketplace Ops Headcount Model","Unit Economics Dashboard"],
      summary: "Ops plan is well-scoped at 53% of capacity -- leaving deliberate buffer for host escalations and fundraise support in Sprint 2.",
      flags: ["New Hire Onboarding deferred -- important but HR programs during a fundraise cycle stretch the team; revisit post-close.","Quarterly Business Review Framework deferred -- low urgency; the planning system itself serves this need in Q2."],
      scores: { "Host Onboarding Playbook v2":9, "GMV Forecasting & Rev Model":9, "New Hire Onboarding Program":6, "Take Rate Optimization Analysis":8, "Host Dispute Resolution System":7, "Marketplace Ops Headcount Model":7, "Trust & Safety Help Center":6, "Quarterly Business Review Framework":4, "Unit Economics Dashboard":8 },
      deps: { "Host Onboarding Playbook v2":"Medium", "GMV Forecasting & Rev Model":"Low", "New Hire Onboarding Program":"Low", "Take Rate Optimization Analysis":"Low", "Host Dispute Resolution System":"Low", "Marketplace Ops Headcount Model":"Low", "Trust & Safety Help Center":"Low", "Quarterly Business Review Framework":"None", "Unit Economics Dashboard":"Low" },
      rationales: { "Host Onboarding Playbook v2":"Host NPS and churn are the top Ops risk; this is the highest-leverage fix.", "GMV Forecasting & Rev Model":"Board-ready forecast is a fundraise blocker; Sprint 1 priority.", "New Hire Onboarding Program":"Real value but fundraise timeline makes this Sprint 2+ work.", "Take Rate Optimization Analysis":"$280K ARR upside per 1% increase -- fast analysis with high CEO visibility.", "Host Dispute Resolution System":"Reduces churn and Ops overhead; contained scope with clear SLA outcome.", "Marketplace Ops Headcount Model":"Links hiring to GMV; needed before Series B headcount conversation.", "Trust & Safety Help Center":"Reduces ticket volume but lower urgency vs host churn and forecast work.", "Quarterly Business Review Framework":"Planning system replaces this need; defer indefinitely.", "Unit Economics Dashboard":"Fundraise narrative depends on clean unit economics story; must have in Q2." }
    }
  };

  const plan = plans[dept];
  if (!plan) return { ranked: projects.map((_,i) => ({ index:i, compositeScore:5, rationale:"See plan notes", dependencyRisk:"None", recommended:true })), summary:"", flags:[] };

  const aboveSet = new Set(plan.aboveNames);
  let used = 0;
  const ranked = projects.map((p, i) => {
    const inAbove = aboveSet.has(p.name);
    const score = plan.scores[p.name] || 5;
    const dep = plan.deps[p.name] || "None";
    const rat = plan.rationales[p.name] || "";
    const rec = inAbove && used + p.effort <= avail;
    if (rec) used += p.effort;
    return { index:i, compositeScore:score, rationale:rat, dependencyRisk:dep, recommended:rec };
  });
  return { ranked, summary:plan.summary, flags:plan.flags };
}

// Simulate async delay so the UI "thinking" states work properly
function sleep(ms) { return new Promise(res => setTimeout(res, ms)); }

async function callClaude(system, user) {
  // MOCK MODE -- returns curated responses instantly with a brief delay
  await sleep(900 + Math.random() * 600);
  const d = { content:[{ text: JSON.stringify({ issues:[] }) }] };
  return extractJSON((d.content||[]).map(i => i.text||"").join(""));
}

// Helio -- consumer marketplace for local experiences (Series B, $42M raised, 95 people)
const DEPT_HC = { Product:22, Growth:18, Engineering:28, Operations:27 };
const DEPT_LEADS = { Product:"Priya Nair", Growth:"Marcus Webb", Engineering:"Lena Cho", Operations:"David Santos" };
const DEPTS = ["Product","Growth","Engineering","Operations"];

const ORG = [
  { name:"Sofia Reyes", title:"CEO", dept:"Leadership" },
  { name:"Jordan Blake", title:"COO", dept:"Leadership" },
  { name:"Priya Nair", title:"VP Product", dept:"Product" },
  { name:"Marcus Webb", title:"VP Growth", dept:"Growth" },
  { name:"Lena Cho", title:"VP Engineering", dept:"Engineering" },
  { name:"David Santos", title:"VP Operations", dept:"Operations" },
  { name:"Tyler Kim", title:"Head of Design", dept:"Product" },
  { name:"Aisha Okafor", title:"Senior PM", dept:"Product" },
  { name:"Rami Haddad", title:"Head of Host Success", dept:"Operations" },
  { name:"Nina Park", title:"Head of Buyer Experience", dept:"Operations" },
  { name:"Sam Torres", title:"Head of Data", dept:"Engineering" },
  { name:"Chloe Wu", title:"Lead Engineer", dept:"Engineering" },
  { name:"Ben Alvarez", title:"Head of Paid Growth", dept:"Growth" },
  { name:"Zara Ahmed", title:"Head of SEO & Content", dept:"Growth" },
  { name:"Felix Muller", title:"Head of Finance", dept:"Operations" },
  { name:"Jade Li", title:"Senior Engineer", dept:"Engineering" },
  { name:"Owen Clark", title:"Growth Analyst", dept:"Growth" },
];

const SEED_OBJ = [
  { text:"Accelerate Marketplace Revenue Growth", owner:"Jordan Blake" },
  { text:"Improve Host & Buyer Quality at Scale", owner:"Priya Nair" },
  { text:"Build a Resilient, High-Performance Team", owner:"David Santos" },
  { text:"Expand Supply & Deepen Market Penetration", owner:"Marcus Webb" },
  { text:"Elevate Platform Trust & Safety", owner:"Lena Cho" },
];

const SEED_KRS = {
  0: [
    { text:"Grow GMV from $18M to $28M ARR by cycle end", dept:"Operations", owner:"David Santos" },
    { text:"Increase host supply from 1,200 to 2,000 active listings", dept:"Growth", owner:"Marcus Webb" },
    { text:"Improve buyer repeat purchase rate from 28% to 42%", dept:"Product", owner:"Priya Nair" },
  ],
  1: [
    { text:"Achieve host NPS of 65+ (up from 48) by end of cycle", dept:"Operations", owner:"Rami Haddad" },
    { text:"Reduce buyer booking drop-off rate from 34% to 20%", dept:"Product", owner:"Aisha Okafor" },
    { text:"Launch automated host quality scoring -- flag 100% of listings below threshold", dept:"Engineering", owner:"Sam Torres" },
  ],
  2: [
    { text:"Achieve 85%+ eNPS in Q2 all-hands survey", dept:"Operations", owner:"David Santos" },
    { text:"Reduce time-to-productivity for new hires from 90 days to 45 days", dept:"Operations", owner:"Nina Park" },
    { text:"Hit 90%+ retention of senior ICs and leads through cycle end", dept:"Product", owner:"Priya Nair" },
  ],
  3: [
    { text:"Launch in 4 new markets, reaching 2,400 active host listings by cycle end", dept:"Growth", owner:"Marcus Webb" },
    { text:"Grow organic (SEO + referral) share of host acquisition from 22% to 40%", dept:"Growth", owner:"Zara Ahmed" },
    { text:"Achieve average 4.6+ star rating across all active listings", dept:"Operations", owner:"Rami Haddad" },
  ],
  4: [
    { text:"Reduce host or buyer fraud incidents to fewer than 0.5% of transactions", dept:"Engineering", owner:"Sam Torres" },
    { text:"Achieve 99.9% platform uptime for booking flow through cycle end", dept:"Engineering", owner:"Lena Cho" },
    { text:"Launch Trust & Safety help center with 50+ articles -- NPS lift of 10pts", dept:"Operations", owner:"Nina Park" },
  ],
};

let _id = 1;
function nid() { return "p" + (_id++); }

const SEED_PROJECTS = [
  { id:nid(), department:"Operations", owner:"Rami Haddad", objIdx:1, krIdx:0, name:"Host Onboarding Playbook v2", description:"Redesign host onboarding flow: structured 3-step approval, listing quality checklist, and first-30-days success coaching program.", impact:"High", teamSize:2, weeks:12, effort:24, sprint:"Sprint 1", impactRationale:"Host NPS is 48 -- onboarding friction cited in 70% of host churn exit surveys", dep1:"Priya Nair", dep2:"Tyler Kim", dep3:"" },
  { id:nid(), department:"Operations", owner:"David Santos", objIdx:0, krIdx:0, name:"GMV Forecasting & Rev Model", description:"Build dynamic GMV model linking supply, demand, take rate, and seasonality. Automate weekly board-ready forecast.", impact:"High", teamSize:3, weeks:6, effort:18, sprint:"Sprint 1", impactRationale:"Forecast accuracy at ~55% -- blocking fundraise narrative and hiring plan", dep1:"Sam Torres", dep2:"Felix Muller", dep3:"" },
  { id:nid(), department:"Operations", owner:"Nina Park", objIdx:2, krIdx:1, name:"New Hire Onboarding Program", description:"Launch structured 30/45/90 onboarding with role-specific tracks for Product, Eng, and GTM. Includes buddy program and 30-day check-ins.", impact:"Medium", teamSize:2, weeks:8, effort:16, sprint:"Sprint 2", impactRationale:"Current ramp time 90 days -- new hires report unclear expectations in first 30 days", dep1:"Priya Nair", dep2:"Lena Cho", dep3:"Marcus Webb" },
  { id:nid(), department:"Operations", owner:"Felix Muller", objIdx:0, krIdx:0, name:"Take Rate Optimization Analysis", description:"Model impact of take rate adjustments (8% to 10%) on host behavior and GMV. Produce recommendation with A/B test design.", impact:"High", teamSize:7, weeks:2, effort:14, sprint:"Sprint 1", impactRationale:"1% take rate increase = ~$280K ARR at current GMV", dep1:"Sam Torres", dep2:"Marcus Webb", dep3:"" },
  { id:nid(), department:"Operations", owner:"Rami Haddad", objIdx:1, krIdx:0, name:"Host Dispute Resolution System", description:"Build structured dispute workflow replacing ad-hoc Slack threads. SLA tracking, escalation paths, resolution templates.", impact:"Medium", teamSize:2, weeks:10, effort:20, sprint:"Sprint 2", impactRationale:"Dispute resolution is #2 driver of host churn -- avg resolution time currently 8 days", dep1:"Chloe Wu", dep2:"Nina Park", dep3:"" },
  { id:nid(), department:"Operations", owner:"David Santos", objIdx:0, krIdx:0, name:"Marketplace Ops Headcount Model", description:"Build capacity model linking hiring plan to GMV targets by role. Connects to finance for budget sign-off.", impact:"Medium", teamSize:1, weeks:10, effort:10, sprint:"Sprint 1", impactRationale:"Scaling to 130 without model leads to misaligned headcount and budget overruns", dep1:"Felix Muller", dep2:"Jordan Blake", dep3:"" },
  { id:nid(), department:"Engineering", owner:"Chloe Wu", objIdx:1, krIdx:1, name:"Booking Funnel Rebuild", description:"Refactor checkout flow: reduce steps from 7 to 3, add Apple/Google Pay, fix mobile drop-off at payment step.", impact:"High", teamSize:3, weeks:12, effort:36, sprint:"Sprint 1", impactRationale:"34% drop-off at checkout -- mobile payment friction is #1 identified blocker", dep1:"Tyler Kim", dep2:"Aisha Okafor", dep3:"" },
  { id:nid(), department:"Engineering", owner:"Sam Torres", objIdx:1, krIdx:2, name:"Host Quality Scoring Engine", description:"ML model scoring listings on quality signals: photo count, description completeness, review velocity, cancellation rate.", impact:"High", teamSize:7, weeks:4, effort:28, sprint:"Sprint 1", impactRationale:"Manual quality review at scale is impossible -- scoring enables automated enforcement", dep1:"Rami Haddad", dep2:"Aisha Okafor", dep3:"" },
  { id:nid(), department:"Engineering", owner:"Lena Cho", objIdx:0, krIdx:2, name:"Personalization & Recommendation Engine", description:"Build collaborative filtering model for homepage and search. Serve personalized listing recommendations based on browse and purchase history.", impact:"High", teamSize:4, weeks:10, effort:40, sprint:"Sprint 2", impactRationale:"Repeat purchase rate 28% -- personalization is primary lever to drive rebooking", dep1:"Sam Torres", dep2:"Priya Nair", dep3:"Tyler Kim" },
  { id:nid(), department:"Engineering", owner:"Jade Li", objIdx:0, krIdx:0, name:"Host Supply API & Integrations", description:"Build API allowing third-party booking platforms to sync listings into Helio supply.", impact:"Medium", teamSize:2, weeks:12, effort:24, sprint:"Sprint 2", impactRationale:"Inbound supply from integrations could add 300+ listings without incremental CAC", dep1:"Rami Haddad", dep2:"Marcus Webb", dep3:"" },
  { id:nid(), department:"Engineering", owner:"Chloe Wu", objIdx:1, krIdx:1, name:"Search & Discovery Overhaul", description:"Rebuild search with semantic matching, category filters, price range, and availability calendar.", impact:"High", teamSize:4, weeks:8, effort:32, sprint:"Sprint 2", impactRationale:"Search is top buyer complaint -- 41% of sessions end with zero-result or poor-match search", dep1:"Sam Torres", dep2:"Tyler Kim", dep3:"Aisha Okafor" },
  { id:nid(), department:"Engineering", owner:"Sam Torres", objIdx:0, krIdx:2, name:"Buyer Retention & CRM Data Layer", description:"Build unified buyer profile with purchase history, preferences, and churn signals. Feed into lifecycle marketing automation.", impact:"Medium", teamSize:3, weeks:8, effort:24, sprint:"Sprint 1", impactRationale:"No persistent buyer profile today -- retention campaigns running on incomplete data", dep1:"Ben Alvarez", dep2:"Nina Park", dep3:"" },
  { id:nid(), department:"Product", owner:"Aisha Okafor", objIdx:1, krIdx:1, name:"Mobile Checkout Redesign", description:"End-to-end redesign of mobile booking flow. Reduce steps, add social proof at decision point, streamline payment.", impact:"High", teamSize:3, weeks:8, effort:24, sprint:"Sprint 1", impactRationale:"Mobile is 68% of traffic but 40% of conversions -- checkout UX is primary gap", dep1:"Chloe Wu", dep2:"Tyler Kim", dep3:"" },
  { id:nid(), department:"Product", owner:"Priya Nair", objIdx:0, krIdx:2, name:"Post-Booking Engagement Layer", description:"Design and ship post-booking experience: reminders, host intro message, day-of checklist, and follow-up review prompt.", impact:"High", teamSize:3, weeks:6, effort:18, sprint:"Sprint 2", impactRationale:"Buyers who engage post-booking rebook at 2.3x rate -- currently no structured engagement", dep1:"Lena Cho", dep2:"Rami Haddad", dep3:"" },
  { id:nid(), department:"Product", owner:"Tyler Kim", objIdx:1, krIdx:0, name:"Host Dashboard Redesign", description:"Redesign host dashboard: earnings visibility, listing performance analytics, booking calendar, and review management.", impact:"Medium", teamSize:2, weeks:10, effort:20, sprint:"Sprint 2", impactRationale:"Host NPS scores dashboard lowest of all touchpoints (3.1/5)", dep1:"Chloe Wu", dep2:"Rami Haddad", dep3:"" },
  { id:nid(), department:"Product", owner:"Aisha Okafor", objIdx:0, krIdx:2, name:"Loyalty & Credits Program", description:"Design buyer loyalty program: credits for repeat bookings, referral bonuses, and milestone rewards. Ship MVP.", impact:"Medium", teamSize:2, weeks:12, effort:24, sprint:"Sprint 2", impactRationale:"Increasing repeat rate to 42% drives $3.2M incremental GMV", dep1:"Lena Cho", dep2:"Ben Alvarez", dep3:"Felix Muller" },
  { id:nid(), department:"Product", owner:"Priya Nair", objIdx:2, krIdx:2, name:"Career Ladders & Leveling", description:"Define and publish Product and Design career ladders with clear leveling criteria, promotion process, and development templates.", impact:"Medium", teamSize:1, weeks:12, effort:12, sprint:"Sprint 1", impactRationale:"Absence of career framework cited in 4 of last 6 senior IC departures", dep1:"David Santos", dep2:"", dep3:"" },
  { id:nid(), department:"Growth", owner:"Ben Alvarez", objIdx:0, krIdx:1, name:"Paid Supply Acquisition Program", description:"Launch host-targeted paid acquisition on Meta and Google. Build creative, targeting, and landing page optimized for host sign-up.", impact:"High", teamSize:3, weeks:8, effort:24, sprint:"Sprint 1", impactRationale:"Organic host supply growing 8%/mo -- need 67% growth this cycle. Paid is only lever at that scale.", dep1:"Rami Haddad", dep2:"Tyler Kim", dep3:"" },
  { id:nid(), department:"Growth", owner:"Zara Ahmed", objIdx:0, krIdx:1, name:"SEO & Content Flywheel", description:"Publish 120 city-level experience guides optimized for 'things to do in [city]' queries.", impact:"High", teamSize:2, weeks:10, effort:20, sprint:"Sprint 1", impactRationale:"SEO traffic at 12K/mo -- top 3 competitors average 140K. Massive unearned demand channel.", dep1:"Aisha Okafor", dep2:"", dep3:"" },
  { id:nid(), department:"Growth", owner:"Marcus Webb", objIdx:0, krIdx:2, name:"Buyer Lifecycle Email Program", description:"Build 6-sequence lifecycle email program: welcome, first-booking nudge, post-experience follow-up, re-engagement, and win-back.", impact:"High", teamSize:3, weeks:6, effort:18, sprint:"Sprint 2", impactRationale:"Email-engaged buyers rebook at 38% vs 22% baseline -- no structured program exists today", dep1:"Sam Torres", dep2:"Nina Park", dep3:"" },
  { id:nid(), department:"Growth", owner:"Ben Alvarez", objIdx:0, krIdx:0, name:"Referral Program Launch", description:"Design and ship host and buyer referral programs. Host: $50 credit per referred active host. Buyer: $15 credit per referred first booking.", impact:"Medium", teamSize:2, weeks:8, effort:16, sprint:"Sprint 2", impactRationale:"Referral CAC $15 vs $38 blended paid -- highest-ROI acquisition channel", dep1:"Chloe Wu", dep2:"Felix Muller", dep3:"Priya Nair" },
  { id:nid(), department:"Growth", owner:"Owen Clark", objIdx:1, krIdx:1, name:"Conversion Rate Optimization Program", description:"Run 6 A/B tests on booking funnel: hero image, CTA copy, pricing display, review placement, urgency signals, trust badges.", impact:"Medium", teamSize:7, weeks:2, effort:14, sprint:"Sprint 1", impactRationale:"Even 2% lift in CVR = ~$560K GMV at current traffic. Low effort, high upside.", dep1:"Aisha Okafor", dep2:"Chloe Wu", dep3:"" },
  // Extra projects to force below-line decisions
  // Operations (extra)
  { id:nid(), department:"Operations", owner:"Rami Haddad", objIdx:4, krIdx:2, name:"Trust & Safety Help Center", description:"Build and publish 50+ article help center covering host and buyer safety policies, dispute processes, and verification FAQs.", impact:"Medium", teamSize:7, weeks:2, effort:14, sprint:"Sprint 2", impactRationale:"T&S help center reduces support tickets by ~30% per industry benchmark", dep1:"Nina Park", dep2:"", dep3:"" },
  { id:nid(), department:"Operations", owner:"David Santos", objIdx:0, krIdx:0, name:"Quarterly Business Review Framework", description:"Design and run first structured QBR with board-ready metrics, department scorecards, and exec narrative.", impact:"Medium", teamSize:1, weeks:8, effort:8, sprint:"Sprint 1", impactRationale:"Investors flagged lack of structured reporting rhythm in Series B diligence", dep1:"Felix Muller", dep2:"Jordan Blake", dep3:"" },
  { id:nid(), department:"Operations", owner:"Felix Muller", objIdx:0, krIdx:0, name:"Unit Economics Dashboard", description:"Build self-serve dashboard showing CAC, LTV, payback period, and contribution margin by cohort and market.", impact:"High", teamSize:2, weeks:8, effort:16, sprint:"Sprint 1", impactRationale:"Finance and growth teams making decisions without consistent unit economics view", dep1:"Sam Torres", dep2:"Ben Alvarez", dep3:"" },
  // Engineering (extra)
  { id:nid(), department:"Engineering", owner:"Lena Cho", objIdx:4, krIdx:1, name:"Booking Flow Uptime & Reliability", description:"Achieve 99.9% uptime for checkout and booking confirmation. Add circuit breakers, retries, and SLA alerting.", impact:"High", teamSize:2, weeks:10, effort:20, sprint:"Sprint 1", impactRationale:"Two P0 outages in Q1 cost ~$180K GMV. Reliability is table stakes pre-Series C.", dep1:"Chloe Wu", dep2:"", dep3:"" },
  { id:nid(), department:"Engineering", owner:"Sam Torres", objIdx:4, krIdx:0, name:"Fraud Detection System", description:"Build rule-based fraud scoring for hosts and buyers. Flag suspicious listing creation, payment patterns, and review manipulation.", impact:"High", teamSize:3, weeks:10, effort:30, sprint:"Sprint 2", impactRationale:"Fraud rate currently unknown -- anecdotal reports rising in 3 markets", dep1:"Rami Haddad", dep2:"Nina Park", dep3:"" },
  { id:nid(), department:"Engineering", owner:"Jade Li", objIdx:0, krIdx:2, name:"Host Payout Speed Improvement", description:"Reduce host payout processing time from 5 business days to next-day via Stripe Connect improvements.", impact:"Medium", teamSize:3, weeks:6, effort:18, sprint:"Sprint 2", impactRationale:"Payout speed is #1 complaint in host NPS verbatims -- directly tied to host retention", dep1:"Felix Muller", dep2:"Rami Haddad", dep3:"" },
  // Product (extra)
  { id:nid(), department:"Product", owner:"Tyler Kim", objIdx:3, krIdx:2, name:"Host Quality Badging System", description:"Design and ship visible quality badges (Top Host, Verified, New) on listing cards. Drive buyer trust and host motivation.", impact:"Medium", teamSize:7, weeks:2, effort:14, sprint:"Sprint 1", impactRationale:"A/B test in Q1 showed 18% higher click-through on badged listings", dep1:"Sam Torres", dep2:"Chloe Wu", dep3:"" },
  { id:nid(), department:"Product", owner:"Aisha Okafor", objIdx:0, krIdx:2, name:"Gift Cards & Gifting Flow", description:"Design and ship gift card purchase and redemption flow. Targets holiday and birthday gifting occasions.", impact:"Medium", teamSize:2, weeks:10, effort:20, sprint:"Sprint 2", impactRationale:"Gifting represents 12% of Airbnb Experiences GMV -- untapped channel for us", dep1:"Lena Cho", dep2:"Ben Alvarez", dep3:"Felix Muller" },
  { id:nid(), department:"Product", owner:"Priya Nair", objIdx:1, krIdx:1, name:"Smart Pricing Recommendations", description:"Build host-facing pricing intelligence: suggest optimal price based on category, location, demand signals, and competitor rates.", impact:"High", teamSize:3, weeks:8, effort:24, sprint:"Sprint 2", impactRationale:"Hosts who use recommended pricing convert 2.4x more bookings", dep1:"Sam Torres", dep2:"Lena Cho", dep3:"" },
  // Growth (extra)
  { id:nid(), department:"Growth", owner:"Marcus Webb", objIdx:3, krIdx:0, name:"Market Expansion Playbook", description:"Define and execute go-to-market playbook for 4 new cities: host seeding, demand activation, and PR launch.", impact:"High", teamSize:2, weeks:12, effort:24, sprint:"Sprint 1", impactRationale:"Each new market at maturity generates $800K+ GMV/year", dep1:"Rami Haddad", dep2:"Ben Alvarez", dep3:"Priya Nair" },
  { id:nid(), department:"Growth", owner:"Zara Ahmed", objIdx:3, krIdx:1, name:"Host Partnership Program", description:"Build structured partnership with yoga studios, cooking schools, and tour operators. Target 200 net new organic host listings.", impact:"High", teamSize:3, weeks:6, effort:18, sprint:"Sprint 1", impactRationale:"Partnership hosts show 40% lower churn vs cold-acquired hosts", dep1:"Rami Haddad", dep2:"", dep3:"" },
  { id:nid(), department:"Growth", owner:"Owen Clark", objIdx:0, krIdx:1, name:"Affiliate & Influencer Program", description:"Launch affiliate program for travel and lifestyle creators. 50 active affiliates, tracked via Impact.com.", impact:"Medium", teamSize:2, weeks:8, effort:16, sprint:"Sprint 2", impactRationale:"Affiliate bookings target: $400K GMV in first 90 days at $8 CPA vs $38 blended", dep1:"Ben Alvarez", dep2:"Tyler Kim", dep3:"" },
];

const STEP_META = [
  { key:"guidance",  label:"0. Guidance",    owner:"Ops / Optional", due:"Pre-work" },
  { key:"context",   label:"1. Context",     owner:"Leadership",     due:"Day 1" },
  { key:"plans",     label:"2. Plans",       owner:"Dept Leads",     due:"Day 3" },
  { key:"integrate", label:"3. Integration", owner:"Leadership",     due:"Day 4" },
  { key:"buyin",     label:"4. Buy-in",      owner:"All Depts",      due:"Day 5" },
];

function CycleBar({ guidance }) {
  if (!guidance) return null;
  const quarter = "Q2 2026";
  const dur = guidance.duration || "12";
  const endStr = "Jun 30, 2026";
  return (
    <div style={{ padding:"0 32px", background:"#ECEDF0", borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", gap:"0", fontSize:"11px", color:T.sub, height:"32px" }}>
      <span style={{ fontWeight:"700", color:T.accent, marginRight:"16px" }}>{guidance.companyName || "[Company Name]"}</span>
      {[["Cycle", quarter], [dur+"-Week Plan",""], ["Ends", endStr], ["Objectives", guidance.numObj||"3"], ["KRs / Obj", guidance.numKR||"3"]].filter(([,v]) => v !== "").map(([k,v],i) => (
        <span key={i} style={{ marginRight:"20px" }}>
          <span style={{ color:T.mu, marginRight:"4px" }}>{k}:</span>
          <span style={{ color:T.tx, fontWeight:"600" }}>{v}</span>
        </span>
      ))}
    </div>
  );
}

function StepNav({ current, setCurrent, unlocked }) {
  return (
    <nav style={{ display:"flex", gap:"3px", alignItems:"center" }}>
      {STEP_META.map(st => {
        const active = current === st.key;
        const can = unlocked.includes(st.key);
        const done = can && !active;
        return (
          <div key={st.key} onClick={() => can && setCurrent(st.key)}
            style={{ padding:"0 14px", height:"64px", display:"flex", flexDirection:"column", justifyContent:"center", cursor:can?"pointer":"default", background:active?T.accent+"12":"transparent", borderBottom:`2px solid ${active?T.accent:"transparent"}`, color:active?T.accent:done?T.tx:T.mu, transition:"all 0.2s", minWidth:"108px" }}>
            <div style={{ fontSize:"11px", fontWeight:"700" }}>{st.label}</div>
            <div style={{ fontSize:"9px", color:active?T.accent:T.mu, marginTop:"2px", fontWeight:"500" }}>{st.owner}</div>
            <div style={{ fontSize:"9px", color:active?T.accent+"99":T.dim, marginTop:"1px" }}>Due: {st.due}</div>
          </div>
        );
      })}
    </nav>
  );
}

// --- STEP 0 ----------------------------------------------------------------

function Step0({ onComplete }) {
  const [f, setF] = useState({
    companyName:"",
    prevCtx: "Q1 2026 Recap:\n\nOKRs:\n- GMV Growth: $18M to $24M (reached $22.1M -- 92% attainment, supply bottleneck in top 6 markets)\n- Host Supply: 1,200 to 2,000 active listings (reached 1,680 -- short of target, paid CAC too high)\n- Buyer Repeat Rate: 28% to 38% (reached 32% -- post-booking engagement launched but personalization not shipped)\n- Team Retention: 90%+ senior IC retention (hit 91%)\n\nKey Learnings:\n- Mobile checkout rebuild shipped in Sprint 2 -- drop-off improved from 34% to 24%, still room to go\n- Host supply growth is the binding constraint on GMV -- need to crack organic and partnership channels\n- Personalization engine did not ship -- was deprioritized mid-cycle, repeat rate ceiling is real\n- Lifecycle email launched but data layer was incomplete -- open rates strong, conversion weak",
    numObj:"3", numKR:"3", duration:"12"
  });
  return (
    <div>
      <div style={S.glow}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"4px" }}>
          <div style={S.h3}>Step 0 / Optional / Ops-owned</div>
          <Tag col={T.accent}>Guidance</Tag>
        </div>
        <div style={S.h1}>Planning Guidance</div>
        <div style={{ color:T.sub, fontSize:"13px", marginBottom:"18px" }}>Set cycle parameters and paste prior context. These cascade forward into all steps.</div>
        <div style={{ marginBottom:"14px" }}>
          <label style={S.lbl}>Company Name</label>
          <input style={{ ...S.inp, fontSize:"15px", fontWeight:"600" }} value={f.companyName} onChange={e => setF({...f, companyName:e.target.value})} placeholder="e.g. Helio, Acme Corp..." />
        </div>
        <label style={S.lbl}>Previous Cycle Context</label>
        <textarea style={{ ...S.ta, minHeight:"160px", fontFamily:"monospace", fontSize:"11px", lineHeight:"1.75", marginBottom:"14px" }} value={f.prevCtx} onChange={e => setF({...f, prevCtx:e.target.value})} />
        <div style={S.g3}>
          <div>
            <label style={S.lbl}>Objectives</label>
            <select style={S.sel} value={f.numObj} onChange={e => setF({...f, numObj:e.target.value})}>
              {["2","3","4","5"].map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
          <div>
            <label style={S.lbl}>KRs per Objective</label>
            <select style={S.sel} value={f.numKR} onChange={e => setF({...f, numKR:e.target.value})}>
              {["2","3","4"].map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
          <div>
            <label style={S.lbl}>Cycle Duration</label>
            <select style={S.sel} value={f.duration} onChange={e => setF({...f, duration:e.target.value})}>
              <option value="4">4 weeks</option>
              <option value="6">6 weeks</option>
              <option value="8">8 weeks</option>
              <option value="12">12 weeks / Quarter</option>
            </select>
          </div>
        </div>
      </div>
      <div style={{ display:"flex", gap:"10px" }}>
        <Btn v="success" onClick={() => onComplete(f)}>Save &amp; Continue</Btn>
        <Btn v="secondary" onClick={() => onComplete(null)}>Skip</Btn>
      </div>
    </div>
  );
}

// --- STEP 1 ----------------------------------------------------------------

function Step1({ onComplete, guidance }) {
  const numObj = guidance ? parseInt(guidance.numObj) : 3;
  const numKR  = guidance ? parseInt(guidance.numKR)  : 3;
  const dur    = guidance ? guidance.duration : "12";
  const [fallbackCtx, setFallbackCtx] = useState("");
  const [ns,  setNs]  = useState("Grow GMV from $18M to $28M and meaningfully improve host and buyer quality this cycle");
  const [pri, setPri] = useState("1. Fix mobile checkout -- 34% drop-off is costing us ~$3M GMV/cycle.\n2. Grow active host supply from 1,200 to 2,000 -- demand is outpacing supply in 6 of our top 10 markets.\n3. Build the retention infrastructure -- repeat rate at 28% will plateau without personalization and lifecycle marketing.");
  const [off, setOff] = useState("No geographic expansion outside current 12 markets. No B2B or corporate gifting vertical. No live-streaming or virtual experiences.");
  const [objs, setObjs] = useState(() => Array.from({length:numObj}, (_,i) => ({ text:SEED_OBJ[i]?.text||"", owner:SEED_OBJ[i]?.owner||"" })));
  const [locked, setLocked] = useState(false);
  const [krs, setKrs] = useState({});
  const [objFb, setObjFb] = useState(null);
  const [objBusy, setObjBusy] = useState(false);
  const [krFb, setKrFb] = useState({});
  const [krBusy, setKrBusy] = useState({});

  function lockObjs() {
    const init = {};
    objs.forEach((_,i) => {
      init[i] = Array.from({length:numKR}, (_,ki) => ({
        text:  SEED_KRS[i]?.[ki]?.text  || "",
        dept:  SEED_KRS[i]?.[ki]?.dept  || DEPTS[0],
        owner: SEED_KRS[i]?.[ki]?.owner || "",
      }));
    });
    setKrs(init);
    setLocked(true);
  }

  function updKr(oi, ki, field, val) {
    setKrs(p => {
      const rows = p[oi].map((r,idx) => idx===ki ? {...r,[field]:val} : r);
      return {...p, [oi]:rows};
    });
  }

  async function getObjFb() {
    setObjBusy(true); setObjFb(null);
    try {
      await sleep(900 + Math.random() * 500);
      const res = getMockObjFb();
      setObjFb(res.issues || []);
    } catch(e) {
      setObjFb([{ type:"warning", text:"Could not reach AI -- check connection." }]);
    }
    setObjBusy(false);
  }

  async function getKrFb(oi) {
    setKrBusy(p => ({...p,[oi]:true})); setKrFb(p => ({...p,[oi]:null}));
    try {
      await sleep(900 + Math.random() * 500);
      const res = getMockKrFb(oi);
      setKrFb(p => ({...p,[oi]:res.issues||[]}));
    } catch(e) {
      setKrFb(p => ({...p,[oi]:[{ type:"warning", text:"Could not reach AI." }]}));
    }
    setKrBusy(p => ({...p,[oi]:false}));
  }

  function finish() {
    const objectives = objs.map((o,oi) => ({
      id:`obj${oi}`, oi, text:o.text, owner:o.owner,
      krs:(krs[oi]||[]).map((kr,ki) => ({ id:`obj${oi}_kr${ki}`, oi, ki, text:kr.text, dept:kr.dept, owner:kr.owner }))
    }));
    onComplete({ objectives, northStar:ns, duration:dur });
  }

  const fbc = t => t==="warning" ? T.warn : T.accent;

  if (!locked) return (
    <div>
      {guidance?.prevCtx ? (
        <div style={{ ...S.inner, border:`1px solid ${T.accent}33`, marginBottom:"14px" }}>
          <div style={{ fontSize:"10px", fontWeight:"800", color:T.accent, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:"5px" }}>Prior Cycle Context</div>
          <pre style={{ fontSize:"11px", color:T.sub, lineHeight:"1.7", whiteSpace:"pre-wrap", fontFamily:"monospace" }}>{guidance.prevCtx}</pre>
        </div>
      ) : (
        <div style={{ ...S.inner, border:`1px solid ${T.warn}33`, marginBottom:"14px" }}>
          <div style={{ fontSize:"10px", fontWeight:"800", color:T.warn, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:"6px" }}>Prior Cycle Context (optional)</div>
          <div style={{ fontSize:"11px", color:T.sub, marginBottom:"8px" }}>AI feedback works best with prior cycle context. Paste a quick summary -- OKR attainment, what shipped, what did not.</div>
          <textarea style={{ ...S.ta, minHeight:"80px", fontFamily:"monospace", fontSize:"11px", lineHeight:"1.7" }} value={fallbackCtx} onChange={e => setFallbackCtx(e.target.value)} placeholder="e.g. Q1 2026: Hit GMV target, missed host supply goal. Checkout rebuild shipped in Sprint 2..." />
        </div>
      )}
      <div style={S.glow}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"4px" }}>
          <div style={S.h3}>Step 1 / Phase A / Leadership</div>
          <div style={{ display:"flex", gap:"5px" }}>
            <Tag col={T.accent}>{numObj} objectives</Tag>
            <Tag col={T.accent}>{numKR} KRs each</Tag>
            <Tag col={T.accent}>{dur}w cycle</Tag>
          </div>
        </div>
        <div style={S.h1}>Strategic Context</div>
        <div style={{ color:T.sub, fontSize:"13px", marginBottom:"18px" }}>Leadership sets North Star, priorities, constraints, and Objectives. Once locked, Department Leads set Key Results.</div>
        <div style={{ marginBottom:"12px" }}>
          <label style={S.lbl}>North Star</label>
          <input style={S.inp} value={ns} onChange={e => setNs(e.target.value)} />
        </div>
        <div style={{ marginBottom:"12px" }}>
          <label style={S.lbl}>Strategic Priorities</label>
          <textarea style={{ ...S.ta, minHeight:"90px" }} value={pri} onChange={e => setPri(e.target.value)} />
        </div>
        <div style={{ marginBottom:"18px" }}>
          <label style={S.lbl}>Off the Table</label>
          <textarea style={{ ...S.ta, minHeight:"54px" }} value={off} onChange={e => setOff(e.target.value)} />
        </div>
        <div style={S.divider} />
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"12px" }}>
          <div style={S.h3}>Objectives ({numObj})</div>
          <Btn v="primary" style={{ fontSize:"11px", padding:"5px 14px", background:T.accentS, color:T.accent, border:`1px solid ${T.accent}55` }} disabled={objBusy || !objs.some(o => o.text)} onClick={getObjFb}>
            {objBusy ? "Reviewing..." : "💡 AI Feedback"}
          </Btn>
        </div>
        {objFb && objFb.map((fb,i) => (
          <div key={i} style={{ padding:"7px 11px", background:fbc(fb.type)+"12", border:`1px solid ${fbc(fb.type)}33`, borderRadius:"7px", fontSize:"12px", color:fbc(fb.type), marginBottom:"6px", display:"flex", gap:"6px" }}>
            <span>{fb.type==="warning"?"!":"i"}</span><span>{fb.text}</span>
          </div>
        ))}
        {objs.map((obj,i) => (
          <div key={i} style={{ marginBottom:"12px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"9px", marginBottom:"6px" }}>
              <span style={{ fontSize:"11px", fontWeight:"800", color:T.accent, background:T.accentS, padding:"4px 7px", borderRadius:"5px", minWidth:"22px", textAlign:"center" }}>{i+1}</span>
              <input style={{ ...S.inp, fontSize:"14px", fontWeight:"600", flex:1 }} value={obj.text} onChange={e => { const u=[...objs]; u[i]={...u[i],text:e.target.value}; setObjs(u); }} placeholder={`Objective ${i+1}`} />
            </div>
            <div style={{ paddingLeft:"31px" }}>
              <label style={S.lbl}>Owner</label>
              <select style={{ ...S.sel, maxWidth:"300px" }} value={obj.owner} onChange={e => { const u=[...objs]; u[i]={...u[i],owner:e.target.value}; setObjs(u); }}>
                <option value="">-- Select owner --</option>
                {ORG.map(m => <option key={m.name} value={m.name}>{m.name} / {m.title}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
      <IB col={T.warn}>Once you lock Objectives, Department Leads will set Key Results.</IB>
      <Btn v="success" disabled={!objs.every(o => o.text.trim())} onClick={lockObjs}>Lock Objectives &amp; Open KR Setting</Btn>
    </div>
  );

  return (
    <div>
      <div style={{ padding:"9px 14px", background:T.accent+"14", border:`1px solid ${T.accent}33`, borderRadius:"7px", marginBottom:"14px", display:"flex", alignItems:"center", gap:"10px" }}>
        <span style={{ fontSize:"10px", fontWeight:"800", color:T.accent, textTransform:"uppercase", letterSpacing:"0.08em" }}>North Star</span>
        <span style={{ fontSize:"13px", color:T.tx, fontWeight:"500" }}>{ns}</span>
      </div>
      <div style={S.glow}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"4px" }}>
          <div style={S.h3}>Step 1 / Phase B / Department Leads</div>
          <Tag col={T.ok}>Objectives Locked</Tag>
        </div>
        <div style={S.h1}>Key Results</div>
        <div style={{ color:T.sub, fontSize:"13px" }}>Department Leads set Key Results for relevant Objectives. Each KR needs a specific number or clear deliverable.</div>
      </div>
      {objs.map((objO,oi) => (
        <div key={oi} style={S.card}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"14px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"9px" }}>
              <span style={{ fontSize:"11px", fontWeight:"800", color:T.accent, background:T.accentS, padding:"4px 8px", borderRadius:"5px" }}>{oi+1}</span>
              <span style={{ fontSize:"15px", fontWeight:"700", color:T.tx }}>{objO.text}</span>
            </div>
            <Btn v="primary" style={{ fontSize:"10px", padding:"4px 12px", background:T.accentS, color:T.accent, border:`1px solid ${T.accent}55` }} disabled={krBusy[oi] || !(krs[oi]||[]).some(k => k.text)} onClick={() => getKrFb(oi)}>
              {krBusy[oi] ? "Reviewing..." : "💡 AI Feedback"}
            </Btn>
          </div>
          {krFb[oi] && krFb[oi].map((fb,i) => (
            <div key={i} style={{ padding:"6px 11px", background:fbc(fb.type)+"12", border:`1px solid ${fbc(fb.type)}33`, borderRadius:"7px", fontSize:"12px", color:fbc(fb.type), marginBottom:"6px", display:"flex", gap:"5px" }}>
              <span>{fb.type==="warning"?"!":"i"}</span><span>{fb.text}</span>
            </div>
          ))}
          {(krs[oi]||[]).map((kr,ki) => (
            <div key={ki} style={{ display:"grid", gridTemplateColumns:"auto 1fr 170px 170px", gap:"8px", alignItems:"center", marginBottom:"7px" }}>
              <span style={{ fontSize:"9px", fontWeight:"800", color:T.ok, background:T.okS, padding:"3px 6px", borderRadius:"4px", minWidth:"28px", textAlign:"center" }}>KR{ki+1}</span>
              <input style={S.inp} value={kr.text} onChange={e => updKr(oi,ki,"text",e.target.value)} placeholder="Measurable target with a specific number..." />
              <select style={S.sel} value={kr.dept} onChange={e => updKr(oi,ki,"dept",e.target.value)}>
                {DEPTS.map(d => <option key={d}>{d}</option>)}
              </select>
              <select style={S.sel} value={kr.owner} onChange={e => updKr(oi,ki,"owner",e.target.value)}>
                <option value="">-- Owner --</option>
                {ORG.filter(m => m.dept!=="Leadership").map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
              </select>
            </div>
          ))}
        </div>
      ))}
      <Btn v="success" disabled={!objs.every((_,oi) => (krs[oi]||[]).some(k => k.text.trim()))} onClick={finish}>Lock OKRs &amp; Open Team Planning</Btn>
    </div>
  );
}

// --- STEP 2 ----------------------------------------------------------------

function Step2({ objectives, duration, onComplete }) {
  const dur = parseInt(duration) || 12;
  const [activeDept, setActiveDept] = useState(DEPTS[0]);
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [caps, setCaps] = useState(Object.fromEntries(DEPTS.map(d => [d, { flexPct:0, bigRockPct:60 }])));
  const [ev, setEv] = useState(Object.fromEntries(DEPTS.map(d => [d, { done:false, loading:false, submitted:false, aboveIds:[], belowIds:[], summary:"", flags:[] }])));
  const allKrs = objectives.flatMap(o => o.krs);
  const bw  = d => DEPT_HC[d] * dur;
  const tw  = d => { const b=bw(d); return b + Math.round(b * caps[d].flexPct / 100); };
  const brw = d => Math.round(tw(d) * caps[d].bigRockPct / 100);
  const dp  = d => projects.filter(p => p.department === d);

  function updCap(d, f, v) { setCaps(p => ({...p, [d]:{...p[d],[f]:v}})); }

  async function evaluate(dept) {
    setEv(p => ({...p, [dept]:{...p[dept], loading:true}}));
    const ps = dp(dept), avail = brw(dept);
    try {
      await sleep(1200 + Math.random() * 600);
      const res = getMockEval(dept, ps, avail);
      const withAI = ps.map((p,i) => ({...p, _score:res.ranked[i]?.compositeScore||5, _rat:res.ranked[i]?.rationale||"", _dep:res.ranked[i]?.dependencyRisk||"None", _rec:res.ranked[i]?.recommended??false}));
      withAI.sort((a,b) => b._score - a._score);
      let used=0; const above=[], below=[];
      withAI.forEach(p => {
        if (p._rec && used+p.effort <= avail) { above.push(p.id); used+=p.effort; }
        else { below.push(p.id); }
      });
      setProjects(prev => prev.map(p => { const a=withAI.find(x=>x.id===p.id); return a ? {...p,_score:a._score,_rat:a._rat,_dep:a._dep} : p; }));
      setEv(prev => ({...prev, [dept]:{ done:true, loading:false, submitted:false, aboveIds:above, belowIds:below, summary:res.summary||"", flags:res.flags||[] }}));
    } catch(e) {
      const ids = dp(dept).map(p => p.id);
      setEv(prev => ({...prev, [dept]:{ done:true, loading:false, submitted:false, aboveIds:ids, belowIds:[], summary:"", flags:["AI evaluation failed -- all projects placed above line as fallback. Review manually."] }}));
    }
  }

  function moveDept(dept, pid, dir) {
    setEv(prev => {
      const d = prev[dept];
      const aw  = d.aboveIds.filter(id => id!==pid);
      const bw2 = d.belowIds.filter(id => id!==pid);
      return {...prev, [dept]:{ ...d, aboveIds:dir==="up"?[...aw,pid]:aw, belowIds:dir==="down"?[...bw2,pid]:bw2 }};
    });
  }

  function submitDept(dept) { setEv(prev => ({...prev, [dept]:{...prev[dept],submitted:true}})); }
  function addProj(dept, proj) { setProjects(p => [...p, {...proj, id:nid(), department:dept}]); }
  function removeProj(id) { setProjects(p => p.filter(x => x.id!==id)); }
  const allSubmitted = DEPTS.every(d => ev[d].submitted);

  function handleSubmit() {
    const aboveIds = new Set(DEPTS.flatMap(d => ev[d].aboveIds));
    onComplete({ projects, aboveIds, caps, brw });
  }

  return (
    <div>
      <div style={S.glow}>
        <div style={S.h3}>Step 2 / Department Plans</div>
        <div style={S.h1}>Team Plans</div>
        <div style={{ color:T.sub, fontSize:"13px" }}>Each Department Lead sets capacity, submits Big Rock projects, and evaluates their plan. All 4 departments must submit before Integration unlocks.</div>
      </div>
      <div style={{ display:"flex", gap:"4px", marginBottom:"18px" }}>
        {DEPTS.map(d => {
          const active = activeDept===d, sub = ev[d].submitted, done = ev[d].done;
          return (
            <button key={d} onClick={() => setActiveDept(d)} style={{ ...bBase, padding:"8px 20px", background:active?T.accent:T.high, color:active?"#fff":T.sub, border:`1px solid ${active?T.accent:T.border}` }}>
              {d}
              {sub ? <span style={{ fontSize:"10px", color:active?"#ffffffcc":T.ok }}> v</span> : done ? <span style={{ fontSize:"10px", color:active?"#ffffffcc":T.warn }}> *</span> : null}
            </button>
          );
        })}
      </div>
      <DeptTab
        key={activeDept} dept={activeDept} objectives={objectives} allKrs={allKrs}
        cap={caps[activeDept]} ev={ev[activeDept]} dur={dur}
        projects={dp(activeDept)} bw={bw(activeDept)} tw={tw(activeDept)} brw={brw(activeDept)}
        onCapChange={(f,v) => updCap(activeDept,f,v)}
        onEvaluate={() => evaluate(activeDept)}
        onMove={(id,dir) => moveDept(activeDept,id,dir)}
        onSubmit={() => submitDept(activeDept)}
        onAdd={p => addProj(activeDept,p)}
        onRemove={removeProj}
      />
      <div style={{ marginTop:"18px", paddingTop:"14px", borderTop:`1px solid ${T.border}` }}>
        <div style={{ display:"flex", gap:"8px", marginBottom:"10px", flexWrap:"wrap" }}>
          {DEPTS.map(d => (
            <div key={d} style={{ fontSize:"11px", padding:"4px 10px", background:ev[d].submitted?T.okS:ev[d].done?T.warnS:T.high, border:`1px solid ${ev[d].submitted?T.ok+"44":ev[d].done?T.warn+"44":T.border}`, borderRadius:"6px", color:ev[d].submitted?T.ok:ev[d].done?T.warn:T.mu }}>
              {d}: {ev[d].submitted ? "Submitted" : ev[d].done ? "Evaluated" : "Pending"}
            </div>
          ))}
        </div>
        {!allSubmitted && <IB col={T.warn}>All 4 departments must submit before Integration unlocks.</IB>}
        <Btn v="success" disabled={!allSubmitted} onClick={handleSubmit}>Submit All Plans to Integration</Btn>
      </div>
    </div>
  );
}

function EditableProjectRow({ p, i, total, objectives, allKrs, onUpdate, onRemove }) {
  const [editing, setEditing] = useState(false);
  const obj = objectives.find(o => o.oi===p.objIdx);
  const kr  = allKrs.find(k => k.oi===p.objIdx && k.ki===p.krIdx);
  const avKrs = allKrs.filter(k => k.oi===p.objIdx);
  const impactCol = p.impact==="High"?T.ok:p.impact==="Medium"?T.warn:T.mu;

  if (editing) {
    return (
      <div style={{ border:`1px solid ${T.accent}44`, borderTop:i===0?"none":"none", background:T.high+"cc", padding:"10px 11px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", marginBottom:"8px" }}>
          <div>
            <label style={S.lbl}>Name</label>
            <input style={S.inp} value={p.name} onChange={e => onUpdate("name",e.target.value)} />
          </div>
          <div>
            <label style={S.lbl}>Owner</label>
            <select style={S.sel} value={p.owner} onChange={e => onUpdate("owner",e.target.value)}>
              {ORG.filter(m => m.dept===p.department).map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginBottom:"8px" }}>
          <label style={S.lbl}>Description</label>
          <textarea style={{ ...S.ta, minHeight:"46px" }} value={p.description} onChange={e => onUpdate("description",e.target.value)} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", marginBottom:"8px" }}>
          <div>
            <label style={S.lbl}>Objective</label>
            <select style={S.sel} value={p.objIdx} onChange={e => onUpdate("objIdx",e.target.value)}>
              {objectives.map(o => <option key={o.oi} value={o.oi}>{o.text.slice(0,50)}</option>)}
            </select>
          </div>
          <div>
            <label style={S.lbl}>Key Result</label>
            <select style={S.sel} value={p.krIdx} onChange={e => onUpdate("krIdx",e.target.value)}>
              {avKrs.map(k => <option key={k.ki} value={k.ki}>{k.text.slice(0,50)}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:"8px", marginBottom:"8px" }}>
          <div>
            <label style={S.lbl}>Impact</label>
            <select style={S.sel} value={p.impact} onChange={e => onUpdate("impact",e.target.value)}>
              <option>High</option><option>Medium</option><option>Low</option>
            </select>
          </div>
          <div>
            <label style={S.lbl}>Team Size</label>
            <input style={S.inp} type="number" min="1" max="20" value={p.teamSize||1} onChange={e => { const ts=parseInt(e.target.value)||1; onUpdate("teamSize",ts); onUpdate("effort",ts*(p.weeks||1)); }} />
          </div>
          <div>
            <label style={S.lbl}>Weeks</label>
            <input style={S.inp} type="number" min="1" max="52" value={p.weeks||1} onChange={e => { const w=parseInt(e.target.value)||1; onUpdate("weeks",w); onUpdate("effort",(p.teamSize||1)*w); }} />
          </div>
          <div>
            <label style={S.lbl}>Sprint</label>
            <select style={S.sel} value={p.sprint} onChange={e => onUpdate("sprint",e.target.value)}>
              <option>Sprint 1</option><option>Sprint 2</option><option>Sprint 3</option><option>Flexible</option>
            </select>
          </div>
          <div>
            <label style={S.lbl}>Rationale</label>
            <input style={S.inp} value={p.impactRationale} onChange={e => onUpdate("impactRationale",e.target.value)} />
          </div>
        </div>
        <div style={{ display:"flex", gap:"8px" }}>
          <Btn v="success" style={{ fontSize:"11px", padding:"5px 12px" }} onClick={() => setEditing(false)}>Done</Btn>
          <Btn v="danger" style={{ fontSize:"11px", padding:"5px 12px" }} onClick={onRemove}>Remove</Btn>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 70px 80px 55px 55px 55px", gap:"8px", padding:"9px 11px", alignItems:"center", borderBottom:i<total-1?`1px solid ${T.border}`:"none", background:i%2===0?T.surf:"#F4F5F7", cursor:"pointer" }}
      onClick={() => setEditing(true)}>
      <div>
        <div style={{ fontWeight:"600", fontSize:"13px", color:T.tx }}>{p.name}</div>
        <div style={{ fontSize:"10px", color:T.sub, marginTop:"1px" }}>{p.description.slice(0,55)}...</div>
      </div>
      <div style={{ fontSize:"11px", color:T.tx }}>{obj ? obj.text.slice(0,28)+"..." : "--"}</div>
      <div style={{ fontSize:"11px", color:T.sub }}>{kr ? kr.text.slice(0,28)+"..." : "--"}</div>
      <div style={{ fontSize:"12px", color:T.tx, fontWeight:"600" }}>{p.owner ? p.owner.split(" ")[0] : "--"}</div>
      <Tag col={impactCol}>{p.impact}</Tag>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color:T.tx }}>{p.teamSize||1}</div>
        <div style={{ fontSize:"9px", color:T.mu }}>people</div>
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color:T.tx }}>{p.weeks||1}</div>
        <div style={{ fontSize:"9px", color:T.mu }}>weeks</div>
      </div>
      <div style={{ fontSize:"10px", color:T.mu, textAlign:"right" }}>Edit</div>
    </div>
  );
}

function DeptTab({ dept, objectives, allKrs, cap, ev, dur, projects, bw, tw, brw, onCapChange, onEvaluate, onMove, onSubmit, onAdd, onRemove }) {
  const [showAdd, setShowAdd] = useState(false);
  const [evalSnapshot, setEvalSnapshot] = useState(null);
  const flexAbs = Math.round(bw * Math.abs(cap.flexPct) / 100);
  const projectsHash = projects.map(p => p.id + p.effort + p.impact).join("|");
  const planDirty = ev.done && !ev.submitted && evalSnapshot !== null && evalSnapshot !== projectsHash;
  const above = ev.aboveIds.map(id => projects.find(p => p.id===id)).filter(Boolean);
  const below = ev.belowIds.map(id => projects.find(p => p.id===id)).filter(Boolean);
  const aboveEff = above.reduce((s,p) => s+p.effort, 0);

  return (
    <div>
      <div style={S.card}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"14px" }}>
          <div style={S.h2}>{dept} / Capacity</div>
          <div style={{ fontSize:"12px", color:T.sub }}>Lead: <strong style={{ color:T.tx }}>{DEPT_LEADS[dept]}</strong></div>
        </div>
        <div style={S.g2}>
          <div>
            <label style={S.lbl}>Baseline ({DEPT_HC[dept]} people x {dur}w)</label>
            <div style={{ padding:"9px 12px", background:T.high, borderRadius:"7px", border:`1px solid ${T.border}`, fontSize:"18px", fontWeight:"800", color:T.tx }}>
              {bw}<span style={{ fontSize:"12px", color:T.mu, fontWeight:"400" }}> person-weeks</span>
            </div>
          </div>
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"5px" }}>
              <label style={{ ...S.lbl, margin:0 }}>Capacity Flex</label>
              <span style={{ fontSize:"14px", fontWeight:"800", color:cap.flexPct>0?T.ok:cap.flexPct<0?T.err:T.sub }}>{cap.flexPct>0?"+":""}{cap.flexPct}%</span>
            </div>
            <input type="range" min="-50" max="50" step="5" value={cap.flexPct} onChange={e => onCapChange("flexPct", parseInt(e.target.value))} style={{ width:"100%", accentColor:T.accent, cursor:"pointer" }} />
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:"10px", color:T.dim, marginTop:"3px" }}>
              <span>-50%</span><span>+50%</span>
            </div>
            {cap.flexPct!==0 && <div style={{ fontSize:"11px", color:cap.flexPct>0?T.ok:T.err, marginTop:"3px" }}>{cap.flexPct>0?"+":"-"}{flexAbs}pw / Total: {tw}w</div>}
          </div>
        </div>
        <div style={{ marginTop:"14px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"5px" }}>
            <label style={{ ...S.lbl, margin:0 }}>% of Capacity for Big Rocks</label>
            <span style={{ fontSize:"14px", fontWeight:"800", color:T.accent }}>{cap.bigRockPct}%</span>
          </div>
          <input type="range" min="0" max="100" step="5" value={cap.bigRockPct} onChange={e => onCapChange("bigRockPct", parseInt(e.target.value))} style={{ width:"100%", accentColor:T.accent, cursor:"pointer" }} />
          <div style={{ display:"flex", gap:"8px", marginTop:"10px" }}>
            {[[brw,"Big Rock pool",T.accent],[tw-brw,"BAU + Fire Drills",T.warn],[tw,"Total (adj.)",T.sub]].map(([n,lbl,col]) => (
              <div key={lbl} style={{ flex:1, textAlign:"center", padding:"9px", background:T.high, border:`1px solid ${col}33`, borderRadius:"7px" }}>
                <div style={{ fontSize:"17px", fontWeight:"800", color:col }}>{n}</div>
                <div style={{ fontSize:"10px", color:T.mu, marginTop:"2px" }}>{lbl}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:"10px", padding:"6px 10px", background:T.accentS, borderRadius:"6px", fontSize:"11px", color:T.mu, display:"flex", alignItems:"center", gap:"5px" }}>
            <span style={{ fontWeight:"700", color:T.accent }}>Team Effort</span>
            <span>= combined person-weeks across all contributors. A 3-person project over 4 weeks = 12 person-weeks. Enter Team Size and Weeks separately -- capacity math uses the product.</span>
          </div>
        </div>
      </div>

      <div style={S.card}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
          <div style={S.h2}>Big Rock Projects / {dept}</div>
          <div style={{ display:"flex", gap:"8px" }}>
            <Btn v="ghost" style={{ fontSize:"11px", padding:"5px 12px" }} onClick={() => alert("Download Template\n\nIn production: exports a Google Sheet pre-populated with OKRs, KRs, and org chart as dropdowns.")}>Download Template</Btn>
            <Btn v="ghost" style={{ fontSize:"11px", padding:"5px 12px" }} onClick={() => alert("Upload CSV\n\nIn production: parses CSV and populates project rows automatically.")}>Upload CSV</Btn>
            <Btn v="ghost" style={{ fontSize:"11px", padding:"5px 12px" }} onClick={() => setShowAdd(!showAdd)}>{showAdd ? "Cancel" : "+ Add"}</Btn>
          </div>
        </div>
        {showAdd && <AddForm dept={dept} objectives={objectives} allKrs={allKrs} onAdd={p => { onAdd(p); setShowAdd(false); }} />}
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 70px 80px 55px 55px 55px", gap:"8px", padding:"7px 11px", background:T.high, borderRadius:"7px 7px 0 0" }}>
          {["Project","Objective","Key Result","Owner","Impact","Size","Wks",""].map((h,i) => (
            <div key={i} style={{ fontSize:"10px", fontWeight:"700", color:T.mu, textTransform:"uppercase", letterSpacing:"0.07em" }}>{h}</div>
          ))}
        </div>
        {projects.length===0 && (
          <div style={{ padding:"22px", textAlign:"center", fontSize:"13px", color:T.mu, border:`1px solid ${T.border}`, borderRadius:"0 0 7px 7px" }}>No projects yet.</div>
        )}
        {projects.map((p,i) => {
          const obj = objectives.find(o => o.oi===p.objIdx);
          const kr  = allKrs.find(k => k.oi===p.objIdx && k.ki===p.krIdx);
          return (
            <EditableProjectRow
              key={p.id} p={p} i={i} total={projects.length}
              objectives={objectives} allKrs={allKrs}
              onUpdate={(field,val) => {
                const updated = field==="objIdx"
                  ? {...p, objIdx:parseInt(val), krIdx:0}
                  : field==="effort" ? {...p, effort:parseFloat(val)||0}
                  : {...p, [field]:field==="krIdx"?parseInt(val):val};
                setProjects(prev => prev.map(x => x.id===p.id ? updated : x));
              }}
              onRemove={() => onRemove(p.id)}
            />
          );
        })}
      </div>

      {!ev.done && projects.length>0 && (
        <Btn v="primary" style={{ fontSize:"13px", padding:"10px 20px" }} disabled={ev.loading} onClick={() => { setEvalSnapshot(projectsHash); onEvaluate(); }}>
          {ev.loading ? "Evaluating..." : "💡 Evaluate Plans with AI"}
        </Btn>
      )}

      {ev.done && (
        <div style={S.card}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
            <div style={S.h2}>Recommended Plan / {dept}</div>
            <div style={{ display:"flex", gap:"10px", alignItems:"center", fontSize:"12px" }}>
              <span style={{ color:T.sub }}>{brw}w available</span>
              <span style={{ fontWeight:"700", color:aboveEff>brw?T.err:T.ok }}>{Math.round(aboveEff/brw*100)}% of capacity committed</span>
            </div>
          </div>
          {ev.summary && <IB col={T.accent}>{ev.summary}</IB>}
          {ev.flags.map((f,i) => <IB key={i} col={T.warn}>! {f}</IB>)}
          <div style={{ padding:"5px 11px", background:T.ok+"18", border:`1px solid ${T.ok}33`, borderRadius:"6px 6px 0 0" }}>
            <span style={{ fontSize:"9px", fontWeight:"800", color:T.ok, textTransform:"uppercase", letterSpacing:"0.07em" }}>IN PLAN -- {above.length} projects / {aboveEff}pw ({Math.round(aboveEff/Math.max(brw,1)*100)}% of capacity)</span>
          </div>
          {above.length===0 && <div style={{ padding:"11px", textAlign:"center", fontSize:"12px", color:T.mu }}>No projects above line.</div>}
          {above.map(p => <EvalRow key={p.id} p={p} zone="above" objectives={objectives} allKrs={allKrs} onMove={dir => onMove(p.id,dir)} />)}
          <div style={{ padding:"5px 11px", background:T.err+"12", borderTop:`2px dashed ${T.border}`, border:`1px solid ${T.err}22` }}>
            <span style={{ fontSize:"9px", fontWeight:"800", color:T.err, textTransform:"uppercase", letterSpacing:"0.07em" }}>BACKLOG -- {below.length} projects</span>
          </div>
          {below.length===0 && <div style={{ padding:"11px", textAlign:"center", fontSize:"12px", color:T.mu, borderRadius:"0 0 7px 7px" }}>No projects in backlog.</div>}
          {below.map(p => <EvalRow key={p.id} p={p} zone="below" objectives={objectives} allKrs={allKrs} onMove={dir => onMove(p.id,dir)} />)}
          <div style={{ marginTop:"14px", paddingTop:"14px", borderTop:`1px solid ${T.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            {ev.submitted ? <Tag col={T.ok}>Plan Submitted</Tag> : <Btn v="success" onClick={onSubmit}>Submit Plan</Btn>}
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              {planDirty && (
                <span style={{ fontSize:"11px", color:T.warn, background:T.warnS, padding:"4px 9px", borderRadius:"5px", border:`1px solid ${T.warn}33` }}>
                  Plan changed -- re-evaluate?
                </span>
              )}
              <Btn v="ghost" style={{ fontSize:"11px", background:planDirty?T.warnS:"transparent", borderColor:planDirty?T.warn:T.border, color:planDirty?T.warn:T.mu }} onClick={() => { setEvalSnapshot(projectsHash); onEvaluate(); }}>{ev.loading ? "Re-evaluating..." : "💡 Re-evaluate"}</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EvalRow({ p, zone, objectives, allKrs, onMove }) {
  const [open, setOpen] = useState(false);
  const obj = objectives.find(o => o.oi===p.objIdx);
  const kr  = allKrs.find(k => k.oi===p.objIdx && k.ki===p.krIdx);
  const dc  = r => r==="High"?T.err:r==="Medium"?T.warn:r==="Low"?T.accent:T.mu;
  return (
    <div style={{ border:`1px solid ${T.border}`, borderTop:"none", background:zone==="below"?"#F4F5F7":T.surf }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:"10px", padding:"10px 12px", alignItems:"center" }}>
        <div style={{ display:"flex", alignItems:"flex-start", gap:"8px", minWidth:0 }}>
          <button onClick={() => setOpen(!open)} style={{ background:"none", border:"none", color:T.mu, cursor:"pointer", fontSize:"11px", padding:"2px 1px", marginTop:"1px", flexShrink:0 }}>{open?"v":">"}</button>
          <div style={{ minWidth:0 }}>
            <div style={{ fontWeight:"600", fontSize:"13px", color:zone==="below"?T.sub:T.tx, display:"flex", alignItems:"center", gap:"7px", flexWrap:"wrap" }}>
              {p.name}
              <Tag col={p.impact==="High"?T.ok:p.impact==="Medium"?T.warn:T.mu}>{p.impact}</Tag>
              <span style={{ fontSize:"11px", color:T.sub, fontWeight:"400" }}>{p.teamSize||1}x{p.weeks||1}w</span>
            </div>
            <div style={{ fontSize:"11px", color:T.mu, marginTop:"2px" }}>
              {obj ? obj.text.slice(0,35)+"..." : "--"} / {kr ? kr.text.slice(0,30)+"..." : "--"}
              {" / "}<strong style={{ color:T.sub }}>{p.owner}</strong>
              {p._rat && <span style={{ marginLeft:"8px" }}>/ {p._rat}</span>}
              {p._dep && p._dep!=="None" && <span style={{ marginLeft:"6px", color:dc(p._dep) }}> dep:{p._dep}</span>}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:"4px", flexShrink:0 }}>
          <button onClick={() => onMove("up")} style={{ ...bBase, padding:"4px 8px", fontSize:"10px", background:zone==="above"?T.ok+"22":T.high, color:zone==="above"?T.ok:T.sub, border:`1px solid ${zone==="above"?T.ok+"55":T.border}` }}>In</button>
          <button onClick={() => onMove("down")} style={{ ...bBase, padding:"4px 8px", fontSize:"10px", background:zone==="below"?T.err+"22":T.high, color:zone==="below"?T.err:T.sub, border:`1px solid ${zone==="below"?T.err+"55":T.border}` }}>Out</button>
        </div>
      </div>
      {open && (
        <div style={{ padding:"10px 12px 13px 32px", borderTop:`1px solid ${T.border}`, background:T.high }}>
          <div style={{ fontSize:"12px", color:T.sub, lineHeight:"1.6", marginBottom:"8px" }}>{p.description}</div>
          <div style={S.g3}>
            <div><div style={S.h3}>Sprint</div><div style={{ fontSize:"12px", color:T.tx }}>{p.sprint}</div></div>
            <div><div style={S.h3}>Rationale</div><div style={{ fontSize:"12px", color:T.tx }}>{p.impactRationale}</div></div>
            <div><div style={S.h3}>Dependencies</div><div style={{ fontSize:"12px", color:T.tx }}>{[p.dep1,p.dep2,p.dep3].filter(Boolean).join(", ")||"None"}</div></div>
          </div>
        </div>
      )}
    </div>
  );
}

function AddForm({ dept, objectives, allKrs, onAdd }) {
  const blank = { name:"", description:"", owner:"", objIdx:null, krIdx:null, impact:"High", impactRationale:"", teamSize:"2", weeks:"4", sprint:"Sprint 1", dep1:"", dep2:"", dep3:"" };
  const [f, setF] = useState(blank);
  const avKrs = f.objIdx!==null ? allKrs.filter(k => k.oi===f.objIdx) : [];
  function submit() {
    if (!f.name || f.objIdx===null) return;
    onAdd({ ...f, objIdx:parseInt(f.objIdx), krIdx:f.krIdx!==null?parseInt(f.krIdx):0, teamSize:parseInt(f.teamSize)||1, weeks:parseInt(f.weeks)||1, effort:(parseInt(f.teamSize)||1)*(parseInt(f.weeks)||1) });
    setF(blank);
  }
  return (
    <div style={{ ...S.inner, marginBottom:"14px" }}>
      <div style={S.g2}>
        <div><label style={S.lbl}>Project Name</label><input style={S.inp} value={f.name} onChange={e => setF({...f,name:e.target.value})} placeholder="Short name" /></div>
        <div>
          <label style={S.lbl}>Owner</label>
          <select style={S.sel} value={f.owner} onChange={e => setF({...f,owner:e.target.value})}>
            <option value="">Select owner</option>
            {ORG.filter(m => m.dept===dept).map(m => <option key={m.name} value={m.name}>{m.name} / {m.title}</option>)}
          </select>
        </div>
      </div>
      <div style={{ marginTop:"9px" }}><label style={S.lbl}>Description</label><textarea style={{ ...S.ta, minHeight:"50px" }} value={f.description} onChange={e => setF({...f,description:e.target.value})} /></div>
      <div style={{ ...S.g2, marginTop:"9px" }}>
        <div>
          <label style={S.lbl}>Objective</label>
          <select style={S.sel} value={f.objIdx??""} onChange={e => setF({...f,objIdx:e.target.value===""?null:parseInt(e.target.value),krIdx:null})}>
            <option value="">Select</option>
            {objectives.map(o => <option key={o.oi} value={o.oi}>{o.text}</option>)}
          </select>
        </div>
        <div>
          <label style={S.lbl}>Key Result</label>
          <select style={S.sel} value={f.krIdx??""} onChange={e => setF({...f,krIdx:e.target.value===""?null:parseInt(e.target.value)})} disabled={f.objIdx===null}>
            <option value="">Select</option>
            {avKrs.map(kr => <option key={kr.ki} value={kr.ki}>{kr.text.slice(0,52)}</option>)}
          </select>
        </div>
      </div>
      <div style={{ ...S.g3, marginTop:"9px" }}>
        <div>
          <label style={S.lbl}>Impact</label>
          <select style={S.sel} value={f.impact} onChange={e => setF({...f,impact:e.target.value})}><option>High</option><option>Medium</option><option>Low</option></select>
        </div>
        <div>
          <label style={S.lbl}>Team Size (people)</label>
          <input style={S.inp} type="number" min="1" max="20" value={f.teamSize} onChange={e => setF({...f,teamSize:e.target.value})} placeholder="# people" />
        </div>
        <div>
          <label style={S.lbl}>Duration (weeks)</label>
          <input style={S.inp} type="number" min="1" max="52" value={f.weeks} onChange={e => setF({...f,weeks:e.target.value})} placeholder="# weeks" />
        </div>
        <div>
          <label style={S.lbl}>Sprint</label>
          <select style={S.sel} value={f.sprint} onChange={e => setF({...f,sprint:e.target.value})}><option>Sprint 1</option><option>Sprint 2</option><option>Sprint 3</option><option>Flexible</option></select>
        </div>
      </div>
      <div style={{ marginTop:"9px" }}><label style={S.lbl}>Rationale</label><input style={S.inp} value={f.impactRationale} onChange={e => setF({...f,impactRationale:e.target.value})} placeholder="Why this impact rating?" /></div>
      <div style={{ ...S.g3, marginTop:"9px" }}>
        {["dep1","dep2","dep3"].map((d,i) => (
          <div key={d}>
            <label style={S.lbl}>Dependency {i+1}</label>
            <select style={S.sel} value={f[d]} onChange={e => setF({...f,[d]:e.target.value})}>
              <option value="">None</option>
              {ORG.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
            </select>
          </div>
        ))}
      </div>
      <div style={{ marginTop:"10px" }}><Btn disabled={!f.name||f.objIdx===null} onClick={submit}>+ Add Project</Btn></div>
    </div>
  );
}

// --- STEP 3 ----------------------------------------------------------------

function Step3({ objectives, projects, aboveIdsInit, caps, brwFn, onComplete }) {
  const [aboveIds, setAboveIds] = useState([...aboveIdsInit]);
  const [belowIds, setBelowIds] = useState(projects.filter(p => ![...aboveIdsInit].includes(p.id)).map(p => p.id));
  const [filterDept, setFilterDept] = useState("All");
  const [activeTab, setActiveTab] = useState("summary");
  const [expandObj, setExpandObj] = useState({});
  const [expandProj, setExpandProj] = useState({});
  const [expandDept, setExpandDept] = useState({});
  const [sortCol, setSortCol] = useState("name");
  const [sortDir, setSortDir] = useState("asc");
  const [done, setDone] = useState(false);
  const allKrs = objectives.flatMap(o => o.krs);
  const above = aboveIds.map(id => projects.find(p => p.id===id)).filter(Boolean);
  const below = belowIds.map(id => projects.find(p => p.id===id)).filter(Boolean);
  const totalAvail = DEPTS.reduce((s,d) => s + brwFn(d), 0);
  const totalAboveEff = above.reduce((s,p) => s + p.effort, 0);

  function move(pid, dir) {
    setAboveIds(prev => { const w=prev.filter(id=>id!==pid); return dir==="up"?[...w,pid]:w; });
    setBelowIds(prev => { const w=prev.filter(id=>id!==pid); return dir==="down"?[...w,pid]:w; });
  }

  function filt(list) { return filterDept==="All" ? list : list.filter(p => p.department===filterDept); }

  function srt(arr) {
    return [...arr].sort((a,b) => {
      let av, bv;
      const oa = objectives.find(o => o.oi===a.objIdx);
      const ob = objectives.find(o => o.oi===b.objIdx);
      if      (sortCol==="name")   { av=a.name; bv=b.name; }
      else if (sortCol==="dept")   { av=a.department; bv=b.department; }
      else if (sortCol==="obj")    { av=oa?.text||""; bv=ob?.text||""; }
      else if (sortCol==="owner")  { av=a.owner||""; bv=b.owner||""; }
      else if (sortCol==="impact") { const o=["High","Medium","Low"]; av=o.indexOf(a.impact); bv=o.indexOf(b.impact); }
      else if (sortCol==="effort") { av=a.effort; bv=b.effort; }
      else { av=String(a[sortCol]||""); bv=String(b[sortCol]||""); }
      if (typeof av==="number") return sortDir==="asc" ? av-bv : bv-av;
      return sortDir==="asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
  }

  function SortHdr({ col, label }) {
    const active = sortCol===col;
    return (
      <div onClick={() => { if(sortCol===col) setSortDir(d => d==="asc"?"desc":"asc"); else { setSortCol(col); setSortDir("asc"); } }}
        style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:"3px", userSelect:"none" }}>
        <span style={{ fontSize:"10px", fontWeight:"700", color:active?T.tx:T.mu, textTransform:"uppercase", letterSpacing:"0.07em" }}>{label}</span>
        <span style={{ fontSize:"10px", color:active?T.accent:T.dim }}>{active?(sortDir==="asc"?"^":"v"):"~"}</span>
      </div>
    );
  }

  function DepTable() {
    const depMap = {};
    above.forEach(p => {
      [p.dep1,p.dep2,p.dep3].filter(Boolean).forEach(person => {
        if (!depMap[person]) depMap[person] = { projects:[], depts:new Set() };
        depMap[person].projects.push(p);
        depMap[person].depts.add(p.department);
      });
    });
    const sorted = Object.entries(depMap).sort((a,b) => b[1].projects.length - a[1].projects.length);
    if (sorted.length===0) return <div style={{ padding:"18px", textAlign:"center", fontSize:"13px", color:T.mu }}>No cross-project dependencies detected.</div>;
    const riskLevel = count => count>=4?"High":count>=2?"Medium":"Low";
    const riskCol   = r => r==="High"?T.err:r==="Medium"?T.warn:T.mu;
    return (
      <div>
        <IB col={T.warn}>People below are depended upon by multiple in-plan projects. Concentration = execution risk -- flag these before Sprint 1.</IB>
        <div style={{ borderRadius:"8px", overflow:"hidden", border:`1px solid ${T.border}` }}>
          <div style={{ display:"grid", gridTemplateColumns:"160px 60px 60px 1fr" }}>
            {["Person","Projects","Depts","Projects Blocked On Them"].map((h,i) => (
              <div key={i} style={{ padding:"7px 12px", background:T.high, fontSize:"10px", fontWeight:"700", color:T.mu, textTransform:"uppercase", letterSpacing:"0.07em", borderBottom:`1px solid ${T.border}` }}>{h}</div>
            ))}
            {sorted.map(([person,{projects:ps,depts}],rowIdx) => {
              const risk = riskLevel(ps.length);
              const col  = riskCol(risk);
              const bg   = rowIdx%2===0 ? T.surf : T.bg+"88";
              return [
                <div key={person+"a"} style={{ padding:"10px 12px", background:bg, borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", gap:"8px" }}>
                  <span style={{ fontSize:"13px", fontWeight:"600", color:T.tx }}>{person}</span>
                  <Tag col={col}>{risk}</Tag>
                </div>,
                <div key={person+"b"} style={{ padding:"10px 12px", background:bg, borderBottom:`1px solid ${T.border}`, fontSize:"14px", fontWeight:"700", color:col, textAlign:"center" }}>{ps.length}</div>,
                <div key={person+"c"} style={{ padding:"10px 12px", background:bg, borderBottom:`1px solid ${T.border}`, fontSize:"14px", fontWeight:"700", color:T.sub, textAlign:"center" }}>{depts.size}</div>,
                <div key={person+"d"} style={{ padding:"10px 12px", background:bg, borderBottom:`1px solid ${T.border}`, display:"flex", flexWrap:"wrap", gap:"4px" }}>
                  {ps.map(p => <span key={p.id} style={{ fontSize:"11px", padding:"2px 7px", background:T.high, border:`1px solid ${T.border}`, borderRadius:"4px", color:T.sub }}>{p.name}</span>)}
                </div>,
              ];
            })}
          </div>
        </div>
      </div>
    );
  }

  function OKRCov() {
    return (
      <div>
        {objectives.map(obj => {
          const objPs  = above.filter(p => p.objIdx===obj.oi);
          const objPct = above.length>0 ? Math.round(objPs.length/above.length*100) : 0;
          const isOpen = expandObj[obj.oi];
          return (
            <div key={obj.oi} style={{ marginBottom:"12px" }}>
              <div onClick={() => setExpandObj(p => ({...p,[obj.oi]:!p[obj.oi]}))}
                style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:"7px", marginBottom:"4px" }}>
                <span style={{ fontSize:"10px", color:T.mu }}>{isOpen?"v":">"}</span>
                <span style={{ fontSize:"13px", fontWeight:"700", color:T.tx, flex:1 }}>{obj.text}</span>
                <span style={{ fontSize:"11px", color:T.sub }}>{objPs.length} project{objPs.length!==1?"s":""} - {objPct}%</span>
              </div>
              <div style={{ height:"6px", background:T.border, borderRadius:"3px", overflow:"hidden", marginBottom:"3px" }}>
                <div style={{ height:"100%", width:`${Math.min(objPct,100)}%`, background:objPct>=20?T.ok:objPct>=8?T.warn:T.err, borderRadius:"3px", transition:"width 0.3s" }} />
              </div>
              {isOpen && (
                <div style={{ paddingLeft:"16px", marginTop:"7px" }}>
                  {obj.krs.map(kr => {
                    const krPs  = above.filter(p => p.objIdx===obj.oi && p.krIdx===kr.ki);
                    const krPct = objPs.length>0 ? Math.round(krPs.length/objPs.length*100) : 0;
                    return (
                      <div key={kr.id} style={{ marginBottom:"9px" }}>
                        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"3px" }}>
                          <span style={{ fontSize:"12px", color:T.sub }}>{kr.text}</span>
                          <span style={{ fontSize:"11px", color:T.mu, marginLeft:"10px", whiteSpace:"nowrap" }}>
                            {krPs.length} project{krPs.length!==1?"s":""} - {objPs.length>0?krPct+"%":"--"}
                          </span>
                        </div>
                        {krPs.length===0 && <div style={{ fontSize:"11px", color:T.err }}>No projects allocated</div>}
                        {krPs.map(p => (
                          <div key={p.id} style={{ fontSize:"11px", padding:"2px 8px", background:T.high, borderRadius:"4px", marginBottom:"2px", display:"flex", justifyContent:"space-between" }}>
                            <span style={{ color:T.sub }}>{p.name}</span>
                            <span style={{ color:T.mu }}>{p.department}</span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  function CapRollup() {
    return (
      <div>
        {DEPTS.map(d => {
          const cap     = caps[d] || { bigRockPct:60, flexPct:0 };
          const dAbove  = above.filter(p => p.department===d);
          const dCapacity = brwFn(d);
          const dCommitted = dAbove.reduce((s,p) => s+p.effort, 0);
          const utilizationPct = dCapacity > 0 ? Math.round(dCommitted/dCapacity*100) : 0;
          const overUnder = utilizationPct - 100;
          const utilizationCol = overUnder > 10 ? T.err : overUnder > 0 ? T.warn : utilizationPct > 70 ? T.ok : T.mu;
          const isOpen  = expandDept[d];
          return (
            <div key={d} style={{ marginBottom:"11px" }}>
              <div onClick={() => setExpandDept(p => ({...p,[d]:!p[d]}))}
                style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:"7px", marginBottom:"4px" }}>
                <span style={{ fontSize:"10px", color:T.mu }}>{isOpen?"v":">"}</span>
                <span style={{ fontSize:"13px", fontWeight:"600", color:T.tx, flex:1 }}>{d}</span>
                <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
                  <span style={{ fontSize:"11px", color:T.mu }}>{dCommitted}pw / {dCapacity}pw available</span>
                  <Tag col={utilizationCol}>
                    {overUnder > 0 ? "+" : ""}{overUnder === 0 ? "100%" : utilizationPct + "%"}
                    {overUnder > 0 ? " over" : overUnder < -15 ? " slack" : " committed"}
                  </Tag>
                </div>
              </div>
              <div style={{ height:"5px", background:T.border, borderRadius:"3px", overflow:"hidden", marginBottom:"2px" }}>
                <div style={{ height:"100%", width:`${Math.min(utilizationPct,100)}%`, background:utilizationCol, borderRadius:"3px", transition:"width 0.3s" }} />
              </div>
              {utilizationPct > 100 && (
                <div style={{ fontSize:"10px", color:T.err, marginBottom:"3px" }}>
                  {dCommitted - dCapacity}pw over capacity -- consider moving projects below the line
                </div>
              )}
              {isOpen && (
                <div style={{ paddingLeft:"16px", marginTop:"6px" }}>
                  <div style={{ fontSize:"11px", color:T.mu, marginBottom:"5px" }}>
                    Lead: {DEPT_LEADS[d]} / {cap.bigRockPct}% of capacity allocated to Big Rocks / {dAbove.length} projects in plan
                  </div>
                  {dAbove.map(p => (
                    <div key={p.id} style={{ fontSize:"11px", padding:"2px 8px", background:T.high, borderRadius:"4px", marginBottom:"2px", display:"flex", justifyContent:"space-between" }}>
                      <span style={{ color:T.sub }}>{p.name}</span>
                      <span style={{ color:T.mu }}>{p.effort}pw</span>
                    </div>
                  ))}
                  {dAbove.length===0 && <div style={{ fontSize:"11px", color:T.mu }}>No projects above line</div>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  function IntRow({ p, zone }) {
    const isOpen = expandProj[p.id];
    const inPlan = zone==="above";
    const obj = objectives.find(o => o.oi===p.objIdx);
    const kr  = allKrs.find(k => k.oi===p.objIdx && k.ki===p.krIdx);
    return (
      <div style={{ border:`1px solid ${T.border}`, borderTop:"none", background:inPlan?T.surf:"#F8F8F9", opacity:inPlan?1:0.8 }}>
        <div style={{ display:"grid", gridTemplateColumns:"auto 2fr 1fr 1fr 90px 70px 70px 80px", gap:"8px", padding:"9px 13px", alignItems:"center" }}>
          <button onClick={() => setExpandProj(prev => ({...prev,[p.id]:!prev[p.id]}))} style={{ background:"none", border:"none", color:T.mu, cursor:"pointer", fontSize:"10px", padding:"0 2px" }}>{isOpen?"v":">"}</button>
          <div>
            <div style={{ fontWeight:"600", fontSize:"13px", color:inPlan?T.tx:T.sub }}>{p.name}</div>
            <div style={{ fontSize:"10px", color:T.mu }}>{p.department}</div>
          </div>
          <div style={{ fontSize:"11px", color:T.tx }}>{obj ? obj.text.slice(0,28)+"..." : "--"}</div>
          <div style={{ fontSize:"11px", color:T.sub }}>{kr ? kr.text.slice(0,28)+"..." : "--"}</div>
          <div style={{ fontSize:"12px", color:T.tx, fontWeight:"500" }}>{p.owner ? p.owner.split(" ")[0] : "--"}</div>
          <Tag col={p.impact==="High"?T.ok:p.impact==="Medium"?T.warn:T.mu}>{p.impact}</Tag>
          <div style={{ fontSize:"12px", color:T.tx }}><span style={{fontWeight:"700"}}>{p.teamSize||1}</span><span style={{fontSize:"10px",color:T.mu}}> x </span><span style={{fontWeight:"700"}}>{p.weeks||1}w</span></div>
          <button onClick={() => move(p.id, inPlan?"down":"up")} style={{ ...bBase, padding:"4px 9px", fontSize:"10px", background:inPlan?T.err+"18":T.ok+"18", color:inPlan?T.err:T.ok, border:`1px solid ${inPlan?T.err+"44":T.ok+"44"}` }}>
            {inPlan ? "Out" : "In"}
          </button>
        </div>
        {isOpen && (
          <div style={{ padding:"9px 13px 12px 30px", borderTop:`1px solid ${T.border}`, background:T.high }}>
            <div style={{ fontSize:"12px", color:T.sub, lineHeight:"1.6", marginBottom:"8px" }}>{p.description}</div>
            <div style={S.g3}>
              <div><div style={S.h3}>Sprint</div><div style={{ fontSize:"12px", color:T.tx }}>{p.sprint}</div></div>
              <div><div style={S.h3}>Rationale</div><div style={{ fontSize:"12px", color:T.tx }}>{p.impactRationale}</div></div>
              <div><div style={S.h3}>Dependencies</div><div style={{ fontSize:"12px", color:T.tx }}>{[p.dep1,p.dep2,p.dep3].filter(Boolean).join(", ")||"None"}</div></div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // no intermediate full-screen -- done banner shows inline

  const fAbove = srt(filt(above));
  const fBelow = srt(filt(below));
  const tabs = [
    { key:"summary",  label:"Summary" },
    { key:"projects", label:"Projects" },
    { key:"risks",    label:"Risks & Dependencies" },
  ];

  return (
    <div>
      <div style={S.glow}>
        <div style={S.h3}>Step 3 / Integration</div>
        <div style={S.h1}>Integrated Plan</div>
        <div style={{ color:T.sub, fontSize:"13px" }}>Consolidated view across all departments. Adjust the line, review coverage and risks, then approve.</div>
      </div>

      <div style={{ display:"flex", gap:"3px", marginBottom:"16px", borderBottom:`1px solid ${T.border}` }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            style={{ ...bBase, padding:"9px 16px", background:"none", border:"none", borderBottom:`2px solid ${activeTab===t.key?T.accent:"transparent"}`, borderRadius:"0", color:activeTab===t.key?T.accent:T.mu, fontSize:"12px", fontWeight:activeTab===t.key?"700":"500" }}>
            {t.label}
            {t.key==="risks" && <span style={{ marginLeft:"5px", fontSize:"9px", padding:"1px 5px", background:T.err+"22", color:T.err, borderRadius:"3px", fontWeight:"700" }}>!</span>}
          </button>
        ))}
      </div>

      {activeTab==="projects" && (
        <div style={S.card}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
            <div style={S.h2}>All Projects</div>
            <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
              <span style={{ fontSize:"11px", color:T.mu }}>
                {filterDept==="All"
                  ? Math.round(totalAboveEff/Math.max(totalAvail,1)*100)
                  : Math.round(filt(above).reduce((s,p)=>s+p.effort,0)/Math.max(brwFn(filterDept),1)*100)
                }% capacity committed {filterDept!=="All" ? "("+filterDept+")" : ""}
              </span>
              <select style={{ ...S.sel, width:"170px" }} value={filterDept} onChange={e => setFilterDept(e.target.value)}>
                <option value="All">All Departments</option>
                {DEPTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div style={{ padding:"5px 13px", background:T.ok+"18", border:`1px solid ${T.ok}33`, borderRadius:"6px 6px 0 0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontSize:"9px", fontWeight:"800", color:T.ok, textTransform:"uppercase", letterSpacing:"0.07em" }}>
              IN PLAN -- {fAbove.length} projects / {fAbove.reduce((s,p)=>s+p.effort,0)}pw
              {filterDept!=="All" && " (" + Math.round(fAbove.reduce((s,p)=>s+p.effort,0)/Math.max(brwFn(filterDept),1)*100) + "% of " + filterDept + " capacity)"}
            </span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"auto 2fr 1fr 1fr 90px 70px 70px 80px", gap:"8px", padding:"7px 13px", background:T.high, borderTop:`1px solid ${T.border}` }}>
            <div />
            <SortHdr col="name" label="Project" />
            <SortHdr col="obj" label="Objective" />
            <div style={{ fontSize:"10px", fontWeight:"700", color:T.mu, textTransform:"uppercase", letterSpacing:"0.07em" }}>Key Result</div>
            <SortHdr col="owner" label="Owner" />
            <SortHdr col="impact" label="Impact" />
            <SortHdr col="effort" label="Team Effort" />
            <div style={{ fontSize:"10px", fontWeight:"700", color:T.mu, textTransform:"uppercase", letterSpacing:"0.07em" }}>Move</div>
          </div>
          {fAbove.map(p => <IntRow key={p.id} p={p} zone="above" />)}
          {fAbove.length===0 && <div style={{ padding:"13px", textAlign:"center", fontSize:"12px", color:T.mu }}>No projects above line.</div>}
          <div style={{ padding:"5px 13px", background:T.err+"12", borderTop:`2px dashed ${T.border}`, border:`1px solid ${T.err}22` }}>
            <span style={{ fontSize:"9px", fontWeight:"800", color:T.err, textTransform:"uppercase", letterSpacing:"0.07em" }}>BACKLOG -- {fBelow.length} projects</span>
          </div>
          {fBelow.map(p => <IntRow key={p.id} p={p} zone="below" />)}
          {fBelow.length===0 && <div style={{ padding:"13px", textAlign:"center", fontSize:"12px", color:T.mu, borderRadius:"0 0 7px 7px" }}>All projects in plan.</div>}
        </div>
      )}

      {activeTab==="summary" && (
        <div>
          <div style={S.card}>
            <div style={S.h3}>OKR Coverage -- Projects by Objective / Key Result</div>
            <OKRCov />
          </div>
          <div style={S.card}>
            <div style={S.h3}>Capacity by Department</div>
            <CapRollup />
          </div>
        </div>
      )}
      {activeTab==="risks" && <div style={S.card}><div style={{ ...S.h3, marginBottom:"14px" }}>Risks &amp; Dependencies</div><DepTable /></div>}

      {!done ? (
        <Btn v="success" style={{ fontSize:"14px", padding:"11px 26px", marginTop:"8px" }} onClick={() => setDone(true)}>Approve Integrated Plan</Btn>
      ) : (
        <div style={{ marginTop:"8px", padding:"14px 20px", background:T.okS, border:`1px solid ${T.ok}44`, borderRadius:"10px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:"16px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
            <span style={{ fontSize:"16px" }}>v</span>
            <div>
              <div style={{ fontSize:"13px", fontWeight:"700", color:T.ok }}>Plan Approved</div>
              <div style={{ fontSize:"11px", color:T.sub, marginTop:"1px" }}>{above.length} projects / {totalAboveEff}pw committed across {DEPTS.filter(d=>above.some(p=>p.department===d)).length} departments</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:"8px" }}>
            <Btn v="ghost" style={{ fontSize:"11px" }} onClick={() => setDone(false)}>Revise</Btn>
            <Btn v="success" style={{ fontSize:"13px", padding:"9px 22px" }} onClick={() => onComplete(above, below)}>Proceed to Buy-in</Btn>
          </div>
        </div>
      )}
    </div>
  );
}

// --- STEP 4 ----------------------------------------------------------------

function ExportModal({ type, onClose, approvedProjects, objectives, companyName }) {
  const company = companyName || "[Company Name]";
  if (!type) return null;

  const epics = approvedProjects.length;
  const milestones = objectives.length;
  const tasks = epics * 5;

  const content = {
    linear: {
      title: "Export to Linear",
      icon: "L",
      iconBg: T.accent,
      sections: [
        {
          heading: "What gets created",
          items: [
            `${milestones} Milestones -- one per Objective, named after the objective text`,
            `${epics} Epics -- one per approved project, linked to the correct Milestone`,
            `~${tasks} AI-generated tasks per Epic with suggested owners, sprint assignments, and acceptance criteria`,
            "All projects tagged with Department label and sprint cycle identifier",
          ]
        },
        {
          heading: "How it works",
          items: [
            "Claude reads your approved plan and generates structured Linear issues via the Linear API",
            "Project owners are auto-assigned based on the owner field in each project",
            "Sprint 1 projects get Cycle 1 target date, Sprint 2 gets Cycle 2",
            "You review and approve before issues go live -- nothing is published automatically",
          ]
        },
        {
          heading: "Setup required",
          items: [
            "Linear API key (workspace settings > API > Personal API keys)",
            "Team ID for each department (found in Linear team settings)",
            "Map Diamond Planning departments to Linear teams in Cycle Settings",
          ]
        }
      ]
    },
    deck: {
      title: "Generate All-Hands Deck",
      icon: "S",
      iconBg: "#0F9D58",
      sections: [
        {
          heading: "Slide structure (auto-generated)",
          items: [
            `Slide 1: Title -- ${company} Q2 2026 Planning Cycle`,
            `Slides 2-${2+milestones}: One slide per Objective with KRs and owner`,
            `Slides ${3+milestones}-${3+milestones+4}: Department plans -- approved projects by dept with effort and sprint`,
            "Slide: What is not in scope -- deferred projects and rationale",
            "Slide: Capacity snapshot -- person-weeks committed vs available by dept",
            "Slide: Key risks and cross-team dependencies",
            "Slide: Timeline -- Sprint 1 vs Sprint 2 project swimlanes",
          ]
        },
        {
          heading: "Setup required",
          items: [
            "Google Slides API enabled in your Google Cloud project",
            "OAuth token with Slides write scope",
            "Optional: Upload a company slide template to match your brand",
          ]
        }
      ]
    },
    slack: {
      title: "Announce to Teams via Slack",
      icon: "#",
      iconBg: "#E01E5A",
      sections: [
        {
          heading: "What gets sent",
          items: [
            "One message per department channel with that dept's approved projects",
            "Each project listed with owner tagged, team effort, sprint assignment, and objective link",
            "Cross-team dependencies called out explicitly: 'This project needs Sam Torres (Eng) in Sprint 1'",
            "Link to the locked plan and Linear project board",
            `Leadership channel gets a full cycle summary: ${epics} projects, ${milestones} objectives, key risks`,
          ]
        },
        {
          heading: "Setup required",
          items: [
            "Slack app with chat:write and channels:read scopes",
            "Map Diamond Planning departments to Slack channel IDs in Cycle Settings",
            "Review messages before sending -- preview mode shows all drafts first",
          ]
        }
      ]
    }
  };

  const c = content[type];
  if (!c) return null;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:"24px" }}
      onClick={onClose}>
      <div style={{ background:T.surf, borderRadius:"14px", padding:"28px", maxWidth:"560px", width:"100%", maxHeight:"80vh", overflowY:"auto", boxShadow:"0 20px 60px rgba(0,0,0,0.2)" }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"20px" }}>
          <div style={{ width:"36px", height:"36px", borderRadius:"8px", background:c.iconBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"14px", fontWeight:"900", color:"#fff", flexShrink:0 }}>{c.icon}</div>
          <div style={S.h1}>{c.title}</div>
        </div>
        {c.sections.map((sec, si) => (
          <div key={si} style={{ marginBottom:"18px" }}>
            <div style={{ fontSize:"10px", fontWeight:"800", color:T.accent, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:"8px" }}>{sec.heading}</div>
            {sec.items.map((item, ii) => (
              <div key={ii} style={{ display:"flex", gap:"8px", marginBottom:"6px", alignItems:"flex-start" }}>
                <span style={{ width:"5px", height:"5px", borderRadius:"50%", background:T.accent, flexShrink:0, marginTop:"6px" }} />
                <span style={{ fontSize:"13px", color:T.sub, lineHeight:"1.55" }}>{item}</span>
              </div>
            ))}
          </div>
        ))}
        <div style={{ paddingTop:"14px", borderTop:`1px solid ${T.border}`, display:"flex", gap:"8px" }}>
          <Btn v="primary" onClick={onClose}>Got it</Btn>
          <Btn v="ghost" onClick={onClose}>Close</Btn>
        </div>
      </div>
    </div>
  );
}

function Step4({ approvedProjects, belowProjects, objectives, guidance }) {
  const activeDepts = DEPTS.filter(d => approvedProjects.some(p => p.department===d));
  const [activeDept, setActiveDept] = useState(activeDepts[0] || DEPTS[0]);
  const [exportModal, setExportModal] = useState(null);
  const companyName = guidance?.companyName || "";
  const [deptState, setDeptState] = useState(Object.fromEntries(
    DEPTS.map(d => [d, { status:"pending", appealOpen:false, appealSelections:new Set(), belowAppealSelections:new Set() }])
  ));
  const [locked, setLocked] = useState(false);
  const allDecided = activeDepts.every(d => deptState[d].status!=="pending");
  const anyAppealed = activeDepts.some(d => deptState[d].status==="appealed");
  const quarter = "Q2 2026";
  const dur = guidance ? guidance.duration : "12";
  const endStr = "Jun 30, 2026";
  const allAppeals = [
    ...activeDepts
      .filter(d => deptState[d].status==="appealed")
      .flatMap(d => [...deptState[d].appealSelections].map(pid => ({ dept:d, type:"In Plan", project:approvedProjects.find(p => p.id===pid) }))),
    ...activeDepts
      .flatMap(d => [...(deptState[d].belowAppealSelections||new Set())].map(pid => ({ dept:d, type:"Below Line", project:belowProjects.find(p => p.id===pid) }))),
  ];

  function deptProjects(d) { return approvedProjects.filter(p => p.department===d); }
  function acceptDept(d) { setDeptState(p => ({...p,[d]:{...p[d],status:"accepted",appealOpen:false}})); }
  function toggleAppealOpen(d) { setDeptState(p => ({...p,[d]:{...p[d],appealOpen:!p[d].appealOpen}})); }
  function toggleAppealProj(d, pid) {
    setDeptState(prev => {
      const sel = new Set(prev[d].appealSelections);
      if (sel.has(pid)) sel.delete(pid); else sel.add(pid);
      return {...prev, [d]:{...prev[d],appealSelections:sel}};
    });
  }
  function submitAppeal(d) {
    if (deptState[d].appealSelections.size===0) return;
    setDeptState(p => ({...p,[d]:{...p[d],status:"appealed",appealOpen:false}}));
  }
  function toggleBelowAppeal(d, pid) {
    setDeptState(prev => {
      const sel = new Set(prev[d].belowAppealSelections);
      if (sel.has(pid)) sel.delete(pid); else sel.add(pid);
      return {...prev, [d]:{...prev[d],belowAppealSelections:sel}};
    });
  }

  function WhatNot({ dept, ds, toggleBelowAppeal }) {
    const ps = belowProjects.filter(p => p.department===dept);
    if (ps.length===0) return <IB col={T.ok}>All submitted projects from {dept} made it into the plan.</IB>;
    return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"auto 2fr 1fr 55px 55px 55px 100px", gap:"8px", padding:"6px 11px", background:T.high, borderRadius:"7px 7px 0 0" }}>
          {["","Project","Objective","Owner","Size","Wks","Status"].map((h,i) => (
            <div key={i} style={{ fontSize:"10px", fontWeight:"700", color:T.mu, textTransform:"uppercase", letterSpacing:"0.07em" }}>{h}</div>
          ))}
        </div>
        {ps.map((p,i) => {
          const obj = objectives.find(o => o.oi===p.objIdx);
          const inBelowAppeal = ds.belowAppealSelections ? ds.belowAppealSelections.has(p.id) : false;
          return (
            <div key={p.id} style={{ display:"grid", gridTemplateColumns:"auto 2fr 1fr 55px 55px 55px 100px", gap:"8px", padding:"9px 11px", alignItems:"center", borderBottom:i<ps.length-1?`1px solid ${T.border}`:"none", background:i%2===0?T.surf:"#F4F5F7", border:inBelowAppeal?`1px solid ${T.warn}44`:"none" }}>
              <input type="checkbox" checked={inBelowAppeal} onChange={() => toggleBelowAppeal(dept, p.id)} style={{ accentColor:T.warn, cursor:"pointer", width:"14px", height:"14px" }} />
              <div>
                <div style={{ fontWeight:"600", fontSize:"13px", color:T.sub, opacity:0.85 }}>{p.name}</div>
                <div style={{ fontSize:"10px", color:T.mu, marginTop:"1px", fontStyle:"italic" }}>{p.impactRationale.slice(0,60)}...</div>
              </div>
              <div style={{ fontSize:"11px", color:T.mu }}>{obj ? obj.text.slice(0,30)+"..." : "--"}</div>
              <div style={{ fontSize:"12px", color:T.sub }}>{p.owner ? p.owner.split(" ")[0] : "--"}</div>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:"13px", fontWeight:"700", color:T.sub }}>{p.teamSize||1}</div>
                <div style={{ fontSize:"9px", color:T.mu }}>people</div>
              </div>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:"13px", fontWeight:"700", color:T.sub }}>{p.weeks||1}</div>
                <div style={{ fontSize:"9px", color:T.mu }}>weeks</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:"5px" }}>
                <Tag col={T.err}>Deferred</Tag>
                {inBelowAppeal && <Tag col={T.warn}>Flagged</Tag>}
              </div>
            </div>
          );
        })}
        {ds.belowAppealSelections && ds.belowAppealSelections.size > 0 && (
          <div style={{ padding:"8px 11px", borderTop:`1px solid ${T.border}`, background:T.warnS, fontSize:"11px", color:T.warn, borderRadius:"0 0 7px 7px" }}>
            {ds.belowAppealSelections.size} project{ds.belowAppealSelections.size!==1?"s":""} flagged for leadership review -- will appear in Appeals section after plan is locked.
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div style={S.glow}>
        <div style={S.h3}>Step 4 / Buy-in</div>
        <div style={S.h1}>Buy-in &amp; Export</div>
        <div style={{ color:T.sub, fontSize:"13px" }}>Department Leads review approved projects and accept or flag for appeal. Leadership makes final calls.</div>
      </div>

      <div style={S.card}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:"20px", flexWrap:"wrap" }}>
          <div>
            <div style={S.h3}>Cycle Summary / {quarter}</div>
            <div style={{ display:"flex", gap:"10px", flexWrap:"wrap", marginTop:"4px" }}>
              {(() => {
                const totalPlanned = approvedProjects.length;
                const totalDeferred = belowProjects.length;
                const totalAll = totalPlanned + totalDeferred;
                const pctPlanned = totalAll > 0 ? Math.round(totalPlanned / totalAll * 100) : 0;
                const totalCommitted = approvedProjects.reduce((s,p) => s+p.effort, 0);
                const totalBRCap = activeDepts.reduce((s,d) => {
                  const hc = {Product:22,Growth:18,Engineering:28,Operations:27}[d]||20;
                  const cap = {Product:{bigRockPct:60,flexPct:0},Growth:{bigRockPct:60,flexPct:0},Engineering:{bigRockPct:60,flexPct:0},Operations:{bigRockPct:60,flexPct:0}}[d];
                  const bw = hc * parseInt(dur||12);
                  const tw = bw + Math.round(bw * (cap.flexPct||0) / 100);
                  return s + Math.round(tw * (cap.bigRockPct||60) / 100);
                }, 0);
                const pctCapacity = totalBRCap > 0 ? Math.round(totalCommitted / totalBRCap * 100) : 0;
                const capCol = pctCapacity > 110 ? T.err : pctCapacity > 95 ? T.warn : T.ok;
                const stats = [
                  [totalPlanned, "Projects in Plan", T.ok],
                  [totalDeferred, "Projects Deferred", T.mu],
                  [pctPlanned+"%", "% Projects Planned", T.accent],
                  [pctCapacity+"%", "Big Rock Cap. Used", capCol],
                  ["Ends "+endStr, "End Date", "#6688AA"],
                ];
                return stats.map(([n,lbl,col]) => (
                  <div key={lbl} style={{ padding:"10px 16px", background:T.high, border:`1px solid ${T.border}`, borderRadius:"8px", textAlign:"center" }}>
                    <div style={{ fontSize:"18px", fontWeight:"800", color:col }}>{n}</div>
                    <div style={{ fontSize:"10px", color:T.mu }}>{lbl}</div>
                  </div>
                ));
              })()}
            </div>
          </div>
          <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
            {activeDepts.map(d => {
              const st = deptState[d].status;
              return (
                <div key={d} style={{ fontSize:"11px", padding:"4px 10px", background:st==="accepted"?T.okS:st==="appealed"?T.warnS:T.high, border:`1px solid ${st==="accepted"?T.ok+"44":st==="appealed"?T.warn+"44":T.border}`, borderRadius:"6px", color:st==="accepted"?T.ok:st==="appealed"?T.warn:T.mu }}>
                  {d}: {st==="accepted" ? "Accepted" : st==="appealed" ? "Appeal ("+deptState[d].appealSelections.size+")" : "Pending"}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {!locked && (
        <div>
          <div style={{ display:"flex", gap:"4px", marginBottom:"16px" }}>
            {activeDepts.map(d => {
              const st = deptState[d].status;
              const active = activeDept===d;
              const stCol = st==="accepted"?T.ok:st==="appealed"?T.warn:T.mu;
              return (
                <button key={d} onClick={() => setActiveDept(d)}
                  style={{ ...bBase, padding:"8px 20px", background:active?T.accent:T.high, color:active?"#fff":T.sub, border:`1px solid ${active?T.accent:T.border}` }}>
                  {d}
                  {st!=="pending" && <span style={{ fontSize:"10px", color:active?"#ffffffcc":stCol, marginLeft:"3px" }}>{st==="accepted"?"v":"!"}</span>}
                </button>
              );
            })}
          </div>

          {activeDepts.filter(d => d===activeDept).map(dept => {
            const ds   = deptState[dept];
            const ps   = deptProjects(dept);
            const lead = DEPT_LEADS[dept];
            return (
              <div key={dept} style={S.card}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"8px" }}>
                  <div style={S.h2}>{dept}</div>
                  {ds.status==="accepted"  && <Tag col={T.ok}>Accepted</Tag>}
                  {ds.status==="appealed"  && <Tag col={T.warn}>Appeal Submitted ({ds.appealSelections.size} project{ds.appealSelections.size!==1?"s":""})</Tag>}
                  {ds.status==="pending"   && <Tag col={T.mu}>Pending</Tag>}
                </div>
                <div style={{ fontSize:"12px", color:T.sub, marginBottom:"14px", padding:"6px 10px", background:T.warnS, border:`1px solid ${T.warn}33`, borderRadius:"6px" }}>
                  <strong style={{ color:T.tx }}>{lead}</strong> is reviewing on behalf of {dept}.
                </div>
                {ps.map(p => {
                  const obj = objectives.find(o => o.oi===p.objIdx);
                  const inAppeal = ds.appealSelections.has(p.id);
                  return (
                    <div key={p.id} style={{ padding:"11px", background:T.high, borderRadius:"8px", marginBottom:"7px", border:`1px solid ${inAppeal&&ds.appealOpen?T.warn+"55":T.border}`, transition:"border-color 0.2s" }}>
                      <div style={{ display:"flex", alignItems:"flex-start", gap:"10px" }}>
                        {ds.appealOpen && <input type="checkbox" checked={inAppeal} onChange={() => toggleAppealProj(dept,p.id)} style={{ marginTop:"3px", accentColor:T.warn, cursor:"pointer", width:"14px", height:"14px", flexShrink:0 }} />}
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ fontWeight:"600", fontSize:"13px", color:T.tx }}>{p.name}</div>
                          <div style={{ fontSize:"11px", color:T.sub, marginTop:"3px", display:"flex", gap:"10px", flexWrap:"wrap" }}>
                            <span>Owner: <strong style={{ color:T.tx }}>{p.owner}</strong></span>
                            <span>{p.effort}w - {p.sprint}</span>
                            <span style={{ color:T.mu }}>{obj ? obj.text.slice(0,35)+"..." : "--"}</span>
                            <Tag col={p.impact==="High"?T.ok:p.impact==="Medium"?T.warn:T.mu}>{p.impact}</Tag>
                          </div>
                        </div>
                        {inAppeal && ds.appealOpen && <Tag col={T.warn}>Flagged</Tag>}
                      </div>
                    </div>
                  );
                })}
                <div style={{ marginTop:"14px", paddingTop:"12px", borderTop:`1px solid ${T.border}`, display:"flex", gap:"8px", alignItems:"center", flexWrap:"wrap" }}>
                  {ds.status==="pending" && !ds.appealOpen && (
                    <div style={{ display:"flex", gap:"8px" }}>
                      <Btn v="success" onClick={() => acceptDept(dept)}>Accept All Projects</Btn>
                      <Btn v="danger" onClick={() => toggleAppealOpen(dept)}>Appeal Specific Projects</Btn>
                    </div>
                  )}
                  {ds.appealOpen && (
                    <div style={{ display:"flex", gap:"8px", alignItems:"center", flexWrap:"wrap" }}>
                      <div style={{ fontSize:"12px", color:T.warn }}>Select projects to appeal, then submit.</div>
                      <Btn v="danger" disabled={ds.appealSelections.size===0} onClick={() => submitAppeal(dept)}>Submit Appeal ({ds.appealSelections.size})</Btn>
                      <Btn v="ghost" style={{ fontSize:"11px" }} onClick={() => toggleAppealOpen(dept)}>Cancel</Btn>
                    </div>
                  )}
                  {ds.status==="accepted" && <span style={{ fontSize:"12px", color:T.ok }}>{lead} accepted all {ps.length} projects.</span>}
                  {ds.status==="appealed" && (
                    <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
                      <span style={{ fontSize:"12px", color:T.warn }}>Appeal logged for {ds.appealSelections.size} project{ds.appealSelections.size!==1?"s":""} - awaiting leadership.</span>
                      <Btn v="ghost" style={{ fontSize:"11px" }} onClick={() => setDeptState(p => ({...p,[dept]:{...p[dept],status:"pending",appealOpen:false,appealSelections:new Set()}}))}>Revise</Btn>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {belowProjects.filter(p => p.department===activeDept).length > 0 && (
            <div style={S.card}>
              <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"8px" }}>
                <div style={S.h2}>Below the Line -- {activeDept}</div>
                <Tag col={T.mu}>{belowProjects.filter(p=>p.department===activeDept).length} deferred</Tag>
              </div>
              <div style={{ fontSize:"12px", color:T.sub, marginBottom:"12px" }}>These projects fell below the capacity line. Check the box to flag for leadership appeal.</div>
              <WhatNot dept={activeDept} ds={deptState[activeDept]} toggleBelowAppeal={toggleBelowAppeal} />
            </div>
          )}

          <div style={{ marginTop:"4px", display:"flex", justifyContent:"flex-end" }}>
            <Btn v="success" disabled={!allDecided} style={{ opacity:allDecided?1:0.38, fontSize:"14px", padding:"11px 26px" }} onClick={() => setLocked(true)}>
              Lock Plan &amp; Export to Linear
            </Btn>
          </div>
        </div>
      )}

      {locked && (
        <div>
          <div style={{ ...S.glow, marginBottom:"14px" }}>
            <div style={{ fontSize:"17px", fontWeight:"800", color:T.ok, marginBottom:"5px" }}>Plan Locked - Cycle is Live</div>
            <div style={{ fontSize:"13px", color:T.sub }}>
              {activeDepts.filter(d => deptState[d].status==="accepted").length} depts accepted - {activeDepts.filter(d => deptState[d].status==="appealed").length} appeal{activeDepts.filter(d=>deptState[d].status==="appealed").length!==1?"s":""} sent to leadership
            </div>
          </div>
          <div style={{ ...S.glow, marginBottom:"14px" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:"14px" }}>
              <div>
                <div style={{ fontWeight:"700", fontSize:"14px", color:T.tx, marginBottom:"7px" }}>Export to Linear</div>
                <div style={{ fontSize:"13px", color:T.sub, lineHeight:"1.6", maxWidth:"460px" }}>Creates OKR Milestones and Epics for each approved project with AI-generated task breakdowns, owners, and sprint assignments.</div>
                <div style={{ display:"flex", gap:"7px", marginTop:"9px", flexWrap:"wrap" }}>
                  {[approvedProjects.length+" Epics", objectives.length+" Milestones", "~"+(approvedProjects.length*5)+" Tasks"].map(l => (
                    <span key={l} style={{ fontSize:"10px", padding:"2px 8px", background:T.accentS, color:T.accent, borderRadius:"4px", border:`1px solid ${T.accent}33`, fontWeight:"700" }}>{l}</span>
                  ))}
                </div>
              </div>
              <Btn v="success" style={{ fontSize:"13px", padding:"11px 22px", whiteSpace:"nowrap" }} onClick={() => setExportModal("linear")}>Export to Linear</Btn>
            </div>
          </div>
          <div style={S.g2}>
            <div style={{ ...S.card, display:"flex", flexDirection:"column", gap:"7px" }}>
              <div style={{ fontWeight:"700", fontSize:"14px", color:T.tx }}>All-Hands Deck</div>
              <div style={{ fontSize:"12px", color:T.sub, lineHeight:"1.5", flex:1 }}>OKRs, approved projects, what is not in scope, capacity snapshot, and key risks.</div>
              <button style={{ ...bBase, background:T.ok+"18", color:T.ok, border:`1px solid ${T.ok}33`, fontSize:"12px", padding:"6px 13px" }} onClick={() => setExportModal("deck")}>Generate Deck</button>
            </div>
            <div style={{ ...S.card, display:"flex", flexDirection:"column", gap:"7px" }}>
              <div style={{ fontWeight:"700", fontSize:"14px", color:T.tx }}>Announce to Teams</div>
              <div style={{ fontSize:"12px", color:T.sub, lineHeight:"1.5", flex:1 }}>Per-dept Slack messages with approved projects, sprint dates, and dependency callouts.</div>
              <button style={{ ...bBase, background:T.warn+"18", color:T.warn, border:`1px solid ${T.warn}33`, fontSize:"12px", padding:"6px 13px" }} onClick={() => setExportModal("slack")}>Send Slack</button>
            </div>
          </div>
          {anyAppealed && (
            <div style={S.card}>
              <div style={S.h3}>Appeals for Leadership Review</div>
              <IB col={T.warn}>These projects were flagged by Department Leads and require a final leadership decision.</IB>
              {allAppeals.map(({dept, type, project:p}, i) => (
                <div key={i} style={{ padding:"9px 0", borderBottom:`1px solid ${T.border}`, fontSize:"13px", display:"flex", gap:"9px", alignItems:"flex-start" }}>
                  <Tag col={T.warn}>{dept}</Tag>
                  <Tag col={type==="In Plan"?T.ok:T.err}>{type}</Tag>
                  <div>
                    <strong style={{ color:T.tx }}>{p ? p.name : "Unknown"}</strong>
                    <span style={{ color:T.sub, marginLeft:"8px", fontSize:"11px" }}>{p ? p.owner : ""} - {p ? p.effort : 0}w</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- APP -------------------------------------------------------------------

export default function App() {
  const [step, setStep] = useState("guidance");
  const [unlocked, setUnlocked] = useState(["guidance","context"]);
  const [guidance, setGuidance] = useState(null);
  const [ctx, setCtx] = useState(null);
  const [plansOut, setPlansOut] = useState(null);
  const [approvedProjects, setApprovedProjects] = useState(null);
  const [belowProjects, setBelowProjects] = useState([]);

  function unlock(k) { setUnlocked(u => u.includes(k) ? u : [...u,k]); }
  function hGuidance(d) { setGuidance(d); unlock("context"); setStep("context"); }
  function hContext(d)  { setCtx(d); unlock("plans"); setStep("plans"); }
  function hPlans(d)    { setPlansOut(d); unlock("integrate"); setStep("integrate"); }
  function hIntegrate(ap, bp) { setApprovedProjects(ap); setBelowProjects(bp||[]); unlock("buyin"); setStep("buyin"); }

  return (
    <div style={S.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        body { background:#F1F2F4; min-width:900px; }
        @media (max-width:900px) { body::before { content:"This tool is optimized for desktop (900px+). Some layouts may appear compressed."; display:block; background:#D97706; color:#fff; padding:8px 16px; font-size:12px; font-family:sans-serif; } }
        @keyframes fadeIn { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:translateY(0); } }
        input:focus, textarea:focus, select:focus { border-color:#7C6FFF !important; box-shadow:0 0 0 3px rgba(124,111,255,0.1); }
        button:not(:disabled):hover { opacity:0.84; transform:translateY(-1px); }
        input[type=range] { height:4px; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:#F1F2F4; }
        ::-webkit-scrollbar-thumb { background:#D1D5DB; border-radius:3px; }
        select option { background:#FFFFFF; color:#111827; }
      `}</style>
      <header style={S.hdr}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <div style={S.logo}>Cycle Planning</div>
        </div>
        <StepNav current={step} setCurrent={setStep} unlocked={unlocked} />
        <div style={{ display:"flex", alignItems:"center" }}>
          <a href="https://www.linkedin.com/in/jonathanleediamond/" target="_blank" rel="noopener noreferrer"
            style={{ fontSize:"11px", color:T.accent, textDecoration:"underline", letterSpacing:"0.04em", fontWeight:"600", opacity:0.9, cursor:"pointer" }}>
            <span style={{display:"flex",flexDirection:"column",alignItems:"flex-end",lineHeight:"1.35",gap:"1px"}}>
              <span>Prototype by</span>
              <span style={{fontWeight:"700"}}>Jonathan Diamond</span>
            </span>
          </a>
        </div>
      </header>
      {guidance && <CycleBar guidance={guidance} />}
      <main style={S.main}>
        {step==="guidance"  && <Step0 onComplete={hGuidance} />}
        {step==="context"   && <Step1 onComplete={hContext} guidance={guidance} />}
        {step==="plans"     && !ctx && (
          <div style={{ ...S.card, textAlign:"center", padding:"40px" }}>
            <div style={{ color:T.sub, marginBottom:"14px" }}>Complete Step 1 to lock OKRs before submitting plans.</div>
            <Btn onClick={() => setStep("context")}>Go to Step 1</Btn>
          </div>
        )}
        {step==="plans"     && ctx && <Step2 objectives={ctx.objectives} duration={ctx.duration} onComplete={hPlans} />}
        {step==="integrate" && ctx && plansOut && <Step3 objectives={ctx.objectives} projects={plansOut.projects} aboveIdsInit={plansOut.aboveIds} caps={plansOut.caps} brwFn={plansOut.brw} onComplete={hIntegrate} />}
        {step==="buyin"     && approvedProjects && ctx && <Step4 approvedProjects={approvedProjects} belowProjects={belowProjects} objectives={ctx.objectives} guidance={guidance} />}
      </main>
    </div>
  );
}
