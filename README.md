# Next Chapter Academy

Free, open-source, interactive handbook for **AI Engineers & Forward Deployed Engineers (FDE)** and **Robotics, Embedded Systems & Physical AI Engineers**.

**Live Site:** [https://next-chapter-academy.web.app](https://next-chapter-academy.web.app)

No accounts, no login wall, and no tracking. Your notes, quiz answers, flashcards, coding lab solutions, and lesson completion stay locally in your browser (`localStorage`), with JSON export/import backup built into the top bar.

## What Is Inside

### 1. AI Engineer & FDE Track
- **28 chapters** across 8 parts: LLMs & Transformers, RAG & Hybrid Retrieval, Agents & MCP, Evals & Safety, Latency/Streaming & Cost Routing, Python/Node/SQL/K8s Systems, and STAR Interview Defense
- **48 interactive simulators**: every chapter has at least one live model you can drag, click, break and fix, such as softmax temperature, BPE merges, HNSW search, prompt caching, token buckets and canary rollouts
- **90 technical deep dives**, each opening with a matching simulator
- **12 coding labs** (11 Python labs graded in-browser via Pyodide WASM + 1 JavaScript async debugging lab graded natively in-browser)

### 2. Robotics, Embedded Systems & Physical AI Track
- **68 hands-on lessons** across 12 chapters: Electronics, ESP32 Firmware, FreeRTOS, CAN/Modbus, 2-Layer PCB Layout, PID Control, ROS 2, Gazebo, SLAM & Nav2, Edge Computer Vision, 2-DOF Arm IK, Safe LLM-to-ROS Gating, BMS, and OTA Rollback
- **70 interactive simulators**, at least one per lesson: circuits with an oscilloscope, a logic analyzer, an RTOS scheduler, PCB layout, PID and rover control, ROS 2 graphs, SLAM, A* planning, stereo vision, arm IK, battery protection and more
- **96 deep dives**, **96 glossary terms**, and **204 quizzes**
- **18 coding labs** (11 Python labs graded in-browser via Pyodide WASM + 7 C/C++ labs with full editor, test viewer, and copyable local `clang`/`clang++` commands)

## Local Development

```bash
python3 scripts/build_site.py
python3 scripts/audit_public_repo.py
node scripts/check_sims.mjs
python3 -m http.server 8080 --directory public
```

Open `http://localhost:8080` in your browser.

## Repository Layout

- `content/` — Sanitized JSON curriculum, glossary, quizzes, and deep dives
- `labs/` — Starter code and test suites for all 30 coding labs (Python, JS, C, C++)
- `scripts/build_site.py` — Static bundle generator (`public/data/*.json` + `public/sitemap.xml`)
- `scripts/audit_public_repo.py` — Automated privacy, secret, and hygiene check
- `scripts/check_sims.mjs` — Simulator gate: every lesson has its own simulator, every control changes the result, and every mission can be won
- `public/assets/sims/` — Simulator engine and lesson simulators (plain JavaScript, no dependencies)
- `public/` — Deployable Firebase Hosting static web app

## Deployment (Firebase Hosting)

```bash
python3 scripts/build_site.py
npx -y firebase-tools@latest deploy --only hosting
```

## License

Licensed under the [Apache License 2.0](LICENSE).
