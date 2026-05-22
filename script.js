// ===== STATE =====
let currentRole = 'SuperAdmin';
let currentView = 'dashboard';
let sidebarCollapsed = false;
let currentTheme = 'light';
let chartsInitialized = {};

const COLORS = {
  primary: '#2563EB', success: '#10B981', warning: '#F59E0B',
  danger: '#EF4444', purple: '#8B5CF6', info: '#3B82F6',
  muted: '#94A3B8'
};

const ROLES = {
  SuperAdmin: {name:'Sarah Mitchell', initials:'SM', role:'Super Admin', color:'linear-gradient(135deg,#2563EB,#7C3AED)'},
  DeptAdmin:  {name:'Marcus Thompson', initials:'MT', role:'Dept. Admin', color:'linear-gradient(135deg,#059669,#0D9488)'},
  Agent:      {name:'Priya Sharma', initials:'PS', role:'Support Agent', color:'linear-gradient(135deg,#D97706,#DC2626)'},
  User:       {name:'James Wilson', initials:'JW', role:'End User', color:'linear-gradient(135deg,#6366F1,#8B5CF6)'}
};

// ===== MOCK DATA =====
const TICKETS = [
  {id:'TK-0001',subject:'Cannot access VPN from home office',dept:'IT Support',priority:'Critical',status:'Escalated',agent:'James K.',created:'2h ago',sla:'12m',slaStatus:'breach',category:'Network'},
  {id:'TK-0002',subject:'Email client not synchronizing with Exchange',dept:'Software Support',priority:'High',status:'In Progress',agent:'Maria S.',created:'3h ago',sla:'2h 14m',slaStatus:'warn',category:'Software'},
  {id:'TK-0003',subject:'New employee laptop provisioning request',dept:'IT Support',priority:'Medium',status:'Open',agent:'David C.',created:'5h ago',sla:'8h 30m',slaStatus:'ok',category:'Hardware'},
  {id:'TK-0004',subject:'Password reset for finance application',dept:'Finance',priority:'Low',status:'Resolved',agent:'Priya S.',created:'1d ago',sla:'Resolved',slaStatus:'ok',category:'Account Access'},
  {id:'TK-0005',subject:'Network intermittent drops in Building B',dept:'Network',priority:'High',status:'In Progress',agent:'James K.',created:'4h ago',sla:'45m',slaStatus:'warn',category:'Network'},
  {id:'TK-0006',subject:'Office printer not responding on floor 3',dept:'Facilities',priority:'Medium',status:'Pending',agent:'Sarah M.',created:'6h ago',sla:'4h 20m',slaStatus:'ok',category:'Hardware'},
  {id:'TK-0007',subject:'Security certificate expired on portal',dept:'Security',priority:'Critical',status:'Open',agent:'Unassigned',created:'30m ago',sla:'3m',slaStatus:'breach',category:'Security Incident'},
  {id:'TK-0008',subject:'HR system access for new team members',dept:'HR',priority:'Medium',status:'New',agent:'Unassigned',created:'1h ago',sla:'6h 10m',slaStatus:'ok',category:'Account Access'},
  {id:'TK-0009',subject:'ERP system running slow on month-end',dept:'Operations',priority:'High',status:'Waiting Customer',agent:'David C.',created:'2d ago',sla:'On Hold',slaStatus:'ok',category:'Software'},
  {id:'TK-0010',subject:'WiFi dead zones in Conference Room C',dept:'Infrastructure',priority:'Medium',status:'Closed',agent:'Maria S.',created:'3d ago',sla:'Closed',slaStatus:'ok',category:'Network'},
  {id:'TK-0011',subject:'Cannot open PDF attachments in Outlook',dept:'Software Support',priority:'Low',status:'Resolved',agent:'Priya S.',created:'2d ago',sla:'Resolved',slaStatus:'ok',category:'Software'},
  {id:'TK-0012',subject:'Server room temperature alert triggered',dept:'Infrastructure',priority:'Critical',status:'In Progress',agent:'James K.',created:'45m ago',sla:'30m',slaStatus:'breach',category:'Hardware'},
];

const AGENTS = [
  {name:'James Kowalski',dept:'IT Support',tickets:47,resolved:42,rating:4.9,initials:'JK',color:'linear-gradient(135deg,#2563EB,#7C3AED)',score:97},
  {name:'Maria Santos',dept:'Software Support',tickets:39,resolved:36,rating:4.8,initials:'MS',color:'linear-gradient(135deg,#059669,#0D9488)',score:92},
  {name:'David Chen',dept:'Network',tickets:31,resolved:28,rating:4.7,initials:'DC',color:'linear-gradient(135deg,#D97706,#B45309)',score:87},
  {name:'Priya Sharma',dept:'IT Support',tickets:28,resolved:26,rating:4.6,initials:'PS',color:'linear-gradient(135deg,#DC2626,#9F1239)',score:83},
  {name:'Tom Bradley',dept:'Infrastructure',tickets:22,resolved:19,rating:4.4,initials:'TB',color:'linear-gradient(135deg,#6366F1,#8B5CF6)',score:76},
];

const DEPARTMENTS = [
  {name:'IT Support',agents:12,open:89,resolved:412,sla:97,color:'#2563EB'},
  {name:'Infrastructure',agents:6,open:23,resolved:156,sla:94,color:'#7C3AED'},
  {name:'Software Support',agents:9,open:45,resolved:289,sla:91,color:'#059669'},
  {name:'Network',agents:5,open:17,resolved:98,sla:96,color:'#D97706'},
  {name:'Finance',agents:3,open:8,resolved:67,sla:99,color:'#DC2626'},
  {name:'HR',agents:4,open:12,resolved:134,sla:98,color:'#0D9488'},
  {name:'Security',agents:4,open:5,resolved:87,sla:99,color:'#9F1239'},
  {name:'Facilities',agents:3,open:19,resolved:145,sla:89,color:'#B45309'},
  {name:'Operations',agents:5,open:28,resolved:203,sla:93,color:'#6366F1'},
];

const USERS_LIST = [
  {name:'Sarah Mitchell',email:'sarah.m@company.com',role:'SuperAdmin',dept:'System',status:'Active',initials:'SM',color:'linear-gradient(135deg,#2563EB,#7C3AED)'},
  {name:'James Kowalski',email:'james.k@company.com',role:'Agent',dept:'IT Support',status:'Active',initials:'JK',color:'linear-gradient(135deg,#2563EB,#4F46E5)'},
  {name:'Maria Santos',email:'maria.s@company.com',role:'Agent',dept:'Software Support',status:'Active',initials:'MS',color:'linear-gradient(135deg,#059669,#0D9488)'},
  {name:'Marcus Thompson',email:'marcus.t@company.com',role:'DeptAdmin',dept:'IT Support',status:'Active',initials:'MT',color:'linear-gradient(135deg,#D97706,#B45309)'},
  {name:'Priya Sharma',email:'priya.s@company.com',role:'Agent',dept:'IT Support',status:'Active',initials:'PS',color:'linear-gradient(135deg,#DC2626,#9F1239)'},
  {name:'James Wilson',email:'james.w@company.com',role:'User',dept:'Finance',status:'Active',initials:'JW',color:'linear-gradient(135deg,#6366F1,#8B5CF6)'},
  {name:'Linda Park',email:'linda.p@company.com',role:'User',dept:'HR',status:'Active',initials:'LP',color:'linear-gradient(135deg,#0891B2,#0D9488)'},
  {name:'Robert Fox',email:'robert.f@company.com',role:'DeptAdmin',dept:'Infrastructure',status:'Inactive',initials:'RF',color:'linear-gradient(135deg,#9CA3AF,#6B7280)'},
];

// ===== AUTH =====
function login(role) {
  currentRole = role;
  const r = ROLES[role];
  document.getElementById('sbAvatar').textContent = r.initials;
  document.getElementById('sbAvatar').style.background = r.color;
  document.getElementById('topAvatar').textContent = r.initials;
  document.getElementById('topAvatar').style.background = r.color;
  document.getElementById('sbUserName').textContent = r.name;
  document.getElementById('sbUserRole').textContent = r.role;
  document.getElementById('loginScreen').classList.remove('active');
  document.getElementById('appScreen').classList.add('active');
  navigate('dashboard', document.querySelector('[data-view=dashboard]'));
  setTimeout(()=>initCharts(), 300);
}

// ===== NAVIGATION =====
function navigate(view, el) {
  currentView = view;
  document.querySelectorAll('.sb-item').forEach(i=>i.classList.remove('active'));
  if(el && el.classList) el.classList.add('active');
  const titles = {
    dashboard:'Dashboard', tickets:'All Tickets', kanban:'Kanban Board',
    departments:'Departments', users:'Users & Agents', analytics:'Analytics & Reports',
    kb:'Knowledge Base', notifications:'Notifications', settings:'System Settings',
    profile:'My Profile', ticketDetail:'Ticket Detail'
  };
  document.getElementById('topbarTitle').textContent = titles[view]||view;
  document.getElementById('topbarBread').innerHTML = view==='dashboard'?'<span>Home</span>':`<a onclick="navigate('dashboard',document.querySelector('[data-view=dashboard]'))">Home</a><span class="sep"> / </span><span>${titles[view]||view}</span>`;
  renderView(view);
}

function renderView(v) {
  const c = document.getElementById('pageContent');
  const views = {
    dashboard: renderDashboard,
    tickets: renderTickets,
    kanban: renderKanban,
    departments: renderDepartments,
    users: renderUsers,
    analytics: renderAnalytics,
    kb: renderKB,
    notifications: renderNotifications,
    settings: renderSettings,
    profile: renderProfile,
    ticketDetail: renderTicketDetail
  };
  c.innerHTML = '<div class="fade-in">' + (views[v] ? views[v]() : `<div class="empty-state"><i class="ti ti-tools"></i><p>Coming soon</p></div>`) + '</div>';
  setTimeout(()=>{
    if(v==='dashboard') initDashCharts();
    if(v==='analytics') initAnalyticsCharts();
  }, 50);
}

// ===== DASHBOARD =====
function renderDashboard() {
  return `
  <div class="stat-grid">
    ${statCard('Open Tickets','284','ti-ticket','#DBEAFE','#2563EB','+12%','up',72,'#2563EB')}
    ${statCard('Pending Review','67','ti-clock-pause','#FEF3C7','#D97706','-5%','down',28,'#D97706')}
    ${statCard('Resolved Today','142','ti-circle-check','#ECFDF5','#10B981','+8%','up',61,'#10B981')}
    ${statCard('SLA Breaches','8','ti-alert-triangle','#FEF2F2','#EF4444','+3','down',18,'#EF4444')}
  </div>
  <div class="dash-grid">
    <div class="dash-col-2">
      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Ticket Volume — Last 14 Days</div><div class="card-subtitle">New, resolved, and escalated tickets</div></div>
          <select class="filter-select" style="min-width:100px;font-size:12px">
            <option>14 Days</option><option>30 Days</option><option>90 Days</option>
          </select>
        </div>
        <div class="card-body"><div class="chart-container"><canvas id="volumeChart"></canvas></div></div>
      </div>
    </div>
    <div>
      <div class="card" style="height:100%">
        <div class="card-header"><div class="card-title">SLA Compliance</div><div class="card-subtitle">By priority level</div></div>
        <div class="card-body"><div class="chart-container"><canvas id="slaChart"></canvas></div></div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-header"><div class="card-title">Agent Leaderboard</div><div class="card-subtitle">Top performers this week</div></div>
        <div class="card-body" style="padding:12px 16px">
          ${AGENTS.map((a,i)=>`
          <div class="leaderboard-item">
            <div class="lb-rank ${i===0?'gold':i===1?'silver':i===2?'bronze':''}">${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</div>
            <div class="avatar-xs" style="background:${a.color}">${a.initials}</div>
            <div class="lb-info">
              <div class="lb-name">${a.name}</div>
              <div class="lb-dept">${a.dept} · ${a.tickets} tickets</div>
            </div>
            <div style="text-align:right">
              <div class="lb-score">${a.score}</div>
              <div class="lb-bar-wrap"><div class="lb-bar" style="width:${a.score}%;background:${i===0?'#F59E0B':i===1?'#94A3B8':i===2?'#B45309':COLORS.primary}"></div></div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-header"><div class="card-title">Department Load</div><div class="card-subtitle">Open tickets by department</div></div>
        <div class="card-body"><div class="chart-container-sm"><canvas id="deptChart"></canvas></div></div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-header"><div class="card-title">Recent Activity</div></div>
        <div style="overflow-y:auto;max-height:280px">
          ${[
            {icon:'ti-ticket',color:'#DBEAFE',tc:'#1D4ED8',text:'<strong>TK-0012</strong> created — Server room temp alert',time:'2m ago'},
            {icon:'ti-user-check',color:'#ECFDF5',tc:'#065F46',text:'<strong>James K.</strong> resolved TK-0009 ERP slowdown',time:'14m ago'},
            {icon:'ti-alert-triangle',color:'#FEF2F2',tc:'#991B1B',text:'SLA breach on <strong>TK-0001</strong> — VPN access',time:'22m ago'},
            {icon:'ti-arrow-up',color:'#F5F3FF',tc:'#5B21B6',text:'<strong>TK-0005</strong> escalated to Level 2 support',time:'1h ago'},
            {icon:'ti-circle-check',color:'#ECFDF5',tc:'#065F46',text:'<strong>TK-0004</strong> closed — Password reset resolved',time:'2h ago'},
            {icon:'ti-user-plus',color:'#DBEAFE',tc:'#1D4ED8',text:'New agent <strong>Tom Bradley</strong> joined Infrastructure',time:'3h ago'},
          ].map(a=>`
          <div class="notif-item" style="padding:12px 16px">
            <div class="notif-icon" style="background:${a.color};color:${a.tc}"><i class="ti ${a.icon}" style="font-size:16px"></i></div>
            <div>
              <div class="notif-text">${a.text}</div>
              <div class="notif-time">${a.time}</div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="dash-col-3">
      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Recent Tickets</div><div class="card-subtitle">Latest 5 tickets requiring attention</div></div>
          <button class="btn btn-outline btn-sm" onclick="navigate('tickets',document.querySelector('[data-view=tickets]'))">View All <i class="ti ti-arrow-right"></i></button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Ticket</th><th>Priority</th><th>Status</th><th>Department</th><th>Agent</th><th>SLA</th></tr></thead>
            <tbody>
              ${TICKETS.slice(0,5).map(t=>`
              <tr onclick="openTicketDetail('${t.id}')">
                <td><div class="ticket-id">${t.id}</div><div style="font-size:12.5px;font-weight:500;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t.subject}</div></td>
                <td><span class="badge priority-${t.priority.toLowerCase()}">${t.priority}</span></td>
                <td>${statusBadge(t.status)}</td>
                <td style="font-size:12.5px;color:var(--text2)">${t.dept}</td>
                <td><div style="display:flex;align-items:center;gap:6px"><div class="avatar-xs" style="background:${agentColor(t.agent)}">${t.agent.split(' ').map(p=>p[0]).join('')}</div><span style="font-size:12px;color:var(--text2)">${t.agent}</span></div></td>
                <td><span class="sla-${t.slaStatus}">${t.sla}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>`;
}

function statCard(label,val,icon,iconBg,iconColor,trend,trendDir,pct,barColor) {
  return `
  <div class="stat-card">
    <div class="stat-card-top">
      <div class="stat-icon" style="background:${iconBg};color:${iconColor}"><i class="ti ${icon}"></i></div>
      <span class="stat-trend ${trendDir}">${trend}</span>
    </div>
    <div class="stat-value">${val}</div>
    <div class="stat-label">${label}</div>
    <div class="stat-bar"><div class="stat-bar-fill" style="width:${pct}%;background:${barColor}"></div></div>
  </div>`;
}

function statusBadge(s) {
  const map = {
    'New':'badge-new','Open':'badge-open','In Progress':'badge-inprogress',
    'Pending':'badge-pending','Escalated':'badge-escalated','Resolved':'badge-resolved',
    'Closed':'badge-closed','Waiting Customer':'badge-waiting','Assigned':'badge-open'
  };
  return `<span class="badge ${map[s]||'badge-new'}">${s}</span>`;
}

function agentColor(a) {
  const map = {'James K.':'linear-gradient(135deg,#2563EB,#4F46E5)','Maria S.':'linear-gradient(135deg,#059669,#0D9488)','David C.':'linear-gradient(135deg,#D97706,#B45309)','Priya S.':'linear-gradient(135deg,#DC2626,#9F1239)','Sarah M.':'linear-gradient(135deg,#6366F1,#8B5CF6)'};
  return map[a]||'linear-gradient(135deg,#94A3B8,#64748B)';
}

// ===== TICKETS VIEW =====
function renderTickets() {
  return `
  <div class="page-header">
    <div><div class="page-title">All Tickets</div><div class="page-sub">${TICKETS.length} tickets found</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <div class="view-toggle">
        <button class="view-toggle-btn active" title="Table"><i class="ti ti-list"></i></button>
        <button class="view-toggle-btn" onclick="navigate('kanban',document.querySelector('[data-view=kanban]'))" title="Kanban"><i class="ti ti-layout-kanban"></i></button>
      </div>
      <button class="btn btn-blue" onclick="openCreateTicket()"><i class="ti ti-plus"></i> New Ticket</button>
    </div>
  </div>
  <div class="card">
    <div class="filter-row">
      <div class="filter-search-wrap">
        <i class="ti ti-search"></i>
        <input class="filter-search" type="text" placeholder="Search tickets...">
      </div>
      <select class="filter-select"><option>All Status</option><option>New</option><option>Open</option><option>In Progress</option><option>Pending</option><option>Escalated</option><option>Resolved</option><option>Closed</option></select>
      <select class="filter-select"><option>All Priority</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select>
      <select class="filter-select"><option>All Departments</option>${DEPARTMENTS.map(d=>`<option>${d.name}</option>`).join('')}</select>
      <select class="filter-select"><option>All Agents</option>${AGENTS.map(a=>`<option>${a.name}</option>`).join('')}</select>
      <div class="filter-actions">
        <button class="btn btn-outline btn-sm"><i class="ti ti-filter"></i> More Filters</button>
        <button class="btn btn-outline btn-sm"><i class="ti ti-download"></i> Export</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th><input type="checkbox" style="cursor:pointer"></th>
            <th>Ticket ID <i class="ti ti-arrows-sort" style="font-size:11px;cursor:pointer"></i></th>
            <th>Subject</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Department</th>
            <th>Assigned To</th>
            <th>Created</th>
            <th>SLA Remaining</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${TICKETS.map(t=>`
          <tr onclick="openTicketDetail('${t.id}')">
            <td onclick="event.stopPropagation()"><input type="checkbox" style="cursor:pointer"></td>
            <td><span class="ticket-id">${t.id}</span></td>
            <td>
              <div class="ticket-subject">${t.subject}</div>
              <div class="ticket-meta">${t.category}</div>
            </td>
            <td><span class="badge priority-${t.priority.toLowerCase()}">${t.priority}</span></td>
            <td>${statusBadge(t.status)}</td>
            <td style="font-size:12.5px">${t.dept}</td>
            <td><div style="display:flex;align-items:center;gap:6px"><div class="avatar-xs" style="background:${agentColor(t.agent)}">${t.agent==='Unassigned'?'?':t.agent.split(' ').map(p=>p[0]).join('')}</div><span style="font-size:12px;color:var(--text2)">${t.agent}</span></div></td>
            <td style="font-size:12px;color:var(--text3)">${t.created}</td>
            <td><span class="sla-${t.slaStatus}" style="font-size:12px">${t.sla}</span></td>
            <td onclick="event.stopPropagation()">
              <button class="btn btn-ghost btn-sm" style="padding:4px 8px"><i class="ti ti-dots"></i></button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-top:1px solid var(--border)">
      <span style="font-size:12.5px;color:var(--text3)">Showing 1–${TICKETS.length} of 5,284 tickets</span>
      <div style="display:flex;gap:6px">
        <button class="btn btn-outline btn-sm"><i class="ti ti-chevron-left"></i></button>
        <button class="btn btn-blue btn-sm">1</button>
        <button class="btn btn-outline btn-sm">2</button>
        <button class="btn btn-outline btn-sm">3</button>
        <span style="padding:6px 8px;font-size:12px;color:var(--text3)">…</span>
        <button class="btn btn-outline btn-sm">441</button>
        <button class="btn btn-outline btn-sm"><i class="ti ti-chevron-right"></i></button>
      </div>
    </div>
  </div>`;
}

// ===== KANBAN =====
function renderKanban() {
  const cols = [
    {key:'New',label:'New',color:'#94A3B8',tickets:TICKETS.filter(t=>t.status==='New')},
    {key:'Open',label:'Open',color:'#3B82F6',tickets:TICKETS.filter(t=>t.status==='Open')},
    {key:'In Progress',label:'In Progress',color:'#8B5CF6',tickets:TICKETS.filter(t=>t.status==='In Progress')},
    {key:'Pending',label:'Pending',color:'#F59E0B',tickets:TICKETS.filter(t=>t.status==='Pending'||t.status==='Waiting Customer')},
    {key:'Resolved',label:'Resolved',color:'#10B981',tickets:TICKETS.filter(t=>t.status==='Resolved'||t.status==='Closed')},
  ];
  return `
  <div class="page-header">
    <div><div class="page-title">Kanban Board</div><div class="page-sub">Drag and drop to change ticket status</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <div class="view-toggle">
        <button class="view-toggle-btn" onclick="navigate('tickets',document.querySelector('[data-view=tickets]'))"><i class="ti ti-list"></i></button>
        <button class="view-toggle-btn active"><i class="ti ti-layout-kanban"></i></button>
      </div>
      <button class="btn btn-blue" onclick="openCreateTicket()"><i class="ti ti-plus"></i> New Ticket</button>
    </div>
  </div>
  <div class="kanban-cols">
    ${cols.map(col=>`
    <div>
      <div class="kanban-col-header">
        <span style="color:${col.color};display:flex;align-items:center;gap:6px">
          <span style="width:8px;height:8px;background:${col.color};border-radius:50%;display:inline-block"></span>
          ${col.label}
        </span>
        <span class="kanban-col-count">${col.tickets.length}</span>
      </div>
      <div style="min-height:200px">
        ${col.tickets.map(t=>`
        <div class="kanban-card" onclick="openTicketDetail('${t.id}')">
          <div class="kanban-card-id">${t.id}</div>
          <div class="kanban-card-title">${t.subject}</div>
          <div style="margin-bottom:8px"><span class="badge priority-${t.priority.toLowerCase()}" style="font-size:10px">${t.priority}</span></div>
          <div class="kanban-card-footer">
            <span class="dept-tag">${t.dept.split(' ')[0]}</span>
            <div class="kanban-avatar" style="background:${agentColor(t.agent)}">${t.agent==='Unassigned'?'?':t.agent.split(' ').map(p=>p[0]).join('')}</div>
          </div>
        </div>`).join('')}
        <button style="width:100%;background:none;border:1px dashed var(--border);border-radius:var(--radius);padding:10px;color:var(--text3);font-size:12px;cursor:pointer;transition:var(--transition)" 
          onmouseenter="this.style.borderColor='var(--primary)';this.style.color='var(--primary)'"
          onmouseleave="this.style.borderColor='var(--border)';this.style.color='var(--text3)'"
          onclick="openCreateTicket()">
          <i class="ti ti-plus"></i> Add ticket
        </button>
      </div>
    </div>`).join('')}
  </div>`;
}

// ===== TICKET DETAIL =====
function openTicketDetail(id) {
  const t = TICKETS.find(x=>x.id===id)||TICKETS[0];
  window._currentTicket = t;
  navigate('ticketDetail', null);
}

function renderTicketDetail() {
  const t = window._currentTicket || TICKETS[0];
  const slaColor = t.slaStatus==='breach'?'var(--danger)':t.slaStatus==='warn'?'var(--warning)':'var(--success)';
  const slaPct = t.slaStatus==='breach'?100:t.slaStatus==='warn'?75:40;
  return `
  <div class="breadcrumb">
    <a onclick="navigate('tickets',document.querySelector('[data-view=tickets]'))">Tickets</a>
    <span class="sep">/</span><span>${t.id}</span>
  </div>
  <div class="ticket-detail-layout">
    <div>
      <div class="card" style="margin-bottom:16px">
        <div class="card-header">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
              <span class="ticket-id" style="font-size:13px">${t.id}</span>
              ${statusBadge(t.status)}
              <span class="badge priority-${t.priority.toLowerCase()}">${t.priority}</span>
              ${t.slaStatus==='breach'?'<span class="badge" style="background:#FEF2F2;color:#991B1B;animation:pulse-badge 2s infinite"><i class="ti ti-alarm" style="font-size:11px"></i> SLA BREACH</span>':''}
            </div>
            <h2 style="font-size:18px;font-weight:700;color:var(--text1);letter-spacing:-.3px">${t.subject}</h2>
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-outline btn-sm"><i class="ti ti-user-plus"></i> Assign</button>
            <button class="btn btn-outline btn-sm"><i class="ti ti-arrow-up"></i> Escalate</button>
            <button class="btn btn-blue btn-sm"><i class="ti ti-circle-check"></i> Resolve</button>
          </div>
        </div>
        <div class="card-body">
          <div class="tab-bar">
            <div class="tab-item active">Conversation</div>
            <div class="tab-item">Internal Notes</div>
            <div class="tab-item">Attachments (2)</div>
            <div class="tab-item">Activity Log</div>
            <div class="tab-item">Related (3)</div>
          </div>
          <div class="timeline">
            <div class="timeline-item">
              <div class="timeline-dot" style="background:#DBEAFE;color:#2563EB"><i class="ti ti-user" style="font-size:8px"></i></div>
              <div class="tl-comment">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                  <div style="display:flex;align-items:center;gap:8px">
                    <div class="avatar-xs" style="width:28px;height:28px;background:linear-gradient(135deg,#6366F1,#8B5CF6);font-size:11px">JW</div>
                    <div><div class="tl-author">James Wilson</div><div class="tl-time">${t.created} · End User</div></div>
                  </div>
                  <span style="font-size:11px;color:var(--text3)">Original Request</span>
                </div>
                <div class="tl-text">Hi Support Team,<br><br>I'm experiencing ${t.subject.toLowerCase()}. The issue started this morning and is affecting my productivity. I've tried restarting my computer and the issue persists.<br><br>Please help resolve this as soon as possible.</div>
                <div style="margin-top:12px;display:flex;gap:8px">
                  <div class="attachment-chip"><i class="ti ti-paperclip" style="font-size:13px"></i> screenshot.png</div>
                  <div class="attachment-chip"><i class="ti ti-paperclip" style="font-size:13px"></i> error_log.txt</div>
                </div>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot" style="background:#ECFDF5;color:#10B981"><i class="ti ti-refresh" style="font-size:8px"></i></div>
              <div class="tl-event" style="padding:6px 0">
                <i class="ti ti-user-check" style="font-size:12px;margin-right:4px"></i>
                Ticket assigned to <strong style="color:var(--text1)">${t.agent}</strong> · Auto-assigned by SLA policy
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot" style="background:#F5F3FF;color:#8B5CF6"><i class="ti ti-lock" style="font-size:8px"></i></div>
              <div class="tl-internal">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                  <div style="display:flex;align-items:center;gap:8px">
                    <div class="avatar-xs" style="width:28px;height:28px;background:linear-gradient(135deg,#2563EB,#4F46E5);font-size:11px">JK</div>
                    <div><div class="tl-author">${t.agent}</div><div class="tl-time">1h ago · Internal Note</div></div>
                  </div>
                  <span style="font-size:10.5px;background:#FDE68A;color:#92400E;padding:2px 8px;border-radius:20px;font-weight:600">🔒 Internal</span>
                </div>
                <div class="tl-text">Checked the network logs. Found packet loss on the user's subnet. This is likely related to the switch configuration change from yesterday. Escalating to Network team for investigation.</div>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot" style="background:#DBEAFE;color:#2563EB"><i class="ti ti-headset" style="font-size:8px"></i></div>
              <div class="tl-comment">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
                  <div class="avatar-xs" style="width:28px;height:28px;background:linear-gradient(135deg,#2563EB,#4F46E5);font-size:11px">JK</div>
                  <div><div class="tl-author">${t.agent} <span style="font-size:11px;color:var(--text3);font-weight:400">— Support Agent</span></div><div class="tl-time">45m ago</div></div>
                </div>
                <div class="tl-text">Hello James,<br><br>We've identified the root cause of the issue. There was a configuration change on your network switch that's causing connectivity problems. Our network team is currently working on a fix. We expect to resolve this within the next 2 hours.<br><br>I'll keep you updated on progress.</div>
              </div>
            </div>
          </div>
          <div class="reply-box" style="margin-top:20px">
            <div class="reply-tabs">
              <div class="reply-tab active">Reply to User</div>
              <div class="reply-tab">Internal Note</div>
              <div class="reply-tab">Forward</div>
            </div>
            <textarea class="reply-textarea" placeholder="Type your reply here... Use @agent to mention team members"></textarea>
            <div class="reply-footer">
              <div style="display:flex;gap:8px">
                <button class="btn btn-ghost btn-sm"><i class="ti ti-paperclip"></i></button>
                <button class="btn btn-ghost btn-sm"><i class="ti ti-at"></i></button>
                <button class="btn btn-ghost btn-sm"><i class="ti ti-template"></i></button>
              </div>
              <div style="display:flex;gap:8px">
                <select class="filter-select" style="font-size:12px;min-width:120px">
                  <option>Keep Open</option><option>Mark Resolved</option><option>Pending</option>
                </select>
                <button class="btn btn-blue btn-sm"><i class="ti ti-send"></i> Send Reply</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div>
      <div class="sla-widget" style="margin-bottom:16px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:13px;font-weight:600;color:var(--text1)">SLA Status</span>
          <span style="font-size:12px;color:${slaColor};font-weight:600">${t.slaStatus==='breach'?'BREACHED':t.slaStatus==='warn'?'WARNING':'ON TRACK'}</span>
        </div>
        <div style="font-size:11px;color:var(--text3);margin-bottom:6px">Response Time</div>
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span style="font-size:22px;font-weight:700;color:${slaColor}">${t.sla==='Resolved'||t.sla==='Closed'||t.sla==='On Hold'?'—':t.sla}</span>
          <span style="font-size:11px;color:var(--text3)">remaining</span>
        </div>
        <div class="sla-progress"><div class="sla-progress-fill" style="width:${slaPct}%;background:${slaColor}"></div></div>
        <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border)">
          <div style="font-size:11px;color:var(--text3);margin-bottom:4px">Resolution Deadline</div>
          <div style="font-size:13px;font-weight:500;color:var(--text1)">Today at 6:30 PM</div>
        </div>
      </div>
      <div class="card card-pad" style="margin-bottom:16px">
        <div style="font-size:13px;font-weight:600;margin-bottom:14px;color:var(--text1)">Ticket Details</div>
        ${detailRow('Department',t.dept)}
        ${detailRow('Category',t.category)}
        ${detailRow('Tags','<span class="tag-chip" style="font-size:11px">'+t.dept.toLowerCase().split(' ')[0]+'</span>')}
        ${detailRow('Created',t.created)}
        ${detailRow('Updated','14 minutes ago')}
        ${detailRow('Source','Web Portal')}
      </div>
      <div class="card card-pad" style="margin-bottom:16px">
        <div style="font-size:13px;font-weight:600;margin-bottom:14px;color:var(--text1)">Assigned Agent</div>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="avatar-xs" style="width:36px;height:36px;background:${agentColor(t.agent)};font-size:13px">${t.agent==='Unassigned'?'?':t.agent.split(' ').map(p=>p[0]).join('')}</div>
          <div>
            <div style="font-size:13.5px;font-weight:600;color:var(--text1)">${t.agent}</div>
            <div style="font-size:11.5px;color:var(--text3)">${t.dept}</div>
          </div>
          <button class="btn btn-outline btn-sm" style="margin-left:auto;font-size:11px;padding:5px 10px">Change</button>
        </div>
      </div>
      <div class="card card-pad">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <div style="font-size:13px;font-weight:600;color:var(--text1)">Escalation Path</div>
          <span class="badge" style="background:#F5F3FF;color:#5B21B6;font-size:11px">Level 1</span>
        </div>
        <div style="position:relative;padding-left:16px">
          ${['L1 — Front Desk','L2 — Technical','Senior Support','Dept. Admin','Manager'].map((e,i)=>`
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:${i<4?'14px':'0'};position:relative">
            <div style="position:absolute;left:-16px;top:50%;transform:translateY(-50%);width:12px;height:12px;border-radius:50%;background:${i===0?'var(--primary)':'var(--border)'};border:2px solid ${i===0?'var(--primary-light)':'transparent'}"></div>
            ${i<4?`<div style="position:absolute;left:-10px;top:calc(50% + 6px);width:1px;height:14px;background:var(--border)"></div>`:''}
            <span style="font-size:12.5px;color:${i===0?'var(--primary)':'var(--text3)'};font-weight:${i===0?'600':'400'}">${e}</span>
            ${i===0?'<span style="font-size:10.5px;background:var(--primary-light);color:var(--primary);padding:1px 6px;border-radius:20px;font-weight:600">Active</span>':''}
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function detailRow(label, val) {
  return `<div style="display:flex;align-items:flex-start;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--border)"><span style="font-size:12px;color:var(--text3);min-width:90px">${label}</span><span style="font-size:12.5px;color:var(--text1);font-weight:500;text-align:right">${val}</span></div>`;
}

// ===== DEPARTMENTS =====
function renderDepartments() {
  return `
  <div class="page-header">
    <div><div class="page-title">Departments</div><div class="page-sub">9 active departments</div></div>
    <button class="btn btn-blue"><i class="ti ti-plus"></i> Add Department</button>
  </div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">
    ${DEPARTMENTS.map(d=>`
    <div class="card card-pad" style="cursor:pointer;transition:var(--transition)" onmouseenter="this.style.transform='translateY(-2px)';this.style.boxShadow='var(--shadow)'" onmouseleave="this.style.transform='';this.style.boxShadow=''">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:38px;height:38px;border-radius:10px;background:${d.color}22;color:${d.color};display:flex;align-items:center;justify-content:center;font-size:20px">
            <i class="ti ti-building"></i>
          </div>
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--text1)">${d.name}</div>
            <div style="font-size:11.5px;color:var(--text3)">${d.agents} agents</div>
          </div>
        </div>
        <button class="btn btn-ghost btn-sm" style="padding:4px 8px" onclick="event.stopPropagation()"><i class="ti ti-dots-vertical"></i></button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px">
        <div style="text-align:center;padding:8px;background:var(--surface2);border-radius:8px">
          <div style="font-size:18px;font-weight:700;color:var(--text1)">${d.open}</div>
          <div style="font-size:10.5px;color:var(--text3)">Open</div>
        </div>
        <div style="text-align:center;padding:8px;background:var(--success-bg);border-radius:8px">
          <div style="font-size:18px;font-weight:700;color:var(--success-text)">${d.resolved}</div>
          <div style="font-size:10.5px;color:var(--success-text)">Resolved</div>
        </div>
        <div style="text-align:center;padding:8px;background:${d.sla>=96?'var(--success-bg)':d.sla>=90?'var(--warning-bg)':'var(--danger-bg)'};border-radius:8px">
          <div style="font-size:18px;font-weight:700;color:${d.sla>=96?'var(--success-text)':d.sla>=90?'var(--warning-text)':'var(--danger-text)'}">${d.sla}%</div>
          <div style="font-size:10.5px;color:${d.sla>=96?'var(--success-text)':d.sla>=90?'var(--warning-text)':'var(--danger-text)'}">SLA</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <div style="flex:1;height:4px;background:var(--border);border-radius:10px;overflow:hidden">
          <div style="width:${(d.resolved/(d.open+d.resolved)*100).toFixed(0)}%;height:100%;background:${d.color};border-radius:10px"></div>
        </div>
        <span style="font-size:11px;color:var(--text3)">${(d.resolved/(d.open+d.resolved)*100).toFixed(0)}% resolved</span>
      </div>
    </div>`).join('')}
  </div>`;
}

// ===== USERS =====
function renderUsers() {
  return `
  <div class="page-header">
    <div><div class="page-title">Users & Agents</div><div class="page-sub">${USERS_LIST.length} users total</div></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-outline"><i class="ti ti-upload"></i> Import CSV</button>
      <button class="btn btn-blue"><i class="ti ti-user-plus"></i> Invite User</button>
    </div>
  </div>
  <div class="card">
    <div class="filter-row">
      <div class="filter-search-wrap"><i class="ti ti-search"></i><input class="filter-search" type="text" placeholder="Search users..."></div>
      <select class="filter-select"><option>All Roles</option><option>Super Admin</option><option>Dept Admin</option><option>Agent</option><option>End User</option></select>
      <select class="filter-select"><option>All Departments</option>${DEPARTMENTS.map(d=>`<option>${d.name}</option>`).join('')}</select>
      <select class="filter-select"><option>All Status</option><option>Active</option><option>Inactive</option></select>
    </div>
    <div>
      <div style="display:grid;grid-template-columns:auto 1fr 120px 140px 80px 80px 60px;align-items:center;padding:10px 20px;font-size:11.5px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.06em;background:var(--surface2);border-bottom:1px solid var(--border)">
        <div style="width:24px"><input type="checkbox"></div>
        <div>User</div><div>Role</div><div>Department</div><div>Status</div><div>Tickets</div><div></div>
      </div>
      ${USERS_LIST.map(u=>`
      <div class="user-row" style="display:grid;grid-template-columns:auto 1fr 120px 140px 80px 80px 60px">
        <div style="width:24px"><input type="checkbox"></div>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="avatar-xs" style="width:34px;height:34px;background:${u.color};font-size:12px;flex-shrink:0">${u.initials}</div>
          <div>
            <div class="user-name">${u.name}</div>
            <div class="user-email">${u.email}</div>
          </div>
        </div>
        <div><span class="role-badge ${u.role==='SuperAdmin'?'role-super':u.role==='DeptAdmin'?'role-admin':u.role==='Agent'?'role-agent':'role-user'}">${u.role==='SuperAdmin'?'Super Admin':u.role==='DeptAdmin'?'Dept Admin':u.role}</span></div>
        <div style="font-size:13px;color:var(--text2)">${u.dept}</div>
        <div><span class="badge ${u.status==='Active'?'badge-resolved':'badge-closed'}" style="font-size:11px">${u.status}</span></div>
        <div style="font-size:12.5px;font-weight:600;color:var(--text1)">${Math.floor(Math.random()*80+10)}</div>
        <div style="display:flex;gap:4px">
          <button class="btn btn-ghost btn-sm" style="padding:4px 8px"><i class="ti ti-edit"></i></button>
          <button class="btn btn-ghost btn-sm" style="padding:4px 8px"><i class="ti ti-dots"></i></button>
        </div>
      </div>`).join('')}
    </div>
  </div>`;
}

// ===== ANALYTICS =====
function renderAnalytics() {
  return `
  <div class="page-header">
    <div><div class="page-title">Analytics & Reports</div><div class="page-sub">Insights for the last 30 days</div></div>
    <div style="display:flex;gap:8px">
      <select class="filter-select"><option>Last 30 Days</option><option>Last 7 Days</option><option>Last Quarter</option><option>Custom Range</option></select>
      <button class="btn btn-outline"><i class="ti ti-download"></i> Export PDF</button>
      <button class="btn btn-outline"><i class="ti ti-table-export"></i> Export CSV</button>
    </div>
  </div>
  <div class="kpi-grid">
    ${[
      {label:'Avg First Response',val:'2.4h',change:'-12%',dir:'pos',icon:'ti-clock'},
      {label:'Avg Resolution Time',val:'11.8h',change:'-8%',dir:'pos',icon:'ti-circle-check'},
      {label:'Customer Satisfaction',val:'94.2%',change:'+2.1%',dir:'pos',icon:'ti-mood-happy'},
      {label:'SLA Compliance Rate',val:'96.7%',change:'+1.3%',dir:'pos',icon:'ti-chart-line'},
      {label:'Ticket Reopen Rate',val:'3.2%',change:'+0.4%',dir:'neg',icon:'ti-refresh'},
      {label:'Escalation Rate',val:'7.8%',change:'-1.5%',dir:'pos',icon:'ti-arrow-up'},
    ].map(k=>`
    <div class="kpi-card">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
        <i class="ti ${k.icon}" style="font-size:18px;color:var(--primary)"></i>
        <span style="font-size:12px;color:var(--text3)">${k.label}</span>
      </div>
      <div class="kpi-value">${k.val}</div>
      <div class="kpi-change ${k.dir}"><i class="ti ti-trending-${k.dir==='pos'?'up':'down'}" style="font-size:12px"></i> ${k.change} vs last period</div>
    </div>`).join('')}
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px">
    <div class="card">
      <div class="card-header"><div class="card-title">Tickets Over Time</div><div class="card-subtitle">Volume trend — 30 days</div></div>
      <div class="card-body"><div class="chart-container"><canvas id="analyticsLine"></canvas></div></div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title">Resolution by Priority</div><div class="card-subtitle">Avg hours to resolve</div></div>
      <div class="card-body"><div class="chart-container"><canvas id="priorityBar"></canvas></div></div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title">Department Performance</div><div class="card-subtitle">SLA compliance %</div></div>
      <div class="card-body"><div class="chart-container"><canvas id="deptPerf"></canvas></div></div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title">Ticket Categories</div></div>
      <div class="card-body"><div class="chart-container"><canvas id="catDoughnut"></canvas></div></div>
    </div>
  </div>`;
}

// ===== KB =====
function renderKB() {
  const articles = [
    {cat:'Network',catColor:'#2563EB',catBg:'#DBEAFE',title:'How to configure VPN client on Windows 11',views:1240,helpful:98},
    {cat:'Account',catColor:'#059669',catBg:'#ECFDF5',title:'Password reset and account recovery steps',views:3420,helpful:96},
    {cat:'Hardware',catColor:'#D97706',catBg:'#FEF3C7',title:'Printer troubleshooting guide — all models',views:892,helpful:91},
    {cat:'Software',catColor:'#8B5CF6',catBg:'#F5F3FF',title:'Installing and configuring Microsoft Office suite',views:2150,helpful:94},
    {cat:'Security',catColor:'#DC2626',catBg:'#FEF2F2',title:'Multi-factor authentication setup guide',views:1680,helpful:99},
    {cat:'Network',catColor:'#2563EB',catBg:'#DBEAFE',title:'Connecting to the corporate WiFi network',views:4200,helpful:97},
  ];
  return `
  <div class="page-header">
    <div><div class="page-title">Knowledge Base</div><div class="page-sub">Self-service help articles</div></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-outline"><i class="ti ti-filter"></i> Filter</button>
      <button class="btn btn-blue"><i class="ti ti-plus"></i> New Article</button>
    </div>
  </div>
  <div style="background:var(--primary);border-radius:var(--radius-xl);padding:32px;margin-bottom:24px;text-align:center;position:relative;overflow:hidden">
    <div style="position:absolute;inset:0;opacity:.1;background:radial-gradient(circle at 30% 50%,#fff,transparent),radial-gradient(circle at 70% 50%,#fff,transparent)"></div>
    <h2 style="font-size:22px;font-weight:700;color:#fff;margin-bottom:8px">How can we help you?</h2>
    <p style="font-size:14px;color:rgba(255,255,255,.7);margin-bottom:20px">Search our knowledge base for instant answers</p>
    <div style="max-width:480px;margin:0 auto;position:relative">
      <i class="ti ti-search" style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:rgba(0,0,0,.4);font-size:18px"></i>
      <input type="text" placeholder="Search articles, guides, FAQs..." style="width:100%;background:#fff;border:none;border-radius:var(--radius-lg);padding:13px 16px 13px 42px;font-size:14px;color:var(--text1);outline:none;box-shadow:0 4px 20px rgba(0,0,0,.15)">
    </div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">
    ${articles.map(a=>`
    <div class="kb-article-card">
      <span class="kb-category-badge" style="background:${a.catBg};color:${a.catColor}">${a.cat}</span>
      <div class="kb-title">${a.title}</div>
      <div class="kb-excerpt">Step-by-step guide for common issues and solutions in the ${a.cat.toLowerCase()} category.</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:10px;border-top:1px solid var(--border)">
        <span style="font-size:11.5px;color:var(--text3)"><i class="ti ti-eye" style="font-size:12px"></i> ${a.views.toLocaleString()} views</span>
        <span style="font-size:11.5px;color:var(--success)"><i class="ti ti-thumb-up" style="font-size:12px"></i> ${a.helpful}% helpful</span>
      </div>
    </div>`).join('')}
  </div>`;
}

// ===== NOTIFICATIONS =====
function renderNotifications() {
  const notifs = [
    {icon:'ti-alert-triangle',color:'#FEF2F2',tc:'#DC2626',text:'SLA breach on <strong>TK-0001</strong> — VPN access issue has exceeded response time limit',time:'2m ago',unread:true},
    {icon:'ti-ticket',color:'#F5F3FF',tc:'#7C3AED',text:'You have been assigned <strong>TK-0012</strong> — Server room temperature alert',time:'12m ago',unread:true},
    {icon:'ti-arrow-up',color:'#FEF3C7',tc:'#D97706',text:'<strong>TK-0005</strong> has been escalated to Level 2 — Network intermittent drops',time:'34m ago',unread:true},
    {icon:'ti-user-plus',color:'#ECFDF5',tc:'#059669',text:'New agent <strong>Tom Bradley</strong> has joined your department',time:'2h ago',unread:true},
    {icon:'ti-message',color:'#DBEAFE',tc:'#2563EB',text:'<strong>James Wilson</strong> replied to <strong>TK-0003</strong> — Laptop provisioning request',time:'3h ago',unread:true},
    {icon:'ti-circle-check',color:'#ECFDF5',tc:'#059669',text:'<strong>TK-0004</strong> was resolved by Priya Sharma — Password reset',time:'1d ago',unread:false},
    {icon:'ti-chart-bar',color:'#F1F5F9',tc:'#64748B',text:'Your weekly analytics report is ready for download',time:'1d ago',unread:false},
    {icon:'ti-bell',color:'#F1F5F9',tc:'#64748B',text:'Scheduled maintenance window tonight 11PM–2AM EST',time:'2d ago',unread:false},
  ];
  return `
  <div class="page-header">
    <div><div class="page-title">Notifications</div><div class="page-sub">5 unread notifications</div></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-outline btn-sm">Mark All Read</button>
      <button class="btn btn-outline btn-sm"><i class="ti ti-settings"></i> Preferences</button>
    </div>
  </div>
  <div class="card" style="overflow:hidden">
    <div style="display:flex;gap:4px;padding:12px 16px;border-bottom:1px solid var(--border)">
      ${['All (8)','Unread (5)','Tickets','Mentions','System'].map((t,i)=>`
      <button class="btn ${i===0?'btn-blue':'btn-outline'} btn-sm">${t}</button>`).join('')}
    </div>
    ${notifs.map(n=>`
    <div class="notif-item ${n.unread?'unread':''}">
      <div class="notif-icon" style="background:${n.color};color:${n.tc}"><i class="ti ${n.icon}" style="font-size:18px"></i></div>
      <div style="flex:1">
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread?`<div style="width:8px;height:8px;background:var(--primary);border-radius:50%;margin-top:4px;flex-shrink:0"></div>`:''}
    </div>`).join('')}
  </div>`;
}

// ===== SETTINGS =====
function renderSettings() {
  return `
  <div class="page-header">
    <div><div class="page-title">System Settings</div><div class="page-sub">Configure your ResolveDesk instance</div></div>
    <button class="btn btn-blue"><i class="ti ti-device-floppy"></i> Save Changes</button>
  </div>
  <div class="settings-grid">
    <div>
      <div class="settings-nav">
        <div class="settings-section-title">General</div>
        ${['General','Branding','Email Config','Notifications'].map((s,i)=>`
        <div class="settings-nav-item ${i===0?'active':''}" onclick="this.parentElement.querySelectorAll('.settings-nav-item').forEach(x=>x.classList.remove('active'));this.classList.add('active')">
          <i class="ti ${['ti-settings','ti-palette','ti-mail','ti-bell'][i]}"></i>${s}
        </div>`).join('')}
        <div class="settings-section-title">Ticketing</div>
        ${['SLA Policies','Escalations','Categories','Custom Fields'].map((s,i)=>`
        <div class="settings-nav-item" onclick="this.parentElement.querySelectorAll('.settings-nav-item').forEach(x=>x.classList.remove('active'));this.classList.add('active')">
          <i class="ti ${['ti-clock','ti-arrow-up','ti-tags','ti-list-details'][i]}"></i>${s}
        </div>`).join('')}
        <div class="settings-section-title">Security</div>
        ${['Authentication','API Keys','Audit Logs','Integrations'].map((s,i)=>`
        <div class="settings-nav-item" onclick="this.parentElement.querySelectorAll('.settings-nav-item').forEach(x=>x.classList.remove('active'));this.classList.add('active')">
          <i class="ti ${['ti-lock','ti-key','ti-file-description','ti-puzzle'][i]}"></i>${s}
        </div>`).join('')}
      </div>
    </div>
    <div>
      <div class="settings-card">
        <div class="settings-card-header"><div class="settings-card-title">SLA Policies</div><div class="settings-card-desc">Configure response and resolution time targets by priority level</div></div>
        <div class="settings-card-body">
          <div class="sla-config-row" style="border-bottom:1px solid var(--border);padding-bottom:10px;margin-bottom:4px">
            <div style="font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.06em">Priority</div>
            <div style="font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.06em">First Response</div>
            <div style="font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.06em">Resolution</div>
            <div style="font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.06em">Escalate After</div>
          </div>
          ${[
            {p:'Critical',pc:'priority-critical',r:'15 min','res':'4 hours','esc':'30 min'},
            {p:'High',pc:'priority-high',r:'1 hour','res':'12 hours','esc':'2 hours'},
            {p:'Medium',pc:'priority-medium',r:'4 hours','res':'24 hours','esc':'8 hours'},
            {p:'Low',pc:'priority-low',r:'8 hours','res':'72 hours','esc':'16 hours'},
          ].map(s=>`
          <div class="sla-config-row">
            <span class="badge ${s.pc}">${s.p}</span>
            <input class="sla-input" value="${s.r}">
            <input class="sla-input" value="${s.res}">
            <input class="sla-input" value="${s.esc}">
          </div>`).join('')}
        </div>
      </div>
      <div class="settings-card">
        <div class="settings-card-header"><div class="settings-card-title">Notification Preferences</div></div>
        <div class="settings-card-body">
          ${[
            {l:'Email on ticket assignment',d:'Send email when a ticket is assigned to you',on:true},
            {l:'SLA breach alerts',d:'Get notified when SLA deadlines are at risk',on:true},
            {l:'Customer replies',d:'Notify when a customer replies to a ticket',on:true},
            {l:'Daily digest',d:'Receive a daily summary of ticket activity',on:false},
            {l:'Escalation notifications',d:'Alert when tickets are escalated to your level',on:true},
            {l:'Knowledge base updates',d:'Notify when articles are published or updated',on:false},
          ].map(row=>`
          <div class="settings-row">
            <div class="settings-row-info">
              <div class="settings-row-label">${row.l}</div>
              <div class="settings-row-desc">${row.d}</div>
            </div>
            <div class="toggle ${row.on?'on':''}" onclick="this.classList.toggle('on')"></div>
          </div>`).join('')}
        </div>
      </div>
      <div class="settings-card">
        <div class="settings-card-header"><div class="settings-card-title">Security Settings</div></div>
        <div class="settings-card-body">
          ${[
            {l:'Two-Factor Authentication',d:'Require 2FA for all admin accounts',on:true},
            {l:'Session Timeout',d:'Auto-logout inactive sessions after 30 minutes',on:true},
            {l:'IP Allowlist',d:'Restrict access to approved IP ranges only',on:false},
            {l:'Audit Logging',d:'Log all user actions for compliance',on:true},
          ].map(row=>`
          <div class="settings-row">
            <div class="settings-row-info">
              <div class="settings-row-label">${row.l}</div>
              <div class="settings-row-desc">${row.d}</div>
            </div>
            <div class="toggle ${row.on?'on':''}" onclick="this.classList.toggle('on')"></div>
          </div>`).join('')}
        </div>
      </div>
      <div style="padding:8px 0;background:var(--danger-bg);border:1px solid #FECACA;border-radius:var(--radius-lg);margin-top:4px">
        <div class="settings-card-header" style="border-bottom:1px solid #FECACA"><div class="settings-card-title" style="color:var(--danger)"><i class="ti ti-alert-triangle" style="font-size:14px"></i> Danger Zone</div></div>
        <div style="padding:14px 20px;display:flex;align-items:center;justify-content:space-between">
          <div><div class="settings-row-label">Reset all settings</div><div class="settings-row-desc">Restore all settings to factory defaults</div></div>
          <button class="btn btn-danger btn-sm">Reset Settings</button>
        </div>
      </div>
    </div>
  </div>`;
}

// ===== PROFILE =====
function renderProfile() {
  const r = ROLES[currentRole];
  return `
  <div class="page-header">
    <div><div class="page-title">My Profile</div></div>
    <button class="btn btn-blue"><i class="ti ti-device-floppy"></i> Save Changes</button>
  </div>
  <div style="display:grid;grid-template-columns:320px 1fr;gap:20px">
    <div>
      <div class="card card-pad" style="text-align:center">
        <div style="width:80px;height:80px;border-radius:50%;background:${r.color};display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#fff;margin:0 auto 16px">${r.initials}</div>
        <div style="font-size:18px;font-weight:700;color:var(--text1)">${r.name}</div>
        <div style="font-size:13px;color:var(--text3);margin:3px 0 12px">${r.role}</div>
        <span class="badge badge-resolved" style="font-size:12px">Active</span>
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border);display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center">
          <div><div style="font-size:22px;font-weight:700;color:var(--text1)">147</div><div style="font-size:11.5px;color:var(--text3)">Tickets Handled</div></div>
          <div><div style="font-size:22px;font-weight:700;color:var(--text1)">4.9</div><div style="font-size:11.5px;color:var(--text3)">Avg Rating</div></div>
          <div><div style="font-size:22px;font-weight:700;color:var(--text1)">96%</div><div style="font-size:11.5px;color:var(--text3)">SLA Rate</div></div>
          <div><div style="font-size:22px;font-weight:700;color:var(--text1)">2.1h</div><div style="font-size:11.5px;color:var(--text3)">Avg Response</div></div>
        </div>
      </div>
    </div>
    <div>
      <div class="settings-card">
        <div class="settings-card-header"><div class="settings-card-title">Personal Information</div></div>
        <div class="settings-card-body">
          <div class="form-row">
            <div class="app-form-group"><label class="app-form-label">First Name</label><input class="app-form-input" value="${r.name.split(' ')[0]}"></div>
            <div class="app-form-group"><label class="app-form-label">Last Name</label><input class="app-form-input" value="${r.name.split(' ')[1]}"></div>
          </div>
          <div class="app-form-group"><label class="app-form-label">Email Address</label><input class="app-form-input" value="${r.name.toLowerCase().replace(' ','.')}@company.com" type="email"></div>
          <div class="form-row">
            <div class="app-form-group"><label class="app-form-label">Phone</label><input class="app-form-input" value="+1 (555) 123-4567"></div>
            <div class="app-form-group"><label class="app-form-label">Department</label><select class="app-form-input"><option>IT Support</option></select></div>
          </div>
          <div class="app-form-group"><label class="app-form-label">Bio</label><textarea class="app-form-input">Senior support specialist with 5+ years of enterprise IT experience.</textarea></div>
        </div>
      </div>
      <div class="settings-card">
        <div class="settings-card-header"><div class="settings-card-title">Appearance</div></div>
        <div class="settings-card-body">
          <div style="display:flex;gap:10px">
            <div onclick="if(currentTheme!=='light'){toggleTheme()}" style="flex:1;border:2px solid ${currentTheme==='light'?'var(--primary)':'var(--border)'};border-radius:var(--radius);padding:14px;cursor:pointer;text-align:center;transition:var(--transition)">
              <i class="ti ti-sun" style="font-size:24px;color:${currentTheme==='light'?'var(--primary)':'var(--text3)'}"></i>
              <div style="font-size:13px;font-weight:500;margin-top:6px;color:${currentTheme==='light'?'var(--primary)':'var(--text2)'}">Light Mode</div>
            </div>
            <div onclick="if(currentTheme!=='dark'){toggleTheme()}" style="flex:1;border:2px solid ${currentTheme==='dark'?'var(--primary)':'var(--border)'};border-radius:var(--radius);padding:14px;cursor:pointer;text-align:center;transition:var(--transition)">
              <i class="ti ti-moon" style="font-size:24px;color:${currentTheme==='dark'?'var(--primary)':'var(--text3)'}"></i>
              <div style="font-size:13px;font-weight:500;margin-top:6px;color:${currentTheme==='dark'?'var(--primary)':'var(--text2)'}">Dark Mode</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

// ===== CHARTS =====
let chartInstances = {};

function destroyChart(id) {
  if(chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
}

function initDashCharts() {
  const isDark = currentTheme === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const tickColor = isDark ? '#64748B' : '#94A3B8';

  // Volume chart
  const vCtx = document.getElementById('volumeChart');
  if(vCtx) {
    destroyChart('volume');
    const labels = ['May 8','May 9','May 10','May 11','May 12','May 13','May 14','May 15','May 16','May 17','May 18','May 19','May 20','May 21'];
    chartInstances['volume'] = new Chart(vCtx, {
      type:'line',
      data:{
        labels,
        datasets:[
          {label:'New',data:[42,38,55,49,62,45,71,68,53,47,60,44,58,63],borderColor:'#2563EB',backgroundColor:'rgba(37,99,235,.08)',tension:.4,pointRadius:3,pointHoverRadius:5,fill:true},
          {label:'Resolved',data:[35,42,48,51,55,40,65,60,48,52,58,49,54,60],borderColor:'#10B981',backgroundColor:'rgba(16,185,129,.06)',tension:.4,pointRadius:3,fill:true},
          {label:'Escalated',data:[5,3,8,4,9,3,12,7,5,4,8,3,7,9],borderColor:'#EF4444',backgroundColor:'transparent',tension:.4,pointRadius:3,borderDash:[4,4]},
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'top',labels:{boxWidth:10,padding:14,font:{size:11},color:tickColor}}},scales:{x:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:10},maxRotation:0}},y:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:10}}}}}
    });
  }
  // SLA doughnut
  const sCtx = document.getElementById('slaChart');
  if(sCtx) {
    destroyChart('sla');
    chartInstances['sla'] = new Chart(sCtx, {
      type:'doughnut',
      data:{
        labels:['Critical','High','Medium','Low'],
        datasets:[{data:[72,89,96,99],backgroundColor:['#EF4444','#F59E0B','#3B82F6','#10B981'],borderWidth:0,hoverOffset:4}]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'right',labels:{boxWidth:10,padding:12,font:{size:11},color:tickColor}},tooltip:{callbacks:{label:ctx=>`${ctx.label}: ${ctx.parsed}% SLA`}}},cutout:'68%'}
    });
  }
  // Dept chart
  const dCtx = document.getElementById('deptChart');
  if(dCtx) {
    destroyChart('dept');
    chartInstances['dept'] = new Chart(dCtx, {
      type:'bar',
      data:{
        labels:DEPARTMENTS.map(d=>d.name.split(' ')[0]),
        datasets:[{data:DEPARTMENTS.map(d=>d.open),backgroundColor:DEPARTMENTS.map(d=>d.color+'CC'),borderRadius:4,borderWidth:0}]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:tickColor,font:{size:10}}},y:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:10}}}}}
    });
  }
}

function initAnalyticsCharts() {
  const isDark = currentTheme === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const tickColor = isDark ? '#64748B' : '#94A3B8';

  const aCtx = document.getElementById('analyticsLine');
  if(aCtx) {
    destroyChart('aLine');
    const days = Array.from({length:30},(_,i)=>{const d=new Date(2025,4,i+1);return `${d.getDate()}/${d.getMonth()+1}`;});
    chartInstances['aLine'] = new Chart(aCtx, {
      type:'line',
      data:{labels:days,datasets:[
        {label:'New Tickets',data:Array.from({length:30},()=>Math.floor(Math.random()*60+30)),borderColor:'#2563EB',tension:.4,pointRadius:0,borderWidth:2,fill:true,backgroundColor:'rgba(37,99,235,.06)'},
        {label:'Resolved',data:Array.from({length:30},()=>Math.floor(Math.random()*55+25)),borderColor:'#10B981',tension:.4,pointRadius:0,borderWidth:2,fill:true,backgroundColor:'rgba(16,185,129,.04)'},
      ]},
      options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'top',labels:{boxWidth:10,padding:14,font:{size:11},color:tickColor}}},scales:{x:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:9},maxTicksLimit:10}},y:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:10}}}}}
    });
  }
  const pCtx = document.getElementById('priorityBar');
  if(pCtx) {
    destroyChart('pBar');
    chartInstances['pBar'] = new Chart(pCtx, {
      type:'bar',
      data:{labels:['Critical','High','Medium','Low'],datasets:[
        {label:'Avg Hours to Resolve',data:[3.8,11.2,22.5,48.3],backgroundColor:['#EF4444CC','#F59E0BCC','#3B82F6CC','#10B981CC'],borderRadius:6,borderWidth:0}
      ]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:tickColor}},y:{grid:{color:gridColor},ticks:{color:tickColor}}}}
    });
  }
  const dpCtx = document.getElementById('deptPerf');
  if(dpCtx) {
    destroyChart('dp');
    chartInstances['dp'] = new Chart(dpCtx, {
      type:'bar',
      data:{labels:DEPARTMENTS.map(d=>d.name.split(' ')[0]),datasets:[
        {label:'SLA %',data:DEPARTMENTS.map(d=>d.sla),backgroundColor:DEPARTMENTS.map(d=>d.sla>=96?'#10B981CC':d.sla>=90?'#F59E0BCC':'#EF4444CC'),borderRadius:4,borderWidth:0}
      ]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:tickColor,font:{size:10}}},y:{min:80,max:100,grid:{color:gridColor},ticks:{color:tickColor,font:{size:10},callback:v=>v+'%'}}}}
    });
  }
  const cCtx = document.getElementById('catDoughnut');
  if(cCtx) {
    destroyChart('cat');
    chartInstances['cat'] = new Chart(cCtx, {
      type:'doughnut',
      data:{labels:['Network','Software','Hardware','Account','Security','Other'],datasets:[{data:[28,24,18,14,10,6],backgroundColor:['#2563EB','#8B5CF6','#F59E0B','#10B981','#EF4444','#94A3B8'],borderWidth:0,hoverOffset:4}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'right',labels:{boxWidth:10,padding:10,font:{size:11},color:tickColor}}},cutout:'65%'}
    });
  }
}

// ===== MODAL =====
function openCreateTicket() {
  document.getElementById('ticketModal').classList.add('open');
}
function closeModal() {
  document.getElementById('ticketModal').classList.remove('open');
}
function submitTicket() {
  closeModal();
  navigate('tickets', document.querySelector('[data-view=tickets]'));
}
document.getElementById('ticketModal').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});

// ===== THEME =====
function toggleTheme() {
  currentTheme = currentTheme==='light'?'dark':'light';
  document.documentElement.setAttribute('data-theme',currentTheme);
  const icons = document.querySelectorAll('#themeIconLogin,#themeIconApp');
  icons.forEach(i=>{i.className=`ti ti-${currentTheme==='dark'?'sun':'moon'}`;});
  // reinit charts if on dashboard or analytics
  setTimeout(()=>{
    if(currentView==='dashboard') initDashCharts();
    if(currentView==='analytics') initAnalyticsCharts();
  },100);
}

// ===== SIDEBAR =====
function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  const sb = document.getElementById('sidebar');
  sb.classList.toggle('collapsed', sidebarCollapsed);
  const icon = document.getElementById('collapseIcon');
  icon.className = `ti ti-layout-sidebar-${sidebarCollapsed?'right':'left'}-collapse`;
}

// ===== INIT =====
window.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('themeIconLogin').className='ti ti-moon';
  document.getElementById('themeIconApp').className='ti ti-moon';
});