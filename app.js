(function () {
  const savedTheme = localStorage.getItem("kicad_theme");
  if (savedTheme === "light") {
    document.body.classList.add("theme-light");
  }

  const btnTheme = document.getElementById("btn-theme");
  if (btnTheme) {
    btnTheme.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("theme-light");
      localStorage.setItem("kicad_theme", isLight ? "light" : "dark");
    });
  }

  const currentPage = document.body.dataset.page || "root";
  const tabWrapVerilog = document.getElementById("tab-wrap-verilog");
  const btnCloseVerilog = document.getElementById("btn-close-verilog");

  if (currentPage === "dfputer") {
    sessionStorage.setItem("dfputerTabOpen", "1");
  }

  if (tabWrapVerilog && sessionStorage.getItem("dfputerTabOpen") === "1") {
    tabWrapVerilog.classList.remove("hidden");
  }

  document.querySelectorAll("[data-open-dfputer]").forEach(el => {
    el.addEventListener("click", () => {
      sessionStorage.setItem("dfputerTabOpen", "1");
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

  const btnToggleProjects = document.getElementById("btn-toggle-projects");
  const projectsChildren = document.getElementById("projects-children");
  if (btnToggleProjects && projectsChildren) {
    if (sessionStorage.getItem("projectsCollapsed") === "1") {
      projectsChildren.classList.add("collapsed");
      btnToggleProjects.textContent = "▸";
      btnToggleProjects.setAttribute("aria-expanded", "false");
    }

    btnToggleProjects.addEventListener("click", e => {
      e.stopPropagation();
      const collapsed = projectsChildren.classList.toggle("collapsed");
      sessionStorage.setItem("projectsCollapsed", collapsed ? "1" : "0");
      btnToggleProjects.textContent = collapsed ? "▸" : "▾";
      btnToggleProjects.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  const btnToggleRtl = document.getElementById("btn-toggle-rtl");
  const rtlSourceBox = document.getElementById("rtl-source-box");
  if (btnToggleRtl && rtlSourceBox) {
    btnToggleRtl.addEventListener("click", () => {
      const open = rtlSourceBox.classList.toggle("open");
      btnToggleRtl.textContent = open
        ? "Hide ControlUnit.v & defines.vh ▴"
        : "Show ControlUnit.v & defines.vh ▾";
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
        poly.setAttribute("stroke", "#00ff00");
        poly.setAttribute("stroke-width", "1.1");
        busesG.appendChild(poly);

        if (label) {
          const txt = document.createElementNS(ns, "text");
          txt.setAttribute("x", x1 + 6);
          txt.setAttribute("y", yMid + 3.5);
          txt.setAttribute("fill", "#ffffff");
          txt.setAttribute("font-family", "Ubuntu Mono, monospace");
          txt.setAttribute("font-size", "10");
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

  const rootSvg = document.getElementById("root-svg");
  const mainBusEl = document.getElementById("main-bus");
  const wiresLayer = document.getElementById("wires-layer");
  const modulesLayer = document.getElementById("modules-layer");

  if (rootSvg && mainBusEl && wiresLayer && modulesLayer) {
    const DEFAULT_MODULES = [
      { id: "projects", href: "projects.html", ref: "U1", title: "projects.sch", x: 130, y: 115, w: 226, h: 140 },
      { id: "about",    href: "about.html",    ref: "U2", title: "about_me.sch", x: 825, y: 95,  w: 214, h: 132 },
      { id: "contact",  href: "contact.html",  ref: "U3", title: "contact.sch",  x: 155, y: 335, w: 210, h: 130 },
      { id: "resume",   href: "resume.html",   ref: "U4", title: "resume.sch",   x: 800, y: 310, w: 204, h: 126 }
    ];

    let modules = DEFAULT_MODULES;
    try {
      const savedPos = JSON.parse(sessionStorage.getItem("rootModulePositions_v2") || "null");
      if (savedPos) {
        modules = DEFAULT_MODULES.map(m => savedPos[m.id] ? { ...m, x: savedPos[m.id].x, y: savedPos[m.id].y } : m);
      }
    } catch (_) {}

    const BUS_X = 600;
    const BUS_TOP_Y = 94;
    let currentBusBottomY = 382;
    const domRefs = {};

    function createSvgEl(tag, attrs) {
      const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v);
      return el;
    }

    function getFootprint(m) {
      return { x: m.x - 2, y: m.y - 2, w: m.w + 4, h: m.h + 22 };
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
      const steps = 12;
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

    function isPositionValid(mod, nx, ny) {
      const fp = getFootprint({ ...mod, x: nx, y: ny });

      if (fp.x < 16 || fp.x + fp.w > 1184 || fp.y < 16 || fp.y + fp.h > 644) {
        return false;
      }

      const titleBlock = { x: 855, y: 560, w: 340, h: 100 };
      if (rectsOverlap(fp, titleBlock, 4)) return false;

      const headerZone = { x: 110, y: 20, w: 475, h: 64 };
      if (rectsOverlap(fp, headerZone, 6)) return false;

      if (rectIntersectsSegment(fp, 115, 70, 576, 70, 10)) return false;
      if (rectIntersectsSegment(fp, 576, 70, BUS_X, BUS_TOP_Y, 12)) return false;
      if (rectIntersectsSegment(fp, BUS_X, BUS_TOP_Y, BUS_X, currentBusBottomY, 12)) return false;

      for (const other of modules) {
        if (other.id === mod.id) continue;
        if (rectsOverlap(fp, getFootprint(other), 6)) return false;
      }

      return true;
    }

    function computeRoute(m) {
      const cx = m.x + m.w / 2;
      const py = Math.round(m.y + m.h / 2);
      const isLeft = cx < BUS_X;
      const px = isLeft ? m.x + m.w : m.x;
      const dx = Math.abs(BUS_X - px);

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

      const angleUp = sameSideAbove || (oppAbove && py > 240);
      const diag = Math.min(18, Math.max(8, dx - 10));

      let by = angleUp ? py - diag : py + diag;
      if (by < BUS_TOP_Y) by = BUS_TOP_Y;

      const exactDiag = Math.min(diag, Math.abs(by - py));
      const sx = isLeft ? BUS_X - exactDiag : BUS_X + exactDiag;

      return { isLeft, px, py, sx, bx: BUS_X, by };
    }

    function updateRootSvgPositions() {
      let maxBusY = BUS_TOP_Y;

      for (const m of modules) {
        const r = computeRoute(m);
        if (r.by > maxBusY) maxBusY = r.by;

        const el = domRefs[m.id];
        el.wire.setAttribute("points", `${r.bx},${r.by} ${r.sx},${r.py} ${r.px},${r.py}`);

        const triPts = r.isLeft
          ? `${r.px},${r.py - 7} ${r.px},${r.py + 7} ${r.px - 12},${r.py}`
          : `${r.px},${r.py - 7} ${r.px},${r.py + 7} ${r.px + 12},${r.py}`;
        el.tri.setAttribute("points", triPts);

        el.rect.setAttribute("x", m.x);
        el.rect.setAttribute("y", m.y);

        el.title.setAttribute("x", m.x + 12);
        el.title.setAttribute("y", m.y + 25);

        el.underRef.setAttribute("x", m.x);
        el.underRef.setAttribute("y", m.y + m.h + 16);
      }

      currentBusBottomY = maxBusY;
      mainBusEl.setAttribute("points", `115,70 576,70 ${BUS_X},${BUS_TOP_Y} ${BUS_X},${currentBusBottomY}`);
    }

    function clientToSvg(clientX, clientY) {
      const ctm = rootSvg.getScreenCTM();
      if (!ctm) return { x: 0, y: 0 };
      return new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
    }

    function savePositions() {
      const map = {};
      for (const m of modules) map[m.id] = { x: m.x, y: m.y };
      sessionStorage.setItem("rootModulePositions_v2", JSON.stringify(map));
    }

    function attachDragBehavior(groupEl, mod) {
      groupEl.addEventListener("pointerdown", e => {
        if (e.button !== 0) return;
        e.preventDefault();

        const startPt = clientToSvg(e.clientX, e.clientY);
        const origX = mod.x;
        const origY = mod.y;
        let moved = false;

        groupEl.classList.add("dragging");

        const onMove = ev => {
          const pt = clientToSvg(ev.clientX, ev.clientY);
          const dx = pt.x - startPt.x;
          const dy = pt.y - startPt.y;
          if (Math.hypot(dx, dy) > 4) moved = true;

          const targetX = origX + dx;
          const targetY = origY + dy;

          const dist = Math.hypot(targetX - mod.x, targetY - mod.y);
          const steps = Math.max(1, Math.ceil(dist / 3));
          const stepX = (targetX - mod.x) / steps;
          const stepY = (targetY - mod.y) / steps;

          for (let s = 0; s < steps; s++) {
            if (isPositionValid(mod, mod.x + stepX, mod.y)) {
              mod.x += stepX;
            }
            if (isPositionValid(mod, mod.x, mod.y + stepY)) {
              mod.y += stepY;
            }
          }

          updateRootSvgPositions();
        };

        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          groupEl.classList.remove("dragging");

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

      const g = createSvgEl("g", { class: "submodule-group", "data-mod-id": m.id });
      const rect = createSvgEl("rect", { width: m.w, height: m.h, class: "submod-rect" });
      const title = createSvgEl("text", { class: "submod-title" });
      title.textContent = m.title;

      const tri = createSvgEl("polygon", { class: "svg-pin-tri" });
      const underRef = createSvgEl("text", { class: "submod-under-ref" });
      underRef.textContent = m.ref;

      g.append(rect, title, tri, underRef);
      modulesLayer.appendChild(g);

      domRefs[m.id] = { wire, g, rect, title, tri, underRef };
      attachDragBehavior(g, m);
    }

    updateRootSvgPositions();
  }
})();