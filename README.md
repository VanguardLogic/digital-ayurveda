<div align="center">
  <img src="static/assets/images/favicon.svg" width="72" height="72" alt="Digital Ayurveda" />
  <h1>Digital Ayurveda</h1>
  <p><strong>Daily Ayurvedic wellness tracker, 4-7-8 breathwork timer, and time-of-day routine guide.</strong></p>
  <p>Runs statically on GitHub Pages with browser <code>localStorage</code> persistence or alongside the standalone Flask API.</p>
  <p>
    <a href="https://vanguardlogic.github.io/digital-ayurveda/"><strong>Live Demo</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="https://github.com/VanguardLogic/digital-ayurveda/actions"><strong>GitHub Pages Workflow</strong></a>
  </p>
</div>

---

## Architecture

```mermaid
flowchart LR
    HTML[index.html + static/js/script.js] --> STORE[(localStorage: ayurveda_history)]
    HTML --> CHART[Chart.js 7-Day Trend]
    HTML --> BREATH[4-7-8 Breathwork Cadence]
    HTML -->|GET /api/ai-suggestions when Flask is running| FLASK[app.py Flask Server]
    HTML -->|Static GitHub Pages fallback| LOCAL[Client Routine Dataset]
```

- **Static Mode (GitHub Pages)**: [`index.html`](index.html), [`static/css/style.css`](static/css/style.css), and [`static/js/script.js`](static/js/script.js) run completely client-side. Wellness check-ins are stored in `localStorage` under `ayurveda_history`, and morning/day/evening routine suggestions fall back automatically to the built-in client dataset when no backend is present.
- **Flask Mode (`python app.py`)**: [`app.py`](app.py) serves [`templates/index.html`](templates/index.html) and exposes `GET /api/health` and `GET /api/ai-suggestions?period=...&mood_level=...`.

---

## Wellness Score Formula

In [`static/js/script.js`](static/js/script.js), logging a daily reflection computes a 0–100 score from four inputs:

| Input | Weight | Target for Full Contribution |
| :--- | :--- | :--- |
| **Mood & Energy** (`1–10`) | 40 pts | `10` |
| **Sleep** (`hours`) | 30 pts | `8` hours |
| **Water Intake** (`liters`) | 15 pts | `3` liters |
| **Movement** (`minutes`) | 15 pts | `60` minutes |

---

## Features

- **Story Mode Flow**: Five interactive editorial chapters (`00 Prologue`, `01 Soma`, `02 Aura`, `03 Breath`, `04 Source`) pairing Sanskrit shlokas with live wellness controls and progress tracking.
- **Aura Dashboard**: SVG progress ring, 7-day Chart.js line graph, and daily check-in form for mood, sleep, water intake, movement, and screen time.
- **Soma Zone**: Morning, daytime, and evening Ayurvedic ritual cards synchronized with your mood slider.
- **4-7-8 Breathwork Guide**: Interactive inhale (4s), hold (7s), exhale (8s) timer with visual cadence ring.

---

## Run Locally

### Static Preview

Open [`index.html`](index.html) via any static server (or visit the [GitHub Pages deployment](https://vanguardlogic.github.io/digital-ayurveda/)).

### Flask Server

Requires **Python 3.9+**.

```bash
git clone https://github.com/VanguardLogic/digital-ayurveda.git
cd digital-ayurveda
python -m venv .venv
# Windows (PowerShell): .\.venv\Scripts\Activate.ps1
# macOS / Linux: source .venv/bin/activate

pip install -r requirements.txt
python app.py
```

Open `http://localhost:5000` in your browser.

---

## Authors

Built at NSUT Hackathon by [Kuber Bassi](https://github.com/kuberbassi) and [Smarth Sharma](https://github.com/smarthsharma07) under [VanguardLogic](https://github.com/VanguardLogic).
