import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, ClipboardList, CalendarDays, Sparkles, Bell, UserRound,
  LogOut, Plus, Search, CheckCircle2, Clock3, AlertTriangle, BookOpen,
  MoreHorizontal, X, ChevronRight, ShieldCheck, Users, GraduationCap,
  Settings2, Menu, Trash2, Edit3, Copy, Eye, EyeOff
} from "lucide-react";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');
.acc-root{font-family:Inter,system-ui,sans-serif;color:#10192e;background:#f6f8fc;line-height:1.4;font-synthesis:none}
.acc-root *{box-sizing:border-box}
.acc-root button,.acc-root input,.acc-root select,.acc-root textarea{font:inherit}
.acc-root button{cursor:pointer;border:0}
.acc-root button:disabled{cursor:not-allowed;opacity:.45}
.app{min-height:100vh;display:flex}.sidebar{width:250px;background:#0a0f1e;color:white;min-height:100vh;position:fixed;left:0;top:0;bottom:0;padding:24px 16px;display:flex;flex-direction:column;z-index:20}.brand{display:flex;gap:10px;align-items:center}.brand-mark{width:35px;height:35px;border-radius:10px;background:linear-gradient(135deg,#3e7bfa,#8b5cf6);display:grid;place-items:center;font-weight:800;font-size:12px}.brand b,.brand span{display:block}.brand b{font:700 15px "Space Grotesk"}.brand span{font-size:10px;color:#91a0ba;margin-top:1px}.brand.big .brand-mark{width:42px;height:42px}.brand.big b{font-size:17px}.school-chip{margin:28px 0 15px;padding:10px 11px;border:1px solid #1d2740;border-radius:10px;font-size:11px;color:#9aa7be}.dot{width:7px;height:7px;background:#22c55e;border-radius:50%;display:inline-block;margin-right:7px}.sidebar nav{display:grid;gap:5px}.sidebar nav button,.sidebar-bottom button{display:flex;align-items:center;gap:11px;color:#91a0ba;background:none;padding:11px 12px;border-radius:9px;text-align:left;font-size:13px;width:100%}.sidebar nav button:hover,.sidebar-bottom button:hover,.nav-active{background:#151d31!important;color:white!important}.nav-count{margin-left:auto;background:#ef4444;color:white;border-radius:20px;padding:2px 6px;font-size:10px}.sidebar-bottom{margin-top:auto;display:grid;gap:4px}.logout{color:#fda4af!important}
.acc-root main{margin-left:250px;min-width:0;width:calc(100% - 250px)}.header{height:82px;background:#fff;border-bottom:1px solid #e8edf5;padding:0 32px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:10}.header h2{font:700 19px "Space Grotesk";margin:1px 0 0}.eyebrow{font-size:9px;letter-spacing:.13em;font-weight:700;color:#8593ad}.header-actions{display:flex;align-items:center;gap:12px}.search{display:flex;align-items:center;gap:8px;background:#f6f8fc;border:1px solid #e7ecf5;border-radius:9px;padding:8px 11px;width:230px}.search input{border:0;background:none;outline:none;width:100%;font-size:12px}.icon-btn{width:35px;height:35px;border-radius:9px;background:#f6f8fc;color:#64738d;display:grid;place-items:center;position:relative}.icon-btn i{position:absolute;width:6px;height:6px;border-radius:50%;background:#ef4444;right:7px;top:6px}.menu{display:none}
.page{padding:28px 32px;max-width:1450px;margin:auto}.hero,.page-title{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:23px}.hero h1,.page-title h1{font:700 28px "Space Grotesk";margin:4px 0}.muted{color:#7d8aa3;font-size:12px}.primary,.secondary,.danger-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:9px;padding:10px 14px;font-size:12px;font-weight:700}.primary{background:#10192e;color:#fff}.primary:hover{background:#070b15}.secondary{background:#f0f3f8;color:#34425d}.wide{width:100%;margin-top:17px}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:18px}.card{background:#fff;border:1px solid #e7ecf4;border-radius:13px;padding:19px;box-shadow:0 5px 20px rgba(18,30,55,.025)}.stat{display:flex;gap:13px;align-items:center}.stat-icon{width:36px;height:36px;border-radius:9px;background:#eef4ff;color:#3e7bfa;display:grid;place-items:center}.stat b{display:block;font:700 22px "Space Grotesk"}.stat span{display:block;font-size:11px;color:#586781}.stat small{font-size:9px;color:#9aa6ba}.grid-2{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;margin-bottom:18px}.grid-3{display:grid;grid-template-columns:1fr 2fr;gap:18px}.wide-card{min-width:0}.card-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:15px}.card-head h3{font:600 15px "Space Grotesk";margin:0 0 3px}.text-btn{display:flex;align-items:center;gap:3px;background:none;color:#3e7bfa;font-size:11px;font-weight:700}.assignment-row{display:grid;grid-template-columns:6px 1fr 125px 110px 100px;gap:12px;align-items:center;padding:12px 0;border-top:1px solid #f0f3f8}.subject-dot{width:6px;height:34px;border-radius:4px}.row-title{font-size:12px;font-weight:700}.row-meta{display:flex;align-items:center;gap:6px;margin-top:4px;color:#9aa6ba;font-size:9px}.pill{display:inline-flex;width:max-content;border-radius:30px;padding:4px 7px;font-size:8px;font-weight:700}.row-due{text-align:right}.row-due b{display:block;font-size:10px}.row-due span{font-size:9px;color:#9aa6ba}.danger{color:#ef4444}.row-progress{display:flex;align-items:center;gap:6px}.row-progress>span{font-size:9px;color:#7d8aa3;width:25px}.progress{height:5px;background:#edf1f6;border-radius:20px;overflow:hidden;flex:1}.progress span{display:block;height:100%;border-radius:20px;background:#3e7bfa}.row-actions{display:flex;gap:2px;justify-content:flex-end}.row-actions button{background:none;color:#9aa6ba;padding:5px;border-radius:6px}.row-actions button:hover{background:#f1f4f9;color:#3e7bfa}.recommend{background:#f8faff;border:1px solid #e5edff;border-radius:11px;padding:17px}.recommend h3{font:600 17px "Space Grotesk";margin:11px 0 5px}.recommend p{font-size:11px;line-height:1.6;color:#687790}.recommend-score{display:flex;justify-content:space-between;font-size:10px;margin:15px 0;color:#6c7890}.recommend-score b{color:#ef4444}.donut-wrap{display:grid;place-items:center;padding:12px}.donut{width:145px;height:145px;border-radius:50%;background:conic-gradient(#3e7bfa 0 var(--p),#edf1f6 var(--p) 360deg);display:grid;place-items:center}.donut>div{width:111px;height:111px;background:#fff;border-radius:50%;display:grid;place-items:center;align-content:center}.donut b{font:700 25px "Space Grotesk"}.donut span{font-size:9px;color:#8794aa}.legend{display:flex;justify-content:center;gap:17px;font-size:9px;color:#6f7c94}.legend i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#3e7bfa;margin-right:4px}.deadline-list{display:grid;gap:7px}.deadline{display:grid;grid-template-columns:39px 1fr auto;gap:10px;align-items:center;padding:8px;background:#fafbfe;border-radius:9px}.date-box{background:#fff;border:1px solid #e9edf4;border-radius:7px;text-align:center;padding:5px}.date-box b,.date-box span{display:block}.date-box b{font:700 15px "Space Grotesk"}.date-box span{font-size:7px;color:#8996aa;text-transform:uppercase}.deadline>div:nth-child(2) b,.deadline>div:nth-child(2) span{display:block}.deadline>div:nth-child(2) b{font-size:10px}.deadline>div:nth-child(2) span{font-size:8px;color:#8a96a9;margin-top:2px}
.filterbar{display:flex;gap:5px;margin-bottom:13px}.filterbar button{background:#eef1f6;padding:8px 11px;border-radius:8px;color:#7c899f;font-size:10px;font-weight:600}.filterbar button.active{background:#10192e;color:white}.table-card{padding:8px 18px}.empty{text-align:center;padding:55px;color:#91a0b5}.empty h3{color:#35435c;font:600 15px "Space Grotesk";margin:8px}.planner-grid{display:grid;grid-template-columns:1.7fr 1fr;gap:18px}.ai-badge{display:flex;align-items:center;gap:6px;color:#7c4dff;background:#f1ebff;padding:8px 10px;border-radius:8px;font-size:10px;font-weight:700}.plan-item{display:grid;grid-template-columns:30px 1fr 35px;gap:12px;align-items:center;padding:13px 0;border-top:1px solid #edf1f6}.plan-number{width:27px;height:27px;border-radius:8px;background:#f0f3f8;display:grid;place-items:center;font:700 11px "Space Grotesk";color:#738098}.plan-item.focus .plan-number{background:#10192e;color:#fff}.plan-body>div{display:flex;align-items:center;gap:8px}.plan-body b{font-size:11px}.plan-body>span{font-size:9px;color:#8996aa;display:block;margin:5px 0}.why-card{display:flex;flex-direction:column;align-items:flex-start}.why-card>svg{color:#8b5cf6}.why-card h3{font:600 17px "Space Grotesk"}.why-card p{font-size:11px;line-height:1.7;color:#75839b}.formula{display:flex;gap:8px;align-items:center;background:#f7f8fc;padding:11px;border-radius:9px;width:100%;font-size:10px;color:#68758d}.formula b{color:#3e7bfa}.calendar-head,.calendar-grid{display:grid;grid-template-columns:repeat(7,1fr)}.calendar-head>div{padding:10px;border-right:1px solid #edf1f5}.calendar-head span,.calendar-head b{display:block}.calendar-head span{font-size:8px;color:#8d99ad}.calendar-head b{font:600 19px "Space Grotesk"}.calendar-grid{min-height:360px;border-top:1px solid #edf1f5}.calendar-day{min-width:0;border-right:1px solid #edf1f5;padding:7px;display:grid;align-content:start;gap:6px}.calendar-day button{background:#f8faff;border:1px solid #e9eef7;border-radius:7px;padding:7px;text-align:left}.calendar-day button i{width:5px;height:5px;border-radius:50%;display:inline-block;margin-right:5px}.calendar-day button span{font-size:8px;font-weight:600}.calendar-day button small{display:block;font-size:7px;color:#8a96aa;margin-top:3px}.notification-list{display:grid;gap:9px;max-width:800px}.notification-list .card{display:flex;gap:13px}.note-dot{width:8px;height:8px;border-radius:50%;margin-top:5px;background:#22c55e}.note-dot.high{background:#ef4444}.note-dot.medium{background:#f5a623}.notification-list b{font-size:12px}.notification-list p{font-size:10px;color:#6d7a91;margin:4px 0}.notification-list small{font-size:8px;color:#a0aabc}.profile-card{max-width:700px;display:grid;grid-template-columns:auto 1fr;gap:12px 16px;align-items:center}.avatar{width:62px;height:62px;border-radius:17px;background:#eaf0ff;color:#3e7bfa;display:grid;place-items:center;font:700 18px "Space Grotesk"}.profile-card h2{font:600 18px "Space Grotesk";margin:0 0 7px}.profile-fields{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px}.profile-fields div{background:#f8f9fc;border:1px solid #edf0f5;padding:11px;border-radius:8px}.profile-fields span,.profile-fields b{display:block}.profile-fields span{font-size:8px;color:#8d99ad;text-transform:uppercase}.profile-fields b{font-size:10px;margin-top:4px}.danger-btn{grid-column:1/-1;background:#fff0f1;color:#dc3345;justify-self:start}.student-progress{display:grid;grid-template-columns:30px 1fr 40px;gap:10px;align-items:center;padding:10px 0;border-top:1px solid #eef1f5}.student-avatar{width:29px;height:29px;border-radius:8px;background:#eef4ff;color:#3e7bfa;display:grid;place-items:center;font-size:8px;font-weight:700}.student-progress b,.student-progress span{display:block}.student-progress b{font-size:10px}.student-progress span{font-size:8px;color:#9aa6ba;margin-bottom:5px}.student-progress strong{font-size:10px}.activity p{font-size:10px;border-bottom:1px solid #eef1f5;padding:10px 0;margin:0;color:#68758d}.activity b{color:#24334f}
.login{min-height:100vh;display:grid;place-items:center;background:#080d18;position:relative;overflow:hidden}.login-glow{position:absolute;width:650px;height:650px;border-radius:50%;background:radial-gradient(circle,#20396f 0,transparent 65%);opacity:.55;top:-260px;right:-160px}.login-card{position:relative;width:min(470px,calc(100% - 30px));background:rgba(14,22,38,.95);border:1px solid #27334c;border-radius:20px;padding:34px;box-shadow:0 30px 100px rgba(0,0,0,.4);color:#fff}.login-card .brand{margin-bottom:38px}.login-card h1{font:700 32px/1.12 "Space Grotesk";margin:8px 0}.login-card h1 em{color:#77a0ff;font-style:normal}.login-card p{line-height:1.7;margin-bottom:25px}.login-card label{display:block;color:#9ba8bd;font-size:10px;font-weight:700;margin:13px 0 6px}.login-card input,.login-card select,.modal input,.modal select,.modal textarea{width:100%;border:1px solid #2a3751;background:#111a2c;color:inherit;border-radius:9px;padding:10px 11px;outline:none;font-size:12px}.login-card input:focus,.modal input:focus,.modal textarea:focus{border-color:#5d87f7}.role-switch{display:grid;grid-template-columns:repeat(3,1fr);background:#111a2b;border:1px solid #27344b;border-radius:9px;padding:3px;margin-top:13px}.role-switch button{background:none;color:#7f8da5;border-radius:7px;padding:8px;font-size:10px;text-transform:capitalize}.role-switch button.active{background:#293957;color:#fff}.secure{display:flex;justify-content:center;align-items:center;gap:5px;color:#69778f;font-size:9px;margin-top:17px}
.modal-backdrop{position:fixed;inset:0;background:rgba(4,8,16,.6);display:grid;place-items:center;z-index:50;padding:15px}.modal{width:min(650px,100%);background:#fff;border-radius:15px;padding:22px;color:#10192e;max-height:90vh;overflow:auto}.modal-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px}.modal-head h2{font:700 20px "Space Grotesk";margin:4px 0}.modal .icon-btn{background:#f3f5f9}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.form-grid>div{min-width:0}.form-grid .full{grid-column:1/-1}.modal label{display:block;font-size:9px;font-weight:700;color:#758299;margin-bottom:5px}.modal input,.modal select,.modal textarea{background:#f8f9fc;border-color:#e3e8f0;color:#18233a}.modal textarea{resize:vertical}.modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}
.splash{min-height:100vh;display:flex;flex-direction:column;align-items:center;background:#fff;transition:opacity .5s ease,transform .5s ease}.splash.leaving{opacity:0;transform:translateY(-18px)}.splash-hero{width:100%;background:#141d33;padding:34px 20px 30px;text-align:center;border-radius:0 0 26px 26px;position:relative;overflow:hidden}.splash-hero:before{content:"";position:absolute;width:340px;height:340px;background:radial-gradient(circle,rgba(120,150,220,.25),transparent 65%);top:-180px;right:-90px}.splash-hero h1{position:relative;color:#fff;font:700 24px "Space Grotesk";margin:0}.splash-hero .tagline{position:relative;font-family:"Segoe Script","Brush Script MT",cursive;color:#a9b6d6;font-size:19px;margin-top:10px;letter-spacing:.02em}.splash-icons{display:flex;justify-content:center;gap:26px;margin:34px 0 22px}.splash-icons span{width:62px;height:62px;border-radius:50%;border:1.5px solid #d7deea;display:grid;place-items:center;color:#33415c;background:#fff}.splash-body{max-width:340px;text-align:center;padding:0 24px}.splash-body p{color:#5c6a85;font-size:13px;line-height:1.7;margin:0 0 26px}.splash-cta{background:#9fc2ab;color:#183226;font-weight:700;font-size:14px;padding:14px 34px;border-radius:11px;transition:transform .18s ease,box-shadow .18s ease}.splash-cta:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(90,140,110,.35)}.splash-cta:active{transform:translateY(0) scale(.97)}
@media(max-width:1050px){.stats{grid-template-columns:repeat(2,1fr)}.grid-2,.planner-grid{grid-template-columns:1fr}.assignment-row{grid-template-columns:6px 1fr 105px 80px}.row-actions{display:none}.grid-3{grid-template-columns:1fr}}
@media(max-width:760px){.sidebar{transform:translateX(-100%);transition:.25s}.sidebar.mobile-open{transform:translateX(0)}.acc-root main{margin-left:0;width:100%}.header{padding:0 15px}.menu{display:grid;margin-right:9px}.header>div:first-of-type{margin-right:auto}.header-actions .search{display:none}.page{padding:21px 15px}.hero,.page-title{align-items:flex-start;flex-direction:column}.hero h1,.page-title h1{font-size:24px}.stats{grid-template-columns:1fr 1fr;gap:9px}.card{padding:15px}.assignment-row{grid-template-columns:6px 1fr}.row-due,.row-progress{grid-column:2;text-align:left}.row-progress{max-width:180px}.form-grid{grid-template-columns:1fr}.form-grid .full{grid-column:auto}.profile-fields{grid-template-columns:1fr}.calendar-head b{font-size:14px}.calendar-grid{min-height:300px}.calendar-day button span{font-size:7px}.login-card{padding:25px}.login-card h1{font-size:28px}}
`;

const SUBJECTS = {
  Mathematics: { color: "#3E7BFA", teacher: "Ms. Farrow" },
  Cybersecurity: { color: "#8B5CF6", teacher: "Mr. Ahmed" },
  Biology: { color: "#22C55E", teacher: "Dr. Lindqvist" },
  Chemistry: { color: "#EF4444", teacher: "Mrs. Novak" },
  "Computer Science": { color: "#F5A623", teacher: "Mr. Osei" },
  English: { color: "#0EA5A4", teacher: "Ms. Bryant" }
};

const seedAssignments = [
  { id: "a1", subject: "Cybersecurity", title: "Security Audit", teacher: "Mr. Ahmed", due: "2026-08-22", priority: "High", difficulty: "Hard", type: "Project", status: "overdue", progress: 40, estTime: 120, description: "Audit the sample network topology, identify six vulnerabilities and propose mitigations." },
  { id: "a2", subject: "Mathematics", title: "Homework 4 — Derivatives", teacher: "Ms. Farrow", due: "2026-08-24", priority: "High", difficulty: "Medium", type: "Homework", status: "in-progress", progress: 65, estTime: 45, description: "Complete problems 12–34 and show full working for chain-rule questions." },
  { id: "a3", subject: "Chemistry", title: "Titration Lab Report", teacher: "Mrs. Novak", due: "2026-08-25", priority: "Medium", difficulty: "Medium", type: "Lab Report", status: "todo", progress: 10, estTime: 60, description: "Write the acid-base titration report with data, graph and error analysis." },
  { id: "a4", subject: "Cybersecurity", title: "Threat Model & Security Audit", teacher: "Mr. Ahmed", due: "2026-08-27", priority: "High", difficulty: "Medium", type: "Project", status: "in-progress", progress: 30, estTime: 90, description: "Build a STRIDE threat model for a small e-commerce application." },
  { id: "a5", subject: "Biology", title: "Research Project — Cell Signalling", teacher: "Dr. Lindqvist", due: "2026-08-29", priority: "Medium", difficulty: "Hard", type: "Project", status: "todo", progress: 5, estTime: 150, description: "Research a cell-signalling pathway and prepare a short paper with four sources." },
  { id: "a6", subject: "Computer Science", title: "Sorting Algorithms Project", teacher: "Mr. Osei", due: "2026-09-02", priority: "Medium", difficulty: "Medium", type: "Project", status: "todo", progress: 0, estTime: 100, description: "Implement and benchmark three sorting algorithms and compare their practical complexity." },
  { id: "a7", subject: "English", title: "Essay — Unreliable Narrators", teacher: "Ms. Bryant", due: "2026-08-20", priority: "Low", difficulty: "Easy", type: "Essay", status: "completed", progress: 100, estTime: 90, description: "Write a 1200-word essay analysing narrative reliability.", completedOn: "2026-08-19" }
];

const roster = [
  { id: "s1", name: "Mohamed Nasser", classOf: "11-A", completion: 82, code: "STU-4471", active: true },
  { id: "s2", name: "Layla Haddad", classOf: "11-A", completion: 94, code: "STU-4472", active: true },
  { id: "s3", name: "Youssef Karam", classOf: "11-A", completion: 58, code: "STU-4473", active: true },
  { id: "s4", name: "Nour El-Sayed", classOf: "11-B", completion: 71, code: "STU-4474", active: true },
  { id: "s5", name: "Adam Reyes", classOf: "11-B", completion: 88, code: "STU-4475", active: true }
];

const priorityScore = { High: 3, Medium: 2, Low: 1 };
const today = "2026-08-24";

function daysUntil(date) {
  return Math.round((new Date(date + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000);
}
function dueLabel(date) {
  const d = daysUntil(date);
  if (d === 0) return "Due today";
  if (d === 1) return "Due tomorrow";
  if (d > 1) return `Due in ${d} days`;
  if (d === -1) return "1 day overdue";
  return `${Math.abs(d)} days overdue`;
}
function uid() { return Math.random().toString(36).slice(2, 9); }

function Pill({ children, color = "#3E7BFA" }) {
  return <span className="pill" style={{ color, background: `${color}16` }}>{children}</span>;
}
function Progress({ value }) {
  return <div className="progress"><span style={{ width: `${value}%` }} /></div>;
}
function Card({ children, className = "" }) { return <section className={`card ${className}`}>{children}</section>; }

function Splash({ onStart }) {
  const [leaving, setLeaving] = useState(false);
  const go = () => {
    setLeaving(true);
    setTimeout(onStart, 450);
  };
  return (
    <div className={`splash ${leaving ? "leaving" : ""}`}>
      <div className="splash-hero">
        <h1>EduTrack Solutions</h1>
        <div className="tagline">Organize , track , succeed</div>
      </div>
      <div className="splash-icons">
        <span><BookOpen size={26} /></span>
        <span><CalendarDays size={26} /></span>
        <span><Clock3 size={26} /></span>
      </div>
      <div className="splash-body">
        <p>Our intuitive platform helps educators and students track tasks and manage deadlines, boost productivity, making homework stress-free and efficient.</p>
        <button className="splash-cta" onClick={go}>Get Started Today</button>
      </div>
    </div>
  );
}

function Login({ onLogin }) {
  const [role, setRole] = useState("student");
  const [school, setSchool] = useState("Riverstone International");
  const [code, setCode] = useState("");
  const valid = role === "student" ? code.trim().length >= 4 : code.trim().length >= 3;
  return (
    <div className="login">
      <div className="login-glow" />
      <div className="login-card">
        <div className="brand big"><div className="brand-mark">AC</div><div><b>Assignment</b><span>Command Center</span></div></div>
        <div className="eyebrow">SCHOOL ACCESS</div>
        <h1>Everything due.<br /><em>One clear place.</em></h1>
        <p className="muted">Your school gives you a private access code. Sign in once and keep assignments, projects, exams and deadlines organized.</p>
        <label>School</label>
        <input value={school} onChange={e => setSchool(e.target.value)} />
        <div className="role-switch">
          {["student", "teacher", "admin"].map(r => <button className={role === r ? "active" : ""} onClick={() => setRole(r)} key={r}>{r}</button>)}
        </div>
        <label>{role === "student" ? "Private student code" : "Access code"}</label>
        <input placeholder={role === "student" ? "e.g. STU-4471" : "e.g. ADMIN-2026"} value={code} onChange={e => setCode(e.target.value)} onKeyDown={e => e.key === "Enter" && valid && onLogin({ role, school })} />
        <button className="primary wide" disabled={!valid} onClick={() => onLogin({ role, school })}>Enter Command Center <ChevronRight size={17} /></button>
        <small className="secure"><ShieldCheck size={14} /> Private school access · demo data stored locally</small>
      </div>
    </div>
  );
}

function Sidebar({ role, active, setActive, onLogout, mobile, setMobile }) {
  const student = [["dashboard", "Dashboard", LayoutDashboard], ["assignments", "Assignments", ClipboardList], ["calendar", "Calendar", CalendarDays], ["planner", "Smart Planner", Sparkles], ["notifications", "Notifications", Bell], ["profile", "Profile", UserRound]];
  const staff = [["dashboard", role === "teacher" ? "Teacher dashboard" : "Administration", LayoutDashboard], ["assignments", "Assignments", ClipboardList], ["calendar", "Calendar", CalendarDays], ["profile", "Profile", UserRound]];
  const nav = role === "student" ? student : staff;
  return (
    <aside className={`sidebar ${mobile ? "mobile-open" : ""}`}>
      <div className="brand"><div className="brand-mark">AC</div><div><b>Assignment</b><span>Command Center</span></div></div>
      <div className="school-chip"><span className="dot" /> Riverstone International</div>
      <nav>{nav.map(([id, label, Icon]) => <button key={id} className={active === id ? "nav-active" : ""} onClick={() => { setActive(id); setMobile(false); }}><Icon size={18} />{label}{id === "notifications" && <span className="nav-count">3</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <button onClick={() => setActive("profile")}><Settings2 size={18} /> Settings</button>
        <button onClick={onLogout} className="logout"><LogOut size={18} /> Sign out</button>
      </div>
    </aside>
  );
}

function Header({ title, onMenu, query, setQuery }) {
  return (
    <header className="header">
      <button className="icon-btn menu" onClick={onMenu}><Menu size={20} /></button>
      <div><div className="eyebrow">MONDAY · AUG 24, 2026</div><h2>{title}</h2></div>
      <div className="header-actions">
        <div className="search"><Search size={16} /><input placeholder="Search assignments..." value={query} onChange={e => setQuery(e.target.value)} /></div>
        <button className="icon-btn"><Bell size={18} /><i /></button>
      </div>
    </header>
  );
}

function Stat({ icon: Icon, label, value, sub }) { return <Card className="stat"><div className="stat-icon"><Icon size={18} /></div><div><b>{value}</b><span>{label}</span><small>{sub}</small></div></Card>; }

function AssignmentRow({ a, onOpen, onToggle, onDelete }) {
  const c = SUBJECTS[a.subject]?.color || "#3E7BFA";
  return (
    <div className="assignment-row">
      <div className="subject-dot" style={{ background: c }} />
      <div className="assignment-main"><div className="row-title">{a.title}</div><div className="row-meta"><Pill color={c}>{a.subject}</Pill><span>{a.type}</span><span>•</span><span>{a.teacher}</span></div></div>
      <div className="row-due"><b className={a.status === "overdue" ? "danger" : ""}>{dueLabel(a.due)}</b><span>{a.estTime || 0} min</span></div>
      <div className="row-progress"><Progress value={a.progress} /><span>{a.progress}%</span></div>
      <div className="row-actions"><button onClick={() => onToggle(a)} title="Toggle complete"><CheckCircle2 size={17} /></button><button onClick={() => onOpen(a)}><Edit3 size={16} /></button><button onClick={() => onDelete(a.id)}><Trash2 size={16} /></button></div>
    </div>
  );
}

function Dashboard({ assignments, onOpen }) {
  const overdue = assignments.filter(a => a.status === "overdue");
  const dueSoon = assignments.filter(a => a.status !== "completed" && daysUntil(a.due) >= 0).sort((a, b) => a.due.localeCompare(b.due));
  const completed = assignments.filter(a => a.status === "completed");
  const remaining = assignments.filter(a => a.status !== "completed");
  const pct = Math.round(assignments.reduce((s, a) => s + a.progress, 0) / assignments.length);
  const recommended = [...remaining].sort((a, b) => (priorityScore[b.priority] - priorityScore[a.priority]) || (daysUntil(a.due) - daysUntil(b.due)))[0];
  return (
    <div className="page">
      <div className="hero"><div><div className="eyebrow">YOUR WORKLOAD</div><h1>Good evening, Mohamed.</h1><p className="muted">Here's what needs your attention. We've already sorted the noise.</p></div><button className="primary" onClick={() => onOpen(recommended)}><Sparkles size={16} /> Start recommended</button></div>
      <div className="stats"><Stat icon={AlertTriangle} label="Overdue" value={overdue.length} sub="Needs attention" /><Stat icon={Clock3} label="Due this week" value={dueSoon.length} sub="Upcoming work" /><Stat icon={CheckCircle2} label="Completed" value={completed.length} sub="Nice progress" /><Stat icon={Sparkles} label="Overall progress" value={`${pct}%`} sub="Across all work" /></div>
      <div className="grid-2">
        <Card><div className="card-head"><div><h3>Priority queue</h3><span className="muted">The most important work first</span></div><button className="text-btn" onClick={() => onOpen(recommended)}>Open planner <ChevronRight size={14} /></button></div>
          <div className="queue">{[...remaining].sort((a, b) => (priorityScore[b.priority] - priorityScore[a.priority]) || (daysUntil(a.due) - daysUntil(b.due))).slice(0, 5).map(a => <AssignmentRow key={a.id} a={a} onOpen={onOpen} onToggle={() => {}} onDelete={() => {}} />)}</div>
        </Card>
        <Card><div className="card-head"><div><h3>Recommended next</h3><span className="muted">Based on deadline, priority and effort</span></div><Sparkles size={18} /></div>
          {recommended && <div className="recommend"><Pill color={SUBJECTS[recommended.subject]?.color}>{recommended.subject.toUpperCase()}</Pill><h3>{recommended.title}</h3><p>{recommended.description}</p><div className="recommend-score"><b>{dueLabel(recommended.due)}</b><span>{recommended.priority} priority · {recommended.estTime} min · {recommended.difficulty}</span></div><button className="primary" onClick={() => onOpen(recommended)}>Open assignment</button></div>}
        </Card>
      </div>
      <div className="grid-3"><Card><div className="card-head"><h3>Progress overview</h3></div><div className="donut-wrap"><div className="donut" style={{ "--p": `${pct * 3.6}deg` }}><div><b>{pct}%</b><span>complete</span></div></div></div><div className="legend"><span><i /> {completed.length} completed</span><span><i /> {remaining.length} remaining</span></div></Card>
      <Card className="wide-card"><div className="card-head"><div><h3>Upcoming deadlines</h3><span className="muted">Next 7 days</span></div><CalendarDays size={18} /></div><div className="deadline-list">{dueSoon.slice(0, 5).map(a => <div className="deadline" key={a.id}><div className="date-box"><b>{new Date(a.due + "T00:00:00").getDate()}</b><span>{new Date(a.due + "T00:00:00").toLocaleString("en", { month: "short" })}</span></div><div><b>{a.title}</b><span>{a.subject} · {a.estTime} min</span></div><Pill color={SUBJECTS[a.subject]?.color}>{a.priority}</Pill></div>)}</div></Card></div>
    </div>
  );
}

function Assignments({ assignments, setAssignments, onOpen, query }) {
  const [filter, setFilter] = useState("all");
  const list = assignments.filter(a => (filter === "all" || a.status === filter) && (`${a.title} ${a.subject} ${a.teacher}`.toLowerCase().includes(query.toLowerCase())));
  const toggle = a => setAssignments(prev => prev.map(x => x.id === a.id ? { ...x, status: x.status === "completed" ? "in-progress" : "completed", progress: x.status === "completed" ? Math.max(0, a.progress - 1) : 100 } : x));
  return (
    <div className="page">
      <div className="page-title"><div><div className="eyebrow">WORKSPACE</div><h1>Assignments</h1><p className="muted">One searchable list for every deadline and task.</p></div><button className="primary" onClick={() => onOpen(null)}><Plus size={16} /> New assignment</button></div>
      <div className="filterbar">{["all", "todo", "in-progress", "overdue", "completed"].map(x => <button className={filter === x ? "active" : ""} onClick={() => setFilter(x)} key={x}>{x === "all" ? "All" : x === "todo" ? "Not started" : x === "in-progress" ? "In progress" : x[0].toUpperCase() + x.slice(1)}</button>)}</div>
      <Card className="table-card">{list.length ? list.map(a => <AssignmentRow key={a.id} a={a} onOpen={onOpen} onToggle={toggle} onDelete={id => setAssignments(p => p.filter(x => x.id !== id))} />) : <div className="empty"><ClipboardList size={30} /><h3>No assignments found</h3><p>Try another filter or search term.</p></div>}</Card>
    </div>
  );
}

function Planner({ assignments, onOpen }) {
  const items = assignments.filter(a => a.status !== "completed").sort((a, b) => (priorityScore[b.priority] - priorityScore[a.priority]) || (daysUntil(a.due) - daysUntil(b.due)));
  let remaining = 180;
  return (
    <div className="page">
      <div className="page-title"><div><div className="eyebrow">INTELLIGENT PLANNING</div><h1>Smart Planner</h1><p className="muted">A practical study queue generated from urgency, priority and estimated effort.</p></div><div className="ai-badge"><Sparkles size={15} /> Smart ranking active</div></div>
      <div className="planner-grid">
        <Card><div className="card-head"><div><h3>Today's focus</h3><span className="muted">Suggested 3-hour work block</span></div></div>
          {items.map((a, i) => { const take = Math.min(remaining, a.estTime); remaining -= take; return (
            <div className={`plan-item ${i < 2 ? "focus" : ""}`} key={a.id}><div className="plan-number">{i + 1}</div><div className="plan-body"><div><Pill color={SUBJECTS[a.subject]?.color}>{a.subject}</Pill><b>{a.title}</b></div><span>{take} min suggested · {dueLabel(a.due)}</span><Progress value={a.progress} /></div><button className="icon-btn" onClick={() => onOpen(a)}><ChevronRight size={17} /></button></div>
          ); })}
        </Card>
        <Card className="why-card"><Sparkles size={25} /><h3>Why this order?</h3><p>The planner puts overdue and high-priority work first, then considers the nearest deadline and estimated time.</p><div className="formula"><span>Priority</span><b>+</b><span>Deadline</span><b>+</b><span>Effort</span></div></Card>
      </div>
    </div>
  );
}

function CalendarView({ assignments, onOpen }) {
  const dates = [24, 25, 26, 27, 28, 29, 30];
  return (
    <div className="page">
      <div className="page-title"><div><div className="eyebrow">DEADLINE MAP</div><h1>Calendar</h1><p className="muted">A weekly view of everything coming up.</p></div></div>
      <Card><div className="calendar-head">{["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d, i) => <div key={d}><span>{d}</span><b>{dates[i]}</b></div>)}</div>
        <div className="calendar-grid">{dates.map(day => <div className="calendar-day" key={day}>{assignments.filter(a => Number(a.due.slice(-2)) === day).map(a => <button key={a.id} onClick={() => onOpen(a)}><i style={{ background: SUBJECTS[a.subject]?.color }} /><span>{a.title}</span><small>{a.estTime}m</small></button>)}</div>)}</div>
      </Card>
    </div>
  );
}

function Notifications() {
  const notes = [["High", "Math deadline is today", "Homework 4 — Derivatives is due today.", "Now"], ["High", "New assignment added", "Threat Model & Security Audit was assigned by Mr. Ahmed.", "2h ago"], ["Medium", "Upcoming deadline", "Titration Lab Report is due tomorrow.", "Yesterday"], ["Low", "Nice work", "You completed Essay — Unreliable Narrators.", "Aug 19"]];
  return (
    <div className="page">
      <div className="page-title"><div><div className="eyebrow">UPDATES</div><h1>Notifications</h1><p className="muted">Important changes without the inbox chaos.</p></div></div>
      <div className="notification-list">{notes.map(([p, t, d, time], i) => <Card key={i}><div className={`note-dot ${p.toLowerCase()}`} /><div><b>{t}</b><p>{d}</p><small>{time}</small></div></Card>)}</div>
    </div>
  );
}

function Profile({ role, onLogout }) {
  return (
    <div className="page">
      <div className="page-title"><div><div className="eyebrow">ACCOUNT</div><h1>Profile & settings</h1><p className="muted">Your identity and preferences.</p></div></div>
      <Card className="profile-card"><div className="avatar">MN</div><div><h2>Mohamed Nasser</h2><Pill color="#3E7BFA">{role}</Pill></div>
        <div className="profile-fields"><div><span>Student ID</span><b>RIS-2026-3381</b></div><div><span>Class</span><b>11-A</b></div><div><span>School</span><b>Riverstone International</b></div><div><span>Private code</span><b>•••• •••• 4471</b></div></div>
        <button className="danger-btn" onClick={onLogout}><LogOut size={16} /> Sign out</button>
      </Card>
    </div>
  );
}

function StaffDashboard({ role, assignments }) {
  const avg = Math.round(roster.reduce((s, x) => s + x.completion, 0) / roster.length);
  return (
    <div className="page">
      <div className="hero"><div><div className="eyebrow">{role === "admin" ? "ADMINISTRATION" : "TEACHER WORKSPACE"}</div><h1>{role === "admin" ? "School command center" : "Class command center"}</h1><p className="muted">Manage the work pipeline and see progress at a glance.</p></div></div>
      <div className="stats"><Stat icon={Users} label="Students" value={role === "admin" ? "1,284" : "42"} sub="Active" /><Stat icon={GraduationCap} label="Teachers" value={role === "admin" ? "76" : "—"} sub={role === "admin" ? "Across school" : "Your account"} /><Stat icon={ClipboardList} label="Assignments" value={assignments.length} sub="In workspace" /><Stat icon={CheckCircle2} label="Avg completion" value={`${avg}%`} sub="Class roster" /></div>
      <div className="grid-2">
        <Card><div className="card-head"><h3>Class progress</h3><Users size={18} /></div>{roster.map(s => <div className="student-progress" key={s.id}><div className="student-avatar">{s.name.split(" ").map(x => x[0]).join("")}</div><div><b>{s.name}</b><span>{s.classOf}</span><Progress value={s.completion} /></div><strong>{s.completion}%</strong></div>)}</Card>
        <Card><div className="card-head"><h3>Activity log</h3><Clock3 size={18} /></div><div className="activity"><p><b>Mr. Ahmed</b> created "Threat Model & Security Audit"</p><p><b>Ms. Farrow</b> updated Homework 4 deadline</p><p><b>Admin</b> viewed a private student code</p><p><b>Mrs. Novak</b> joined the school workspace</p></div></Card>
      </div>
    </div>
  );
}

function Editor({ item, onClose, onSave }) {
  const [form, setForm] = useState(item || { subject: "Mathematics", title: "", teacher: "Ms. Farrow", due: today, priority: "Medium", difficulty: "Medium", type: "Homework", status: "todo", progress: 0, estTime: 30, description: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="modal-backdrop"><div className="modal">
      <div className="modal-head"><div><div className="eyebrow">{item ? "EDIT ASSIGNMENT" : "NEW ASSIGNMENT"}</div><h2>{item ? item.title : "Create a task"}</h2></div><button className="icon-btn" onClick={onClose}><X /></button></div>
      <div className="form-grid">
        <div><label>Title</label><input value={form.title} onChange={e => set("title", e.target.value)} autoFocus /></div>
        <div><label>Subject</label><select value={form.subject} onChange={e => set("subject", e.target.value)}>{Object.keys(SUBJECTS).map(x => <option key={x}>{x}</option>)}</select></div>
        <div><label>Due date</label><input type="date" value={form.due} onChange={e => set("due", e.target.value)} /></div>
        <div><label>Estimated minutes</label><input type="number" min="5" value={form.estTime} onChange={e => set("estTime", Number(e.target.value))} /></div>
        <div><label>Priority</label><select value={form.priority} onChange={e => set("priority", e.target.value)}><option>High</option><option>Medium</option><option>Low</option></select></div>
        <div><label>Difficulty</label><select value={form.difficulty} onChange={e => set("difficulty", e.target.value)}><option>Easy</option><option>Medium</option><option>Hard</option></select></div>
        <div><label>Type</label><select value={form.type} onChange={e => set("type", e.target.value)}><option>Homework</option><option>Project</option><option>Quiz</option><option>Exam</option><option>Lab Report</option><option>Essay</option></select></div>
        <div><label>Progress %</label><input type="number" min="0" max="100" value={form.progress} onChange={e => set("progress", Math.min(100, Math.max(0, Number(e.target.value))))} /></div>
        <div className="full"><label>Description</label><textarea rows="4" value={form.description} onChange={e => set("description", e.target.value)} /></div>
      </div>
      <div className="modal-actions"><button className="secondary" onClick={onClose}>Cancel</button><button className="primary" onClick={() => onSave({ ...form, id: item?.id || uid(), teacher: form.teacher || SUBJECTS[form.subject].teacher, status: form.progress === 100 ? "completed" : form.status })}>Save assignment</button></div>
    </div></div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [session, setSession] = useState(null);
  const [assignments, setAssignments] = useState(seedAssignments);
  const [active, setActive] = useState("dashboard");
  const [query, setQuery] = useState("");
  const [editor, setEditor] = useState(undefined);
  const [mobile, setMobile] = useState(false);

  if (screen === "splash") return <div className="acc-root"><style>{STYLES}</style><Splash onStart={() => setScreen("login")} /></div>;

  if (!session) return <div className="acc-root"><style>{STYLES}</style><Login onLogin={setSession} /></div>;

  const title = { dashboard: "Dashboard", assignments: "Assignments", calendar: "Calendar", planner: "Smart Planner", notifications: "Notifications", profile: "Profile & settings" }[active] || "Command Center";
  const save = a => { setAssignments(p => p.some(x => x.id === a.id) ? p.map(x => x.id === a.id ? a : x) : [...p, a]); setEditor(undefined); };
  const open = a => setEditor(a || {});
  const toggleLogout = () => { setSession(null); setActive("dashboard"); };

  let content;
  if (session.role !== "student" && active === "dashboard") content = <StaffDashboard role={session.role} assignments={assignments} />;
  else if (active === "dashboard") content = <Dashboard assignments={assignments} onOpen={open} />;
  else if (active === "assignments") content = <Assignments assignments={assignments} setAssignments={setAssignments} onOpen={open} query={query} />;
  else if (active === "planner") content = <Planner assignments={assignments} onOpen={open} />;
  else if (active === "calendar") content = <CalendarView assignments={assignments} onOpen={open} />;
  else if (active === "notifications") content = <Notifications />;
  else content = <Profile role={session.role} onLogout={toggleLogout} />;

  return (
    <div className="acc-root">
      <style>{STYLES}</style>
      <div className="app">
        <Sidebar role={session.role} active={active} setActive={setActive} onLogout={toggleLogout} mobile={mobile} setMobile={setMobile} />
        <main>
          <Header title={title} onMenu={() => setMobile(true)} query={query} setQuery={setQuery} />
          {content}
        </main>
        {editor !== undefined && <Editor item={editor?.id ? editor : null} onClose={() => setEditor(undefined)} onSave={save} />}
      </div>
    </div>
  );
}
