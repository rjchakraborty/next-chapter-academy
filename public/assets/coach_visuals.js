/* Next Chapter Guided Courses - A2UI Visual Explainer Runtime
 * Self-contained, zero external URLs, Deep Obsidian surface chrome.
 * Exposes window.A2UISurfaceRuntime and
 * window.CoachVisuals = {
 *   setActiveCourse, getActiveCourse, renderStep1Blueprint,
 *   mountStep2Simulator, mountDeepDiveVisual, getDeepDiveVisual,
 *   getPack, getArchifyMeta
 * }.
 */
(function () {
  "use strict";

  const CATALOG_ID = "Next Chapter Academy-visual-explainer-v1";
  let activeCourse = "ai-engineer";
  const ALLOWED_COMPONENTS = new Set([
    "Surface",
    "StoryHeader",
    "IllustratedScene",
    "ControlBar",
    "MetricRow",
    "StepWalkthrough",
    "AhaCallout",
  ]);
  const ALLOWED_TONES = new Set(["base", "blue", "green", "amber", "red"]);

  const ARCHIFY_META = {
    ch04_chunking_ingestion: {
      slug: "ch04_chunking_ingestion",
      badge: "Optional Technical Diagram · Archify",
      title: "Parent-Child Chunking & RAG Ingestion Dataflow",
    },
    ch05_embeddings_ann_hnsw: {
      slug: "ch05_embeddings_ann_hnsw",
      badge: "Optional Technical Diagram · Archify",
      title: "Embeddings & HNSW Graph Retrieval Architecture",
    },
    ch07_multitenant_acl_rewriting: {
      slug: "ch07_multitenant_acl_rewriting",
      badge: "Optional Technical Diagram · Archify",
      title: "Multi-Tenant ACL Pre-Filter Security Workflow",
    },
    ch08_structured_outputs: {
      slug: "ch08_structured_outputs",
      badge: "Optional Technical Diagram · Archify",
      title: "Structured Outputs & JSON Schema Validation Lifecycle",
    },
    ch09_react_vs_graphs: {
      slug: "ch09_react_vs_graphs",
      badge: "Optional Technical Diagram · Archify",
      title: "ReAct Loop vs Deterministic State-Graph Workflow",
    },
    ch10_mcp_security: {
      slug: "ch10_mcp_security",
      badge: "Optional Technical Diagram · Archify",
      title: "MCP Client-Host-Server Security Sequence",
    },
    ch12_evals_golden_retrieval: {
      slug: "ch12_evals_golden_retrieval",
      badge: "Optional Technical Diagram · Archify",
      title: "Golden Set & RAG Triad Evaluation Architecture",
    },
    ch14_guardrails_injection_pii: {
      slug: "ch14_guardrails_injection_pii",
      badge: "Optional Technical Diagram · Archify",
      title: "Prompt Injection Defense & Guardrail Layers Workflow",
    },
    ch15_latency_streaming: {
      slug: "ch15_latency_streaming",
      badge: "Optional Technical Diagram · Archify",
      title: "TTFT, TPOT & SSE Token Streaming Latency Waterfall",
    },
    ch23_node_event_loop: {
      slug: "ch23_node_event_loop",
      badge: "Optional Technical Diagram · Archify",
      title: "Node.js Event Loop & Webhook Retry Lifecycle",
    },
  };

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cloneData(obj) {
    if (obj === null || typeof obj !== "object") return obj;
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return Array.isArray(obj) ? obj.slice() : Object.assign({}, obj);
    }
  }

  function pointerParts(pointer) {
    return String(pointer || "")
      .replace(/^\//, "")
      .split("/")
      .filter(Boolean)
      .filter((k) => k !== "__proto__" && k !== "constructor" && k !== "prototype");
  }

  function getPointer(obj, pointer) {
    const parts = pointerParts(pointer);
    let cur = obj;
    for (let i = 0; i < parts.length; i++) {
      if (cur === null || typeof cur !== "object") return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function setPointer(obj, pointer, value) {
    const next = cloneData(obj && typeof obj === "object" ? obj : {});
    const parts = pointerParts(pointer);
    if (!parts.length) return next;
    let cur = next;
    for (let i = 0; i < parts.length - 1; i++) {
      const k = parts[i];
      if (cur[k] === null || typeof cur[k] !== "object") cur[k] = {};
      cur = cur[k];
    }
    cur[parts[parts.length - 1]] = value;
    return next;
  }

  function setActiveCourse(courseId) {
    activeCourse = courseId === "robotics" ? "robotics" : "ai-engineer";
    return activeCourse;
  }

  function getActiveCourse() {
    return activeCourse;
  }

  function getPack(slug) {
    if (!slug) return null;
    const reg = activeCourse === "robotics" ? window.NCA_ROBOTICS_PACKS : window.NCA_A2UI_PACKS;
    if (!reg || typeof reg !== "object") return null;
    return reg[slug] || null;
  }

  function getSchematic(slug) {
    if (!slug) return null;
    const reg = activeCourse === "robotics" ? window.NCA_ROBOTICS_SCHEMATICS : window.NCA_AI_SCHEMATICS;
    if (!reg || typeof reg !== "object") return null;
    return reg[slug] || null;
  }

  function getArchifyMeta(slug) {
    if (activeCourse !== "ai-engineer") return slug ? null : {};
    if (!slug) return Object.assign({}, ARCHIFY_META);
    return ARCHIFY_META[slug] || null;
  }

  /* ------------------------------------------------------------------------
   * A2UI Surface Protocol Runtime
   * Supports createSurface, updateComponents, updateDataModel, user action dispatch
   * ------------------------------------------------------------------------ */
  const surfaces = new Map();

  function createSurfaceMessage(pack) {
    return {
      type: "createSurface",
      surfaceId: pack.surfaceId,
      catalogId: pack.catalogId || CATALOG_ID,
      timestamp: new Date().toISOString(),
    };
  }

  function updateComponentsMessage(surfaceId, components) {
    const safeComps = (Array.isArray(components) ? components : []).filter(
      (c) => c && ALLOWED_COMPONENTS.has(c.component)
    );
    return {
      type: "updateComponents",
      surfaceId,
      components: cloneData(safeComps),
    };
  }

  function updateDataModelMessage(surfaceId, path, value) {
    return {
      type: "updateDataModel",
      surfaceId,
      path: path || "/",
      value: cloneData(value),
    };
  }

  function getSerializedPayload(surfaceId) {
    const st = surfaces.get(surfaceId);
    if (!st) return null;
    return {
      catalogId: st.catalogId,
      surfaceId: st.surfaceId,
      activeDataModel: cloneData(st.dataModel),
      messages: [
        st.createMsg,
        st.componentsMsg,
        updateDataModelMessage(st.surfaceId, "/", st.dataModel),
      ],
      lastAction: st.lastAction ? cloneData(st.lastAction) : null,
    };
  }

  function renderMetricsHtml(metricsList) {
    const items = Array.isArray(metricsList) ? metricsList : [];
    return items
      .map((m) => {
        const tone = ALLOWED_TONES.has(m && m.tone) ? m.tone : "base";
        return `<div class="a2ui-metric tone-${tone}">
          <span class="a2ui-metric-label">${esc(m.label)}</span>
          <span class="a2ui-metric-val">${esc(m.value)}</span>
        </div>`;
      })
      .join("");
  }

  function renderControlHtml(ctrl, dataModel) {
    const curVal = getPointer(dataModel, ctrl.bind);
    if (ctrl.kind === "toggle") {
      const opts = Array.isArray(ctrl.options) ? ctrl.options : [];
      return `<div class="a2ui-ctrl-group" data-ctrl-id="${esc(ctrl.id)}" data-bind="${esc(ctrl.bind)}">
        <span class="a2ui-ctrl-label">${esc(ctrl.label)}</span>
        <div class="a2ui-toggle-row" role="group" aria-label="${esc(ctrl.label)}">
          ${opts
            .map((opt) => {
              const active = String(curVal) === String(opt.value);
              return `<button type="button" class="a2ui-toggle-btn${active ? " is-active" : ""}" data-bind="${esc(ctrl.bind)}" data-val="${esc(opt.value)}" data-val-type="${typeof opt.value}" aria-pressed="${active ? "true" : "false"}">${esc(opt.label)}</button>`;
            })
            .join("")}
        </div>
      </div>`;
    }

    if (ctrl.kind === "slider") {
      const hasOpts = Array.isArray(ctrl.options) && ctrl.options.length > 0;
      if (hasOpts) {
        let idx = ctrl.options.findIndex((o) => String(o.value) === String(curVal));
        if (idx < 0) idx = 0;
        const activeOpt = ctrl.options[idx];
        return `<div class="a2ui-ctrl-group a2ui-slider-group" data-ctrl-id="${esc(ctrl.id)}" data-bind="${esc(ctrl.bind)}">
          <div class="a2ui-slider-head">
            <label class="a2ui-ctrl-label" for="a2ui-sl-${esc(ctrl.id)}">${esc(ctrl.label)}</label>
            <span class="a2ui-slider-val" data-readout-for="${esc(ctrl.id)}">${esc(activeOpt.label)}</span>
          </div>
          <input id="a2ui-sl-${esc(ctrl.id)}" class="a2ui-slider" type="range" min="0" max="${ctrl.options.length - 1}" step="1" value="${idx}" data-bind="${esc(ctrl.bind)}" data-mode="options" data-ctrl-id="${esc(ctrl.id)}" />
        </div>`;
      }
      const min = ctrl.min !== undefined ? Number(ctrl.min) : 0;
      const max = ctrl.max !== undefined ? Number(ctrl.max) : 100;
      const step = ctrl.step !== undefined ? Number(ctrl.step) : 1;
      const val = curVal !== undefined ? Number(curVal) : min;
      const unit = ctrl.unit ? String(ctrl.unit) : "";
      return `<div class="a2ui-ctrl-group a2ui-slider-group" data-ctrl-id="${esc(ctrl.id)}" data-bind="${esc(ctrl.bind)}">
        <div class="a2ui-slider-head">
          <label class="a2ui-ctrl-label" for="a2ui-sl-${esc(ctrl.id)}">${esc(ctrl.label)}</label>
          <span class="a2ui-slider-val" data-readout-for="${esc(ctrl.id)}">${esc(String(val) + unit)}</span>
        </div>
        <input id="a2ui-sl-${esc(ctrl.id)}" class="a2ui-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-bind="${esc(ctrl.bind)}" data-mode="numeric" data-unit="${esc(unit)}" data-ctrl-id="${esc(ctrl.id)}" />
      </div>`;
    }
    return "";
  }

  function coerceValue(raw, typeHint) {
    if (typeHint === "number") return Number(raw);
    if (typeHint === "boolean") return raw === "true";
    return raw;
  }

  function openSvgFullScreen(title, svgMarkup) {
    if (typeof window.openVisualFullScreenSvg === "function") {
      window.openVisualFullScreenSvg(title, svgMarkup);
      return;
    }
    const dlg = document.getElementById("visualFullDialog");
    const ttl = document.getElementById("visualFullTitle");
    const frame = document.getElementById("visualFullFrame");
    const svgWrap = document.getElementById("visualFullSvgWrap");
    if (dlg && ttl && svgWrap) {
      ttl.textContent = title || "Interactive Visual";
      if (frame) {
        frame.classList.add("hidden");
        frame.removeAttribute("src");
      }
      svgWrap.classList.remove("hidden");
      svgWrap.innerHTML = svgMarkup;
      if (!dlg.open) dlg.showModal();
    } else {
      window.dispatchEvent(new CustomEvent("a2ui:fullscreen", { detail: { title, svg: svgMarkup } }));
    }
  }

  function mountSurface(container, pack, options) {
    if (!container || !pack) return null;
    const opts = options || {};
    const createMsg = createSurfaceMessage(pack);
    const componentsMsg = updateComponentsMessage(pack.surfaceId, pack.components);
    const state = {
      surfaceId: pack.surfaceId,
      catalogId: pack.catalogId || CATALOG_ID,
      dataModel: cloneData(pack.initialData || {}),
      createMsg,
      componentsMsg,
      lastAction: null,
      controlsById: {},
    };
    (Array.isArray(pack.controls) ? pack.controls : []).forEach((c) => {
      if (c && c.id) state.controlsById[c.id] = c;
    });
    surfaces.set(pack.surfaceId, state);

    const headerComp = (pack.components || []).find((c) => c && c.component === "StoryHeader") || {};
    const headerTitle = headerComp.title || pack.analogyTitle || "Interactive Visual";
    const headerSubtitle = headerComp.subtitle || pack.analogyTitle || "";
    const controls = Array.isArray(pack.controls) ? pack.controls : [];
    const steps = Array.isArray(pack.steps) ? pack.steps : [];

    const initialSvg = typeof pack.renderSvg === "function" ? pack.renderSvg(state.dataModel) : "";
    const initialMetrics = typeof pack.metrics === "function" ? pack.metrics(state.dataModel) : [];
    const fullTitle = pack.analogyTitle || headerTitle;

    container.classList.add("is-a2ui");
    container.innerHTML = `
      <div class="a2ui-surface" data-surface-id="${esc(pack.surfaceId)}" data-catalog-id="${esc(state.catalogId)}">
        <div class="a2ui-header">
          <div class="a2ui-header-text">
            <span class="a2ui-badge">A2UI Interactive Story</span>
            <h3 class="a2ui-title">${esc(headerTitle)}</h3>
            ${headerSubtitle && headerSubtitle !== headerTitle ? `<p class="a2ui-subtitle">${esc(headerSubtitle)}</p>` : ""}
          </div>
          <button type="button" class="btn a2ui-fullscreen-btn">Full Screen</button>
        </div>

        <div class="a2ui-scene-wrap" data-slot="scene">${initialSvg}</div>

        <div class="a2ui-controls" data-slot="controls">
          ${controls.map((c) => renderControlHtml(c, state.dataModel)).join("")}
        </div>

        <div class="a2ui-metrics" data-slot="metrics">${renderMetricsHtml(initialMetrics)}</div>

        ${steps.length ? `<div class="a2ui-steps" data-slot="steps">
          ${steps
            .map(
              (st, idx) => `<div class="a2ui-step-card">
                <div class="a2ui-step-num">${idx + 1}</div>
                <div class="a2ui-step-body">
                  <div class="a2ui-step-title">${esc(st.title)}</div>
                  <div class="a2ui-step-text">${esc(st.text)}</div>
                </div>
              </div>`
            )
            .join("")}
        </div>` : ""}

        <div class="a2ui-aha" data-slot="aha">
          <span class="a2ui-aha-label">Remember This</span>
          <span class="a2ui-aha-text">${esc(pack.ahaLine || "")}</span>
        </div>

        <details class="a2ui-json-fold" data-slot="inspector">
          <summary>
            <span>Inspect A2UI Surface JSON</span>
            <span class="fold-chev">&gt;</span>
          </summary>
          <pre class="a2ui-json-pre" data-slot="json"></pre>
        </details>
      </div>
    `;

    const sceneEl = container.querySelector('[data-slot="scene"]');
    const metricsEl = container.querySelector('[data-slot="metrics"]');
    const jsonEl = container.querySelector('[data-slot="json"]');
    const inspectorEl = container.querySelector('[data-slot="inspector"]');
    const fullBtn = container.querySelector(".a2ui-fullscreen-btn");

    const syncJson = () => {
      if (!jsonEl) return;
      const payload = getSerializedPayload(pack.surfaceId);
      jsonEl.textContent = JSON.stringify(payload, null, 2);
    };

    const syncActiveToggles = (bindPath, newValue) => {
      container.querySelectorAll(".a2ui-toggle-btn").forEach((btn) => {
        if (btn.dataset.bind === bindPath) {
          const isActive = String(btn.dataset.val) === String(newValue);
          btn.classList.toggle("is-active", isActive);
          btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        }
      });
    };

    const dispatchAction = (bindPath, newValue, sourceCtrlId) => {
      state.dataModel = setPointer(state.dataModel, bindPath, newValue);
      state.lastAction = {
        type: "updateDataModel",
        surfaceId: state.surfaceId,
        path: bindPath,
        value: newValue,
        controlId: sourceCtrlId || null,
      };
      if (sceneEl && typeof pack.renderSvg === "function") {
        sceneEl.innerHTML = pack.renderSvg(state.dataModel);
      }
      if (metricsEl && typeof pack.metrics === "function") {
        metricsEl.innerHTML = renderMetricsHtml(pack.metrics(state.dataModel));
      }
      syncActiveToggles(bindPath, newValue);
      if (inspectorEl && inspectorEl.open) {
        syncJson();
      }
    };

    container.querySelectorAll(".a2ui-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = coerceValue(btn.dataset.val, btn.dataset.valType);
        const group = btn.closest(".a2ui-ctrl-group");
        dispatchAction(btn.dataset.bind, val, group ? group.dataset.ctrlId : null);
      });
    });

    container.querySelectorAll(".a2ui-slider").forEach((inp) => {
      inp.addEventListener("input", () => {
        const ctrlId = inp.dataset.ctrlId;
        const ctrl = state.controlsById[ctrlId];
        const readout = container.querySelector(`[data-readout-for="${CSS.escape ? CSS.escape(ctrlId) : ctrlId}"]`);
        if (inp.dataset.mode === "options" && ctrl && Array.isArray(ctrl.options)) {
          const idx = Math.max(0, Math.min(ctrl.options.length - 1, Number(inp.value)));
          const chosen = ctrl.options[idx];
          if (readout && chosen) readout.textContent = chosen.label;
          if (chosen) dispatchAction(inp.dataset.bind, chosen.value, ctrlId);
        } else {
          const num = Number(inp.value);
          const unit = inp.dataset.unit || "";
          if (readout) readout.textContent = String(num) + unit;
          dispatchAction(inp.dataset.bind, num, ctrlId);
        }
      });
    });

    if (inspectorEl) {
      inspectorEl.addEventListener("toggle", () => {
        if (inspectorEl.open) syncJson();
      });
    }

    if (fullBtn) {
      fullBtn.addEventListener("click", () => {
        const liveSvg = sceneEl ? sceneEl.innerHTML : "";
        if (typeof opts.onFullScreen === "function") {
          opts.onFullScreen(fullTitle, liveSvg);
        } else {
          openSvgFullScreen(fullTitle, liveSvg);
        }
      });
    }

    syncJson();

    return {
      surfaceId: state.surfaceId,
      getDataModel: () => cloneData(state.dataModel),
      getPayload: () => getSerializedPayload(state.surfaceId),
      dispatchAction,
    };
  }

  function scopeSvgIds(svg, prefix) {
    if (typeof svg !== "string" || !svg) return "";
    const ids = new Set();
    svg.replace(/\bid="([^"]+)"/g, (_, id) => {
      ids.add(id);
      return _;
    });
    if (!ids.size) return svg;
    let out = svg;
    ids.forEach((id) => {
      const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out = out.replace(new RegExp(`\\bid="${escaped}"`, "g"), `id="${prefix}${id}"`);
      out = out.replace(new RegExp(`url\\(#${escaped}\\)`, "g"), `url(#${prefix}${id})`);
      out = out.replace(new RegExp(`href="#${escaped}"`, "g"), `href="#${prefix}${id}"`);
    });
    return out;
  }

  /* ------------------------------------------------------------------------
   * Step 1 Technical Schematic / Visual Story Card
   * Prefers dedicated IEEE/IEC circuit schematic or architecture diagram when
   * registered; otherwise falls back to the pack's initialData IllustratedScene.
   * ------------------------------------------------------------------------ */
  function renderStep1Blueprint(slug, chapter) {
    const sch = getSchematic(slug);
    if (sch && typeof sch.svg === "string" && sch.svg.includes("<svg")) {
      let stepTag = "";
      if (activeCourse === "robotics" && chapter && chapter.lesson_code) {
        stepTag = ` · Lesson ${chapter.lesson_code}`;
      } else if (chapter && chapter.chapter_num) {
        stepTag = activeCourse === "robotics"
          ? ` · Lesson ${chapter.chapter_num}`
          : ` · Step ${chapter.chapter_num}`;
      }
      const safePrefix = `sch_${String(slug || "ch").replace(/[^a-zA-Z0-9_]/g, "")}_`;
      const svg = scopeSvgIds(sch.svg, safePrefix);
      const legend = Array.isArray(sch.legend) ? sch.legend : [];
      const legendHtml = legend.length
        ? `<div class="bp-legend-row">${legend
            .map(
              (item) =>
                `<span class="bp-legend-pill"><strong>${esc(item.label || "")}:</strong> ${esc(item.value || "")}</span>`
            )
            .join("")}</div>`
        : "";
      const kindLabel = sch.kind || "Technical Schematic";
      const fullTitle = sch.title || "Technical Schematic";
      return `<div class="step1-blueprint-card is-schematic">
        <div class="bp-head">
          <div class="bp-head-text">
            <div class="callout-label" style="margin:0;">${esc(kindLabel)}${esc(stepTag)}</div>
            <div class="bp-title">${esc(fullTitle)}</div>
          </div>
          <button type="button" class="btn bp-full-btn" data-sch-title="${esc(fullTitle)}">Full Screen</button>
        </div>
        <div class="a2ui-step1-svg bp-sch-svg">${svg}</div>
        ${legendHtml}
        ${sch.caption ? `<div class="bp-caption">${esc(sch.caption)}</div>` : ""}
      </div>`;
    }
    const pack = getPack(slug);
    if (!pack || typeof pack.renderSvg !== "function") {
      return "";
    }
    let stepNum = "";
    if (activeCourse === "robotics" && chapter && chapter.lesson_code) {
      stepNum = ` · Lesson ${chapter.lesson_code}`;
    } else if (chapter && chapter.chapter_num) {
      stepNum = activeCourse === "robotics"
        ? ` · Lesson ${chapter.chapter_num}`
        : ` · Step ${chapter.chapter_num}`;
    }
    const heading = `Visual Story · ${pack.analogyTitle || "Mental Model"}`;
    const safePrefix = `s1_${String(slug || "ch").replace(/[^a-zA-Z0-9_]/g, "")}_`;
    const svg = scopeSvgIds(pack.renderSvg(cloneData(pack.initialData || {})), safePrefix);
    return `<div class="step1-blueprint-card">
      <div class="callout-label" style="margin-bottom:8px;">${esc(heading)}${esc(stepNum)}</div>
      <div class="a2ui-step1-svg">${svg}</div>
      <div class="bp-caption">${esc(pack.ahaLine || "")}</div>
    </div>`;
  }

  /* ------------------------------------------------------------------------
   * Step 2 Full Interactive A2UI Surface Mount
   * ------------------------------------------------------------------------ */
  function mountStep2Simulator(container, slug, kind, cfg) {
    if (!container) return null;
    const pack = getPack(slug);
    if (pack) {
      return mountSurface(container, pack, cfg && cfg.onFullScreen ? { onFullScreen: cfg.onFullScreen } : undefined);
    }
    container.classList.remove("is-a2ui");
    container.innerHTML = `<div class="a2ui-fallback">Visual story pack for <strong>${esc(slug || kind || "lesson")}</strong> is not loaded yet. Reload after visual packs finish loading.</div>`;
    return null;
  }

  function getDeepDiveVisual(key) {
    if (!key) return null;
    const registry = activeCourse === "robotics" ? window.NCA_ROBOTICS_DD_VISUALS : window.NCA_DEEP_DIVE_VISUALS;
    if (!registry || typeof registry !== "object") return null;
    return registry[key] || null;
  }

  /* ------------------------------------------------------------------------
   * Deep-Dive Sheet Interactive A2UI Surface Mount
   * ------------------------------------------------------------------------ */
  function mountDeepDiveVisual(container, visualKey, fallbackChapterSlug, opts) {
    if (!container) return null;
    const dedicated = visualKey ? getDeepDiveVisual(visualKey) : null;
    const pack = dedicated || (fallbackChapterSlug ? getPack(fallbackChapterSlug) : null);
    if (!pack) {
      container.classList.remove("is-a2ui");
      container.innerHTML = "";
      return null;
    }
    const mounted = mountSurface(container, pack, opts && opts.onFullScreen ? { onFullScreen: opts.onFullScreen } : undefined);
    const badge = container.querySelector(".a2ui-badge");
    if (badge) {
      const fallbackLabel = activeCourse === "robotics"
        ? "Related Lesson Visual · A2UI"
        : "Related Chapter Visual · A2UI";
      badge.textContent = dedicated ? "Interactive Deep-Dive Mechanic · A2UI" : fallbackLabel;
    }
    return mounted;
  }

  window.A2UISurfaceRuntime = {
    catalogId: CATALOG_ID,
    createSurface: createSurfaceMessage,
    updateComponents: updateComponentsMessage,
    updateDataModel: updateDataModelMessage,
    getPointer,
    setPointer,
    mountSurface,
    getSerializedPayload,
  };

  window.CoachVisuals = {
    setActiveCourse,
    getActiveCourse,
    renderStep1Blueprint,
    mountStep2Simulator,
    mountDeepDiveVisual,
    getDeepDiveVisual,
    getPack,
    getSchematic,
    getArchifyMeta,
  };
})();
