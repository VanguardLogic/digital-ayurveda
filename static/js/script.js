/* Digital Ayurveda | Story Mode Navigation, Breathwork & Local Aura Engine */

const CLIENT_SUGGESTIONS = {
  morning: {
    title: 'Morning Awakening | Pratah',
    message: 'Begin before screens with hydration, spinal mobility, and steady nasal breathing.',
    activities: [
      { name: 'Surya Namaskar', duration: '10 min', benefit: 'Mobilizes joints and circulation', icon: 'sun' },
      { name: 'Pranayama Breathwork', duration: '5 min', benefit: 'Clears morning sluggishness', icon: 'wind' },
      { name: 'Warm Herbal Infusion', duration: '5 min', benefit: 'Supports hydration and digestion', icon: 'coffee' },
    ],
  },
  day: {
    title: 'Midday Clarity | Madhyahna',
    message: 'Protect visual attention and posture across sustained work blocks.',
    activities: [
      { name: 'Mindful Eye Rest', duration: '5 min', benefit: 'Eases digital eye strain', icon: 'eye' },
      { name: 'Post-Meal Short Walk', duration: '10 min', benefit: 'Supports steady afternoon energy', icon: 'footprints' },
      { name: 'Hydration Pause', duration: '2 min', benefit: 'Resets posture and focus', icon: 'droplets' },
    ],
  },
  evening: {
    title: 'Evening Serenity | Sayam',
    message: 'Shift out of sympathetic drive with cooling lunar pacing before sleep.',
    activities: [
      { name: 'Gentle Asana Stretch', duration: '15 min', benefit: 'Releases neck and shoulder tension', icon: 'activity' },
      { name: 'Digital Sunset', duration: '60 min', benefit: 'Reduces evening light stimulation', icon: 'moon' },
      { name: '4-7-8 Sleep Breath', duration: '10 min', benefit: 'Slows heart rate before rest', icon: 'wind' },
    ],
  },
};

function renderLucideIcon(name) {
  const icons = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    wind: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
    footprints: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',
    droplets: '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
    activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  };
  const body = icons[name] || icons.activity;
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

document.addEventListener('DOMContentLoaded', () => {
  // Mobile hamburger navigation
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('is-open'));
    });
  }

  // Story Mode chapter navigation & scroll tracking
  const chapters = Array.from(document.querySelectorAll('.story-chapter'));
  const progressFill = document.getElementById('storyProgressFill');
  const chapterPill = document.getElementById('storyChapterPill');
  const prevBtn = document.getElementById('prevChapterBtn');
  const nextBtn = document.getElementById('nextChapterBtn');
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
  let activeIndex = 0;

  function updateStoryChrome(idx) {
    activeIndex = Math.max(0, Math.min(chapters.length - 1, idx));
    const current = chapters[activeIndex];
    if (!current) return;

    const label = current.dataset.chapterLabel || `Chapter ${activeIndex}`;
    const pct = ((activeIndex + 1) / chapters.length) * 100;

    if (progressFill) progressFill.style.width = `${pct}%`;
    if (chapterPill) chapterPill.textContent = label;
    if (prevBtn) prevBtn.disabled = activeIndex === 0;
    if (nextBtn) nextBtn.disabled = activeIndex === chapters.length - 1;

    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current.id}`);
    });
  }

  function jumpToChapter(idx) {
    const clamped = Math.max(0, Math.min(chapters.length - 1, idx));
    chapters[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    updateStoryChrome(clamped);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => jumpToChapter(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => jumpToChapter(activeIndex + 1));
  }

  document.querySelectorAll('[data-jump-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetIdx = parseInt(btn.getAttribute('data-jump-chapter'), 10);
      if (!Number.isNaN(targetIdx)) jumpToChapter(targetIdx);
    });
  });

  if ('IntersectionObserver' in window && chapters.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = chapters.indexOf(entry.target);
            if (idx !== -1) updateStoryChrome(idx);
          }
        });
      },
      { threshold: 0.45 },
    );
    chapters.forEach((ch) => observer.observe(ch));
  }

  updateStoryChrome(0);

  // Toast
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3200);
  }

  // Mood Range Label
  const moodLevelInput = document.getElementById('mood_level');
  const moodValLabel = document.getElementById('moodValLabel');
  let activePeriod = 'evening';

  if (moodLevelInput && moodValLabel) {
    moodLevelInput.addEventListener('input', () => {
      moodValLabel.textContent = moodLevelInput.value;
      fetchAISuggestions(activePeriod, moodLevelInput.value);
    });
  }

  // Chapter I | Soma Routine Suggestions
  const periodTabs = document.querySelectorAll('.period-tab');
  const aiTitle = document.getElementById('aiTitle');
  const aiMessage = document.getElementById('aiMessage');
  const aiGrid = document.getElementById('aiActivitiesGrid');

  function renderSuggestions(sug) {
    if (aiTitle) aiTitle.textContent = sug.title;
    if (aiMessage) aiMessage.textContent = sug.message;
    if (aiGrid) {
      aiGrid.innerHTML = sug.activities
        .map(
          (act) => `
          <div class="feature-card">
            <div class="feature-icon">${renderLucideIcon(act.icon)}</div>
            <h3>${act.name}</h3>
            <div class="activity-duration tabular-nums">${act.duration}</div>
            <p>${act.benefit}</p>
          </div>
        `,
        )
        .join('');
    }
  }

  async function fetchAISuggestions(period = 'evening', mood = 5) {
    try {
      const res = await fetch(`/api/ai-suggestions?period=${period}&mood_level=${mood}`);
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      if (data.status === 'success' && data.suggestions) {
        renderSuggestions(data.suggestions);
        return;
      }
    } catch {
      // Static GitHub Pages fallback
    }
    renderSuggestions(CLIENT_SUGGESTIONS[period] || CLIENT_SUGGESTIONS.evening);
  }

  periodTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      periodTabs.forEach((t) => {
        t.classList.remove('active', 'btn-solid');
        t.classList.add('btn-ghost');
      });
      tab.classList.remove('btn-ghost');
      tab.classList.add('active', 'btn-solid');
      activePeriod = tab.dataset.period;
      fetchAISuggestions(activePeriod, moodLevelInput ? moodLevelInput.value : 5);
    });
  });

  fetchAISuggestions('evening', 5);

  // Chapter III | 4-7-8 Breathing Exercise
  const breathOrbWrap = document.getElementById('breathOrbWrap');
  const breathPhase = document.getElementById('breathPhase');
  const breathTimer = document.getElementById('breathTimer');
  const startBreathBtn = document.getElementById('startBreathBtn');
  const stopBreathBtn = document.getElementById('stopBreathBtn');

  let breathInterval = null;
  let phaseIndex = 0;
  let timerValue = 0;

  const phases = [
    { label: 'Inhale slowly', duration: 4, class: 'expanding' },
    { label: 'Hold breath', duration: 7, class: 'holding' },
    { label: 'Exhale steadily', duration: 8, class: 'contracting' },
  ];

  function runBreathingPhase() {
    const current = phases[phaseIndex];
    timerValue = current.duration;

    if (breathOrbWrap) breathOrbWrap.className = `breath-orb-wrap ${current.class}`;
    if (breathPhase) breathPhase.textContent = current.label;
    if (breathTimer) breathTimer.textContent = String(timerValue).padStart(2, '0');

    breathInterval = setInterval(() => {
      timerValue--;
      if (breathTimer) breathTimer.textContent = String(timerValue).padStart(2, '0');

      if (timerValue <= 0) {
        clearInterval(breathInterval);
        phaseIndex = (phaseIndex + 1) % phases.length;
        runBreathingPhase();
      }
    }, 1000);
  }

  if (startBreathBtn) {
    startBreathBtn.addEventListener('click', () => {
      startBreathBtn.style.display = 'none';
      if (stopBreathBtn) stopBreathBtn.style.display = 'inline-flex';
      phaseIndex = 0;
      runBreathingPhase();
    });
  }

  if (stopBreathBtn) {
    stopBreathBtn.addEventListener('click', () => {
      clearInterval(breathInterval);
      if (breathOrbWrap) breathOrbWrap.className = 'breath-orb-wrap';
      if (breathPhase) breathPhase.textContent = 'Press start to begin';
      if (breathTimer) breathTimer.textContent = '04';
      stopBreathBtn.style.display = 'none';
      if (startBreathBtn) startBreathBtn.style.display = 'inline-flex';
    });
  }

  // Chapter II | LocalStorage Aura Score & Chart
  const scoreProgress = document.getElementById('scoreProgress');
  const scoreVal = document.getElementById('scoreVal');
  const scoreStatus = document.getElementById('scoreStatus');
  const epilogueScore = document.getElementById('epilogueScore');
  let chartInstance = null;

  function getHistory() {
    const stored = localStorage.getItem('ayurveda_history');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // fallback below
      }
    }
    return [
      { day: 'Mon', score: 68, mood: 6, sleep: 6.5 },
      { day: 'Tue', score: 74, mood: 7, sleep: 7.0 },
      { day: 'Wed', score: 80, mood: 8, sleep: 7.5 },
      { day: 'Thu', score: 78, mood: 7, sleep: 7.0 },
      { day: 'Fri', score: 85, mood: 9, sleep: 8.0 },
      { day: 'Sat', score: 82, mood: 8, sleep: 7.5 },
      { day: 'Today', score: 86, mood: 8, sleep: 8.0 },
    ];
  }

  function saveHistory(history) {
    localStorage.setItem('ayurveda_history', JSON.stringify(history));
  }

  function setScoreUI(score) {
    const clamped = Math.min(100, Math.max(0, score));
    if (scoreVal) scoreVal.textContent = clamped;
    if (epilogueScore) epilogueScore.textContent = `${clamped}/100`;

    if (scoreProgress) {
      const offset = 377 - (377 * clamped) / 100;
      scoreProgress.style.strokeDashoffset = offset;
    }

    if (scoreStatus) {
      if (clamped >= 80) scoreStatus.textContent = 'Balanced energy and restful baseline';
      else if (clamped >= 60) scoreStatus.textContent = 'Steady baseline with room for recovery';
      else scoreStatus.textContent = 'Low recovery score | prioritize rest and hydration';
    }
  }

  function updateChart(historyData) {
    const ctx = document.getElementById('wellnessChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const labels = historyData.map((item) => item.day);
    const scores = historyData.map((item) => item.score);

    if (chartInstance) {
      chartInstance.data.labels = labels;
      chartInstance.data.datasets[0].data = scores;
      chartInstance.update();
    } else {
      chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: 'Wellness index',
              data: scores,
              borderColor: '#2dd4bf',
              backgroundColor: 'rgba(45, 212, 191, 0.12)',
              fill: true,
              tension: 0.35,
              borderWidth: 2,
              pointRadius: 4,
              pointBackgroundColor: '#2dd4bf',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
          },
          scales: {
            x: {
              ticks: { color: '#7c7e87', font: { family: 'JetBrains Mono, monospace', size: 11 } },
              grid: { display: false },
            },
            y: {
              ticks: { color: '#7c7e87', font: { family: 'JetBrains Mono, monospace', size: 11 } },
              grid: { color: 'rgba(242, 239, 233, 0.06)' },
              min: 40,
              max: 100,
            },
          },
        },
      });
    }
  }

  const history = getHistory();
  setScoreUI(history[history.length - 1].score);
  updateChart(history);

  const wellnessForm = document.getElementById('wellnessForm');
  if (wellnessForm) {
    wellnessForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const mood = parseInt(document.getElementById('mood_level').value, 10) || 5;
      const sleep = parseFloat(document.getElementById('sleep_hours').value) || 7.5;
      const water = parseFloat(document.getElementById('water_intake').value) || 2.5;
      const exercise = parseInt(document.getElementById('exercise_time').value, 10) || 30;

      const calculatedScore = Math.min(
        100,
        Math.round(
          mood * 4 +
            (Math.min(sleep, 8) / 8) * 30 +
            (Math.min(water, 3) / 3) * 15 +
            (Math.min(exercise, 60) / 60) * 15,
        ),
      );

      const currentHistory = getHistory();
      currentHistory[currentHistory.length - 1] = {
        day: 'Today',
        score: calculatedScore,
        mood,
        sleep,
      };
      saveHistory(currentHistory);

      setScoreUI(calculatedScore);
      updateChart(currentHistory);

      showToast(`Wellness score updated: ${calculatedScore}/100`);
    });
  }
});
