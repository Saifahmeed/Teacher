/* ===================================
   TOAST.JS — Toast Notification System
   منصة المعلم
   =================================== */

class ToastManager {
  constructor() {
    this.container = this.createContainer();
    this.toasts = [];
    this.maxToasts = 3;
  }

  createContainer() {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  show(message, type = 'info', title = null, duration = 4000) {
    // Limit max toasts
    if (this.toasts.length >= this.maxToasts) {
      this.dismiss(this.toasts[0]);
    }

    const icons = {
      success: '✅',
      error:   '❌',
      warning: '⚠️',
      info:    'ℹ️',
    };

    const titles = {
      success: 'تمّ بنجاح',
      error:   'حدث خطأ',
      warning: 'تنبيه',
      info:    'معلومة',
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || icons.info}</div>
      <div class="toast-body">
        <div class="toast-title">${title || titles[type]}</div>
        <div class="toast-message">${message}</div>
      </div>
      <div class="toast-close" onclick="Toast.dismissEl(this.parentElement)">
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </div>
      <div class="toast-progress">
        <div class="toast-progress-bar" style="width:100%;transition:width ${duration}ms linear"></div>
      </div>
    `;

    this.container.appendChild(toast);
    this.toasts.push(toast);

    // Animate progress bar
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const bar = toast.querySelector('.toast-progress-bar');
        if (bar) bar.style.width = '0%';
      });
    });

    // Auto dismiss
    const timeout = setTimeout(() => {
      this.dismiss(toast);
    }, duration);

    toast._timeout = timeout;
    return toast;
  }

  dismiss(toast) {
    if (!toast || toast._dismissed) return;
    toast._dismissed = true;
    clearTimeout(toast._timeout);
    toast.classList.add('dismissing');
    toast.addEventListener('animationend', () => {
      toast.remove();
      this.toasts = this.toasts.filter(t => t !== toast);
    });
  }

  dismissEl(el) {
    this.dismiss(el);
  }

  success(message, title) { return this.show(message, 'success', title); }
  error(message, title)   { return this.show(message, 'error', title); }
  warning(message, title) { return this.show(message, 'warning', title); }
  info(message, title)    { return this.show(message, 'info', title); }
}

const Toast = new ToastManager();
window.Toast = Toast;
