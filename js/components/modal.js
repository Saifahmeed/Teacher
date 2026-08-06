/* ===================================
   MODAL.JS — Modal System
   منصة المعلم
   =================================== */

class ModalManager {
  constructor() {
    this.activeModals = [];
    this.init();
  }

  init() {
    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.activeModals.length > 0) {
        this.close(this.activeModals[this.activeModals.length - 1]);
      }
    });

    // Data-modal triggers
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-modal-open]');
      if (trigger) {
        const id = trigger.getAttribute('data-modal-open');
        this.open(id);
      }
      const closeBtn = e.target.closest('[data-modal-close]');
      if (closeBtn) {
        const modal = closeBtn.closest('.modal-overlay');
        if (modal) this.closeEl(modal);
      }
    });
  }

  open(idOrElement) {
    let overlay;
    if (typeof idOrElement === 'string') {
      overlay = document.getElementById(idOrElement);
    } else {
      overlay = idOrElement;
    }
    if (!overlay) return;

    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    this.activeModals.push(overlay);

    // Trap focus
    const focusable = overlay.querySelectorAll('input, button, select, textarea, a[href]');
    if (focusable.length) focusable[0].focus();

    // Close on backdrop click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.closeEl(overlay);
    });
  }

  close(overlay) {
    this.closeEl(overlay);
  }

  closeEl(overlay) {
    if (!overlay) return;
    overlay.style.display = 'none';
    this.activeModals = this.activeModals.filter(m => m !== overlay);
    if (this.activeModals.length === 0) {
      document.body.style.overflow = '';
    }
  }

  create({ id = null, title = '', body = '', footer = '', size = '', onConfirm = null }) {
    const existing = id && document.getElementById(id);
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    if (id) overlay.id = id;

    overlay.innerHTML = `
      <div class="modal ${size ? 'modal-' + size : ''}">
        <div class="modal-header">
          <div class="modal-title">${title}</div>
          <button class="modal-close" data-modal-close>
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="modal-body">${body}</div>
        ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
      </div>
    `;

    document.body.appendChild(overlay);

    if (onConfirm) {
      const confirmBtn = overlay.querySelector('[data-confirm]');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
          onConfirm();
          this.closeEl(overlay);
        });
      }
    }

    return overlay;
  }

  confirm({ title = 'تأكيد', message = '', confirmText = 'تأكيد', cancelText = 'إلغاء', type = 'primary' }) {
    return new Promise((resolve) => {
      const overlay = this.create({
        title,
        size: 'sm',
        body: `<p style="color:var(--color-text-secondary);font-size:var(--font-size-sm);line-height:1.7">${message}</p>`,
        footer: `
          <button class="btn btn-secondary" data-modal-close>${cancelText}</button>
          <button class="btn btn-${type}" data-confirm>${confirmText}</button>
        `
      });

      overlay.querySelector('[data-confirm]').addEventListener('click', () => {
        resolve(true);
        this.closeEl(overlay);
      });

      overlay.querySelector('[data-modal-close]').addEventListener('click', () => {
        resolve(false);
        this.closeEl(overlay);
      });

      this.open(overlay);
    });
  }
}

const Modal = new ModalManager();
window.Modal = Modal;

/* Button ripple effect */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  btn.classList.remove('rippling');
  void btn.offsetWidth; // reflow
  btn.classList.add('rippling');
  btn.addEventListener('animationend', () => btn.classList.remove('rippling'), { once: true });
});

/* Action menu dropdowns */
document.addEventListener('click', (e) => {
  // Close all open dropdowns first
  document.querySelectorAll('.action-dropdown.open').forEach(d => {
    if (!d.closest('.action-menu')?.contains(e.target)) {
      d.classList.remove('open');
    }
  });

  const trigger = e.target.closest('.action-menu-trigger');
  if (trigger) {
    e.stopPropagation();
    const menu = trigger.closest('.action-menu');
    const dropdown = menu?.querySelector('.action-dropdown');
    if (dropdown) dropdown.classList.toggle('open');
  }
});
