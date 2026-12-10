import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity, ArrowLeftRight, BadgeCheck, Bell, Boxes, Building2,
  Check, ChevronDown, CircleHelp, ClipboardCheck, FileCheck2,
  Fingerprint, Home, LogOut, Menu, PackageCheck, Pill, Plus,
  QrCode, ScanLine, Search, Settings, ShieldCheck, Store,
  Truck, User, Users, X, Clock3, UserPlus, Mail, MapPin, Save,
  CheckCircle2, Database, LockKeyhole, SlidersHorizontal, Eye, EyeOff,
  LogIn, KeyRound, Factory, ChevronRight
} from 'lucide-react';
import './styles.css';

const navItems = [
  { id: 'dashboard', label: 'Overview', icon: Home },
  { id: 'medicines', label: 'Medicines', icon: Pill },
  { id: 'transfers', label: 'Transfers', icon: ArrowLeftRight, badge: 3 },
  { id: 'licenses', label: 'Licences', icon: FileCheck2 },
  { id: 'partners', label: 'Supply partners', icon: Building2 },
];

const managementItems = [
  { id: 'team', label: 'Team & access', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const roleProfiles = {
  administrator: { label:'Administrator', short:'Admin', description:'Full platform and access management', pages:['dashboard','medicines','transfers','licenses','partners','team','settings'], canBatch:true, canTransfer:true, canLicence:true, canPartner:true },
  regulator: { label:'Government regulator', short:'Regulator', description:'Licensing, inspection and audit access', pages:['dashboard','medicines','transfers','licenses','partners'], canBatch:false, canTransfer:false, canLicence:true, canPartner:true },
  manufacturer: { label:'Manufacturer', short:'Manufacturer', description:'Batch registration and outbound custody', pages:['dashboard','medicines','transfers','partners'], canBatch:true, canTransfer:true, canLicence:false, canPartner:false },
  pharmacy: { label:'Licensed pharmacy', short:'Pharmacy', description:'Receipt, verification and dispensing', pages:['dashboard','medicines','transfers','partners'], canBatch:false, canTransfer:true, canLicence:false, canPartner:false },
};

const demoAccounts = [
  { role:'administrator', name:'Sarah Bennett', initials:'SB', email:'admin@medtrace.demo', organisation:'UK Medicines Authority' },
  { role:'regulator', name:'James Okafor', initials:'JO', email:'regulator@medtrace.demo', organisation:'UK Medicines Authority' },
  { role:'manufacturer', name:'Amelia Hughes', initials:'AH', email:'manufacturer@medtrace.demo', organisation:'WCK Manufacturing UK' },
  { role:'pharmacy', name:'Daniel Morris', initials:'DM', email:'pharmacy@medtrace.demo', organisation:'GreenCross Pharmacy' },
];

const demoPassword = 'Demo@123';

const initialMedicines = [
  { name: 'Amoxicillin 500 mg', id: 'MED-8F4A-92CD-71B0', batch: 'AMX-240901', owner: 'GreenCross Pharmacy', status: 'In stock', date: '08 Dec 2026' },
  { name: 'Atorvastatin 20 mg', id: 'MED-2C91-76EF-A305', batch: 'ATV-241114', owner: 'Northline Distribution', status: 'In transit', date: '08 Dec 2026' },
  { name: 'Metformin 500 mg', id: 'MED-7D20-11BA-C934', batch: 'MET-240827', owner: 'HealthFirst Pharmacy', status: 'Dispensed', date: '07 Dec 2026' },
  { name: 'Azithromycin 250 mg', id: 'MED-5A18-40ED-F219', batch: 'AZI-241120', owner: 'Central Medical Depot', status: 'In stock', date: '07 Dec 2026' },
];

const activities = [
  { icon: PackageCheck, title: 'Batch released', text: 'Amoxicillin 500 mg · AMX-240901', time: '12 min ago', tone: 'green' },
  { icon: Truck, title: 'Custody transfer completed', text: 'Northline Distribution → GreenCross Pharmacy', time: '38 min ago', tone: 'blue' },
  { icon: BadgeCheck, title: 'Licence renewed', text: 'WCK Manufacturing · LIC-MFG-2094', time: '2 hrs ago', tone: 'violet' },
  { icon: ScanLine, title: 'Consumer verification', text: 'Metformin 500 mg verified in Manchester', time: '3 hrs ago', tone: 'amber' },
];

const initialLicenses = [
  { holder: 'WCK Manufacturing UK', type: 'Manufacturer', number: 'LIC-MFG-2094', scope: '7 drug types', expiry: '30 Nov 2027', status: 'Active' },
  { holder: 'Northline Distribution', type: 'Wholesaler', number: 'LIC-DST-1182', scope: 'National', expiry: '18 Jun 2027', status: 'Active' },
  { holder: 'GreenCross Pharmacy', type: 'Pharmacy', number: 'LIC-PHM-4821', scope: 'Retail', expiry: '22 Feb 2027', status: 'Review due' },
];

const initialTransfers = [
  { id: 'TRF-20491', medicine: 'Amoxicillin 500 mg', batch: 'AMX-240901', from: 'WCK Manufacturing UK', to: 'Northline Distribution', qty: '4,800 units', date: '10 Dec 2026', status: 'Completed' },
  { id: 'TRF-20488', medicine: 'Atorvastatin 20 mg', batch: 'ATV-241114', from: 'Northline Distribution', to: 'GreenCross Pharmacy', qty: '240 units', date: '10 Dec 2026', status: 'In transit' },
  { id: 'TRF-20472', medicine: 'Metformin 500 mg', batch: 'MET-240827', from: 'HealthFirst Pharmacy', to: 'Consumer · Verified sale', qty: '1 unit', date: '09 Dec 2026', status: 'Completed' },
  { id: 'TRF-20463', medicine: 'Azithromycin 250 mg', batch: 'AZI-241120', from: 'Central Medical Depot', to: 'CityCare Pharmacy', qty: '180 units', date: '09 Dec 2026', status: 'Awaiting receipt' },
];

const initialPartners = [
  { name: 'WCK Manufacturing UK', type: 'Manufacturer', location: 'Wrexham, Wales', licence: 'LIC-MFG-2094', units: '42,680', status: 'Verified' },
  { name: 'Northline Distribution', type: 'Wholesaler', location: 'Leeds, England', licence: 'LIC-DST-1182', units: '36,214', status: 'Verified' },
  { name: 'GreenCross Pharmacy', type: 'Pharmacy', location: 'Manchester, England', licence: 'LIC-PHM-4821', units: '8,420', status: 'Verified' },
  { name: 'HealthFirst Pharmacy', type: 'Pharmacy', location: 'Birmingham, England', licence: 'LIC-PHM-3917', units: '6,105', status: 'Review due' },
  { name: 'Central Medical Depot', type: 'Distributor', location: 'London, England', licence: 'LIC-DST-2510', units: '18,906', status: 'Verified' },
];

const initialTeam = [
  { name: 'Sarah Bennett', initials: 'SB', email: 'sarah.bennett@ukma.demo', role: 'Compliance officer', access: 'Administrator', status: 'Active' },
  { name: 'James Okafor', initials: 'JO', email: 'james.okafor@ukma.demo', role: 'Senior inspector', access: 'Regulator', status: 'Active' },
  { name: 'Emma Wilson', initials: 'EW', email: 'emma.wilson@ukma.demo', role: 'Licence manager', access: 'Editor', status: 'Active' },
  { name: 'Tom Reynolds', initials: 'TR', email: 'tom.reynolds@ukma.demo', role: 'Audit analyst', access: 'Viewer', status: 'Invited' },
];

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('admin@medtrace.demo');
  const [password, setPassword] = useState(demoPassword);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const selected = demoAccounts.find(a => a.email === email);
  const choose = (account) => { setEmail(account.email); setPassword(demoPassword); setError(''); };
  const submit = (e) => { e.preventDefault(); const account = demoAccounts.find(a => a.email.toLowerCase() === email.trim().toLowerCase()); if (!account || password !== demoPassword) { setError('Email or password is incorrect. Choose a demo account below.'); return; } onLogin(account); };
  return <main className="login-page">
    <section className="login-story">
      <Logo/>
      <div className="story-content"><p className="login-kicker">Secure pharmaceutical traceability</p><h1>One trusted record for every medicine.</h1><p>Protect the supply chain from manufacture to final sale with verified identities, accountable custody and role-based access.</p>
        <div className="trust-list"><span><ShieldCheck/><b>Verified organisations</b><small>Only licensed participants enter the network.</small></span><span><Fingerprint/><b>Immutable audit history</b><small>Every action is attributed and timestamped.</small></span><span><KeyRound/><b>Least-privilege access</b><small>Each role sees only the tools it needs.</small></span></div>
      </div>
      <p className="login-footnote">MedTrace demonstration · Illustrative data only</p>
    </section>
    <section className="login-panel"><div className="login-box"><span className="login-shield"><LockKeyhole/></span><p className="eyebrow">Authorised access</p><h2>Welcome back</h2><p className="login-copy">Sign in to your organisation’s secure workspace.</p>
      <form onSubmit={submit}><label><span>Work email</span><div className="login-input"><Mail/><input type="email" value={email} onChange={e=>{setEmail(e.target.value);setError('')}}/></div></label><label><span>Password</span><div className="login-input"><LockKeyhole/><input type={showPassword?'text':'password'} value={password} onChange={e=>{setPassword(e.target.value);setError('')}}/><button type="button" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff/>:<Eye/>}</button></div></label>{error && <div className="login-error">{error}</div>}<button className="login-submit" type="submit"><LogIn/>Sign in securely</button></form>
      <div className="demo-divider"><span>Demo roles</span></div><div className="role-picker">{demoAccounts.map(a => { const meta=roleProfiles[a.role]; return <button key={a.role} className={selected?.role===a.role?'selected':''} onClick={()=>choose(a)}><span className={`role-symbol ${a.role}`}>{a.role==='administrator'?<ShieldCheck/>:a.role==='regulator'?<BadgeCheck/>:a.role==='manufacturer'?<Factory/>:<Store/>}</span><span><strong>{meta.label}</strong><small>{a.organisation}</small></span><ChevronRight/></button>})}</div>
      <div className="demo-credentials"><span>Demo password</span><code>{demoPassword}</code></div>
    </div></section>
  </main>;
}

function Logo() {
  return <div className="logo"><span className="logo-mark"><ShieldCheck size={22} /></span><span>med<span>trace</span></span></div>;
}

function StatusPill({ status }) {
  const cls = status.toLowerCase().replaceAll(' ', '-');
  return <span className={`status ${cls}`}><i />{status}</span>;
}

function Sidebar({ active, setActive, open, close, user, permissions, onLogout }) {
  return <>
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="side-head"><Logo /><button className="icon-button close-side" onClick={close}><X size={20} /></button></div>
      <div className="org-card">
        <span className="org-icon"><Building2 size={18} /></span>
        <div><strong>{user.organisation}</strong><small>{permissions.label} workspace</small></div>
        <ChevronDown size={16} />
      </div>
      <nav>
        <p className="nav-label">Workspace</p>
        {navItems.filter(item => permissions.pages.includes(item.id)).map(({ id, label, icon: Icon, badge }) =>
          <button key={id} className={active === id ? 'active' : ''} onClick={() => { setActive(id); close(); }}>
            <Icon size={19} /><span>{label}</span>{badge && <b>{badge}</b>}
          </button>
        )}
        {managementItems.some(item => permissions.pages.includes(item.id)) && <p className="nav-label second">Management</p>}
        {managementItems.filter(item => permissions.pages.includes(item.id)).map(({id,label,icon:Icon}) => <button key={id} className={active === id ? 'active' : ''} onClick={() => { setActive(id); close(); }}><Icon size={19}/><span>{label}</span></button>)}
      </nav>
      <div className="side-foot">
        <div className="system-health"><span><Activity size={15} />System health</span><strong><i />Operational</strong></div>
        <div className="profile"><span className="avatar">{user.initials}</span><div><strong>{user.name}</strong><small>{permissions.short}</small></div><button aria-label="Sign out" title="Sign out" onClick={onLogout}><LogOut size={17}/></button></div>
      </div>
    </aside>
    {open && <button className="overlay" aria-label="Close navigation" onClick={close} />}
  </>;
}

function Header({ openSidebar, onVerify, permissions }) {
  return <header className="topbar">
    <button className="icon-button menu" onClick={openSidebar}><Menu size={22} /></button>
    <div className="top-search"><Search size={18} /><input aria-label="Global search" placeholder="Search UUID, batch or organisation..." /><kbd>⌘ K</kbd></div>
    <div className="top-actions">
      <span className="role-chip"><ShieldCheck size={14}/>{permissions.short}</span>
      <button className="public-link" onClick={onVerify}><QrCode size={17} />Public verification</button>
      <button className="icon-button has-dot"><Bell size={20} /></button>
      <button className="help"><CircleHelp size={19} /><span>Help centre</span></button>
    </div>
  </header>;
}

function MetricCard({ icon: Icon, label, value, detail, trend, tone }) {
  return <article className="metric-card">
    <div className={`metric-icon ${tone}`}><Icon size={21} /></div>
    <div className="metric-label">{label}</div>
    <strong className="metric-value">{value}</strong>
    <div className="metric-detail">{trend && <span>{trend}</span>}{detail}</div>
    <div className={`spark ${tone}`}><i /><i /><i /><i /><i /><i /><i /><i /></div>
  </article>;
}

function Overview({ onVerify, onTransfer, medicines, permissions, user }) {
  return <>
    <section className="page-title">
      <div><p className="eyebrow">Wednesday, 10 December · {permissions.label}</p><h1>Good morning, {user.name.split(' ')[0]}</h1><p>Here’s what’s happening across the medicine supply chain.</p></div>
      <div className="title-actions"><button className="secondary" onClick={onVerify}><ScanLine size={18} />Verify medicine</button>{permissions.canTransfer && <button className="primary" onClick={onTransfer}><Plus size={18} />New transfer</button>}</div>
    </section>
    <section className="metrics">
      <MetricCard icon={Pill} label="Medicine units" value="128,492" trend="↑ 12.4%" detail="vs last month" tone="teal" />
      <MetricCard icon={ArrowLeftRight} label="Transfers this month" value="8,204" trend="↑ 8.7%" detail="vs last month" tone="blue" />
      <MetricCard icon={FileCheck2} label="Active licences" value="342" trend="+18" detail="issued this month" tone="violet" />
      <MetricCard icon={ShieldCheck} label="Verification rate" value="99.82%" trend="↑ 0.3%" detail="authentic units" tone="amber" />
    </section>
    <section className="dashboard-grid">
      <article className="panel flow-panel">
        <div className="panel-head"><div><h2>Supply chain flow</h2><p>Units by current custody stage</p></div><button className="select-button">Last 30 days <ChevronDown size={16} /></button></div>
        <div className="flow-chart">
          <div className="flow-step"><span className="flow-icon factory"><Building2 /></span><div><strong>42,680</strong><small>Manufactured</small></div></div>
          <div className="flow-line"><i style={{width:'92%'}} /></div>
          <div className="flow-step"><span className="flow-icon transit"><Truck /></span><div><strong>36,214</strong><small>In distribution</small></div></div>
          <div className="flow-line"><i style={{width:'74%'}} /></div>
          <div className="flow-step"><span className="flow-icon retail"><Store /></span><div><strong>28,906</strong><small>At pharmacy</small></div></div>
          <div className="flow-line"><i style={{width:'55%'}} /></div>
          <div className="flow-step"><span className="flow-icon consumer"><User /></span><div><strong>20,692</strong><small>Dispensed</small></div></div>
        </div>
        <div className="flow-summary"><span><i className="dot green" />95.8% on schedule</span><span><i className="dot amber" />3.6% delayed</span><span><i className="dot red" />0.6% flagged</span></div>
      </article>
      <article className="panel activity-panel">
        <div className="panel-head"><div><h2>Live activity</h2><p>Latest network events</p></div><button className="text-button">View audit log</button></div>
        <div className="activity-list">{activities.map(({icon: Icon, title, text, time, tone}) => <div className="activity-row" key={title}>
          <span className={`activity-icon ${tone}`}><Icon size={18} /></span><div><strong>{title}</strong><p>{text}</p></div><time>{time}</time>
        </div>)}</div>
      </article>
    </section>
    <article className="panel medicine-panel">
      <div className="panel-head"><div><h2>Recently tracked medicines</h2><p>Latest medicine records added or updated</p></div><button className="text-button">View all medicines</button></div>
      <div className="table-wrap"><table><thead><tr><th>Medicine</th><th>Unique identifier</th><th>Batch</th><th>Current custodian</th><th>Status</th><th>Updated</th></tr></thead>
      <tbody>{medicines.map((m) => <tr key={m.id}><td><span className="medicine-name"><span><Pill size={17} /></span><strong>{m.name}</strong></span></td><td><code>{m.id}</code></td><td>{m.batch}</td><td>{m.owner}</td><td><StatusPill status={m.status} /></td><td>{m.date}</td></tr>)}</tbody></table></div>
    </article>
  </>;
}

function SectionTitle({ eyebrow, title, text, action, onAction, icon: Icon = Plus }) {
  return <section className="page-title"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p></div>{action && <button className="primary" onClick={onAction}><Icon size={18}/>{action}</button>}</section>;
}

function MedicinesPage({ medicines, onAdd, onVerify, canBatch }) {
  return <><SectionTitle eyebrow="Product registry" title="Medicine units" text="Register, locate and inspect every serialised medicine unit." action={canBatch?'Register batch':null} onAction={onAdd}/>
    <section className="mini-stats"><div><Pill/><span><strong>{medicines.length}</strong><small>Registered products</small></span></div><div><Boxes/><span><strong>128,492</strong><small>Serialised units</small></span></div><div><CheckCircle2/><span><strong>99.82%</strong><small>Verified authentic</small></span></div></section>
    <article className="panel"><div className="panel-head"><div><h2>Medicine registry</h2><p>All registered batches and current custodians</p></div><div className="panel-tools"><div className="filter-input"><Search size={17}/><input placeholder="Search medicine or UUID..." /></div><button className="secondary compact" onClick={onVerify}><QrCode size={16}/>Verify</button></div></div>
    <div className="table-wrap"><table><thead><tr><th>Medicine</th><th>Unique identifier</th><th>Batch</th><th>Current custodian</th><th>Status</th><th>Updated</th></tr></thead><tbody>{medicines.map(m => <tr key={m.id}><td><span className="medicine-name"><span><Pill size={17}/></span><strong>{m.name}</strong></span></td><td><code>{m.id}</code></td><td>{m.batch}</td><td>{m.owner}</td><td><StatusPill status={m.status}/></td><td>{m.date}</td></tr>)}</tbody></table></div></article></>;
}

function TransfersPage({ transfers, onAdd, canTransfer }) {
  return <><SectionTitle eyebrow="Chain of custody" title="Ownership transfers" text="Track every custody handover with a complete audit trail." action={canTransfer?'Issue transfer':null} onAction={onAdd}/>
    <section className="mini-stats"><div><ArrowLeftRight/><span><strong>{transfers.length}</strong><small>Recent transfers</small></span></div><div><Truck/><span><strong>3</strong><small>Currently in transit</small></span></div><div><ClipboardCheck/><span><strong>98.6%</strong><small>On-time receipt</small></span></div></section>
    <article className="panel"><div className="panel-head"><div><h2>Transfer ledger</h2><p>Recent custody events across the network</p></div><div className="filter-input"><Search size={17}/><input placeholder="Search transfer..." /></div></div><div className="table-wrap"><table><thead><tr><th>Transfer ID</th><th>Medicine / batch</th><th>From</th><th>To</th><th>Quantity</th><th>Date</th><th>Status</th></tr></thead><tbody>{transfers.map(t => <tr key={t.id}><td><code>{t.id}</code></td><td><span className="stacked"><strong>{t.medicine}</strong><small>{t.batch}</small></span></td><td>{t.from}</td><td>{t.to}</td><td>{t.qty}</td><td>{t.date}</td><td><StatusPill status={t.status}/></td></tr>)}</tbody></table></div></article></>;
}

function LicensesPage({ licenses, onAdd, canLicence }) {
  return <><SectionTitle eyebrow="Regulatory controls" title="Licences" text="Authorise and monitor organisations across the pharmaceutical network." action={canLicence?'Issue licence':null} onAction={onAdd}/>
  <section className="mini-stats"><div><FileCheck2/><span><strong>{licenses.length}</strong><small>Shown in demo</small></span></div><div><ShieldCheck/><span><strong>342</strong><small>Active licences</small></span></div><div><Clock3/><span><strong>12</strong><small>Renewals due</small></span></div></section>
  <article className="panel"><div className="panel-head"><div><h2>Organisation licences</h2><p>Authorised entities and regulatory scope</p></div><div className="filter-input"><Search size={17}/><input placeholder="Search licences..." /></div></div>
  <div className="table-wrap"><table><thead><tr><th>Licence holder</th><th>Type</th><th>Licence number</th><th>Authorised scope</th><th>Expiry</th><th>Status</th></tr></thead><tbody>{licenses.map(l => <tr key={l.number}><td><span className="holder"><Building2 size={17}/><strong>{l.holder}</strong></span></td><td>{l.type}</td><td><code>{l.number}</code></td><td>{l.scope}</td><td>{l.expiry}</td><td><StatusPill status={l.status}/></td></tr>)}</tbody></table></div></article></>;
}

function PartnersPage({ partners, onAdd, canPartner }) {
  return <><SectionTitle eyebrow="Verified network" title="Supply partners" text="Manage manufacturers, distributors and pharmacies in one trusted network." action={canPartner?'Add organisation':null} onAction={onAdd}/>
  <div className="partner-grid">{partners.map(p => <article className="partner-card" key={p.licence}><div className="partner-top"><span><Building2 size={22}/></span><StatusPill status={p.status}/></div><h3>{p.name}</h3><p>{p.type}</p><dl><div><dt><MapPin size={14}/>Location</dt><dd>{p.location}</dd></div><div><dt><FileCheck2 size={14}/>Licence</dt><dd>{p.licence}</dd></div><div><dt><Boxes size={14}/>Units in custody</dt><dd>{p.units}</dd></div></dl><button className="card-button">View organisation</button></article>)}</div></>;
}

function TeamPage({ team, onAdd }) {
  return <><SectionTitle eyebrow="Workspace management" title="Team & access" text="Manage team membership, roles and permissions." action="Invite member" onAction={onAdd} icon={UserPlus}/>
  <article className="panel"><div className="panel-head"><div><h2>Workspace members</h2><p>{team.length} people have access to this workspace</p></div><div className="filter-input"><Search size={17}/><input placeholder="Search members..." /></div></div><div className="member-list">{team.map(m => <div className="member-row" key={m.email}><span className="member-avatar">{m.initials}</span><div className="member-person"><strong>{m.name}</strong><small><Mail size={13}/>{m.email}</small></div><div><small className="field-caption">Role</small><strong>{m.role}</strong></div><div><small className="field-caption">Access</small><span className="access-badge"><LockKeyhole size={12}/>{m.access}</span></div><StatusPill status={m.status}/><button className="icon-button"><SlidersHorizontal size={17}/></button></div>)}</div></article></>;
}

function SettingsPage() {
  const [saved, setSaved] = useState(false); const [alerts, setAlerts] = useState({counterfeit:true, transfer:true, expiry:false});
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2200); };
  return <><SectionTitle eyebrow="Workspace management" title="Settings" text="Configure organisation details, notifications and security preferences."/>
  {saved && <div className="saved-banner"><Check size={18}/>Settings saved successfully.</div>}
  <div className="settings-grid"><article className="panel settings-card"><div className="settings-heading"><Building2/><div><h2>Organisation profile</h2><p>Shown across regulatory records and reports.</p></div></div><div className="settings-form"><label><span>Organisation name</span><input defaultValue="UK Medicines Authority"/></label><label><span>Workspace region</span><select defaultValue="United Kingdom"><option>United Kingdom</option><option>European Union</option></select></label><label className="full"><span>Contact email</span><input defaultValue="compliance@ukma.demo"/></label></div></article>
  <article className="panel settings-card"><div className="settings-heading"><Bell/><div><h2>Compliance alerts</h2><p>Choose which events trigger notifications.</p></div></div><div className="toggle-list"><Toggle label="Suspected counterfeit detected" detail="Critical authenticity or UUID mismatch" checked={alerts.counterfeit} onChange={() => setAlerts(a => ({...a,counterfeit:!a.counterfeit}))}/><Toggle label="Transfer awaiting receipt" detail="Custody handover remains unconfirmed" checked={alerts.transfer} onChange={() => setAlerts(a => ({...a,transfer:!a.transfer}))}/><Toggle label="Licence expiry reminders" detail="Notify 60 days before expiry" checked={alerts.expiry} onChange={() => setAlerts(a => ({...a,expiry:!a.expiry}))}/></div></article>
  <article className="panel settings-card"><div className="settings-heading"><Database/><div><h2>Audit & retention</h2><p>Regulatory data policy for this workspace.</p></div></div><div className="settings-form"><label><span>Audit retention</span><select defaultValue="10 years"><option>10 years</option><option>7 years</option><option>Permanent</option></select></label><label><span>Export format</span><select defaultValue="CSV + signed PDF"><option>CSV + signed PDF</option><option>JSON</option></select></label></div></article></div><div className="settings-actions"><button className="primary" onClick={save}><Save size={18}/>Save settings</button></div></>;
}

function Toggle({ label, detail, checked, onChange }) { return <button className="toggle-row" onClick={onChange}><span><strong>{label}</strong><small>{detail}</small></span><i className={checked ? 'on' : ''}><b/></i></button>; }

function VerifyDrawer({ close }) {
  const [query, setQuery] = useState('MED-8F4A-92CD-71B0');
  const [verified, setVerified] = useState(false);
  return <div className="drawer-shell"><button className="drawer-overlay" onClick={close}/><aside className="drawer">
    <div className="drawer-head"><div><span className="drawer-icon"><Fingerprint size={22}/></span><div><p>Public portal</p><h2>Verify a medicine</h2></div></div><button className="icon-button" onClick={close}><X size={20}/></button></div>
    <p className="drawer-intro">Enter the unique identifier printed on the medicine pack to check its authenticity and supply-chain history.</p>
    <label className="field-label">Medicine UUID</label><div className="uuid-input"><QrCode size={20}/><input value={query} onChange={e => {setQuery(e.target.value); setVerified(false)}}/><button onClick={() => setVerified(true)}>Verify</button></div>
    <button className="scan-button"><ScanLine size={18}/>Scan QR code instead</button>
    {verified && <div className="verification-result">
      <div className="verified-banner"><span><Check size={24}/></span><div><small>Verification complete</small><strong>Authentic medicine</strong><p>This unit is registered and its history is intact.</p></div></div>
      <div className="product-card"><div className="product-top"><span><Pill size={23}/></span><div><strong>Amoxicillin 500 mg</strong><p>28 capsules · Prescription only</p></div><StatusPill status="Verified"/></div><dl><div><dt>Manufacturer</dt><dd>WCK Manufacturing UK</dd></div><div><dt>Batch</dt><dd>AMX-240901</dd></div><div><dt>Expiry</dt><dd>30 September 2027</dd></div><div><dt>Current status</dt><dd>At licensed pharmacy</dd></div></dl></div>
      <h3>Verified supply-chain journey</h3><div className="timeline">
        <div><i><Check/></i><span><strong>Manufactured & serialised</strong><small>WCK Manufacturing UK · 02 Dec, 09:14</small></span></div>
        <div><i><Check/></i><span><strong>Quality release approved</strong><small>Batch AMX-240901 · 03 Dec, 16:42</small></span></div>
        <div><i><Truck/></i><span><strong>Transferred to distributor</strong><small>Northline Distribution · 04 Dec, 11:08</small></span></div>
        <div><i><Store/></i><span><strong>Received by pharmacy</strong><small>GreenCross Pharmacy · 08 Dec, 10:26</small></span></div>
      </div>
    </div>}
    {!verified && <div className="verify-placeholder"><ShieldCheck size={36}/><strong>Protected by MedTrace</strong><p>Every check helps keep counterfeit medicines out of the supply chain.</p></div>}
  </aside></div>;
}

function TransferModal({ close, onAdd }) {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({medicine:'Atorvastatin 20 mg', batch:'ATV-241114', quantity:'240 units', receiver:'GreenCross Pharmacy'});
  const submit = () => { onAdd({ id:`TRF-${Math.floor(20500 + Math.random()*400)}`, medicine:form.medicine, batch:form.batch, from:'Northline Distribution', to:form.receiver, qty:form.quantity, date:'10 Dec 2026', status:'Awaiting receipt' }); setDone(true); };
  return <div className="modal-shell"><button className="drawer-overlay" onClick={close}/><div className="modal">
    <div className="modal-head"><div><span><ArrowLeftRight size={21}/></span><div><p>Chain of custody</p><h2>New ownership transfer</h2></div></div><button className="icon-button" onClick={close}><X size={20}/></button></div>
    {done ? <div className="success-state"><span><Check size={30}/></span><h3>Transfer request created</h3><p>The receiving organisation has been notified. Custody will update once they confirm receipt.</p><button className="primary" onClick={close}>Done</button></div> : <>
      <div className="form-grid"><label><span>Medicine</span><select value={form.medicine} onChange={e=>setForm({...form,medicine:e.target.value})}><option>Atorvastatin 20 mg</option><option>Amoxicillin 500 mg</option><option>Metformin 500 mg</option></select></label><label><span>Batch number</span><input value={form.batch} onChange={e=>setForm({...form,batch:e.target.value})}/></label><label><span>Quantity</span><input value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})}/></label><label><span>Receiving organisation</span><select value={form.receiver} onChange={e=>setForm({...form,receiver:e.target.value})}><option>GreenCross Pharmacy</option><option>HealthFirst Pharmacy</option><option>Central Medical Depot</option></select></label><label className="full"><span>Transfer note</span><textarea placeholder="Add delivery or compliance details..."/></label></div>
      <div className="transfer-preview"><Truck size={20}/><div><strong>Northline Distribution</strong><small>Current custodian</small></div><ArrowLeftRight size={19}/><div><strong>GreenCross Pharmacy</strong><small>Receiving custodian</small></div></div>
      <div className="modal-actions"><button className="secondary" onClick={close}>Cancel</button><button className="primary" onClick={submit}><ClipboardCheck size={18}/>Create transfer</button></div>
    </>}
  </div></div>;
}

const modalConfigs = {
  batch: { eyebrow:'Product registry', title:'Register medicine batch', icon:Pill, submit:'Register batch', fields:[['name','Medicine name','text','Amoxicillin 250 mg'],['batch','Batch number','text','AMX-241210'],['units','Number of units','text','1,200'],['expiry','Expiry date','date',''],['manufacturer','Manufacturer','select',['WCK Manufacturing UK','Northstar Pharma']],['owner','Initial custodian','select',['WCK Manufacturing UK','Central Medical Depot']]] },
  licence: { eyebrow:'Regulatory controls', title:'Issue organisation licence', icon:FileCheck2, submit:'Issue licence', fields:[['holder','Licence holder','text','CityCare Pharmacy'],['type','Organisation type','select',['Pharmacy','Manufacturer','Wholesaler']],['number','Licence number','text','LIC-PHM-5204'],['scope','Authorised scope','text','Retail'],['expiry','Expiry date','date','']] },
  partner: { eyebrow:'Verified network', title:'Add supply partner', icon:Building2, submit:'Add organisation', fields:[['name','Organisation name','text','CityCare Pharmacy'],['type','Organisation type','select',['Pharmacy','Manufacturer','Distributor','Wholesaler']],['location','Location','text','Bristol, England'],['licence','Licence number','text','LIC-PHM-5204']] },
  team: { eyebrow:'Workspace access', title:'Invite team member', icon:UserPlus, submit:'Send invitation', fields:[['name','Full name','text','Olivia Clarke'],['email','Work email','email','olivia.clarke@ukma.demo'],['role','Job role','text','Compliance analyst'],['access','Access level','select',['Viewer','Editor','Regulator','Administrator']]] },
};

function EntryModal({ type, close, onSubmit }) {
  const config = modalConfigs[type]; const Icon = config.icon;
  const defaults = Object.fromEntries(config.fields.map(([key,,,value]) => [key, Array.isArray(value) ? value[0] : value]));
  const [form, setForm] = useState(defaults); const [done, setDone] = useState(false);
  const submit = () => { onSubmit(form); setDone(true); };
  return <div className="modal-shell"><button className="drawer-overlay" onClick={close}/><div className="modal"><div className="modal-head"><div><span><Icon size={21}/></span><div><p>{config.eyebrow}</p><h2>{config.title}</h2></div></div><button className="icon-button" onClick={close}><X size={20}/></button></div>{done ? <div className="success-state"><span><Check size={30}/></span><h3>{config.submit} complete</h3><p>The new record has been added to the demo registry and is now visible in this session.</p><button className="primary" onClick={close}>Done</button></div> : <><div className="form-grid">{config.fields.map(([key,label,inputType,options]) => <label key={key} className={key === 'name' || key === 'holder' ? 'full' : ''}><span>{label}</span>{inputType === 'select' ? <select value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}>{options.map(o=><option key={o}>{o}</option>)}</select> : <input type={inputType} required value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/>}</label>)}</div><div className="form-note"><ShieldCheck size={18}/><span>This demo action creates an in-session record. Production actions would require identity checks and a signed audit event.</span></div><div className="modal-actions"><button className="secondary" onClick={close}>Cancel</button><button className="primary" onClick={submit}><CheckCircle2 size={18}/>{config.submit}</button></div></>}</div></div>;
}

function App() {
  const [user, setUser] = useState(() => { try { const saved = localStorage.getItem('medtrace-demo-user'); return saved ? JSON.parse(saved) : null; } catch { return null; } });
  const [active, setActive] = useState('dashboard');
  const [sideOpen, setSideOpen] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const [entryModal, setEntryModal] = useState(null);
  const [medicines, setMedicines] = useState(initialMedicines);
  const [transfers, setTransfers] = useState(initialTransfers);
  const [licenses, setLicenses] = useState(initialLicenses);
  const [partners, setPartners] = useState(initialPartners);
  const [team, setTeam] = useState(initialTeam);
  useEffect(() => { if (user) localStorage.setItem('medtrace-demo-user', JSON.stringify(user)); else localStorage.removeItem('medtrace-demo-user'); }, [user]);
  const login = account => { setUser(account); setActive('dashboard'); };
  const logout = () => { setUser(null); setActive('dashboard'); setSideOpen(false); setVerifyOpen(false); setTransferOpen(false); setEntryModal(null); };
  const addEntry = (type, f) => {
    if(type === 'batch') setMedicines(v => [{name:f.name,id:`MED-${crypto.randomUUID().slice(0,14).toUpperCase()}`,batch:f.batch,owner:f.owner,status:'In stock',date:'10 Dec 2026'},...v]);
    if(type === 'licence') setLicenses(v => [{holder:f.holder,type:f.type,number:f.number,scope:f.scope,expiry:f.expiry || '10 Dec 2027',status:'Active'},...v]);
    if(type === 'partner') setPartners(v => [{...f,units:'0',status:'Verified'},...v]);
    if(type === 'team') setTeam(v => [{...f,initials:f.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase(),status:'Invited'},...v]);
  };
  if (!user) return <LoginScreen onLogin={login}/>;
  const permissions = roleProfiles[user.role] || roleProfiles.pharmacy;
  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive} open={sideOpen} close={() => setSideOpen(false)} user={user} permissions={permissions} onLogout={logout}/>
    <main className="main"><Header openSidebar={() => setSideOpen(true)} onVerify={() => setVerifyOpen(true)} permissions={permissions}/><div className="content">
      {active === 'dashboard' && <Overview medicines={medicines} user={user} permissions={permissions} onVerify={() => setVerifyOpen(true)} onTransfer={() => permissions.canTransfer && setTransferOpen(true)} />}
      {active === 'medicines' && <MedicinesPage medicines={medicines} canBatch={permissions.canBatch} onVerify={() => setVerifyOpen(true)} onAdd={() => permissions.canBatch && setEntryModal('batch')}/>} 
      {active === 'transfers' && <TransfersPage transfers={transfers} canTransfer={permissions.canTransfer} onAdd={() => permissions.canTransfer && setTransferOpen(true)}/>} 
      {active === 'licenses' && permissions.pages.includes('licenses') && <LicensesPage licenses={licenses} canLicence={permissions.canLicence} onAdd={() => permissions.canLicence && setEntryModal('licence')}/>} 
      {active === 'partners' && <PartnersPage partners={partners} canPartner={permissions.canPartner} onAdd={() => permissions.canPartner && setEntryModal('partner')}/>} 
      {active === 'team' && permissions.pages.includes('team') && <TeamPage team={team} onAdd={() => setEntryModal('team')}/>} 
      {active === 'settings' && permissions.pages.includes('settings') && <SettingsPage/>}
      <footer><span><Logo /></span><p>Demo environment · Illustrative data only</p><p>Privacy · Security · Accessibility</p></footer>
    </div></main>
    {verifyOpen && <VerifyDrawer close={() => setVerifyOpen(false)} />}
    {transferOpen && <TransferModal close={() => setTransferOpen(false)} onAdd={t => setTransfers(v => [t,...v])}/>} 
    {entryModal && <EntryModal type={entryModal} close={() => setEntryModal(null)} onSubmit={f => addEntry(entryModal,f)}/>} 
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
