// Shared Apple Lab Runtime: Theme Sync, Playback Controller, Keyboard Shortcuts & SVG Helpers
window.AppleLab = (function () {
  function initTheme(btnId = "themeToggle") {
    const root = document.documentElement;
    const btn = document.getElementById(btnId);
    function apply(t) {
      if (t === "dark") {
        root.setAttribute("data-theme", "dark");
        if (btn) btn.textContent = "◐ 浅色外观";
      } else {
        root.removeAttribute("data-theme");
        if (btn) btn.textContent = "◐ 深色外观";
      }
      try { localStorage.setItem("dsa-viz-theme", t); } catch (_) {}
    }
    const saved = (() => { try { return localStorage.getItem("dsa-viz-theme"); } catch (_) { return null; } })();
    apply(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
    if (btn) {
      btn.addEventListener("click", () => {
        apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }
  }

  function createPlayer({ slider, counter, btnReset, btnPrev, btnNext, btnPlay, speedSelect, onRender }) {
    let frames = [];
    let idx = 0;
    let timer = null;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (btnPlay) btnPlay.textContent = "▶ 自动播放";
    }

    function render() {
      if (!frames.length) return;
      if (slider) {
        slider.max = Math.max(0, frames.length - 1);
        slider.value = idx;
      }
      if (counter) counter.textContent = `${idx + 1} / ${frames.length}`;
      if (btnPrev) btnPrev.disabled = idx <= 0;
      if (btnNext) btnNext.disabled = idx >= frames.length - 1;
      onRender(frames[idx], idx, frames.length);
    }

    function setFrames(newFrames, startIdx = 0) {
      stop();
      frames = newFrames || [];
      idx = Math.min(startIdx, Math.max(0, frames.length - 1));
      render();
    }

    function togglePlay() {
      if (timer) {
        stop();
        return;
      }
      if (idx >= frames.length - 1) idx = 0;
      if (btnPlay) btnPlay.textContent = "⏸ 暂停";
      const delay = speedSelect ? Number(speedSelect.value) : 850;
      timer = setInterval(() => {
        if (idx < frames.length - 1) {
          idx++;
          render();
        } else {
          stop();
        }
      }, delay);
    }

    if (slider) slider.addEventListener("input", () => { stop(); idx = Number(slider.value); render(); });
    if (btnReset) btnReset.addEventListener("click", () => { stop(); idx = 0; render(); });
    if (btnPrev) btnPrev.addEventListener("click", () => { stop(); if (idx > 0) { idx--; render(); } });
    if (btnNext) btnNext.addEventListener("click", () => { stop(); if (idx < frames.length - 1) { idx++; render(); } });
    if (btnPlay) btnPlay.addEventListener("click", togglePlay);
    if (speedSelect) speedSelect.addEventListener("change", () => { if (timer) { stop(); togglePlay(); } });

    window.addEventListener("keydown", (e) => {
      if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.key === "ArrowRight") { stop(); if (idx < frames.length - 1) { idx++; render(); } }
      else if (e.key === "ArrowLeft") { stop(); if (idx > 0) { idx--; render(); } }
      else if (e.key === " ") { e.preventDefault(); togglePlay(); }
    });

    return { setFrames, stop, render };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderCode(container, lines, activeLine) {
    container.innerHTML = lines.map((line, i) =>
      `<div class="code-line${i === activeLine ? " hl" : ""}">${escapeHtml(line)}</div>`
    ).join("");
  }

  function edgePath(p1, p2, bend = 0, shrinkEnd = 21, shrinkStart = 21) {
    const [x1, y1] = p1;
    const [x2, y2] = p2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    if (!bend) {
      const sx = x1 + ux * shrinkStart;
      const sy = y1 + uy * shrinkStart;
      const ex = x2 - ux * shrinkEnd;
      const ey = y2 - uy * shrinkEnd;
      return {
        d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        lx: (x1 + x2) / 2,
        ly: (y1 + y2) / 2
      };
    }
    const mx = (x1 + x2) / 2 - uy * bend;
    const my = (y1 + y2) / 2 + ux * bend;
    const d1 = Math.hypot(mx - x1, my - y1) || 1;
    const d2 = Math.hypot(x2 - mx, y2 - my) || 1;
    const sx = x1 + ((mx - x1) / d1) * shrinkStart;
    const sy = y1 + ((my - y1) / d1) * shrinkStart;
    const ex = x2 - ((x2 - mx) / d2) * shrinkEnd;
    const ey = y2 - ((y2 - my) / d2) * shrinkEnd;
    const lx = 0.25 * x1 + 0.5 * mx + 0.25 * x2;
    const ly = 0.25 * y1 + 0.5 * my + 0.25 * y2;
    return {
      d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      lx,
      ly
    };
  }

  function arrowDefs(prefix = "arr") {
    return `
      <defs>
        <marker id="${prefix}-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--edge-muted)"/>
        </marker>
        <marker id="${prefix}-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)"/>
        </marker>
        <marker id="${prefix}-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--green)"/>
        </marker>
        <marker id="${prefix}-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--orange)"/>
        </marker>
        <marker id="${prefix}-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--red)"/>
        </marker>
      </defs>
    `;
  }

  return { initTheme, createPlayer, renderCode, edgePath, arrowDefs };
})();
