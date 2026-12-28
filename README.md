# Next Chapter Academy

Free, open-source, interactive handbook for **AI Engineers & Forward Deployed Engineers (FDE)** and **Robotics, Embedded Systems & Physical AI Engineers**.

**Live Site:** [https://next-chapter-academy.web.app](https://next-chapter-academy.web.app)

No accounts, no login wall, and no tracking. Your notes, quiz answers, flashcards, coding lab solutions, and lesson completion stay locally in your browser (`localStorage`), with JSON export/import backup built into the top bar.

## What Is Inside

### 1. AI Engineer & FDE Track
- **28 chapters** across 8 parts: LLMs & Transformers, RAG & Hybrid Retrieval, Agents & MCP, Evals & Safety, Latency/Streaming & Cost Routing, Python/Node/SQL/K8s Systems, and STAR Interview Defense
- **90 technical deep dives** (36 flagship with interactive diagrams)
- **12 engineering architecture schematics** + **10 Archify whiteboard diagrams**
- **12 coding labs** (11 Python labs graded in-browser via Pyodide WASM + 1 JavaScript async debugging lab graded natively in-browser)

### 2. Robotics, Embedded Systems & Physical AI Track
- **68 hands-on lessons** across 12 chapters: Electronics, ESP32 Firmware, FreeRTOS, CAN/Modbus, 2-Layer PCB Layout, PID Control, ROS 2, Gazebo, SLAM & Nav2, Edge Computer Vision, 2-DOF Arm IK, Safe LLM-to-ROS Gating, BMS, and OTA Rollback
- **68 built-in interactive simulators** across 5 zero-CDN engines (Circuit + Oscilloscope, Logic Analyzer + Protocol/RTOS/FSM, 2-Layer PCB CAD Viewer, PID + Nav2 Rover Arena + SIL CI, Pinhole Optics + 2-DOF Arm IK + LLM Safety Gate)
- **68 IEEE/IEC lesson schematics**, **96 deep dives**, **96 glossary terms**, and **204 quizzes**
- **18 coding labs** (11 Python labs graded in-browser via Pyodide WASM + 7 C/C++ labs with full editor, test viewer, and copyable local `clang`/`clang++` commands)

## Local Development

```bash
python3 scripts/build_site.py
python3 scripts/audit_public_repo.py
python3 -m http.server 8080 --directory public
```

Open `http://localhost:8080` in your browser.

## Repository Layout

- `content/` — Sanitized JSON curriculum, glossary, quizzes, and deep dives
- `labs/` — Starter code and test suites for all 30 coding labs (Python, JS, C, C++)
- `scripts/build_site.py` — Static bundle generator (`public/data/*.json` + `public/sitemap.xml`)
- `scripts/audit_public_repo.py` — Automated privacy, secret, and hygiene check
- `public/` — Deployable Firebase Hosting static web app

## Deployment (Firebase Hosting)

```bash
python3 scripts/build_site.py
npx -y firebase-tools@latest deploy --only hosting
```

## License

Licensed under the [Apache License 2.0](LICENSE).
