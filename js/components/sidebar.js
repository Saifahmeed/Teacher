/* ===================================
   SIDEBAR.JS — Sidebar & Navigation
   منصة المعلم
   =================================== */

class Sidebar {
  constructor() {
    this.sidebar = document.getElementById('sidebar');
    this.overlay = document.getElementById('sidebarOverlay');
    this.mainContent = document.getElementById('mainContent');
    this.collapseBtn = document.getElementById('sidebarCollapseBtn');
    this.mobileToggle = document.getElementById('mobileMenuToggle');
    this.isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    this.isOpen = false;

    this.init();
  }

  init() {
    if (!this.sidebar) return;

    // Apply saved state
    if (this.isCollapsed) {
      this.sidebar.classList.add('collapsed');
      if (this.mainContent) this.mainContent.classList.add('sidebar-collapsed');
    }

    // Collapse toggle
    if (this.collapseBtn) {
      this.collapseBtn.addEventListener('click', () => this.toggleCollapse());
    }

    // Mobile toggle
    if (this.mobileToggle) {
      this.mobileToggle.addEventListener('click', () => this.toggleMobile());
    }

    // Overlay click
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.closeMobile());
    }

    // Active link
    this.setActiveLink();

    // Dark mode
    this.initDarkMode();

    // Notification dropdown
    this.initNotifications();
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
    this.sidebar.classList.toggle('collapsed', this.isCollapsed);
    if (this.mainContent) this.mainContent.classList.toggle('sidebar-collapsed', this.isCollapsed);
    localStorage.setItem('sidebarCollapsed', this.isCollapsed);
  }

  toggleMobile() {
    this.isOpen ? this.closeMobile() : this.openMobile();
  }

  openMobile() {
    this.isOpen = true;
    this.sidebar.classList.add('mobile-open');
    if (this.overlay) this.overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeMobile() {
    this.isOpen = false;
    this.sidebar.classList.remove('mobile-open');
    if (this.overlay) this.overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = this.sidebar ? this.sidebar.querySelectorAll('.sidebar-link') : [];
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href && (href === currentPage || href.endsWith('/' + currentPage))) {
        link.classList.add('active');
      }
    });

    // Bottom nav
    const navItems = document.querySelectorAll('.bottom-nav-item');
    navItems.forEach(item => {
      const href = item.getAttribute('href');
      if (href && (href === currentPage || href.endsWith('/' + currentPage))) {
        item.classList.add('active');
      }
    });
  }

  initDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) document.documentElement.classList.add('dark');

    // All dark mode toggles
    document.querySelectorAll('[data-dark-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('darkMode', dark);
        this.updateDarkModeIcons(dark);
        Toast.show(dark ? 'تم تفعيل الوضع الداكن 🌙' : 'تم تفعيل الوضع الفاتح ☀️', 'info');
      });
      this.updateDarkModeIcons(isDark, btn);
    });
  }

  updateDarkModeIcons(isDark, singleBtn = null) {
    const buttons = singleBtn ? [singleBtn] : document.querySelectorAll('[data-dark-toggle]');
    buttons.forEach(btn => {
      const moonIcon = btn.querySelector('.icon-moon');
      const sunIcon = btn.querySelector('.icon-sun');
      if (moonIcon) moonIcon.style.display = isDark ? 'none' : 'block';
      if (sunIcon) sunIcon.style.display = isDark ? 'block' : 'none';
    });
  }

  initNotifications() {
    const bellBtn = document.getElementById('notificationBtn');
    const dropdown = document.getElementById('notificationDropdown');
    if (!bellBtn || !dropdown) return;

    bellBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => {
      dropdown.classList.remove('open');
    });
  }
}

/* Init sidebar on DOM ready */
document.addEventListener('DOMContentLoaded', () => {
  window.SidebarInstance = new Sidebar();
});
