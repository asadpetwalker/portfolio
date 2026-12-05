(function () {
  const savedTheme = localStorage.getItem("kicad_theme");
  if (savedTheme === "light") {
    document.body.classList.add("theme-light");
  }

  const btnTheme = document.getElementById("btn-theme");
  const themeLabel = document.getElementById("theme-label");
  function syncThemeLabel() {
    if (!themeLabel) return;
    themeLabel.textContent = document.body.classList.contains("theme-light")
      ? "Theme: Light"
      : "Theme: Dark";
  }
  syncThemeLabel();

  if (btnTheme) {
    btnTheme.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("theme-light");
      localStorage.setItem("kicad_theme", isLight ? "light" : "dark");
      syncThemeLabel();
    });
  }

  const currentPage = document.body.dataset.page || "root";
  const tabWrapVerilog = document.getElementById("tab-wrap-verilog");
  const btnCloseVerilog = document.getElementById("btn-close-verilog");
  const tabWrapPw32i = document.getElementById("tab-wrap-pw32i");
  const btnClosePw32i = document.getElementById("btn-close-pw32i");

  if (currentPage === "dfputer") {
    sessionStorage.setItem("dfputerTabOpen", "1");
  }
  if (currentPage === "pw32i") {
    sessionStorage.setItem("pw32iTabOpen", "1");
  }

  if (tabWrapVerilog && sessionStorage.getItem("dfputerTabOpen") === "1") {
    tabWrapVerilog.classList.remove("hidden");
  }
  if (tabWrapPw32i && sessionStorage.getItem("pw32iTabOpen") === "1") {
    tabWrapPw32i.classList.remove("hidden");
  }

  document.querySelectorAll("[data-open-dfputer]").forEach(el => {
    el.addEventListener("click", () => {
      sessionStorage.setItem("dfputerTabOpen", "1");
    });
  });

  document.querySelectorAll("[data-open-pw32i]").forEach(el => {
    el.addEventListener("click", () => {
      sessionStorage.setItem("pw32iTabOpen", "1");
    });
  });

  if (btnCloseVerilog && tabWrapVerilog) {
    btnCloseVerilog.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      sessionStorage.removeItem("dfputerTabOpen");
      tabWrapVerilog.classList.add("hidden");
      if (currentPage === "dfputer") {
        window.location.href = "projects.html";
      }
    });
  }

  if (btnClosePw32i && tabWrapPw32i) {
    btnClosePw32i.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      sessionStorage.removeItem("pw32iTabOpen");
      tabWrapPw32i.classList.add("hidden");
      if (currentPage === "pw32i") {
        window.location.href = "projects.html";
      }
    });
  }

  const btnToggleRoot = document.getElementById("btn-toggle-root");
  const rootChildren = document.getElementById("root-children");
  if (btnToggleRoot && rootChildren) {
    if (sessionStorage.getItem("rootCollapsed") === "1") {
      rootChildren.classList.add("collapsed");
      btnToggleRoot.setAttribute("aria-expanded", "false");
    }

    btnToggleRoot.addEventListener("click", e => {
      e.stopPropagation();
      const collapsed = rootChildren.classList.toggle("collapsed");
      sessionStorage.setItem("rootCollapsed", collapsed ? "1" : "0");
      btnToggleRoot.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  const btnToggleProjects = document.getElementById("btn-toggle-projects");
  const projectsChildren = document.getElementById("projects-children");
  if (btnToggleProjects && projectsChildren) {
    if (sessionStorage.getItem("projectsCollapsed") === "1") {
      projectsChildren.classList.add("collapsed");
      btnToggleProjects.setAttribute("aria-expanded", "false");
    }

    btnToggleProjects.addEventListener("click", e => {
      e.stopPropagation();
      const collapsed = projectsChildren.classList.toggle("collapsed");
      sessionStorage.setItem("projectsCollapsed", collapsed ? "1" : "0");
      btnToggleProjects.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  const btnToggleRtl = document.getElementById("btn-toggle-rtl");
  const rtlSourceBox = document.getElementById("rtl-source-box");
  if (btnToggleRtl && rtlSourceBox) {
    btnToggleRtl.addEventListener("click", () => {
      const open = rtlSourceBox.classList.toggle("open");
      btnToggleRtl.textContent = open
        ? "Hide ControlUnit.v and defines.vh"
        : "View ControlUnit.v and defines.vh";
    });
  }

  const gdsIframe = document.getElementById("gds-iframe");
  const gdsLoading = document.getElementById("gds-loading");
  if (gdsIframe && gdsLoading) {
    gdsIframe.addEventListener("load", () => {
      gdsLoading.classList.add("done");
    });
  }

  const clkPath = document.getElementById("gtkwave-clk-path");
  const busesG = document.getElementById("gtkwave-buses");
  if (clkPath && busesG) {
    let d = "M 142 36 ";
    for (let x = 142; x < 996; x += 12) {
      d += `L ${x} 24 L ${x + 6} 24 L ${x + 6} 36 L ${x + 12} 36 `;
    }
    clkPath.setAttribute("d", d);

    const ns = "http://www.w3.org/2000/svg";
    const drawBusRow = (yMid, segs) => {
      const h = 7;
      for (const [x1, x2, label] of segs) {
        const poly = document.createElementNS(ns, "polygon");
        const pts = `${x1},${yMid} ${x1 + 3},${yMid - h} ${x2 - 3},${yMid - h} ${x2},${yMid} ${x2 - 3},${yMid + h} ${x1 + 3},${yMid + h}`;
        poly.setAttribute("points", pts);
        poly.setAttribute("fill", "none");
        poly.setAttribute("stroke", "var(--color-wire)");
        poly.setAttribute("stroke-width", "1");
        busesG.appendChild(poly);

        if (label) {
          const txt = document.createElementNS(ns, "text");
          txt.setAttribute("x", x1 + 6);
          txt.setAttribute("y", yMid + 3.5);
          txt.setAttribute("fill", "var(--color-text)");
          txt.setAttribute("style", "font-family: var(--site-font); font-size: 10px;");
          txt.textContent = label;
          busesG.appendChild(txt);
        }
      }
    };

    drawBusRow(134, [
      [142, 212, "0"], [212, 308, "4"], [308, 344, "5"], [344, 380, "6"],
      [380, 416, "E"], [416, 452, "5"], [452, 488, "6"], [488, 524, "E"],
      [524, 560, "5"], [560, 596, "6"], [596, 632, "E"], [632, 668, "5"],
      [668, 704, "6"], [704, 740, "E"], [740, 776, "5"], [776, 812, "6"],
      [812, 848, "E"], [848, 884, "D"], [884, 916, "F"], [916, 948, "4"],
      [948, 976, "3"], [976, 1000, "F"]
    ]);

    drawBusRow(156, [
      [142, 240, "000"], [240, 276, "001"], [276, 308, "010"], [308, 344, "000"],
      [344, 380, "001"], [380, 452, "000"], [452, 488, "001"], [488, 560, "000"],
      [560, 596, "001"], [596, 668, "000"], [668, 704, "001"], [704, 776, "000"],
      [776, 812, "001"], [812, 916, "000"], [916, 948, "011"], [948, 1000, "000"]
    ]);

    drawBusRow(178, [
      [142, 344, "0"], [344, 380, "1"], [380, 452, "0"], [452, 488, "1"],
      [488, 560, "0"], [560, 596, "1"], [596, 668, "0"], [668, 704, "1"],
      [704, 776, "0"], [776, 812, "1"], [812, 884, "0"], [884, 916, "1"],
      [916, 976, "4"], [976, 1000, "0"]
    ]);

    drawBusRow(200, [
      [142, 240, "0"], [240, 276, "5"], [276, 344, "1"], [344, 380, "2"],
      [380, 416, "6"], [416, 452, "1"], [452, 488, "2"], [488, 524, "6"],
      [524, 560, "1"], [560, 596, "2"], [596, 632, "6"], [632, 668, "1"],
      [668, 704, "2"], [704, 740, "6"], [740, 776, "1"], [776, 812, "2"],
      [812, 848, "6"], [848, 884, "0"], [884, 916, "2"], [916, 976, "0"], [976, 1000, "3"]
    ]);

    drawBusRow(222, [[142, 1000, "00"]]);
    drawBusRow(244, [[142, 884, "00"], [884, 1000, "0F"]]);
  }

  const GRID = 20;
  function snap(v) {
    return Math.round(v / GRID) * GRID;
  }

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v);
    return el;
  }

  function renderWorksheet(svgEl, layerEl) {
    if (!svgEl || !layerEl) return;
    const title = svgEl.dataset.title || "PORTFOLIO";
    const sheet = svgEl.dataset.sheet || "/";
    const file = svgEl.dataset.file || "root.sch";
    const idStr = svgEl.dataset.id || "1/1";

    layerEl.innerHTML = "";
    layerEl.appendChild(createSvgEl("rect", { x: 40, y: 40, width: 1120, height: 600, fill: "url(#kicad-grid)" }));
    layerEl.appendChild(createSvgEl("rect", { x: 20, y: 20, width: 1160, height: 640, class: "svg-worksheet-line" }));
    layerEl.appendChild(createSvgEl("rect", { x: 40, y: 40, width: 1120, height: 600, class: "svg-worksheet-line" }));

    const ticks = createSvgEl("g", { class: "svg-worksheet-line" });
    for (const x of [226, 413, 600, 786, 973]) {
      ticks.appendChild(createSvgEl("line", { x1: x, y1: 20, x2: x, y2: 40 }));
      ticks.appendChild(createSvgEl("line", { x1: x, y1: 640, x2: x, y2: 660 }));
    }
    for (const y of [190, 340, 490]) {
      ticks.appendChild(createSvgEl("line", { x1: 20, y1: y, x2: 40, y2: y }));
      ticks.appendChild(createSvgEl("line", { x1: 1160, y1: y, x2: 1180, y2: y }));
    }
    layerEl.appendChild(ticks);

    const coords = createSvgEl("g", { class: "svg-worksheet-text", "text-anchor": "middle" });
    const hCols = [133, 320, 506, 693, 880, 1066];
    hCols.forEach((x, idx) => {
      const t1 = createSvgEl("text", { x, y: 34 });
      t1.textContent = String(idx + 1);
      const t2 = createSvgEl("text", { x, y: 654 });
      t2.textContent = String(idx + 1);
      coords.append(t1, t2);
    });
    const vRows = [["A", 119], ["B", 269], ["C", 419], ["D", 569]];
    for (const [ch, y] of vRows) {
      const t1 = createSvgEl("text", { x: 30, y });
      t1.textContent = ch;
      const t2 = createSvgEl("text", { x: 1170, y });
      t2.textContent = ch;
      coords.append(t1, t2);
    }
    layerEl.appendChild(coords);

    const tb = createSvgEl("g");
    tb.appendChild(createSvgEl("line", { x1: 800, y1: 560, x2: 1160, y2: 560, class: "svg-worksheet-line" }));
    tb.appendChild(createSvgEl("line", { x1: 800, y1: 560, x2: 800, y2: 640, class: "svg-worksheet-line" }));
    for (const y of [580, 600, 620]) {
      tb.appendChild(createSvgEl("line", { x1: 800, y1: y, x2: 1160, y2: y, class: "svg-worksheet-line" }));
    }
    tb.appendChild(createSvgEl("line", { x1: 1020, y1: 560, x2: 1020, y2: 640, class: "svg-worksheet-line" }));

    const addTbTxt = (x, y, text, cls) => {
      const el = createSvgEl("text", { x, y, class: cls });
      el.textContent = text;
      tb.appendChild(el);
    };

    addTbTxt(808, 574, "File:", "svg-tb-label");
    addTbTxt(852, 574, file, "svg-tb-value");
    addTbTxt(1028, 574, "Size:", "svg-tb-label");
    addTbTxt(1064, 574, "A4", "svg-tb-value");

    addTbTxt(808, 594, "Title:", "svg-tb-label");
    addTbTxt(852, 594, title, "svg-tb-value");
    addTbTxt(1028, 594, "Rev:", "svg-tb-label");
    addTbTxt(1064, 594, "1.0", "svg-tb-value");

    addTbTxt(808, 614, "Sheet:", "svg-tb-label");
    addTbTxt(852, 614, sheet, "svg-tb-value");
    addTbTxt(1028, 614, "Id:", "svg-tb-label");
    addTbTxt(1064, 614, idStr, "svg-tb-value");

    addTbTxt(808, 634, "Designer:", "svg-tb-label");
    addTbTxt(868, 634, "Asad Patwekar", "svg-tb-value");
    addTbTxt(1028, 634, "Date:", "svg-tb-label");
    addTbTxt(1064, 634, "2026-11", "svg-tb-value");

    layerEl.appendChild(tb);
  }

  function initZoomAndPan(svgEl, vpEl) {
    let scale = 1;
    let tx = 0;
    let ty = 0;
    const zoomLabel = document.getElementById("btn-zoom-reset");
    const viewportWrap = svgEl.closest(".svg-viewport-wrap");

    function applyTransform() {
      vpEl.setAttribute("transform", `translate(${tx}, ${ty}) scale(${scale})`);
      if (zoomLabel) {
        zoomLabel.textContent = `${Math.round(scale * 100)}%`;
      }
    }

    function clientToBaseSvg(cx, cy) {
      const ctm = svgEl.getScreenCTM();
      if (!ctm) return { x: 0, y: 0 };
      return new DOMPoint(cx, cy).matrixTransform(ctm.inverse());
    }

    function clientToWorld(cx, cy) {
      const p = clientToBaseSvg(cx, cy);
      return { x: (p.x - tx) / scale, y: (p.y - ty) / scale };
    }

    svgEl.addEventListener("wheel", e => {
      e.preventDefault();
      const basePt = clientToBaseSvg(e.clientX, e.clientY);
      const wx = (basePt.x - tx) / scale;
      const wy = (basePt.y - ty) / scale;
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      const nextScale = Math.max(0.5, Math.min(3.0, scale * factor));
      tx = basePt.x - wx * nextScale;
      ty = basePt.y - wy * nextScale;
      scale = nextScale;
      applyTransform();
    }, { passive: false });

    const btnIn = document.getElementById("btn-zoom-in");
    const btnOut = document.getElementById("btn-zoom-out");
    if (btnIn) {
      btnIn.addEventListener("click", () => {
        const cx = 600;
        const cy = 340;
        const wx = (cx - tx) / scale;
        const wy = (cy - ty) / scale;
        scale = Math.min(3.0, scale * 1.15);
        tx = cx - wx * scale;
        ty = cy - wy * scale;
        applyTransform();
      });
    }
    if (btnOut) {
      btnOut.addEventListener("click", () => {
        const cx = 600;
        const cy = 340;
        const wx = (cx - tx) / scale;
        const wy = (cy - ty) / scale;
        scale = Math.max(0.5, scale / 1.15);
        tx = cx - wx * scale;
        ty = cy - wy * scale;
        applyTransform();
      });
    }
    if (zoomLabel) {
      zoomLabel.addEventListener("click", () => {
        scale = 1;
        tx = 0;
        ty = 0;
        applyTransform();
      });
    }

    svgEl.addEventListener("pointerdown", e => {
      const isMiddle = e.button === 1;
      const isBgDrag = e.button === 0 && !e.target.closest(".submodule-group") && !e.target.closest(".svg-bus-hit");
      if (!isMiddle && !isBgDrag) return;
      e.preventDefault();

      const startBase = clientToBaseSvg(e.clientX, e.clientY);
      const startTx = tx;
      const startTy = ty;
      if (viewportWrap) viewportWrap.classList.add("panning");

      const onMove = ev => {
        const cur = clientToBaseSvg(ev.clientX, ev.clientY);
        tx = startTx + (cur.x - startBase.x);
        ty = startTy + (cur.y - startBase.y);
        applyTransform();
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        if (viewportWrap) viewportWrap.classList.remove("panning");
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });

    applyTransform();
    return { clientToWorld };
  }

  function getFootprint(m) {
    return { x: m.x - 20, y: m.y - 20, w: m.w + 40, h: m.h + 55 };
  }

  function getInnerBoundsFootprint(m) {
    return { x: m.x, y: m.y - 20, w: m.w, h: m.h + 55 };
  }

  function rectsOverlap(a, b, pad) {
    return !(
      a.x + a.w + pad <= b.x ||
      b.x + b.w + pad <= a.x ||
      a.y + a.h + pad <= b.y ||
      b.y + b.h + pad <= a.y
    );
  }

  function rectIntersectsSegment(r, x1, y1, x2, y2, pad) {
    const er = { x: r.x - pad, y: r.y - pad, w: r.w + pad * 2, h: r.h + pad * 2 };
    const minSx = Math.min(x1, x2);
    const maxSx = Math.max(x1, x2);
    const minSy = Math.min(y1, y2);
    const maxSy = Math.max(y1, y2);
    if (maxSx < er.x || minSx > er.x + er.w || maxSy < er.y || minSy > er.y + er.h) {
      return false;
    }
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const sx = x1 + (x2 - x1) * t;
      const sy = y1 + (y2 - y1) * t;
      if (sx >= er.x && sx <= er.x + er.w && sy >= er.y && sy <= er.y + er.h) {
        return true;
      }
    }
    return false;
  }

  function route45Wire(m, allMods, busX, busTopY, busMaxY, obstacles, angleUp, isBusEnd) {
    const STEP = 10;
    const MIN_X = 50;
    const MAX_X = 1150;
    const MIN_Y = 50;
    const MAX_Y = 630;
    const COLS = (MAX_X - MIN_X) / STEP + 1;
    const ROWS = (MAX_Y - MIN_Y) / STEP + 1;

    const toGX = x => Math.round((x - MIN_X) / STEP);
    const toGY = y => Math.round((y - MIN_Y) / STEP);
    const toX = gx => MIN_X + gx * STEP;
    const toY = gy => MIN_Y + gy * STEP;

    const cx = m.x + m.w / 2;
    const py = m.y + m.h / 2;
    const isLeft = cx < busX;
    const px = isLeft ? m.x + m.w : m.x;
    const startDir = isLeft ? 0 : 4;

    const DIRS = [
      [1, 0], [1, 1], [0, 1], [-1, 1],
      [-1, 0], [-1, -1], [0, -1], [1, -1]
    ];

    const blocked = new Uint8Array(COLS * ROWS);
    const blockRect = (rx, ry, rw, rh) => {
      const gx1 = Math.max(0, Math.floor((rx - MIN_X) / STEP));
      const gy1 = Math.max(0, Math.floor((ry - MIN_Y) / STEP));
      const gx2 = Math.min(COLS - 1, Math.ceil((rx + rw - MIN_X) / STEP));
      const gy2 = Math.min(ROWS - 1, Math.ceil((ry + rh - MIN_Y) / STEP));
      for (let gy = gy1; gy <= gy2; gy++) {
        for (let gx = gx1; gx <= gx2; gx++) {
          blocked[gy * COLS + gx] = 1;
        }
      }
    };

    for (const obs of obstacles) {
      blockRect(obs.x, obs.y, obs.w, obs.h);
    }

    for (const other of allMods) {
      if (other.id === m.id) continue;
      blockRect(other.x - 10, other.y - 20, other.w + 20, other.h + 55);
    }

    blockRect(m.x, m.y, m.w, m.h);

    const busGX = toGX(busX);
    const busMinGY = toGY(Math.max(MIN_Y, busTopY));
    const busMaxGY = toGY(Math.min(MAX_Y, busMaxY));

    const startGX = toGX(px);
    const startGY = toGY(py);
    const exitGX = startGX + DIRS[startDir][0];
    const exitGY = startGY + DIRS[startDir][1];

    blocked[startGY * COLS + startGX] = 0;
    if (exitGX >= 0 && exitGX < COLS && exitGY >= 0 && exitGY < ROWS) {
      blocked[exitGY * COLS + exitGX] = 0;
    }

    const totalStates = COLS * ROWS * 8;
    const gScore = new Float32Array(totalStates);
    gScore.fill(1e9);
    const parent = new Int32Array(totalStates);
    parent.fill(-1);
    const closed = new Uint8Array(totalStates);

    const heap = [];
    const pushHeap = (f, state) => {
      heap.push([f, state]);
      let i = heap.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heap[p][0] <= heap[i][0]) break;
        const tmp = heap[p];
        heap[p] = heap[i];
        heap[i] = tmp;
        i = p;
      }
    };
    const popHeap = () => {
      const top = heap[0];
      const last = heap.pop();
      if (heap.length > 0) {
        heap[0] = last;
        let i = 0;
        const n = heap.length;
        while (true) {
          let best = i;
          const l = (i << 1) + 1;
          const r = l + 1;
          if (l < n && heap[l][0] < heap[best][0]) best = l;
          if (r < n && heap[r][0] < heap[best][0]) best = r;
          if (best === i) break;
          const tmp = heap[i];
          heap[i] = heap[best];
          heap[best] = tmp;
          i = best;
        }
      }
      return top;
    };

    const startState = (exitGY * COLS + exitGX) * 8 + startDir;
    gScore[startState] = 0;
    pushHeap(Math.abs(busGX - exitGX) * 10, startState);

    let goalState = -1;
    let bestGoalCost = 1e9;

    while (heap.length > 0) {
      const [curF, curState] = popHeap();
      if (closed[curState]) continue;
      closed[curState] = 1;

      const curDir = curState & 7;
      const cell = curState >> 3;
      const gx = cell % COLS;
      const gy = (cell - gx) / COLS;

      const validGoalDir = isBusEnd ? (curDir === 0 || curDir === 4 || (curDir & 1) === 1) : (curDir & 1) === 1;
      if (gx === busGX && gy >= busMinGY && gy <= busMaxGY && validGoalDir) {
        goalState = curState;
        bestGoalCost = gScore[curState];
        break;
      }

      if (curF > bestGoalCost) break;

      for (const turn of [0, 1, -1]) {
        const nd = (curDir + turn + 8) & 7;
        const [ddx, ddy] = DIRS[nd];
        const ngx = gx + ddx;
        const ngy = gy + ddy;

        if (ngx < 0 || ngx >= COLS || ngy < 0 || ngy >= ROWS) continue;
        const isGoal = ngx === busGX && ngy >= busMinGY && ngy <= busMaxGY;
        if (ngx === busGX && !isGoal) continue;
        if (isGoal) {
          const okDir = isBusEnd ? (nd === 0 || nd === 4 || (nd & 1) === 1) : (nd & 1) === 1;
          if (!okDir) continue;
        }
        if (blocked[ngy * COLS + ngx]) continue;

        if (ddx !== 0 && ddy !== 0) {
          if (blocked[gy * COLS + ngx] && blocked[ngy * COLS + gx]) continue;
        }

        let stepCost = (nd & 1) === 1 ? 14 : 10;
        if (turn !== 0) stepCost += 6;
        if (isGoal && !isBusEnd) {
          const wentUp = ngy < startGY;
          if (wentUp !== angleUp) stepCost += 2;
        }

        const nState = (ngy * COLS + ngx) * 8 + nd;
        const tentG = gScore[curState] + stepCost;
        if (tentG < gScore[nState]) {
          gScore[nState] = tentG;
          parent[nState] = curState;
          const h = Math.abs(busGX - ngx) * 10 + Math.abs(ngy - startGY) * 0.1;
          pushHeap(tentG + h, nState);
        }
      }
    }

    if (goalState !== -1) {
      const pts = [];
      let s = goalState;
      while (s !== -1) {
        const c = s >> 3;
        const gx = c % COLS;
        const gy = (c - gx) / COLS;
        pts.push([toX(gx), toY(gy)]);
        s = parent[s];
      }
      pts.push([px, py]);
      pts.reverse();

      const simp = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) {
        const [x0, y0] = simp[simp.length - 1];
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[i + 1];
        const dx1 = Math.sign(x1 - x0);
        const dy1 = Math.sign(y1 - y0);
        const dx2 = Math.sign(x2 - x1);
        const dy2 = Math.sign(y2 - y1);
        if (dx1 !== dx2 || dy1 !== dy2) {
          simp.push([x1, y1]);
        }
      }
      simp.push(pts[pts.length - 1]);
      const busPt = simp[simp.length - 1];
      return {
        isLeft,
        px,
        py,
        by: busPt[1],
        pointsStr: simp.map(p => `${p[0]},${p[1]}`).join(" ")
      };
    }

    if (isBusEnd) {
      return {
        isLeft,
        px,
        py,
        by: py,
        pointsStr: `${px},${py} ${busX},${py}`
      };
    }

    const dx = Math.abs(busX - px);
    const diag = Math.min(20, Math.max(0, dx - 10));
    let by = angleUp ? py - diag : py + diag;
    if (by < busTopY) by = busTopY;
    const exactDiag = Math.min(diag, Math.abs(by - py));
    const sx = isLeft ? busX - exactDiag : busX + exactDiag;
    return {
      isLeft,
      px,
      py,
      by,
      pointsStr: `${px},${py} ${sx},${py} ${busX},${by}`
    };
  }

  function buildHierSheetNode(m) {
    const g = createSvgEl("g", { class: "submodule-group", "data-mod-id": m.id });
    const rect = createSvgEl("rect", { width: m.w, height: m.h, class: "submod-rect" });
    const sheetName = createSvgEl("text", { class: "submod-sheet-name" });
    sheetName.textContent = m.label;

    const pin = createSvgEl("polygon", { class: "svg-hier-pin" });
    const pinLbl = createSvgEl("text", { class: "svg-pin-label" });
    pinLbl.textContent = m.pinName;

    const fileTxt = createSvgEl("text", { class: "submod-sheet-file" });
    fileTxt.textContent = `File: ${m.file}`;

    const refTxt = createSvgEl("text", { class: "submod-under-ref" });
    refTxt.textContent = m.ref;

    g.append(rect, sheetName, pin, pinLbl, fileTxt, refTxt);
    return { g, rect, sheetName, pin, pinLbl, fileTxt, refTxt };
  }

  function updateHierSheetNode(el, m, isLeft, px, py) {
    el.rect.setAttribute("x", m.x);
    el.rect.setAttribute("y", m.y);

    el.sheetName.setAttribute("x", m.x);
    el.sheetName.setAttribute("y", m.y - 6);

    el.fileTxt.setAttribute("x", m.x);
    el.fileTxt.setAttribute("y", m.y + m.h + 15);

    el.refTxt.setAttribute("x", m.x);
    el.refTxt.setAttribute("y", m.y + m.h + 31);

    if (isLeft) {
      el.pin.setAttribute("points", `${px},${py - 5} ${px - 8},${py - 5} ${px - 14},${py} ${px - 8},${py + 5} ${px},${py + 5}`);
      el.pinLbl.setAttribute("text-anchor", "end");
      el.pinLbl.setAttribute("x", px - 18);
      el.pinLbl.setAttribute("y", py + 4);
    } else {
      el.pin.setAttribute("points", `${px},${py - 5} ${px + 8},${py - 5} ${px + 14},${py} ${px + 8},${py + 5} ${px},${py + 5}`);
      el.pinLbl.setAttribute("text-anchor", "start");
      el.pinLbl.setAttribute("x", px + 18);
      el.pinLbl.setAttribute("y", py + 4);
    }
  }

  const wsLayer = document.getElementById("worksheet-layer");
  const activeSvg = document.querySelector(".schematic-svg");
  if (activeSvg && wsLayer) {
    renderWorksheet(activeSvg, wsLayer);
  }

  const staticSvg = document.getElementById("static-svg");
  const staticVp = document.getElementById("svg-viewport");
  if (staticSvg && staticVp) {
    initZoomAndPan(staticSvg, staticVp);
  }

  const rootSvg = document.getElementById("root-svg");
  const rootVp = document.getElementById("svg-viewport");
  const mainBusEl = document.getElementById("main-bus");
  const wiresLayer = document.getElementById("wires-layer");
  const modulesLayer = document.getElementById("modules-layer");

  if (rootSvg && rootVp && mainBusEl && wiresLayer && modulesLayer && currentPage === "root") {
    const vp = initZoomAndPan(rootSvg, rootVp);

    const DEFAULT_MODULES = [
      { id: "projects", href: "projects.html", ref: "U1", label: "Projects", file: "projects.sch", pinName: "BUS", x: 160, y: 180, w: 160, h: 100 },
      { id: "about",    href: "about.html",    ref: "U2", label: "About Me", file: "about_me.sch", pinName: "BUS", x: 860, y: 160, w: 160, h: 100 },
      { id: "contact",  href: "contact.html",  ref: "U3", label: "Contact",  file: "contact.sch",  pinName: "BUS", x: 180, y: 380, w: 160, h: 100 },
      { id: "resume",   href: "resume.html",   ref: "U4", label: "Resume",   file: "resume.sch",   pinName: "BUS", x: 840, y: 340, w: 160, h: 100 }
    ];

    let modules = DEFAULT_MODULES;
    try {
      const savedPos = JSON.parse(sessionStorage.getItem("rootModulePositions_v4") || "null");
      if (savedPos) {
        modules = DEFAULT_MODULES.map(m => savedPos[m.id] ? { ...m, x: savedPos[m.id].x, y: savedPos[m.id].y } : m);
      }
    } catch (_) {}

    const BUS_X = 600;
    const BUS_TOP_Y = 140;
    let currentBusBottomY = 430;
    const domRefs = {};

    const ROOT_OBSTACLES = [
      { x: 790, y: 550, w: 370, h: 90 },
      { x: 170, y: 80,  w: 420, h: 80 }
    ];

    function isPositionValid(mod, nx, ny) {
      const ib = getInnerBoundsFootprint({ ...mod, x: nx, y: ny });
      const fp = getFootprint({ ...mod, x: nx, y: ny });

      if (ib.x < 40 || ib.x + ib.w > 1160 || ib.y < 40 || ib.y + ib.h > 640) {
        return false;
      }

      const titleBlock = { x: 800, y: 560, w: 360, h: 80 };
      if (rectsOverlap(ib, titleBlock, 0)) return false;

      const headerZone = { x: 170, y: 80, w: 420, h: 80 };
      if (rectsOverlap(ib, headerZone, 0)) return false;

      if (rectIntersectsSegment(ib, 180, 120, 580, 120, 12)) return false;
      if (rectIntersectsSegment(ib, 580, 120, BUS_X, BUS_TOP_Y, 12)) return false;
      if (rectIntersectsSegment(ib, BUS_X, BUS_TOP_Y, BUS_X, currentBusBottomY, 12)) return false;

      for (const other of modules) {
        if (other.id === mod.id) continue;
        if (rectsOverlap(fp, getFootprint(other), 0)) return false;
      }

      return true;
    }

    function shouldAngleUp(m) {
      const cx = m.x + m.w / 2;
      const py = m.y + m.h / 2;
      const isLeft = cx < BUS_X;

      const sameSideAbove = modules.some(other => {
        if (other.id === m.id) return false;
        const otherIsLeft = (other.x + other.w / 2) < BUS_X;
        const otherPy = other.y + other.h / 2;
        return otherIsLeft === isLeft && otherPy < py;
      });

      const oppAbove = modules.some(other => {
        if (other.id === m.id) return false;
        const otherPy = other.y + other.h / 2;
        return otherPy < py - 10;
      });

      return sameSideAbove || (oppAbove && py > 280);
    }

    function updateRootSvgPositions() {
      let maxBusY = BUS_TOP_Y;
      let lowestMod = modules[0];
      for (const m of modules) {
        if (m.y + m.h / 2 > lowestMod.y + lowestMod.h / 2) {
          lowestMod = m;
        }
      }

      for (const m of modules) {
        const isBusEnd = m.id === lowestMod.id;
        const r = route45Wire(m, modules, BUS_X, BUS_TOP_Y, 620, ROOT_OBSTACLES, shouldAngleUp(m), isBusEnd);
        if (r.by > maxBusY) maxBusY = r.by;

        const el = domRefs[m.id];
        el.wire.setAttribute("points", r.pointsStr);
        updateHierSheetNode(el.node, m, r.isLeft, r.px, r.py);
      }

      currentBusBottomY = maxBusY;
      mainBusEl.setAttribute("points", `180,120 580,120 ${BUS_X},${BUS_TOP_Y} ${BUS_X},${currentBusBottomY}`);
    }

    function savePositions() {
      const map = {};
      for (const m of modules) map[m.id] = { x: m.x, y: m.y };
      sessionStorage.setItem("rootModulePositions_v4", JSON.stringify(map));
    }

    function attachDrag(nodeObj, mod) {
      nodeObj.g.addEventListener("pointerdown", e => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();

        const startPt = vp.clientToWorld(e.clientX, e.clientY);
        const origX = mod.x;
        const origY = mod.y;
        let moved = false;
        nodeObj.g.classList.add("dragging");

        const onMove = ev => {
          const pt = vp.clientToWorld(ev.clientX, ev.clientY);
          const dx = pt.x - startPt.x;
          const dy = pt.y - startPt.y;
          if (Math.hypot(dx, dy) > 5) moved = true;

          const targetX = snap(origX + dx);
          const targetY = snap(origY + dy);

          while (mod.x !== targetX) {
            const stepX = targetX > mod.x ? GRID : -GRID;
            if (isPositionValid(mod, mod.x + stepX, mod.y)) {
              mod.x += stepX;
            } else {
              break;
            }
          }

          while (mod.y !== targetY) {
            const stepY = targetY > mod.y ? GRID : -GRID;
            if (isPositionValid(mod, mod.x, mod.y + stepY)) {
              mod.y += stepY;
            } else {
              break;
            }
          }

          updateRootSvgPositions();
        };

        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          nodeObj.g.classList.remove("dragging");

          if (moved) {
            savePositions();
          } else {
            window.location.href = mod.href;
          }
        };

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
      });
    }

    wiresLayer.innerHTML = "";
    modulesLayer.innerHTML = "";

    for (const m of modules) {
      const wire = createSvgEl("polyline", { class: "svg-module-wire" });
      wiresLayer.appendChild(wire);

      const node = buildHierSheetNode(m);
      modulesLayer.appendChild(node.g);
      domRefs[m.id] = { wire, node };
      attachDrag(node, m);
    }

    updateRootSvgPositions();
  }

  const projectsSvg = document.getElementById("projects-svg");
  const projectsVp = document.getElementById("svg-viewport");
  const timelineBusEl = document.getElementById("timeline-bus");
  const timelineBusHit = document.getElementById("timeline-bus-hit");
  const timelineBusLabel = document.getElementById("timeline-bus-label");
  const projWiresLayer = document.getElementById("proj-wires-layer");
  const projModulesLayer = document.getElementById("proj-modules-layer");

  if (projectsSvg && projectsVp && timelineBusEl && timelineBusHit && projWiresLayer && projModulesLayer && currentPage === "projects") {
    const vp = initZoomAndPan(projectsSvg, projectsVp);

    const DEFAULT_PROJ = [
      { id: "dfputer", href: "dfputer.html", ref: "U1", label: "DFPuter", file: "dfputer.sch", pinName: "CLK/IO", x: 460, y: 80,  w: 160, h: 100 },
      { id: "pw32i",   href: "pw32i.html",   ref: "U2", label: "PW32I",   file: "pw32i.sch",   pinName: "SPI/IO", x: 460, y: 260, w: 160, h: 100 },
      { id: "todo2",   href: "",             ref: "U3", label: "TODO",    file: "todo_2.sch",  pinName: "BUS",    x: 460, y: 440, w: 160, h: 100 }
    ];

    let projMods = DEFAULT_PROJ;
    let busX = 320;
    let busYTop = 80;
    let busYBottom = 470;
    const domRefs = {};

    const PROJ_OBSTACLES = [
      { x: 790, y: 550, w: 370, h: 90 }
    ];

    try {
      const saved = JSON.parse(sessionStorage.getItem("projLayout_v2") || "null");
      if (saved) {
        if (typeof saved.busX === "number") busX = saved.busX;
        if (typeof saved.busYTop === "number") busYTop = saved.busYTop;
        if (saved.mods) {
          projMods = DEFAULT_PROJ.map(m => saved.mods[m.id] ? { ...m, x: saved.mods[m.id].x, y: saved.mods[m.id].y } : m);
        }
      }
    } catch (_) {}

    function isProjModValid(mod, nx, ny) {
      const ib = getInnerBoundsFootprint({ ...mod, x: nx, y: ny });
      const fp = getFootprint({ ...mod, x: nx, y: ny });
      if (ib.x < 40 || ib.x + ib.w > 1160 || ib.y < 40 || ib.y + ib.h > 640) return false;
      const titleBlock = { x: 800, y: 560, w: 360, h: 80 };
      if (rectsOverlap(ib, titleBlock, 0)) return false;
      if (rectIntersectsSegment(ib, busX, busYTop, busX, busYBottom, 12)) return false;
      for (const other of projMods) {
        if (other.id === mod.id) continue;
        if (rectsOverlap(fp, getFootprint(other), 0)) return false;
      }
      return true;
    }

    function isBusValid(nx, nyTop) {
      const maxTop = Math.min(...projMods.map(m => m.y + m.h / 2 - 20));
      if (nx < 80 || nx > 1120 || nyTop < 60 || nyTop > maxTop) return false;
      const bBottom = Math.max(nyTop + 40, ...projMods.map(m => m.y + m.h / 2 - 20));
      for (const m of projMods) {
        const ib = getInnerBoundsFootprint(m);
        if (rectIntersectsSegment(ib, nx, nyTop, nx, bBottom, 12)) return false;
      }
      return true;
    }

    function updateProjectsSvg() {
      let maxBy = busYTop + 20;

      for (const m of projMods) {
        const r = route45Wire(m, projMods, busX, busYTop, 620, PROJ_OBSTACLES, true, false);
        if (r.by > maxBy) maxBy = r.by;

        const el = domRefs[m.id];
        el.wire.setAttribute("points", r.pointsStr);
        updateHierSheetNode(el.node, m, r.isLeft, r.px, r.py);
      }

      busYBottom = maxBy;
      timelineBusEl.setAttribute("x1", busX);
      timelineBusEl.setAttribute("y1", busYTop);
      timelineBusEl.setAttribute("x2", busX);
      timelineBusEl.setAttribute("y2", busYBottom);

      timelineBusHit.setAttribute("x1", busX);
      timelineBusHit.setAttribute("y1", busYTop);
      timelineBusHit.setAttribute("x2", busX);
      timelineBusHit.setAttribute("y2", busYBottom);

      if (timelineBusLabel) {
        timelineBusLabel.setAttribute("x", busX);
        timelineBusLabel.setAttribute("y", busYTop - 10);
      }
    }

    function saveProjLayout() {
      const mods = {};
      for (const m of projMods) mods[m.id] = { x: m.x, y: m.y };
      sessionStorage.setItem("projLayout_v2", JSON.stringify({ busX, busYTop, mods }));
    }

    function attachProjModDrag(nodeObj, mod) {
      nodeObj.g.addEventListener("pointerdown", e => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();

        const startPt = vp.clientToWorld(e.clientX, e.clientY);
        const origX = mod.x;
        const origY = mod.y;
        let moved = false;
        nodeObj.g.classList.add("dragging");

        const onMove = ev => {
          const pt = vp.clientToWorld(ev.clientX, ev.clientY);
          const dx = pt.x - startPt.x;
          const dy = pt.y - startPt.y;
          if (Math.hypot(dx, dy) > 5) moved = true;

          const targetX = snap(origX + dx);
          const targetY = snap(origY + dy);

          while (mod.x !== targetX) {
            const stepX = targetX > mod.x ? GRID : -GRID;
            if (isProjModValid(mod, mod.x + stepX, mod.y)) mod.x += stepX;
            else break;
          }
          while (mod.y !== targetY) {
            const stepY = targetY > mod.y ? GRID : -GRID;
            if (isProjModValid(mod, mod.x, mod.y + stepY)) mod.y += stepY;
            else break;
          }

          updateProjectsSvg();
        };

        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          nodeObj.g.classList.remove("dragging");

          if (moved) {
            saveProjLayout();
          } else if (mod.href) {
            if (mod.id === "dfputer") sessionStorage.setItem("dfputerTabOpen", "1");
            if (mod.id === "pw32i") sessionStorage.setItem("pw32iTabOpen", "1");
            window.location.href = mod.href;
          }
        };

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
      });
    }

    timelineBusHit.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const startPt = vp.clientToWorld(e.clientX, e.clientY);
      const origX = busX;
      const origYTop = busYTop;
      timelineBusHit.classList.add("dragging");

      const onMove = ev => {
        const pt = vp.clientToWorld(ev.clientX, ev.clientY);
        const targetX = snap(origX + (pt.x - startPt.x));
        const targetYTop = snap(origYTop + (pt.y - startPt.y));

        while (busX !== targetX) {
          const stepX = targetX > busX ? GRID : -GRID;
          if (isBusValid(busX + stepX, busYTop)) busX += stepX;
          else break;
        }
        while (busYTop !== targetYTop) {
          const stepY = targetYTop > busYTop ? GRID : -GRID;
          if (isBusValid(busX, busYTop + stepY)) busYTop += stepY;
          else break;
        }

        updateProjectsSvg();
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        timelineBusHit.classList.remove("dragging");
        saveProjLayout();
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });

    projWiresLayer.innerHTML = "";
    projModulesLayer.innerHTML = "";

    for (const m of projMods) {
      const wire = createSvgEl("polyline", { class: "svg-module-wire" });
      projWiresLayer.appendChild(wire);

      const node = buildHierSheetNode(m);
      projModulesLayer.appendChild(node.g);
      domRefs[m.id] = { wire, node };
      attachProjModDrag(node, m);
    }

    updateProjectsSvg();
  }
})();