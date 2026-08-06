// =============================================
// SHARED SIDEBAR HTML — included in all pages
// منصة المعلم
// =============================================

// Teacher sidebar links config
const T_NAV = [
  { href:'dashboard.html', icon:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>', label:'الرئيسية' },
  { href:'courses.html', icon:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>', label:'الكورسات', badge:'٥' },
  { href:'students.html', icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', label:'الطلاب' },
  { href:'exams.html', icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>', label:'الاختبارات' },
  { href:'assessments.html', icon:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>', label:'التقييمات' },
  { href:'schedule.html', icon:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>', label:'الجدول الزمني', divider: 'الإدارة' },
  { href:'finance.html', icon:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', label:'المالية', badge:'٢', badgeColor:'var(--color-warning)' },
  { href:'settings.html', icon:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>', label:'الإعدادات' },
];

function buildSidebar(activePage, logoPrefix = '../') {
  const links = T_NAV.map(item => {
    const isActive = item.href === activePage ? ' active' : '';
    const badge = item.badge ? `<span class="sidebar-link-badge" style="${item.badgeColor ? 'background:'+item.badgeColor : ''}">${item.badge}</span>` : '';
    const divider = item.divider ? `<div class="sidebar-section-label">${item.divider}</div>` : '';
    return `${divider}<a href="${item.href}" class="sidebar-link${isActive}" data-tooltip="${item.label}">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none">${item.icon}</svg>
      <span class="sidebar-link-label">${item.label}</span>${badge}
    </a>`;
  }).join('');

  return `<aside class="sidebar" id="sidebar">
    <a href="${logoPrefix}index.html" class="sidebar-logo">
      <div class="sidebar-logo-icon">م</div>
      <span class="sidebar-logo-text">منصة المعلم</span>
    </a>
    <nav class="sidebar-nav">
      <div class="sidebar-section-label">القائمة الرئيسية</div>
      ${links}
    </nav>
    <div class="sidebar-user">
      <div class="sidebar-user-avatar-placeholder">أم</div>
      <div class="sidebar-user-info">
        <div class="sidebar-user-name">أ. أحمد محمود</div>
        <div class="sidebar-user-role">معلم رياضيات وفيزياء</div>
      </div>
    </div>
    <div class="sidebar-collapse-btn" id="sidebarCollapseBtn">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><polyline points="15 18 9 12 15 6"/></svg>
      <span>طيّ القائمة</span>
    </div>
  </aside>
  <div class="sidebar-overlay" id="sidebarOverlay"></div>`;
}

function buildHeader(title, subtitle) {
  return `<header class="top-header">
    <div class="top-header-right">
      <button class="header-btn" id="mobileMenuToggle"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>
      <div class="page-breadcrumb">
        <div class="page-breadcrumb-title">${title}</div>
        <div class="page-breadcrumb-sub">${subtitle}</div>
      </div>
    </div>
    <div class="global-search">
      <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" stroke-width="2" fill="none"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input type="text" placeholder="بحث...">
    </div>
    <div class="top-header-left">
      <button class="header-btn" data-dark-toggle>
        <svg class="icon-moon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        <svg class="icon-sun" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" style="display:none"><circle cx="12" cy="12" r="5"/></svg>
      </button>
      <a href="../login.html" class="btn btn-ghost btn-sm">خروج</a>
    </div>
  </header>`;
}

function buildBottomNav(activePage) {
  const items = [
    { href:'dashboard.html', icon:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>', label:'الرئيسية' },
    { href:'courses.html', icon:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>', label:'الكورسات' },
    { href:'students.html', icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>', label:'الطلاب' },
    { href:'finance.html', icon:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', label:'المالية' },
    { href:'settings.html', icon:'<circle cx="12" cy="12" r="3"/>', label:'الإعدادات' },
  ];
  return `<nav class="bottom-nav"><div class="bottom-nav-items">${items.map(it => `<a href="${it.href}" class="bottom-nav-item${it.href===activePage?' active':''}"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">${it.icon}</svg><span>${it.label}</span></a>`).join('')}</div></nav>`;
}

window.buildSidebar = buildSidebar;
window.buildHeader = buildHeader;
window.buildBottomNav = buildBottomNav;
