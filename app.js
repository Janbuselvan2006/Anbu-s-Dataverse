/**
 * ANBU'S DATAVERSE - Studio Editorial Interactive Engine v3.2
 * Author: Anbuselvan J - Junior Data Analyst & B.Tech Student
 * High-Performance Vanilla JavaScript
 */

(function () {
  'use strict';

  // Project Database for Case Study Modals
  const PROJECTS_LOOKUP = {
    'proj-1': {
      title: 'FINORA // Personal Finance Manager & Budget Tracker',
      category: 'React • Firebase • Firestore',
      description: 'A full-stack personal finance web application built with React and Firebase Firestore. Finora empowers users to track income and expenses in real-time, categorize transaction hierarchies, visualize monthly spending trends with interactive responsive charts, and manage budget goals — all backed by secure Firebase Authentication and live Firestore sync.',
      metric: 'Real-Time Firestore Sync',
      metricLabel: 'Live Multi-User Finance Tracking',
      github: 'https://github.com/anbuselvan'
    },
    'proj-2': {
      title: 'PGPILOTS // PG & Hostel Finder Platform',
      category: 'React • Firebase',
      description: 'A smart Paying Guest (PG) and hostel discovery platform designed for students and working professionals in Chennai. Built with React and Firebase, PGPilots features real-time room listings, map-based search, amenity filters (AC, meals, WiFi, gym), owner contact conduits, and a transparent review system — making finding the perfect PG effortless.',
      metric: 'Live Room Listings',
      metricLabel: 'Map-Based PG Search Platform',
      github: 'https://github.com/anbuselvan'
    }
  };

  // SQL Workbench Dataset Samples
  const SQL_SAMPLES = [
    {
      name: 'Sales Cohort Retention',
      code: `SELECT 
    cohort_month,
    COUNT(DISTINCT customer_id) AS total_customers,
    ROUND(SUM(CASE WHEN month_offset = 1 THEN 1 ELSE 0 END) * 100.0 / COUNT(DISTINCT customer_id), 2) AS m1_retention_pct,
    ROUND(SUM(revenue), 2) AS total_cohort_revenue
FROM sales_cohorts
GROUP BY cohort_month
ORDER BY cohort_month DESC;`,
      headers: ['Cohort Month', 'Total Customers', 'M+1 Retention %', 'Total Cohort Revenue ($)'],
      rows: [
        ['2024-01', '1,420', '68.40%', '$148,290.00'],
        ['2024-02', '1,580', '71.20%', '$169,450.50'],
        ['2024-03', '1,890', '74.50%', '$204,110.00'],
        ['2024-04', '2,150', '76.80%', '$238,900.25']
      ],
      stat: 'Executed in 12ms • 4 rows returned'
    },
    {
      name: 'Top Gross Profit Matrix',
      code: `WITH RankedProducts AS (
    SELECT 
        category,
        product_name,
        SUM(quantity) AS units_sold,
        ROUND(SUM(gross_profit), 2) AS total_profit,
        DENSE_RANK() OVER (PARTITION BY category ORDER BY SUM(gross_profit) DESC) as rank
    FROM inventory_sales
    GROUP BY category, product_name
)
SELECT category, product_name, units_sold, total_profit
FROM RankedProducts
WHERE rank <= 2;`,
      headers: ['Category', 'Product Name', 'Units Sold', 'Total Profit ($)'],
      rows: [
        ['Electronics', 'AI Edge Gateway Hub', '4,820', '$96,400.00'],
        ['Cloud Hardware', 'NVMe Storage Matrix Pro', '1,240', '$118,500.00'],
        ['Cloud Hardware', 'Multi-Core Compute Node', '890', '$106,800.00']
      ],
      stat: 'Executed in 19ms • 3 rows returned'
    },
    {
      name: 'Security Anomaly Diagnostic',
      code: `SELECT 
    cluster_id,
    p99_latency_ms,
    packet_rate_kps,
    filter_efficiency_pct,
    CASE 
        WHEN p99_latency_ms > 1000 THEN 'CRITICAL ALERT'
        WHEN p99_latency_ms > 200 THEN 'ELEVATED'
        ELSE 'HEALTHY'
    END AS telemetry_status
FROM security_mesh_telemetry
WHERE packet_rate_kps > 300
ORDER BY p99_latency_ms DESC;`,
      headers: ['Cluster ID', 'P99 Latency', 'Packet Rate', 'Filter Efficiency', 'Telemetry Status'],
      rows: [
        ['Cluster-Gamma', '2,450 ms', '890 k/s', '18.50%', 'CRITICAL ALERT'],
        ['Cluster-Alpha', '18 ms', '420 k/s', '98.40%', 'HEALTHY'],
        ['Cluster-Delta', '19 ms', '410 k/s', '99.10%', 'HEALTHY'],
        ['Cluster-Beta', '22 ms', '380 k/s', '97.80%', 'HEALTHY']
      ],
      stat: 'Executed in 15ms • 4 rows returned'
    }
  ];

  // Optional Web Audio Synth for Tactile Feedback (Zero external assets)
  const SoundFX = {
    ctx: null,
    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
    },
    click() {
      try {
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, this.ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.04);
      } catch (e) {}
    },
    success() {
      try {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [440, 554.37, 659.25, 880].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          gain.gain.setValueAtTime(0.05, now + idx * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.16);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.16);
        });
      } catch (e) {}
    }
  };

  function initStudioInteractions() {
    // -------------------------------------------------------------
    // 1. Theme Palette Switcher with LocalStorage Memory
    // -------------------------------------------------------------
    const paletteBtns = document.querySelectorAll('.palette-btn[data-color]');
    const savedAccent = localStorage.getItem('anbu-accent') || 'red';
    document.body.setAttribute('data-accent', savedAccent);

    paletteBtns.forEach((btn) => {
      const color = btn.getAttribute('data-color');
      if (color === savedAccent) btn.classList.add('active');
      else btn.classList.remove('active');

      btn.addEventListener('click', () => {
        SoundFX.click();
        paletteBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.body.setAttribute('data-accent', color);
        localStorage.setItem('anbu-accent', color);
      });
    });

    // Dark Mode Toggle with Memory
    const darkToggle = document.getElementById('theme-dark-toggle');
    const isDark = localStorage.getItem('anbu-theme') === 'dark';
    if (isDark) {
      document.body.classList.add('dark-studio');
      if (darkToggle) darkToggle.classList.add('active');
    }

    if (darkToggle) {
      darkToggle.addEventListener('click', () => {
        SoundFX.click();
        const nowDark = document.body.classList.toggle('dark-studio');
        darkToggle.classList.toggle('active', nowDark);
        localStorage.setItem('anbu-theme', nowDark ? 'dark' : 'light');
      });
    }

    // -------------------------------------------------------------
    // 2. 3D Card Interactive Tilt & Spotlight Cursor Tracking (CARD ANIMATIONS)
    // -------------------------------------------------------------
    const tiltCards = document.querySelectorAll('.interactive-tilt-card');
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        // Calculate 3D tilt angles
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const tiltX = ((y - centerY) / centerY) * -5.5;
        const tiltY = ((x - centerX) / centerX) * 5.5;

        // Skip full rotate if this is the 3D flip card when hovering inner
        if (!card.classList.contains('strip-project-card')) {
          card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('strip-project-card')) {
          card.style.transform = '';
        }
      });
    });

    // -------------------------------------------------------------
    // 3. Live SQL Query Analytics Workbench (SPL FEATURE)
    // -------------------------------------------------------------
    const sqlPickBtns = document.querySelectorAll('.btn-sql-pick');
    const sqlDisplayCode = document.querySelector('#sql-display-code code');
    const sqlDisplayTable = document.getElementById('sql-display-table');
    const sqlExecutionStat = document.getElementById('sql-execution-stat');
    const sqlRowCountBadge = document.getElementById('sql-row-count-badge');
    const btnRunSql = document.getElementById('btn-run-sql');
    let currentQueryIndex = 0;

    function renderQuery(idx) {
      currentQueryIndex = idx;
      const sample = SQL_SAMPLES[idx];
      if (!sample) return;

      if (sqlDisplayCode) sqlDisplayCode.textContent = sample.code;
      if (sqlExecutionStat) sqlExecutionStat.textContent = sample.stat;
      if (sqlRowCountBadge) sqlRowCountBadge.textContent = `${sample.rows.length} ROWS RETURNED`;

      if (sqlDisplayTable) {
        const theadHTML = '<tr>' + sample.headers.map((h) => `<th>${h}</th>`).join('') + '</tr>';
        const tbodyHTML = sample.rows.map((r) => '<tr>' + r.map((c) => `<td>${c}</td>`).join('') + '</tr>').join('');
        const thead = sqlDisplayTable.querySelector('thead');
        const tbody = sqlDisplayTable.querySelector('tbody');
        if (thead) thead.innerHTML = theadHTML;
        if (tbody) tbody.innerHTML = tbodyHTML;
      }
    }

    sqlPickBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        sqlPickBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const qIdx = parseInt(btn.getAttribute('data-query-id'), 10) || 0;
        renderQuery(qIdx);
      });
    });

    if (btnRunSql) {
      btnRunSql.addEventListener('click', () => {
        SoundFX.click();
        if (sqlExecutionStat) sqlExecutionStat.textContent = 'Executing query pipeline...';
        btnRunSql.style.opacity = '0.7';

        setTimeout(() => {
          btnRunSql.style.opacity = '1';
          const sample = SQL_SAMPLES[currentQueryIndex];
          const randomizedMs = Math.floor(Math.random() * 8) + 11;
          if (sqlExecutionStat && sample) {
            sqlExecutionStat.textContent = `Executed in ${randomizedMs}ms • ${sample.rows.length} rows returned`;
          }
          SoundFX.success();
        }, 220);
      });
    }

    // -------------------------------------------------------------
    // 4. Global Command Palette (SPL FEATURE - CTRL+K)
    // -------------------------------------------------------------
    const cmdModal = document.getElementById('command-palette-modal');
    const cmdInput = document.getElementById('cmd-palette-input');
    const cmdCloseBtn = document.getElementById('cmd-palette-close');
    const cmdTriggerBtn = document.getElementById('btn-trigger-cmd');
    const cmdItems = document.querySelectorAll('.cmd-item');
    let selectedIndex = 0;

    function openCommandPalette() {
      if (!cmdModal) return;
      SoundFX.click();
      cmdModal.style.display = 'flex';
      if (cmdInput) {
        cmdInput.value = '';
        cmdInput.focus();
      }
      filterCommands('');
    }

    function closeCommandPalette() {
      if (cmdModal) cmdModal.style.display = 'none';
    }

    if (cmdTriggerBtn) {
      cmdTriggerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCommandPalette();
      });
    }

    if (cmdCloseBtn) {
      cmdCloseBtn.addEventListener('click', closeCommandPalette);
    }

    // Global keyboard listener for Ctrl+K / Cmd+K and Esc
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdModal && cmdModal.style.display === 'flex') {
          closeCommandPalette();
        } else {
          openCommandPalette();
        }
      } else if (e.key === 'Escape') {
        closeCommandPalette();
      }
    });

    function filterCommands(query) {
      const q = query.toLowerCase().trim();
      let visibleCount = 0;
      cmdItems.forEach((item, index) => {
        const text = item.textContent.toLowerCase();
        if (!q || text.includes(q)) {
          item.style.display = 'flex';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });
      updateSelectedCommand(0);
    }

    function updateSelectedCommand(index) {
      const visibleItems = Array.from(cmdItems).filter((el) => el.style.display !== 'none');
      if (visibleItems.length === 0) return;
      selectedIndex = (index + visibleItems.length) % visibleItems.length;
      visibleItems.forEach((el, idx) => {
        el.classList.toggle('selected', idx === selectedIndex);
      });
    }

    if (cmdInput) {
      cmdInput.addEventListener('input', (e) => {
        filterCommands(e.target.value);
      });

      cmdInput.addEventListener('keydown', (e) => {
        const visibleItems = Array.from(cmdItems).filter((el) => el.style.display !== 'none');
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          updateSelectedCommand(selectedIndex + 1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          updateSelectedCommand(selectedIndex - 1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (visibleItems[selectedIndex]) {
            executeCommandItem(visibleItems[selectedIndex]);
          }
        }
      });
    }

    function executeCommandItem(item) {
      const action = item.getAttribute('data-action');
      closeCommandPalette();

      if (action === 'nav') {
        const target = item.getAttribute('data-target');
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'detective') {
        const detectiveModal = document.getElementById('detective-modal');
        if (detectiveModal) detectiveModal.style.display = 'flex';
      } else if (action === 'theme') {
        const theme = item.getAttribute('data-theme');
        document.body.setAttribute('data-accent', theme);
        localStorage.setItem('anbu-accent', theme);
        paletteBtns.forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-color') === theme);
        });
      } else if (action === 'dark-toggle') {
        if (darkToggle) darkToggle.click();
      }
    }

    cmdItems.forEach((item) => {
      item.addEventListener('click', () => {
        executeCommandItem(item);
      });
    });

    // -------------------------------------------------------------
    // 5. Data Detective Challenge Modal
    // -------------------------------------------------------------
    const detectiveModal = document.getElementById('detective-modal');
    const openDetectiveBtns = [
      document.getElementById('btn-hero-detective'),
      document.getElementById('btn-banner-detective'),
      document.getElementById('btn-floating-detective')
    ];
    const closeDetectiveBtns = [
      document.getElementById('detective-modal-close'),
      document.getElementById('btn-close-detective')
    ];

    openDetectiveBtns.forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          SoundFX.click();
          if (detectiveModal) detectiveModal.style.display = 'flex';
        });
      }
    });

    closeDetectiveBtns.forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (detectiveModal) detectiveModal.style.display = 'none';
        });
      }
    });

    // Detective Game Options Handling
    const optButtons = document.querySelectorAll('.detective-opt-btn');
    const feedbackBox = document.getElementById('detective-feedback-box');
    const intelReveal = document.getElementById('detective-intel-reveal');
    const restartBtn = document.getElementById('btn-restart-detective');

    optButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isCorrect = btn.getAttribute('data-correct') === 'true';
        optButtons.forEach((b) => {
          b.style.background = 'var(--bg-card)';
          b.style.borderColor = 'var(--border-color)';
        });

        if (isCorrect) {
          SoundFX.success();
          btn.style.background = '#dcfce7';
          btn.style.borderColor = '#16a34a';
          if (feedbackBox) {
            feedbackBox.style.display = 'block';
            feedbackBox.style.background = '#dcfce7';
            feedbackBox.style.color = '#166534';
            feedbackBox.innerHTML = '🎉 <strong>Case Solved!</strong> Brilliant deduction, Detective. Filter efficiency plummeted to 18.5%, overwhelming the CPU inspection queue with unindexed packet lookups and spiking latency to 2,450 ms.';
          }
          if (intelReveal) intelReveal.style.display = 'block';
        } else {
          SoundFX.click();
          btn.style.background = '#fee2e2';
          btn.style.borderColor = '#dc2626';
          if (feedbackBox) {
            feedbackBox.style.display = 'block';
            feedbackBox.style.background = '#fee2e2';
            feedbackBox.style.color = '#991b1b';
            feedbackBox.innerHTML = '⚠️ <strong>Deduction Flawed.</strong> Review the telemetry table above: notice the correlation between filter efficiency and response latency.';
          }
          if (intelReveal) intelReveal.style.display = 'none';
        }
      });
    });

    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        optButtons.forEach((b) => {
          b.style.background = 'var(--bg-card)';
          b.style.borderColor = 'var(--border-color)';
        });
        if (feedbackBox) feedbackBox.style.display = 'none';
        if (intelReveal) intelReveal.style.display = 'none';
      });
    }

    // -------------------------------------------------------------
    // 6. Project Detail Modal
    // -------------------------------------------------------------
    const projectModal = document.getElementById('project-modal');
    const projectCards = document.querySelectorAll('.strip-project-card[data-project-id]');
    const projCloseBtns = [
      document.getElementById('project-modal-close'),
      document.getElementById('modal-proj-close-btn')
    ];

    projectCards.forEach((card) => {
      card.addEventListener('click', () => {
        SoundFX.click();
        const pId = card.getAttribute('data-project-id');
        const data = PROJECTS_LOOKUP[pId];
        if (data && projectModal) {
          document.getElementById('modal-proj-category').textContent = data.category;
          document.getElementById('modal-proj-title').textContent = data.title;
          document.getElementById('modal-proj-desc').textContent = data.description;
          document.getElementById('modal-proj-metric').textContent = data.metric;
          document.getElementById('modal-proj-metric-label').textContent = data.metricLabel;
          projectModal.style.display = 'flex';
        }
      });
    });

    projCloseBtns.forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (projectModal) projectModal.style.display = 'none';
        });
      }
    });

    // Close Modals on Outside Click
    window.addEventListener('click', (e) => {
      if (e.target === projectModal) projectModal.style.display = 'none';
      if (e.target === detectiveModal) detectiveModal.style.display = 'none';
      if (e.target === cmdModal) cmdModal.style.display = 'none';
    });

    // -------------------------------------------------------------
    // 7. Contact Form Handling
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('contact-form-feedback');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        SoundFX.success();
        if (formFeedback) {
          formFeedback.style.display = 'block';
          setTimeout(() => {
            contactForm.reset();
            formFeedback.style.display = 'none';
          }, 4500);
        }
      });
    }

    // -------------------------------------------------------------
    // 8. Mobile Navigation Menu Toggle with Hamburger Icon Swap
    // -------------------------------------------------------------
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('primary-nav-menu');
    if (mobileBtn && navMenu) {
      const hamburgerIcon = mobileBtn.querySelector('.hamburger-icon');
      const closeIcon = mobileBtn.querySelector('.close-icon');

      mobileBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('mobile-open');
        mobileBtn.setAttribute('aria-expanded', isOpen);
        if (hamburgerIcon) hamburgerIcon.style.display = isOpen ? 'none' : 'block';
        if (closeIcon) closeIcon.style.display = isOpen ? 'block' : 'none';
      });

      document.querySelectorAll('.nav-item-link').forEach((link) => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('mobile-open');
          if (hamburgerIcon) hamburgerIcon.style.display = 'block';
          if (closeIcon) closeIcon.style.display = 'none';
        });
      });
    }

    // -------------------------------------------------------------
    // 9. ScrollSpy Active Link Updates
    // -------------------------------------------------------------
    const navLinks = document.querySelectorAll('.nav-item-link');
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 140;
      const sections = ['home', 'experience', 'work', 'skills', 'sql-lab', 'about', 'achievements', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sections[i]);
        if (sec && sec.offsetTop <= scrollPos) {
          navLinks.forEach((l) => l.classList.remove('active'));
          const currentLink = document.querySelector(`.nav-item-link[href="#${sections[i]}"]`);
          if (currentLink) currentLink.classList.add('active');
          break;
        }
      }
    });

    // -------------------------------------------------------------
    // 10. Scroll Reveal Animations with IntersectionObserver
    // -------------------------------------------------------------
    if ('IntersectionObserver' in window) {
      const cardsToAnimate = document.querySelectorAll('.achievement-stamp-card, .skill-editorial-card, .strip-project-card');
      const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, (idx % 3) * 100);
            cardObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      cardsToAnimate.forEach((c) => cardObserver.observe(c));
    }
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudioInteractions);
  } else {
    initStudioInteractions();
  }
})();
