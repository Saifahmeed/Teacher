/* ===================================
   CHART-HELPERS.JS — Chart.js Utilities
   منصة المعلم
   =================================== */

/* Global Chart.js defaults for Arabic RTL */
function initChartDefaults() {
  if (typeof Chart === 'undefined') return;

  Chart.defaults.font.family = "'Cairo', 'Tajawal', sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.color = getComputedStyle(document.documentElement).getPropertyValue('--color-text-muted') || '#94A3B8';

  Chart.defaults.plugins.legend.rtl = true;
  Chart.defaults.plugins.legend.textDirection = 'rtl';
  Chart.defaults.plugins.tooltip.rtl = true;
}

function getThemeColors() {
  const isDark = document.documentElement.classList.contains('dark');
  return {
    gridColor:     isDark ? 'rgba(48,54,61,0.6)' : 'rgba(226,232,240,0.8)',
    textColor:     isDark ? '#8B949E' : '#94A3B8',
    bgPrimary:     isDark ? '#161B22' : '#FFFFFF',
    bgSecondary:   isDark ? '#1C2128' : '#F8FAFC',
    primary:       '#1E3A8A',
    accent:        '#0EA5E9',
    success:       '#10B981',
    warning:       '#F59E0B',
    danger:        '#F43F5E',
    purple:        '#7C3AED',
  };
}

/* ── Income Area Chart ── */
function createIncomeChart(canvasId, data) {
  initChartDefaults();
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;
  const c = getThemeColors();

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map(d => d.month),
      datasets: [{
        label: 'الدخل (ج.م)',
        data: data.map(d => d.amount),
        fill: true,
        backgroundColor: (ctx) => {
          const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(14,165,233,0.25)');
          gradient.addColorStop(1, 'rgba(14,165,233,0.00)');
          return gradient;
        },
        borderColor: c.accent,
        borderWidth: 2.5,
        pointBackgroundColor: c.accent,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { display: false },
        tooltip: {
          rtl: true,
          callbacks: {
            label: ctx => ` ${ctx.parsed.y.toLocaleString('ar-EG')} ج.م`,
          }
        }
      },
      scales: {
        x: {
          grid: { color: c.gridColor },
          ticks: { color: c.textColor, font: { size: 11 } }
        },
        y: {
          grid: { color: c.gridColor },
          ticks: {
            color: c.textColor,
            font: { size: 11 },
            callback: v => v.toLocaleString('ar-EG') + ' ج.م'
          }
        }
      }
    }
  });
}

/* ── Donut Chart ── */
function createDonutChart(canvasId, labels, values, colors) {
  initChartDefaults();
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;

  return new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: colors, borderWidth: 2, borderColor: getThemeColors().bgPrimary, hoverOffset: 8 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          rtl: true,
          labels: { padding: 16, font: { size: 12 }, color: getThemeColors().textColor, usePointStyle: true, pointStyleWidth: 8 }
        }
      }
    }
  });
}

/* ── Bar Chart ── */
function createBarChart(canvasId, labels, datasets) {
  initChartDefaults();
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;
  const c = getThemeColors();

  return new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: datasets.length > 1, rtl: true, labels: { color: c.textColor } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.textColor } },
        y: { grid: { color: c.gridColor }, ticks: { color: c.textColor, beginAtZero: true } }
      }
    }
  });
}

/* ── Radar Chart ── */
function createRadarChart(canvasId, labels, datasets) {
  initChartDefaults();
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;
  const c = getThemeColors();

  return new Chart(ctx, {
    type: 'radar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, rtl: true, labels: { color: c.textColor } }
      },
      scales: {
        r: {
          min: 0, max: 100,
          grid: { color: c.gridColor },
          pointLabels: { color: c.textColor, font: { size: 12 } },
          ticks: { color: c.textColor, stepSize: 25, backdropColor: 'transparent' }
        }
      }
    }
  });
}

/* ── Sparkline (mini chart) ── */
function createSparkline(canvasId, data, color = '#0EA5E9') {
  initChartDefaults();
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 2,
        fill: true,
        backgroundColor: color + '20',
        pointRadius: 0,
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } }
    }
  });
}

/* ── Score Distribution Bar Chart ── */
function createScoreDistribution(canvasId, buckets, counts) {
  initChartDefaults();
  const c = getThemeColors();
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;

  return new Chart(ctx, {
    type: 'bar',
    data: {
      labels: buckets,
      datasets: [{
        label: 'عدد الطلاب',
        data: counts,
        backgroundColor: [c.danger, c.warning, '#FB923C', c.success, '#059669'],
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.textColor } },
        y: { grid: { color: c.gridColor }, ticks: { color: c.textColor, stepSize: 1 } }
      }
    }
  });
}

/* ── Counter Animation ── */
function animateCounter(el, target, duration = 1500, prefix = '', suffix = '') {
  if (!el) return;
  const start = 0;
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = Math.round(start + (target - start) * eased);
    el.textContent = prefix + value.toLocaleString('ar-EG') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
window.animateCounter = animateCounter;

/* ── Common chart options ── */
function commonOptions(extra = {}) {
  const c = getThemeColors();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { rtl: true }
    },
    scales: {
      x: { grid: { color: c.gridColor }, ticks: { color: c.textColor } },
      y: { grid: { color: c.gridColor }, ticks: { color: c.textColor } }
    },
    ...extra
  };
}

window.ChartHelpers = { createIncomeChart, createDonutChart, createBarChart, createRadarChart, createSparkline, createScoreDistribution, initChartDefaults, animateCounter, commonOptions };
