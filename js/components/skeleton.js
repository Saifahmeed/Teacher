/* ===================================
   SKELETON.JS — Skeleton Loader System
   منصة المعلم
   =================================== */

class SkeletonLoader {
  constructor() {
    this.delay = 1500; // ms of simulated loading
  }

  /* Show skeleton loaders, then replace with real content */
  load(containerId, renderFn, skeletonFn) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Show skeleton
    container.innerHTML = skeletonFn ? skeletonFn() : this.defaultSkeleton();

    // After delay, render real content
    setTimeout(() => {
      container.innerHTML = '';
      renderFn(container);
      // Trigger reveal animations
      container.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('revealed');
      });
    }, this.delay);
  }

  /* Stat card skeletons */
  statCards(count = 4) {
    return Array(count).fill(null).map(() => `
      <div class="stat-card" style="gap:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="skeleton" style="height:14px;width:100px;"></div>
          <div class="skeleton" style="width:40px;height:40px;border-radius:10px;"></div>
        </div>
        <div class="skeleton" style="height:36px;width:80px;"></div>
        <div class="skeleton" style="height:12px;width:120px;"></div>
        <div class="skeleton" style="height:40px;width:100%;border-radius:6px;"></div>
      </div>
    `).join('');
  }

  /* Table rows skeleton */
  tableRows(rows = 5, cols = 5) {
    return Array(rows).fill(null).map(() => `
      <tr>
        ${Array(cols).fill(null).map((_, i) => `
          <td>
            ${i === 0
              ? `<div style="display:flex;gap:10px;align-items:center;">
                  <div class="skeleton" style="width:36px;height:36px;border-radius:50%;flex-shrink:0"></div>
                  <div style="flex:1"><div class="skeleton" style="height:13px;width:80%;margin-bottom:5px;"></div><div class="skeleton" style="height:11px;width:60%;"></div></div>
                </div>`
              : `<div class="skeleton" style="height:13px;width:${60 + Math.random()*30}%;"></div>`
            }
          </td>
        `).join('')}
      </tr>
    `).join('');
  }

  /* Card grid skeleton */
  cards(count = 6) {
    return Array(count).fill(null).map(() => `
      <div class="card" style="padding:0;overflow:hidden;">
        <div class="skeleton" style="height:160px;border-radius:0;"></div>
        <div style="padding:16px;display:flex;flex-direction:column;gap:10px;">
          <div class="skeleton" style="height:16px;width:80%;"></div>
          <div class="skeleton" style="height:12px;width:100%;"></div>
          <div class="skeleton" style="height:12px;width:70%;"></div>
          <div style="display:flex;gap:10px;margin-top:8px;">
            <div class="skeleton" style="height:11px;width:60px;"></div>
            <div class="skeleton" style="height:11px;width:80px;"></div>
          </div>
        </div>
      </div>
    `).join('');
  }

  /* Chart skeleton */
  chart(height = 200) {
    return `
      <div class="skeleton" style="height:${height}px;width:100%;border-radius:10px;"></div>
    `;
  }

  /* Timeline skeleton */
  timeline(items = 4) {
    return Array(items).fill(null).map(() => `
      <div style="display:flex;gap:12px;padding-bottom:16px;">
        <div class="skeleton" style="width:40px;height:40px;border-radius:50%;flex-shrink:0;"></div>
        <div style="flex:1;padding-top:4px;">
          <div class="skeleton" style="height:13px;width:75%;margin-bottom:6px;"></div>
          <div class="skeleton" style="height:11px;width:40%;"></div>
        </div>
      </div>
    `).join('');
  }

  /* Generic list skeleton */
  list(items = 5) {
    return Array(items).fill(null).map(() => `
      <div style="display:flex;gap:12px;align-items:center;padding:12px;border-bottom:1px solid var(--color-border);">
        <div class="skeleton" style="width:40px;height:40px;border-radius:50%;flex-shrink:0;"></div>
        <div style="flex:1;">
          <div class="skeleton" style="height:13px;width:60%;margin-bottom:6px;"></div>
          <div class="skeleton" style="height:11px;width:40%;"></div>
        </div>
        <div class="skeleton" style="height:28px;width:70px;border-radius:20px;"></div>
      </div>
    `).join('');
  }

  defaultSkeleton() {
    return `
      <div style="padding:24px;">
        <div class="skeleton" style="height:20px;width:40%;margin-bottom:16px;"></div>
        <div class="skeleton" style="height:14px;width:90%;margin-bottom:8px;"></div>
        <div class="skeleton" style="height:14px;width:70%;margin-bottom:8px;"></div>
        <div class="skeleton" style="height:14px;width:80%;"></div>
      </div>
    `;
  }
}

const Skeleton = new SkeletonLoader();
window.Skeleton = Skeleton;

/* ── Counter Animation ── */
function animateCounter(el, targetValue, duration = 1500, prefix = '', suffix = '') {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (targetValue - start) * eased);
    el.textContent = prefix + current.toLocaleString('ar-EG') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

window.animateCounter = animateCounter;

/* ── Intersection Observer for scroll reveals ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');

      // Counter animation if el has data-counter
      if (entry.target.hasAttribute('data-counter')) {
        const val = parseInt(entry.target.getAttribute('data-counter'));
        const suffix = entry.target.getAttribute('data-suffix') || '';
        const prefix = entry.target.getAttribute('data-prefix') || '';
        animateCounter(entry.target, val, 1500, prefix, suffix);
      }

      // Progress bar fill if el has data-progress
      if (entry.target.hasAttribute('data-progress')) {
        const val = entry.target.getAttribute('data-progress');
        const bar = entry.target.querySelector('.progress-bar');
        if (bar) {
          setTimeout(() => { bar.style.width = val + '%'; }, 100);
        }
      }

      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

/* Initialize reveals on page load */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal, [data-counter], [data-progress]').forEach(el => {
    revealObserver.observe(el);
  });
});

window.revealObserver = revealObserver;

/* Re-observe newly added elements */
function observeNew(el) {
  if (el.classList.contains('reveal') || el.hasAttribute('data-counter') || el.hasAttribute('data-progress')) {
    revealObserver.observe(el);
  }
  el.querySelectorAll('.reveal, [data-counter], [data-progress]').forEach(child => {
    revealObserver.observe(child);
  });
}

window.observeNew = observeNew;
