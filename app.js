/* ============================================================
   School Management SaaS — Interactive Demo (no backend)
   Single-page prototype: hash routing + mock data.
   Covers every page/section of the blueprint.
   ============================================================ */
'use strict';

/* ---------------- Mock Data ---------------- */
const DB = {
  plans: [
    { id:1, name:'Basic',    price:49,  modules:['core','maintenance'] },
    { id:2, name:'Standard', price:129, modules:['core','maintenance','academic','finance','notification'] },
    { id:3, name:'Premium',  price:299, modules:['core','maintenance','academic','finance','notification','transport','library','reports'] },
  ],
  schools: [
    { id:1, code:'SCH-1', name:'St. Mary’s High School', subdomain:'stmary', plan:'Premium',  status:'active', students:1240, staff:96, theme:'#0b3d91', city:'Bengaluru' },
    { id:2, code:'SCH-2', name:'Green Valley Public School',  subdomain:'gvalley', plan:'Standard', status:'active', students:680,  staff:54, theme:'#1f9d6b', city:'Pune' },
    { id:3, code:'SCH-3', name:'Sunrise Academy',             subdomain:'sunrise', plan:'Basic',    status:'trial',  students:210,  staff:22, theme:'#7b3fe4', city:'Hyderabad' },
    { id:4, code:'SCH-4', name:'Oakridge International',       subdomain:'oakridge',plan:'Premium',  status:'suspended',students:1530,staff:118,theme:'#d2691e', city:'Chennai' },
  ],
  billing: [
    { id:'INV-1041', school:'St. Mary’s High School', period:'May 2026', amount:299, status:'paid'    },
    { id:'INV-1042', school:'Green Valley Public School',  period:'May 2026', amount:129, status:'paid'    },
    { id:'INV-1043', school:'Sunrise Academy',             period:'May 2026', amount:49,  status:'due'     },
    { id:'INV-1044', school:'Oakridge International',       period:'May 2026', amount:299, status:'overdue' },
  ],
  users: [
    { id:1, code:'UR-1', name:'Anita Rao',     email:'anita.rao@stmary.edu',   role:'School-Admin',      status:'active' },
    { id:2, code:'UR-2', name:'David Mathew',   email:'david.m@stmary.edu',     role:'Facility Manager',  status:'active' },
    { id:3, code:'UR-3', name:'Suresh Kumar',   email:'suresh.k@stmary.edu',    role:'Technician',        status:'active' },
    { id:4, code:'UR-4', name:'Meera Nair',     email:'meera.n@stmary.edu',     role:'Teacher',           status:'active' },
    { id:5, code:'UR-5', name:'Rohit Sharma',   email:'rohit.s@stmary.edu',     role:'Accountant',        status:'active' },
    { id:6, code:'UR-6', name:'Latha P (Parent)',email:'latha.p@gmail.com',     role:'Parent',            status:'verification-pending' },
  ],
  roles: [
    { id:1, name:'School-Admin',     users:1, privileges:['manage_users','manage_roles','manage_settings','manage_all'] },
    { id:2, name:'Facility Manager', users:1, privileges:['view_asset','manage_asset','view_request','assign_workorder','manage_vendor','manage_inventory','manage_pmschedule'] },
    { id:3, name:'Technician',       users:4, privileges:['view_workorder','update_workorder','close_workorder','view_asset'] },
    { id:4, name:'Teacher',          users:38,privileges:['view_class','mark_attendance','enter_grades','post_assignment','raise_request'] },
    { id:5, name:'Accountant',       users:3, privileges:['view_finance','manage_feeplan','create_invoice','collect_payment','run_payroll'] },
    { id:6, name:'Parent',           users:880,privileges:['view_child','view_attendance','pay_fees','raise_request'] },
  ],
  assets: [
    { id:1, code:'AST-1', name:'Science Block - Projector P1', type:'equipment', location:'Block B / Lab 2', status:'in-service',        warranty:'2027-03' },
    { id:2, code:'AST-2', name:'Auditorium AC Unit 4',         type:'equipment', location:'Auditorium',      status:'under-maintenance', warranty:'2026-11' },
    { id:3, code:'AST-3', name:'School Bus KA-01-FF-2231',      type:'vehicle',   location:'Transport Bay',   status:'in-service',        warranty:'2028-01' },
    { id:4, code:'AST-4', name:'Library Reading Room',          type:'room',      location:'Block A / GF',    status:'in-service',        warranty:'-' },
    { id:5, code:'AST-5', name:'Computer Lab Desktop x40',      type:'it',        location:'Block C / Lab 1', status:'in-service',        warranty:'2026-09' },
    { id:6, code:'AST-6', name:'Playground Floodlight Tower',   type:'equipment', location:'Sports Ground',   status:'retired',           warranty:'-' },
  ],
  requests: [
    { id:1, code:'REQ-1', asset:'Auditorium AC Unit 4',         title:'AC not cooling',           priority:'high',     by:'Meera Nair',  status:'converted' },
    { id:2, code:'REQ-2', asset:'Science Block - Projector P1',  title:'Projector flickering',     priority:'medium',   by:'David Mathew',status:'triaged' },
    { id:3, code:'REQ-3', asset:'Library Reading Room',          title:'Two ceiling lights fused', priority:'low',      by:'Latha P',     status:'open' },
    { id:4, code:'REQ-4', asset:'School Bus KA-01-FF-2231',      title:'Brake noise reported',     priority:'critical', by:'Suresh Kumar',status:'open' },
  ],
  workorders: [
    { id:1, code:'WO-1', req:'REQ-1', asset:'Auditorium AC Unit 4',        assignee:'CoolAir Services (Vendor)', status:'in-progress', cost:4500, due:'2026-05-21' },
    { id:2, code:'WO-2', req:'REQ-2', asset:'Science Block - Projector P1', assignee:'Suresh Kumar',              status:'assigned',    cost:0,    due:'2026-05-22' },
    { id:3, code:'WO-3', req:'-',     asset:'Computer Lab Desktop x40',     assignee:'Suresh Kumar',              status:'resolved',    cost:1200, due:'2026-05-15' },
    { id:4, code:'WO-4', req:'-',     asset:'Playground Floodlight Tower',  assignee:'BrightLite Electricals',    status:'closed',      cost:8900, due:'2026-05-08' },
  ],
  vendors: [
    { id:1, code:'VN-1', name:'CoolAir Services',     services:'HVAC, AC',          phone:'+91 98800 11223', rating:4.6 },
    { id:2, code:'VN-2', name:'BrightLite Electricals',services:'Electrical, Lighting',phone:'+91 99001 55667',rating:4.2 },
    { id:3, code:'VN-3', name:'SafeRide Motors',       services:'Vehicle servicing', phone:'+91 90080 99001', rating:4.8 },
  ],
  inventory: [
    { id:1, code:'IT-1', name:'AC Gas Refill Kit R32', cat:'HVAC',       qty:6,  reorder:4, unit:'kit' },
    { id:2, code:'IT-2', name:'LED Tube 20W',          cat:'Electrical', qty:48, reorder:20,unit:'pcs' },
    { id:3, code:'IT-3', name:'Projector Lamp Module',  cat:'AV',         qty:2,  reorder:3, unit:'pcs' },
    { id:4, code:'IT-4', name:'Brake Pad Set (Bus)',    cat:'Vehicle',    qty:5,  reorder:2, unit:'set' },
  ],
  pm: [
    { id:1, code:'PM-1', asset:'Auditorium AC Unit 4',       freq:'quarterly', next:'2026-07-01', auto:true  },
    { id:2, code:'PM-2', asset:'School Bus KA-01-FF-2231',    freq:'monthly',   next:'2026-06-01', auto:true  },
    { id:3, code:'PM-3', asset:'Playground Floodlight Tower', freq:'yearly',    next:'2026-12-15', auto:false },
  ],
  students: [
    { id:1, code:'STU-1', name:'Aarav Gupta',  cls:'8-A', parent:'Latha P',    status:'active' },
    { id:2, code:'STU-2', name:'Diya Sharma',  cls:'8-A', parent:'R. Sharma',  status:'active' },
    { id:3, code:'STU-3', name:'Kabir Khan',   cls:'9-B', parent:'S. Khan',    status:'active' },
    { id:4, code:'STU-4', name:'Anaya Reddy',  cls:'10-C',parent:'P. Reddy',   status:'active' },
  ],
  exams: [
    { id:1, code:'EX-1', name:'Term 1 Mid-Term', term:'Term 1', classes:'6 - 10', start:'2026-07-10', status:'scheduled' },
    { id:2, code:'EX-2', name:'Unit Test 1',     term:'Term 1', classes:'6 - 8',  start:'2026-06-05', status:'published' },
  ],
  feeplans: [
    { id:1, code:'FP-1', name:'Class 8 - Term 1', cls:'8', term:'Term 1', total:42000 },
    { id:2, code:'FP-2', name:'Class 9 - Term 1', cls:'9', term:'Term 1', total:46000 },
  ],
  invoices: [
    { id:1, code:'FI-1', student:'Aarav Gupta', term:'Term 1', amount:42000, paid:42000, status:'paid' },
    { id:2, code:'FI-2', student:'Diya Sharma', term:'Term 1', amount:42000, paid:21000, status:'partial' },
    { id:3, code:'FI-3', student:'Kabir Khan',  term:'Term 1', amount:46000, paid:0,     status:'overdue' },
  ],
  payments: [
    { id:1, code:'PY-1', invoice:'FI-1', student:'Aarav Gupta', amount:42000, mode:'online', date:'2026-04-12' },
    { id:2, code:'PY-2', invoice:'FI-2', student:'Diya Sharma', amount:21000, mode:'cash',   date:'2026-04-20' },
  ],
  announcements: [
    { id:1, code:'AN-1', title:'Annual Sports Day - 28 May', audience:'All', by:'Anita Rao', date:'2026-05-15' },
    { id:2, code:'AN-2', title:'PTM for Classes 8-10',        audience:'Parents', by:'Anita Rao', date:'2026-05-10' },
  ],
  templates: [
    { id:1, code:'NT-1', key:'workorder.assigned', channels:'Email, Push',  subject:'Work order {{code}} assigned to you' },
    { id:2, code:'NT-2', key:'fee.due',            channels:'Email, SMS',   subject:'Fee due reminder for {{student}}' },
    { id:3, code:'NT-3', key:'account.invite',     channels:'Email',        subject:'Set up your School SaaS account' },
  ],
  devices: [
    { id:1, user:'Suresh Kumar', platform:'android', app:'1.4.0', last:'2026-05-18 09:12', active:true },
    { id:2, user:'Latha P',      platform:'ios',     app:'1.3.2', last:'2026-05-17 19:40', active:true },
  ],
  activity: [
    { t:'Work order WO-1 moved to In-Progress', m:'CoolAir Services · 2h ago' },
    { t:'Request REQ-4 raised (critical)',       m:'Suresh Kumar · 4h ago' },
    { t:'Asset AST-2 set Under-Maintenance',     m:'David Mathew · 5h ago' },
    { t:'User Rohit Sharma created',             m:'Anita Rao · yesterday' },
  ],
};

/* Role → privileges (for menu/privilege gating demo) */
const ROLE_PRIV = {
  'Super-Admin':     ['manage_schools','manage_plans','manage_billing','impersonate'],
  'School-Admin':    ['manage_all'],
  'Facility Manager':['view_asset','manage_asset','view_request','assign_workorder','manage_vendor','manage_inventory','manage_pmschedule'],
  'Technician':      ['view_workorder','update_workorder','close_workorder','view_asset'],
  'Teacher':         ['view_class','mark_attendance','enter_grades','raise_request','view_student'],
  'Accountant':      ['view_finance','manage_feeplan','create_invoice','collect_payment'],
  'Parent':          ['view_child','view_attendance','pay_fees','raise_request'],
};

/* ---------------- State ---------------- */
const state = {
  authed:true, role:'School-Admin', school:DB.schools[0],
  plan:'Premium', loginStep:1, loginEmail:'',
  themeName:'indigo', mode:'light', custom:null,
};
function planModules(){ return (DB.plans.find(p=>p.name===state.plan)||{}).modules || []; }
function can(priv){ const p=ROLE_PRIV[state.role]||[]; return p.includes('manage_all')||p.includes(priv); }

/* ---------------- Theme engine ---------------- */
const THEMES={
  indigo :['Indigo' ,'#4f46e5','#4338ca','#eef0fe'],
  blue   :['Ocean'  ,'#2563eb','#1d4ed8','#e8f0fe'],
  royal  :['Royal'  ,'#0b3d91','#082f73','#e9eefb'],
  emerald:['Emerald','#059669','#047857','#e7f6f0'],
  teal   :['Teal'   ,'#0d9488','#0f766e','#e6f5f3'],
  violet :['Violet' ,'#7c3aed','#6d28d9','#f1ebfd'],
  rose   :['Rose'   ,'#e11d48','#be123c','#fdeaef'],
  amber  :['Amber'  ,'#d97706','#b45309','#fdf2e3'],
};
function _hx(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function _rgb(a){return '#'+a.map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');}
function _shade(h,p){return _rgb(_hx(h).map(x=>x+(p/100)*255));}
function _tint(h){return _rgb(_hx(h).map(x=>x+(255-x)*0.90));}
function applyAppearance(){
  const d=document.documentElement; d.dataset.mode=state.mode;
  let p,dk,l;
  if(state.custom){ p=state.custom; dk=_shade(p,-16); l=_tint(p); }
  else { const t=THEMES[state.themeName]||THEMES.indigo; p=t[1]; dk=t[2]; l=t[3]; }
  d.style.setProperty('--primary',p);
  d.style.setProperty('--primary-600',dk);
  d.style.setProperty('--theme',p);
  if(state.mode==='dark') d.style.removeProperty('--primary-50');
  else d.style.setProperty('--primary-50',l);
}
function persistAppearance(){ try{
  localStorage.setItem('ss_theme',state.themeName);
  localStorage.setItem('ss_mode',state.mode);
  localStorage.setItem('ss_custom',state.custom||'');
}catch(e){} }
function loadAppearance(){ try{
  state.themeName=localStorage.getItem('ss_theme')||'indigo';
  state.mode=localStorage.getItem('ss_mode')||'light';
  state.custom=localStorage.getItem('ss_custom')||null;
}catch(e){} applyAppearance(); }
// full, consistent refresh after an appearance change — keeps the popover open if it was
function afterAppearance(){
  persistAppearance(); applyAppearance();
  const wasOpen = !!document.getElementById('themepop').innerHTML.trim();
  render();
  if(wasOpen) openThemePanel();
}
function setTheme(n){ state.themeName=n; state.custom=null; afterAppearance(); toast('Theme: '+THEMES[n][0]); }
function setMode(m){ state.mode=m; afterAppearance(); toast(m==='dark'?'Dark mode on':'Light mode on'); }
// live drag (cheap CSS-var update only); committed on change → full refresh
function setCustom(h){ state.custom=h; applyAppearance(); }
function setCustomCommit(h){ state.custom=h; afterAppearance(); }
function themePanelHTML(){
  const sw=Object.entries(THEMES).map(([k,v])=>
    `<div class="sw ${(!state.custom&&state.themeName===k)?'on':''}" title="${v[0]}"
       style="background:linear-gradient(135deg,${v[1]},${v[2]})" onclick="setTheme('${k}')"></div>`).join('');
  return `<div class="pop-ov" onclick="closeThemePanel()"></div>
   <div class="theme-pop">
     <h4>Appearance</h4><p>Pick an accent color and mode — saved on this device.</p>
     <div class="sw-grid">${sw}</div>
     <div class="seg">
       <button class="${state.mode==='light'?'on':''}" onclick="setMode('light')">☀ Light</button>
       <button class="${state.mode==='dark'?'on':''}" onclick="setMode('dark')">🌙 Dark</button>
     </div>
     <div class="cust"><span>Custom color</span>
       <input type="color" value="${state.custom||THEMES[state.themeName][1]}"
         oninput="setCustom(this.value)" onchange="setCustomCommit(this.value)">
       ${state.custom?`<button class="btn ghost sm" onclick="setTheme('${state.themeName}')">Reset</button>`:''}
     </div>
   </div>`;
}
function _tp(){ let p=document.getElementById('themepop'); if(!p){ p=document.createElement('div'); p.id='themepop'; document.body.appendChild(p); } return p; }
function openThemePanel(){ _tp().innerHTML=themePanelHTML(); }
function closeThemePanel(){ _tp().innerHTML=''; }
function refreshThemePanel(){ const p=document.getElementById('themepop'); if(p&&p.innerHTML.trim()) p.innerHTML=themePanelHTML(); }

/* ---------------- Helpers ---------------- */
const E = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money = n => '₹'+Number(n).toLocaleString('en-IN');
function pill(txt){
  const map={active:'green',paid:'green','in-service':'green',resolved:'green',closed:'gray',published:'green',
    trial:'blue',assigned:'blue',scheduled:'blue',triaged:'blue',partial:'amber','under-maintenance':'amber',
    'in-progress':'amber',due:'amber','verification-pending':'amber',open:'purple',converted:'purple',
    suspended:'red',overdue:'red',critical:'red',retired:'gray',high:'amber',medium:'blue',low:'gray'};
  return `<span class="pill ${map[txt]||'gray'}">${E(txt)}</span>`;
}
function pageHead(title,sub,actions){
  return `<div class="page-head"><div><h1>${E(title)}</h1><p>${E(sub||'')}</p></div>
    <div class="actions">${actions||''}</div></div>`;
}
function kpi(lbl,val,delta,ic,down){
  return `<div class="kpi"><div class="ic">${ic}</div><div class="lbl">${lbl}</div>
    <div class="val">${val}</div>${delta?`<div class="dl ${down?'down':''}">${delta}</div>`:''}</div>`;
}
function table(cols,rows){
  return `<div class="card"><div class="toolbar" style="padding:14px 16px 0">
      <div class="search"><input placeholder="Search..." oninput="filterTable(this)"></div>
      <select class="role-sel"><option>All status</option></select>
      <button class="btn ghost sm">⤓ Export</button></div>
    <table class="tbl"><thead><tr>${cols.map(c=>`<th>${c.h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c.r(r)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="pager"><span>Showing 1–${rows.length} of ${rows.length}</span>
      <div class="pg"><b>‹</b><b class="on">1</b><b>2</b><b>3</b><b>›</b></div></div></div>`;
}
function filterTable(inp){
  const q=inp.value.toLowerCase(), tb=inp.closest('.card').querySelector('tbody');
  [...tb.rows].forEach(r=>r.style.display=r.innerText.toLowerCase().includes(q)?'':'none');
}
function tabs(items,active){
  return `<div class="tabs">${items.map(t=>`<button class="${t===active?'on':''}" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${t}</button>`).join('')}</div>`;
}
function modal(title,body,foot){
  return `<div class="ov" onclick="if(event.target===this)closeModal()"><div class="modal">
    <div class="mh">${E(title)}<button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="mb">${body}</div><div class="mf">${foot||'<button class="btn ghost" onclick="closeModal()">Close</button>'}</div>
    </div></div>`;
}
function openModal(html){ const d=document.getElementById('modal'); d.innerHTML=html; }
function closeModal(){ document.getElementById('modal').innerHTML=''; }
function toast(msg){
  const t=document.createElement('div'); t.textContent=msg;
  t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0c1730;color:#fff;padding:11px 20px;border-radius:8px;font-size:13px;z-index:99;box-shadow:0 8px 24px rgba(0,0,0,.3)';
  document.body.appendChild(t); setTimeout(()=>t.remove(),2200);
}
function go(h){ location.hash=h; }
function field(label,input,hint){ return `<div class="field"><label>${label}</label>${input}${hint?`<div class="hint">${hint}</div>`:''}</div>`; }
function inp(v,ph){ return `<input value="${E(v||'')}" placeholder="${E(ph||'')}">`; }
function sel(opts,v){ return `<select>${opts.map(o=>`<option ${o===v?'selected':''}>${E(o)}</option>`).join('')}</select>`; }

/* ---------------- Navigation config ---------------- */
const NAV = {
  'Super-Admin':[
    ['PLATFORM',[
      ['#/sa/dashboard','▦','Dashboard'],
      ['#/sa/schools','\u{1F3EB}','Schools (Tenants)'],
      ['#/sa/plans','\u{1F4E6}','Subscription Plans'],
      ['#/sa/billing','\u{1F4B3}','Billing'],
    ]],
    ['SUPPORT',[ ['#/ad/dashboard','\u{1F464}','Impersonate School'] ]],
    ['REFERENCE',[ ['#/sitemap','\u{1F5FA}','All Screens'] ]],
  ],
  _school:function(){
    const m=planModules();
    const grp=[['SCHOOL ADMIN',[
        ['#/ad/dashboard','▦','Dashboard'],
        ['#/ad/users','\u{1F465}','User Management', 'manage_users'],
        ['#/ad/roles','\u{1F510}','Roles & Privileges','manage_roles'],
        ['#/ad/settings','⚙','School Settings','manage_settings'],
    ]]];
    grp.push(['MAINTENANCE',[
        ['#/mt/dashboard','▦','Overview','view_asset'],
        ['#/mt/assets','\u{1F3E2}','Assets','view_asset'],
        ['#/mt/requests','\u{1F4DD}','Requests','view_request'],
        ['#/mt/workorders','\u{1F527}','Work Orders','view_workorder'],
        ['#/mt/vendors','\u{1F454}','Vendors','manage_vendor'],
        ['#/mt/inventory','\u{1F4E6}','Inventory','manage_inventory'],
        ['#/mt/pm','\u{1F501}','PM Schedules','manage_pmschedule'],
    ],'maintenance']);
    grp.push(['ACADEMIC',[
        ['#/ac/students','\u{1F393}','Students','view_student'],
        ['#/ac/attendance','✅','Attendance','mark_attendance'],
        ['#/ac/exams','\u{1F4CA}','Exams & Grades','enter_grades'],
    ],'academic']);
    grp.push(['FINANCE',[
        ['#/fi/feeplans','\u{1F4B0}','Fee Plans','manage_feeplan'],
        ['#/fi/invoices','\u{1F9FE}','Invoices','view_finance'],
        ['#/fi/payments','\u{1F4B5}','Payments','collect_payment'],
    ],'finance']);
    grp.push(['COMMUNICATION',[
        ['#/nt/announcements','\u{1F4E2}','Announcements'],
        ['#/nt/templates','✉','Notification Templates','manage_settings'],
        ['#/nt/devices','\u{1F4F1}','Mobile Devices','manage_settings'],
    ],'notification']);
    grp.push(['REFERENCE',[ ['#/sitemap','\u{1F5FA}','All Screens'] ]]);
    return grp;
  }
};
function navFor(){ return state.role==='Super-Admin' ? NAV['Super-Admin'] : NAV._school(); }

/* ---------------- Shell ---------------- */
function sidebar(active){
  const groups=navFor();
  let html=`<div class="sb-brand"><div class="logo">${state.role==='Super-Admin'?'❖':E(state.school.name[0])}</div>
     <div><b>${state.role==='Super-Admin'?'School SaaS':E(state.school.name)}</b>
     <span>${state.role==='Super-Admin'?'Platform Console':E(state.school.subdomain)+'.schoolsaas.com'}</span></div></div><div class="sb-scroll">`;
  groups.forEach(g=>{
    const [title,links,moduleKey]=g;
    const locked = moduleKey && !planModules().includes(moduleKey);
    let body='';
    links.forEach(l=>{
      const [href,ic,label,priv]=l;
      // RBAC: if the role lacks the privilege, the option is NOT shown at all
      if(!locked && priv && !can(priv)) return;
      const cls=(active===href?'active ':'')+'sb-link';
      const onclick = locked? `onclick="featureLocked('${title}')"` : `onclick="go('${href}')"`;
      body+=`<div class="${cls}" ${onclick}><span class="ic">${ic}</span>${E(label)}${locked?'<span class="sb-lock">\u{1F512}</span>':''}</div>`;
    });
    if(!body) return;                       // hide the whole group if it has no visible items
    html+=`<div class="sb-group">${E(title)}${locked?' \u{1F512}':''}</div>`+body;
  });
  return html+'</div>';
}
function topbar(crumb){
  const roles=['Super-Admin','School-Admin','Facility Manager','Technician','Teacher','Accountant','Parent'];
  return `<div class="topbar">
    <button class="icon-btn" onclick="document.querySelector('.sidebar').classList.toggle('open')">☰</button>
    <div class="crumb">${crumb}</div><div class="sp"></div>
    <span class="chip" title="Subscription plan controls feature gating">${E(state.plan)} plan</span>
    <select class="role-sel" title="Switch role to see RBAC in action" onchange="switchRole(this.value)">
      ${roles.map(r=>`<option ${r===state.role?'selected':''}>${r}</option>`).join('')}</select>
    <button class="icon-btn" title="Appearance / theme" onclick="openThemePanel()">🎨</button>
    <div class="avatar">${state.role==='Super-Admin'?'SA':'AR'}</div>
    <button class="icon-btn" title="Logout" onclick="logout()">⏻</button></div>`;
}
function shell(active,crumb,body){
  return `<div class="shell"><aside class="sidebar">${sidebar(active)}</aside>
    <div class="main">${topbar(crumb)}<div class="content">${body}</div></div></div>`;
}
function switchRole(r){
  state.role=r;
  const target = r==='Super-Admin' ? '#/sa/dashboard' : '#/ad/dashboard';
  // always refresh: if already on the target hash, hashchange won't fire — re-render manually
  if(location.hash===target){ render(); } else { location.hash=target; }
  toast('Switched role → '+r+'  (menu & access updated)');
}
function featureLocked(title){
  openModal(modal('Feature not in plan',
   `<div class="notice">The <b>${E(title)}</b> module is not included in the <b>${E(state.plan)}</b> plan.</div>
    <p>This demonstrates <b>plan-based feature gating</b>: the backend <code>featureGuard</code> blocks the API and the UI hides/locks the module. Upgrade the plan (Super-Admin → Schools, or the plan chip) to unlock.</p>`,
   `<button class="btn ghost" onclick="closeModal()">Close</button><button class="btn" onclick="state.plan='Premium';closeModal();render()">Switch to Premium</button>`));
}
function noPriv(label,priv){
  openModal(modal('Access denied (RBAC)',
   `<div class="notice">Role <b>${E(state.role)}</b> lacks privilege <code>${E(priv)}</code> required for <b>${E(label)}</b>.</div>
    <p>Frontend guard hides it; the backend also rejects with <code>403 FORBIDDEN</code>. Switch role (top-right) to one that has it.</p>`));
}
function logout(){ state.authed=false; state.loginStep=1; go('#/login'); }

/* ---------------- Auth ---------------- */
function loginView(){
  if(state.loginStep===1){
    return `<div class="auth-wrap"><div class="auth-card">
      <div class="auth-appearance"><button class="icon-btn" title="Appearance" onclick="openThemePanel()">🎨</button></div>
      <div class="auth-logo">❖</div><h1>School SaaS</h1><div class="sub">Sign in to your school workspace</div>
      <div class="auth-steps"><i class="on"></i><i></i></div>
      ${field('Work email','<input id="lemail" value="anita.rao@stmary.edu" placeholder="you@school.edu">')}
      <button class="btn block" onclick="state.loginEmail=document.getElementById('lemail').value;state.loginStep=2;render()">Continue →</button>
      <div class="auth-foot">Step 1 of 2 · email verification &nbsp;·&nbsp; <a onclick="alert('Demo: reset link would be emailed')">Forgot password?</a></div>
    </div></div>`;
  }
  return `<div class="auth-wrap"><div class="auth-card">
    <div class="auth-appearance"><button class="icon-btn" title="Appearance" onclick="openThemePanel()">🎨</button></div>
    <div class="auth-logo">❖</div><h1>Welcome back</h1><div class="sub">${E(state.loginEmail)}</div>
    <div class="auth-steps"><i class="on"></i><i class="on"></i></div>
    ${field('School','<select><option>St. Mary’s High School</option><option>Green Valley Public School</option></select>','You belong to multiple schools — pick one')}
    ${field('Password','<input type="password" value="demo1234">')}
    <button class="btn block" onclick="doLogin()">Sign in</button>
    <div class="auth-foot"><a onclick="state.loginStep=1;render()">← Use a different email</a></div>
  </div></div>`;
}
function doLogin(){ state.authed=true; toast('Logged in — access + refresh token issued (demo)'); go('#/ad/dashboard'); }

/* ---------------- Views: Super-Admin ---------------- */
function saDashboard(){
  return shell('#/sa/dashboard','<b>Platform</b> / Dashboard',
   pageHead('Platform Overview','SaaS owner console — all tenant schools')+
   `<div class="kpis">
     ${kpi('Active Schools','3','+1 this month','\u{1F3EB}')}
     ${kpi('Total Students','3,660','+240','\u{1F393}')}
     ${kpi('MRR','₹ 776','+₹129','\u{1F4B0}')}
     ${kpi('Overdue Invoices','1','needs follow-up','⚠',true)}
   </div>
   <div class="row c2">
     <div class="card"><div class="hd">Tenant Schools <a onclick="go('#/sa/schools')">View all</a></div>
       ${table([{h:'School',r:s=>`<span class="lnk" onclick="go('#/sa/school/'+${'s.id'})">${E(s.name)}</span>`},
                {h:'Plan',r:s=>pill(s.plan.toLowerCase()==='basic'?'low':s.plan==='Standard'?'medium':'high').replace(/low|medium|high/,s.plan)},
                {h:'Students',r:s=>s.students},{h:'Status',r:s=>pill(s.status)}],DB.schools)}</div>
     <div class="card"><div class="hd">Platform Activity</div><div class="bd">
       <ul class="timeline">${DB.activity.map(a=>`<li><div class="t">${E(a.t)}</div><div class="m">${E(a.m)}</div></li>`).join('')}</ul>
     </div></div>
   </div>`);
}
function saSchools(){
  return shell('#/sa/schools','<b>Platform</b> / Schools',
   pageHead('Schools (Tenants)','Provision and manage tenant schools',
     `<button class="btn" onclick="go('#/sa/school/new')">+ Provision School</button>`)+
   table([
     {h:'Code',r:s=>`<span class="code">${s.code}</span>`},
     {h:'Name',r:s=>`<span class="lnk" onclick="go('#/sa/school/'+${'s.id'})">${E(s.name)}</span>`},
     {h:'Subdomain',r:s=>s.subdomain+'.schoolsaas.com'},
     {h:'City',r:s=>s.city},{h:'Plan',r:s=>s.plan},
     {h:'Students',r:s=>s.students},{h:'Status',r:s=>pill(s.status)},
     {h:'',r:s=>`<button class="btn ghost sm" onclick="go('#/sa/school/'+${'s.id'})">Open</button>`},
   ],DB.schools));
}
function saSchoolForm(id){
  const s = id&&id!=='new' ? DB.schools.find(x=>x.id==id) : null;
  return shell('#/sa/schools','<b>Platform</b> / Schools / '+(s?E(s.name):'New'),
   pageHead(s?('Edit — '+s.name):'Provision New School',
     'Creates tenant + seeds default roles + first School-Admin (verification-pending) + setup email')+
   `<div class="card"><div class="bd">
     <div class="grid2">
       ${field('School name',inp(s&&s.name,'St. Xavier’s'))}
       ${field('Subdomain',inp(s&&s.subdomain,'stxaviers'),'<i>{subdomain}</i>.schoolsaas.com')}
       ${field('City',inp(s&&s.city))}
       ${field('Subscription plan',sel(['Basic','Standard','Premium'],s&&s.plan))}
       ${field('Theme color','<input type="color" value="'+((s&&s.theme)||'#0b3d91')+'">','White-label brand color')}
       ${field('Status',sel(['trial','active','suspended'],s&&s.status))}
     </div>
     <h4 style="margin:6px 0 10px;font-size:13px;color:var(--muted)">First School-Admin</h4>
     <div class="grid2">${field('Admin name',inp())}${field('Admin email',inp('','principal@school.edu'))}</div>
     <div style="display:flex;gap:10px;margin-top:10px">
       <button class="btn" onclick="toast('Saved (demo) — setup email queued via RabbitMQ');go('#/sa/schools')">${s?'Save changes':'Provision school'}</button>
       <button class="btn ghost" onclick="go('#/sa/schools')">Cancel</button></div>
   </div></div>`);
}
function saPlans(){
  return shell('#/sa/plans','<b>Platform</b> / Plans',
   pageHead('Subscription Plans','Each plan enables modules + quotas (feature gating)',
     `<button class="btn" onclick="toast('Demo only')">+ New Plan</button>`)+
   `<div class="row c3">${DB.plans.map(p=>`<div class="card"><div class="bd">
     <h2 style="font-size:18px">${p.name}</h2><div class="val" style="font-size:30px;font-weight:800;margin:6px 0">${money(p.price)}<span style="font-size:13px;color:var(--muted);font-weight:500">/mo</span></div>
     <div style="margin:14px 0">${['core','maintenance','academic','finance','notification','transport','library','reports'].map(m=>
        `<div style="padding:5px 0;font-size:13px;color:${p.modules.includes(m)?'var(--text)':'#bbb'}">${p.modules.includes(m)?'✔':'—'} ${m}</div>`).join('')}</div>
     <button class="btn ${p.name===state.plan?'':'ghost'} block" onclick="state.plan='${p.name}';toast('Active plan → ${p.name}');render()">${p.name===state.plan?'Current':'Set active'}</button>
   </div></div>`).join('')}</div>`);
}
function saBilling(){
  return shell('#/sa/billing','<b>Platform</b> / Billing',
   pageHead('Billing','Recurring tenant invoices')+
   `<div class="kpis">${kpi('Paid','₹ 428','this month','✔')}${kpi('Due','₹ 49','1 invoice','⏳')}${kpi('Overdue','₹ 299','auto-suspend in 3d','⚠',true)}${kpi('MRR','₹ 776','','\u{1F4C8}')}</div>`+
   table([{h:'Invoice',r:b=>`<span class="code">${b.id}</span>`},{h:'School',r:b=>E(b.school)},
     {h:'Period',r:b=>b.period},{h:'Amount',r:b=>money(b.amount)},{h:'Status',r:b=>pill(b.status)},
     {h:'',r:b=>`<button class="btn ghost sm">Invoice PDF</button>`}],DB.billing));
}

/* ---------------- Views: School-Admin ---------------- */
function adDashboard(){
  return shell('#/ad/dashboard','<b>'+E(state.school.name)+'</b> / Dashboard',
   pageHead('Dashboard','Welcome back — '+E(state.role))+
   `<div class="kpis">
     ${kpi('Open Requests','2','+1 today','\u{1F4DD}')}
     ${kpi('Active Work Orders','2','1 in-progress','\u{1F527}')}
     ${kpi('Assets','6','1 under maint.','\u{1F3E2}')}
     ${kpi('Fee Collection','78%','term 1','\u{1F4B0}')}
   </div>
   <div class="row c2">
     <div class="card"><div class="hd">Recent Work Orders <a onclick="go('#/mt/workorders')">All</a></div>
       ${table([{h:'WO',r:w=>`<span class="code">${w.code}</span>`},{h:'Asset',r:w=>E(w.asset)},
         {h:'Assignee',r:w=>E(w.assignee)},{h:'Status',r:w=>pill(w.status)}],DB.workorders)}</div>
     <div class="card"><div class="hd">Activity</div><div class="bd">
       <ul class="timeline">${DB.activity.map(a=>`<li><div class="t">${E(a.t)}</div><div class="m">${E(a.m)}</div></li>`).join('')}</ul></div></div>
   </div>`);
}
function adUsers(){
  return shell('#/ad/users','<b>'+E(state.school.name)+'</b> / Users',
   pageHead('User Management','Invite and manage users; assign roles',
     `<button class="btn" onclick="openModal(userModal())">+ Invite User</button>`)+
   table([{h:'Code',r:u=>`<span class="code">${u.code}</span>`},{h:'Name',r:u=>E(u.name)},
     {h:'Email',r:u=>E(u.email)},{h:'Role',r:u=>E(u.role)},{h:'Status',r:u=>pill(u.status)},
     {h:'',r:u=>`<button class="icon-btn" onclick="openModal(userModal('${E(u.name)}'))">✎</button><button class="icon-btn">\u{1F5D1}</button>`}],DB.users));
}
function userModal(name){
  return modal(name?('Edit User — '+name):'Invite User',
    `<div class="grid2">${field('Full name',inp(name))}${field('Email',inp())}
     ${field('Role',sel(['School-Admin','Facility Manager','Technician','Teacher','Accountant','Parent']))}
     ${field('Status',sel(['active','verification-pending','suspended']))}</div>
     <div class="notice">New users get status <b>verification-pending</b> + a setup email (account.invite event).</div>`,
    `<button class="btn ghost" onclick="closeModal()">Cancel</button>
     <button class="btn" onclick="closeModal();toast('Saved (demo)')">${name?'Save':'Send invite'}</button>`);
}
function adRoles(){
  return shell('#/ad/roles','<b>'+E(state.school.name)+'</b> / Roles',
   pageHead('Roles & Privileges','RBAC — privilege = {action}_{entity}',
     `<button class="btn" onclick="toast('Demo only')">+ New Role</button>`)+
   table([{h:'Role',r:r=>`<b>${E(r.name)}</b>`},{h:'Users',r:r=>r.users},
     {h:'Privileges',r:r=>r.privileges.map(p=>`<span class="pill blue" style="margin:2px">${E(p)}</span>`).join('')},
     {h:'',r:r=>`<button class="btn ghost sm">Edit</button>`}],DB.roles));
}
function adSettings(){
  return shell('#/ad/settings','<b>'+E(state.school.name)+'</b> / Settings',
   pageHead('School Settings','Academic year, white-label, security')+
   tabs(['General','Academic Year','White-Label','Security'],'White-Label')+
   `<div class="card"><div class="bd"><div class="grid2">
     ${field('School name',inp(state.school.name))}
     ${field('Subdomain',inp(state.school.subdomain))}
     ${field('Academic year',sel(['2026-2027','2025-2026']))}
     ${field('Logo','<input type="file">')}
     ${field('Default language',sel(['English','Hindi','Kannada']))}
   </div>
   <div class="field"><label>Brand theme &amp; appearance</label>
     <div class="sw-grid" style="max-width:380px;margin-bottom:12px">
       ${Object.entries(THEMES).map(([k,v])=>`<div class="sw ${(!state.custom&&state.themeName===k)?'on':''}" title="${v[0]}" style="background:linear-gradient(135deg,${v[1]},${v[2]})" onclick="setTheme('${k}')"></div>`).join('')}
     </div>
     <div class="seg" style="max-width:260px">
       <button class="${state.mode==='light'?'on':''}" onclick="setMode('light')">☀ Light</button>
       <button class="${state.mode==='dark'?'on':''}" onclick="setMode('dark')">🌙 Dark</button>
     </div>
     <div class="hint">Users can also change this anytime via the 🎨 button in the top bar. Saved per device.</div>
   </div>
   <div class="notice ok">White-label, multi-tenant: each school resolves its theme/logo from its subdomain at bootstrap; individual users may override appearance.</div>
   <button class="btn" onclick="toast('Settings saved (demo)')">Save settings</button></div></div>`);
}

/* ---------------- Views: Maintenance ---------------- */
function mtDashboard(){
  return shell('#/mt/dashboard','<b>Maintenance</b> / Overview',
   pageHead('Maintenance Overview','Facility & asset management')+
   `<div class="kpis">
     ${kpi('Open Requests','2','','\u{1F4DD}')}
     ${kpi('Active WOs','2','','\u{1F527}')}
     ${kpi('Avg MTTR','2.4d','-0.3d','⏱')}
     ${kpi('Spend (MTD)','₹ 14,600','','\u{1F4B8}')}
   </div>
   <div class="row c2">
     <div class="card"><div class="hd">Work Orders by Status</div><div class="bd">
       ${[['Open',1,'purple'],['Assigned',1,'blue'],['In-Progress',1,'amber'],['Resolved/Closed',2,'green']].map(([k,v,c])=>
         `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>${k}</span><b>${v}</b></div>
          <div class="bar"><i style="width:${v*22}%;background:var(--${c==='green'?'accent':c==='amber'?'warn':c==='blue'?'info':'primary'})"></i></div></div>`).join('')}
     </div></div>
     <div class="card"><div class="hd">Upcoming Preventive Maintenance</div><div class="bd">
       ${table([{h:'Asset',r:p=>E(p.asset)},{h:'Freq',r:p=>p.freq},{h:'Next',r:p=>p.next}],DB.pm)}</div></div>
   </div>`);
}
function mtAssets(){
  return shell('#/mt/assets','<b>Maintenance</b> / Assets',
   pageHead('Asset Register','Buildings, equipment, IT, vehicles — hierarchical',
     `<button class="btn" onclick="go('#/mt/asset/new')">+ Add Asset</button>`)+
   table([{h:'Code',r:a=>`<span class="code">${a.code}</span>`},
     {h:'Name',r:a=>`<span class="lnk" onclick="go('#/mt/asset/'+${'a.id'})">${E(a.name)}</span>`},
     {h:'Type',r:a=>pill(a.type==='equipment'?'medium':a.type==='vehicle'?'blue':'gray').replace(/medium|blue|gray/,a.type)},
     {h:'Location',r:a=>E(a.location)},{h:'Warranty',r:a=>a.warranty},{h:'Status',r:a=>pill(a.status)},
     {h:'',r:a=>`<button class="btn ghost sm" onclick="go('#/mt/asset/'+${'a.id'})">Open</button>`}],DB.assets));
}
function mtAssetDetail(id){
  if(id==='new'||!id) return mtAssetForm();
  const a=DB.assets.find(x=>x.id==id)||DB.assets[0];
  return shell('#/mt/assets','<b>Maintenance</b> / Assets / '+E(a.code),
   pageHead(a.name,a.code+' · '+a.type,
     `<button class="btn ghost" onclick="go('#/mt/asset/new')">Edit</button>
      <button class="btn" onclick="go('#/mt/request/new')">+ Raise Request</button>`)+
   tabs(['Overview','Requests','Work Orders','PM Schedule','History'],'Overview')+
   `<div class="card"><div class="bd"><div class="dl-grid">
     <div><div class="k">Code</div><div class="v">${a.code}</div></div>
     <div><div class="k">Type</div><div class="v">${a.type}</div></div>
     <div><div class="k">Status</div><div class="v">${pill(a.status)}</div></div>
     <div><div class="k">Location</div><div class="v">${E(a.location)}</div></div>
     <div><div class="k">Warranty End</div><div class="v">${a.warranty}</div></div>
     <div><div class="k">Created</div><div class="v">2025-08-01</div></div>
   </div></div></div>
   <div style="height:16px"></div>
   <div class="card"><div class="hd">Linked Work Orders</div>
     ${table([{h:'WO',r:w=>w.code},{h:'Status',r:w=>pill(w.status)},{h:'Cost',r:w=>money(w.cost)}],DB.workorders.slice(0,2))}</div>`);
}
function mtAssetForm(){
  return shell('#/mt/assets','<b>Maintenance</b> / Assets / New',
   pageHead('Add Asset','')+
   `<div class="card"><div class="bd"><div class="grid2">
     ${field('Name',inp('','Block B - AC Unit'))}
     ${field('Type',sel(['building','room','equipment','it','furniture','vehicle']))}
     ${field('Parent asset',sel(['— none —','Science Block','Block A']))}
     ${field('Location',inp())}
     ${field('Serial no.',inp())}
     ${field('Warranty end',inp('','2027-03'))}
   </div><button class="btn" onclick="toast('Asset saved (demo) — AST-7 created');go('#/mt/assets')">Save asset</button>
     <button class="btn ghost" onclick="go('#/mt/assets')">Cancel</button></div></div>`);
}
function mtRequests(){
  return shell('#/mt/requests','<b>Maintenance</b> / Requests',
   pageHead('Maintenance Requests','Anyone raises; admin triages → work order',
     `<button class="btn" onclick="go('#/mt/request/new')">+ Raise Request</button>`)+
   table([{h:'Code',r:r=>`<span class="code">${r.code}</span>`},{h:'Asset',r:r=>E(r.asset)},
     {h:'Title',r:r=>E(r.title)},{h:'Priority',r:r=>pill(r.priority)},{h:'Raised by',r:r=>E(r.by)},
     {h:'Status',r:r=>pill(r.status)},
     {h:'',r:r=>r.status==='open'||r.status==='triaged'?`<button class="btn accent sm" onclick="toast('Converted to Work Order WO-5')">→ Work Order</button>`:'—'}],DB.requests));
}
function mtRequestForm(){
  return shell('#/mt/requests','<b>Maintenance</b> / Requests / New',
   pageHead('Raise Maintenance Request','')+
   `<div class="card"><div class="bd"><div class="grid2">
     ${field('Asset',sel(DB.assets.map(a=>a.name)))}
     ${field('Priority',sel(['low','medium','high','critical']))}
   </div>${field('Title',inp('','Short summary of the issue'))}
   ${field('Description','<textarea rows="4" placeholder="Describe the problem..."></textarea>')}
   ${field('Photos','<input type="file" multiple>','Camera upload works from the mobile app too')}
   <button class="btn" onclick="toast('Request REQ-5 created');go('#/mt/requests')">Submit request</button>
   <button class="btn ghost" onclick="go('#/mt/requests')">Cancel</button></div></div>`);
}
function mtWorkorders(){
  return shell('#/mt/workorders','<b>Maintenance</b> / Work Orders',
   pageHead('Work Orders','Lifecycle: open → assigned → in-progress → resolved → closed')+
   table([{h:'WO',r:w=>`<span class="code">${w.code}</span>`},{h:'Asset',r:w=>E(w.asset)},
     {h:'Assignee',r:w=>E(w.assignee)},{h:'Due',r:w=>w.due},{h:'Cost',r:w=>money(w.cost)},
     {h:'Status',r:w=>pill(w.status)},
     {h:'',r:w=>`<button class="btn ghost sm" onclick="go('#/mt/wo/'+${'w.id'})">Open</button>`}],DB.workorders));
}
function mtWoDetail(id){
  const w=DB.workorders.find(x=>x.id==id)||DB.workorders[0];
  const flow=['open','assigned','in-progress','resolved','closed'];
  const ci=flow.indexOf(w.status); const cur=ci<0?2:ci;
  return shell('#/mt/workorders','<b>Maintenance</b> / Work Orders / '+E(w.code),
   pageHead('Work Order '+w.code,E(w.asset),
     `<button class="btn accent" onclick="toast('Status advanced (demo)')">Advance Status →</button>`)+
   `<div class="card"><div class="bd" style="display:flex;gap:6px;flex-wrap:wrap">
     ${flow.map((s,i)=>`<span class="pill ${i<cur?'green':i===cur?'amber':'gray'}" style="padding:6px 12px">${i<=cur?'✔ ':''}${s}</span>${i<flow.length-1?'<span style="color:#bbb;align-self:center">→</span>':''}`).join('')}
   </div></div><div style="height:16px"></div>
   <div class="row c2">
     <div class="card"><div class="hd">Details</div><div class="bd"><div class="dl-grid">
       <div><div class="k">From Request</div><div class="v">${w.req}</div></div>
       <div><div class="k">Assignee</div><div class="v">${E(w.assignee)}</div></div>
       <div><div class="k">Due Date</div><div class="v">${w.due}</div></div>
       <div><div class="k">Labour</div><div class="v">${money(Math.round(w.cost*0.6))}</div></div>
       <div><div class="k">Parts</div><div class="v">${money(Math.round(w.cost*0.4))}</div></div>
       <div><div class="k">Total</div><div class="v">${money(w.cost)}</div></div>
     </div></div></div>
     <div class="card"><div class="hd">Timeline</div><div class="bd"><ul class="timeline">
       <li><div class="t">Created from ${w.req}</div><div class="m">3 days ago</div></li>
       <li><div class="t">Assigned to ${E(w.assignee)}</div><div class="m">2 days ago · notification sent</div></li>
       <li><div class="t">Status → ${w.status}</div><div class="m">today</div></li>
     </ul></div></div>
   </div>`);
}
function mtVendors(){
  return shell('#/mt/vendors','<b>Maintenance</b> / Vendors',
   pageHead('Vendors','External contractors',`<button class="btn" onclick="openModal(modal('Add Vendor','<div class=grid2>'+'${''}'+'</div>'))">+ Add Vendor</button>`)+
   table([{h:'Code',r:v=>`<span class="code">${v.code}</span>`},{h:'Name',r:v=>`<b>${E(v.name)}</b>`},
     {h:'Services',r:v=>E(v.services)},{h:'Phone',r:v=>v.phone},{h:'Rating',r:v=>'★ '+v.rating}],DB.vendors));
}
function mtInventory(){
  return shell('#/mt/inventory','<b>Maintenance</b> / Inventory',
   pageHead('Inventory / Spare Parts','Reorder alerts when below threshold')+
   table([{h:'Code',r:i=>`<span class="code">${i.code}</span>`},{h:'Item',r:i=>E(i.name)},
     {h:'Category',r:i=>i.cat},{h:'On hand',r:i=>i.qty+' '+i.unit},{h:'Reorder @',r:i=>i.reorder},
     {h:'',r:i=>i.qty<=i.reorder?'<span class="pill red">Reorder</span>':'<span class="pill green">OK</span>'}],DB.inventory));
}
function mtPM(){
  return shell('#/mt/pm','<b>Maintenance</b> / PM Schedules',
   pageHead('Preventive Maintenance','Cron auto-generates work orders on due date',
     `<button class="btn" onclick="toast('Demo only')">+ New Schedule</button>`)+
   table([{h:'Code',r:p=>`<span class="code">${p.code}</span>`},{h:'Asset',r:p=>E(p.asset)},
     {h:'Frequency',r:p=>p.freq},{h:'Next due',r:p=>p.next},
     {h:'Auto WO',r:p=>p.auto?'<span class="pill green">Yes</span>':'<span class="pill gray">No</span>'}],DB.pm));
}

/* ---------------- Views: Academic / Finance / Notification ---------------- */
function acStudents(){return shell('#/ac/students','<b>Academic</b> / Students',
  pageHead('Students','Admissions & profiles',`<button class="btn">+ Admit Student</button>`)+
  table([{h:'Code',r:s=>`<span class="code">${s.code}</span>`},{h:'Name',r:s=>E(s.name)},
   {h:'Class',r:s=>s.cls},{h:'Parent',r:s=>E(s.parent)},{h:'Status',r:s=>pill(s.status)}],DB.students));}
function acAttendance(){return shell('#/ac/attendance','<b>Academic</b> / Attendance',
  pageHead('Attendance','Mark daily class attendance')+
  `<div class="card"><div class="bd"><div class="grid3">${field('Class',sel(['8-A','9-B','10-C']))}${field('Date',inp('2026-05-18'))}${field('Period',sel(['Period 1','Period 2']))}</div></div></div><div style="height:14px"></div>`+
  table([{h:'Student',r:s=>E(s.name)},{h:'Roll',r:s=>s.code},
   {h:'Status',r:s=>`<select class="role-sel"><option>Present</option><option>Absent</option><option>Late</option></select>`}],DB.students)+
  `<div style="margin-top:14px"><button class="btn" onclick="toast('Attendance saved (demo)')">Save attendance</button></div>`);}
function acExams(){return shell('#/ac/exams','<b>Academic</b> / Exams',
  pageHead('Exams & Grades','Scheduling and marks entry',`<button class="btn">+ Schedule Exam</button>`)+
  table([{h:'Code',r:e=>`<span class="code">${e.code}</span>`},{h:'Exam',r:e=>E(e.name)},
   {h:'Term',r:e=>e.term},{h:'Classes',r:e=>e.classes},{h:'Start',r:e=>e.start},{h:'Status',r:e=>pill(e.status)}],DB.exams));}
function fiFeeplans(){return shell('#/fi/feeplans','<b>Finance</b> / Fee Plans',
  pageHead('Fee Plans','Fee structure per class/term',`<button class="btn">+ New Fee Plan</button>`)+
  table([{h:'Code',r:f=>`<span class="code">${f.code}</span>`},{h:'Name',r:f=>E(f.name)},
   {h:'Class',r:f=>f.cls},{h:'Term',r:f=>f.term},{h:'Total',r:f=>money(f.total)}],DB.feeplans));}
function fiInvoices(){return shell('#/fi/invoices','<b>Finance</b> / Invoices',
  pageHead('Fee Invoices','Generated per student per term',`<button class="btn">Generate Invoices</button>`)+
  table([{h:'Code',r:i=>`<span class="code">${i.code}</span>`},{h:'Student',r:i=>E(i.student)},
   {h:'Term',r:i=>i.term},{h:'Amount',r:i=>money(i.amount)},{h:'Paid',r:i=>money(i.paid)},{h:'Status',r:i=>pill(i.status)},
   {h:'',r:i=>i.status!=='paid'?`<button class="btn accent sm" onclick="toast('Payment recorded (demo)')">Collect</button>`:'✔'}],DB.invoices));}
function fiPayments(){return shell('#/fi/payments','<b>Finance</b> / Payments',
  pageHead('Payments','Receipts & collection log')+
  table([{h:'Code',r:p=>`<span class="code">${p.code}</span>`},{h:'Invoice',r:p=>p.invoice},
   {h:'Student',r:p=>E(p.student)},{h:'Amount',r:p=>money(p.amount)},{h:'Mode',r:p=>p.mode},{h:'Date',r:p=>p.date},
   {h:'',r:p=>`<button class="btn ghost sm">Receipt PDF</button>`}],DB.payments));}
function ntAnnouncements(){return shell('#/nt/announcements','<b>Communication</b> / Announcements',
  pageHead('Announcements / Circulars','',`<button class="btn" onclick="openModal(modal('New Announcement',field('Title',inp())+field('Audience',sel(['All','Parents','Staff']))+field('Message','<textarea rows=4></textarea>'),'<button class=\\'btn\\' onclick=\\'closeModal();toast(\\\"Sent (demo)\\\")\\'>Publish</button>'))">+ New</button>`)+
  table([{h:'Code',r:a=>`<span class="code">${a.code}</span>`},{h:'Title',r:a=>E(a.title)},
   {h:'Audience',r:a=>a.audience},{h:'By',r:a=>E(a.by)},{h:'Date',r:a=>a.date}],DB.announcements));}
function ntTemplates(){return shell('#/nt/templates','<b>Communication</b> / Templates',
  pageHead('Notification Templates','Event-driven; channel gated by plan')+
  table([{h:'Code',r:t=>`<span class="code">${t.code}</span>`},{h:'Event key',r:t=>`<span class="code">${E(t.key)}</span>`},
   {h:'Channels',r:t=>t.channels},{h:'Subject',r:t=>E(t.subject)},
   {h:'',r:t=>`<button class="btn ghost sm">Edit</button>`}],DB.templates));}
function ntDevices(){return shell('#/nt/devices','<b>Communication</b> / Devices',
  pageHead('Registered Mobile Devices','FCM/APNs push targets (mobile-ready)')+
  table([{h:'User',r:d=>E(d.user)},{h:'Platform',r:d=>pill(d.platform==='ios'?'blue':'green').replace(/blue|green/,d.platform)},
   {h:'App ver',r:d=>d.app},{h:'Last seen',r:d=>d.last},{h:'Active',r:d=>d.active?'✔':'—'},
   {h:'',r:d=>`<button class="btn ghost sm" onclick="toast('Device revoked (demo)')">Revoke</button>`}],DB.devices));}

/* ---------------- Sitemap ---------------- */
function sitemap(){
  const groups={
   'Authentication':[['Login — Email step','#/login']],
   'Super-Admin (Platform)':[['Dashboard','#/sa/dashboard'],['Schools (Tenants)','#/sa/schools'],['Provision School','#/sa/school/new'],['School Detail','#/sa/school/1'],['Plans','#/sa/plans'],['Billing','#/sa/billing']],
   'School-Admin':[['Dashboard','#/ad/dashboard'],['User Management','#/ad/users'],['Roles & Privileges','#/ad/roles'],['School Settings','#/ad/settings']],
   'Maintenance':[['Overview','#/mt/dashboard'],['Assets','#/mt/assets'],['Asset Detail','#/mt/asset/1'],['Add Asset','#/mt/asset/new'],['Requests','#/mt/requests'],['Raise Request','#/mt/request/new'],['Work Orders','#/mt/workorders'],['Work Order Detail','#/mt/wo/1'],['Vendors','#/mt/vendors'],['Inventory','#/mt/inventory'],['PM Schedules','#/mt/pm']],
   'Academic':[['Students','#/ac/students'],['Attendance','#/ac/attendance'],['Exams & Grades','#/ac/exams']],
   'Finance':[['Fee Plans','#/fi/feeplans'],['Invoices','#/fi/invoices'],['Payments','#/fi/payments']],
   'Communication':[['Announcements','#/nt/announcements'],['Templates','#/nt/templates'],['Mobile Devices','#/nt/devices']],
  };
  let body=`<div class="notice ok"><b>Demo guide:</b> use the <b>role switcher</b> (top-right) to see RBAC, the <b>plan chip</b> for feature gating, and Settings → White-Label to change the theme color live. Every screen below is clickable.</div>
   <div class="legend"><span>\u{1F512} = plan upsell (locked)</span><span>Role-restricted options are hidden, not shown</span><span>Data is mock</span></div><div class="sitemap">`;
  for(const g in groups){ body+=`<h3>${g}</h3><ul>`+groups[g].map(([n,h])=>`<li onclick="go('${h}')">→ ${n}</li>`).join('')+'</ul>'; }
  return shell('#/sitemap','<b>Reference</b> / All Screens',
    pageHead('All Screens','Complete page & section index of the demo')+body+'</div>');
}

/* ---------------- Router ---------------- */
const ROUTES=[
  [/^#\/login/, ()=>loginView()],
  [/^#\/sa\/dashboard/, saDashboard],
  [/^#\/sa\/schools/, saSchools],
  [/^#\/sa\/school\/(.+)/, m=>saSchoolForm(m[1])],
  [/^#\/sa\/plans/, saPlans],
  [/^#\/sa\/billing/, saBilling],
  [/^#\/ad\/dashboard/, adDashboard],
  [/^#\/ad\/users/, adUsers],
  [/^#\/ad\/roles/, adRoles],
  [/^#\/ad\/settings/, adSettings],
  [/^#\/mt\/dashboard/, mtDashboard],
  [/^#\/mt\/assets/, mtAssets],
  [/^#\/mt\/asset\/(.+)/, m=>mtAssetDetail(m[1])],
  [/^#\/mt\/requests/, mtRequests],
  [/^#\/mt\/request\/new/, mtRequestForm],
  [/^#\/mt\/workorders/, mtWorkorders],
  [/^#\/mt\/wo\/(.+)/, m=>mtWoDetail(m[1])],
  [/^#\/mt\/vendors/, mtVendors],
  [/^#\/mt\/inventory/, mtInventory],
  [/^#\/mt\/pm/, mtPM],
  [/^#\/ac\/students/, acStudents],
  [/^#\/ac\/attendance/, acAttendance],
  [/^#\/ac\/exams/, acExams],
  [/^#\/fi\/feeplans/, fiFeeplans],
  [/^#\/fi\/invoices/, fiInvoices],
  [/^#\/fi\/payments/, fiPayments],
  [/^#\/nt\/announcements/, ntAnnouncements],
  [/^#\/nt\/templates/, ntTemplates],
  [/^#\/nt\/devices/, ntDevices],
  [/^#\/sitemap/, sitemap],
];
function render(){
  applyAppearance();
  const hash=location.hash||'#/login';
  if(!state.authed && !hash.startsWith('#/login')){ location.hash='#/login'; return; }
  if(state.authed && hash.startsWith('#/login')){ location.hash='#/ad/dashboard'; return; }
  let view=null;
  for(const [re,fn] of ROUTES){ const m=hash.match(re); if(m){ view=fn(m); break; } }
  if(!view){ view = state.authed ? sitemap() : loginView(); }
  document.getElementById('app').innerHTML=view;
  closeModal(); closeThemePanel();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
window.addEventListener('DOMContentLoaded',()=>{ loadAppearance(); if(!location.hash) location.hash='#/login'; render(); setTimeout(openThemePanel,300); });
