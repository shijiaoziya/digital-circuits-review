/* ==========================================================================
   数字电路与数字系统 · 期末速通复习站
   Pure Static Offline App (100% file:// compatible, zero fetch/XHR)
   ========================================================================== */

(function () {
  "use strict";

  const THEME_KEY = "dc_review_theme";
  const PROGRESS_KEY = "dc_review_progress";

  /* ---------- Safe localStorage wrapper (file:// safe) ---------- */
  function storeGet(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function storeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage errors in restricted file:// contexts
    }
  }

  function getRootPrefix() {
    const root = document.body.getAttribute("data-root") || ".";
    return root.replace(/\/+$/, "");
  }

  /* ---------- 1. Theme Management ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.innerHTML = theme === "dark" ? "☀️ 亮色" : "🌙 深色";
      btn.setAttribute("aria-label", theme === "dark" ? "切换到亮色主题" : "切换到深色主题");
    }
  }

  function initTheme() {
    const saved = storeGet(THEME_KEY, "light");
    applyTheme(saved);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        storeSet(THEME_KEY, next);
      });
    }
  }

  /* ---------- 2. Mobile Sidebar Drawer ---------- */
  function initSidebarDrawer() {
    const sidebar = document.getElementById("site-sidebar");
    const toggle = document.getElementById("sidebar-toggle-btn");
    const backdrop = document.getElementById("sidebar-backdrop");
    if (!sidebar || !toggle) return;

    function closeDrawer() {
      sidebar.classList.remove("open");
      if (backdrop) backdrop.classList.remove("open");
    }

    toggle.addEventListener("click", function () {
      const opening = !sidebar.classList.contains("open");
      sidebar.classList.toggle("open", opening);
      if (backdrop) backdrop.classList.toggle("open", opening);
    });

    if (backdrop) {
      backdrop.addEventListener("click", closeDrawer);
    }

    sidebar.querySelectorAll("a.nav-link").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* ---------- 3. Chapter Progress & Active Nav Highlight ---------- */
  function loadProgress() {
    try {
      const raw = storeGet(PROGRESS_KEY, "{}");
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(progress) {
    storeSet(PROGRESS_KEY, JSON.stringify(progress));
  }

  function renderProgressUI() {
    const progress = loadProgress();
    const chapterLinks = document.querySelectorAll(".nav-link[data-chapter]");
    const totalChapters = chapterLinks.length || 5;
    let doneCount = 0;

    chapterLinks.forEach(function (link) {
      const ch = link.getAttribute("data-chapter");
      if (progress[ch]) {
        link.classList.add("completed");
        doneCount += 1;
      } else {
        link.classList.remove("completed");
      }
    });

    const pct = totalChapters ? Math.round((doneCount / totalChapters) * 100) : 0;
    const label = document.getElementById("progress-label");
    const fill = document.getElementById("progress-bar-fill");
    const unit = totalChapters <= 6 ? " 卷" : " 讲";
    if (label) label.textContent = doneCount + " / " + totalChapters + unit;
    if (fill) fill.style.width = pct + "%";

    const completeBtn = document.getElementById("chapter-complete-btn");
    const currentChapter = document.body.getAttribute("data-chapter");
    if (completeBtn && currentChapter) {
      const noun = totalChapters <= 6 ? "卷" : "讲";
      const isDone = !!progress[currentChapter];
      completeBtn.classList.toggle("completed", isDone);
      completeBtn.textContent = isDone ? "✓ 本" + noun + "已学完（点击取消）" : "标记本" + noun + "已学完";
    }
  }

  function initProgressAndActiveNav() {
    const currentPage = document.body.getAttribute("data-page");
    if (currentPage) {
      document.querySelectorAll(".nav-link[data-page]").forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("data-page") === currentPage);
      });
    }

    const completeBtn = document.getElementById("chapter-complete-btn");
    const currentChapter = document.body.getAttribute("data-chapter");
    if (completeBtn && currentChapter) {
      completeBtn.addEventListener("click", function () {
        const progress = loadProgress();
        progress[currentChapter] = !progress[currentChapter];
        saveProgress(progress);
        renderProgressUI();
      });
    }

    renderProgressUI();
  }

  /* ---------- 4. In-Page TOC Auto-Generation & Scroll Highlight ---------- */
  function initTOC() {
    const tocList = document.getElementById("toc-list");
    const article = document.querySelector(".chapter-article");
    if (!tocList || !article) return;

    const headings = Array.from(article.querySelectorAll("h2, h3"));
    if (headings.length === 0) {
      const aside = document.querySelector(".toc-aside");
      if (aside) aside.style.display = "none";
      return;
    }

    const usedIds = new Set();
    headings.forEach(function (h, idx) {
      if (!h.id) {
        const slug = h.textContent
          .trim()
          .toLowerCase()
          .replace(/[^\w\u4e00-\u9fa5]+/g, "-")
          .replace(/^-+|-+$/g, "");
        let candidate = slug || "sec-" + (idx + 1);
        while (usedIds.has(candidate)) {
          candidate += "-" + (idx + 1);
        }
        h.id = candidate;
      }
      usedIds.add(h.id);

      const li = document.createElement("li");
      li.className = "toc-item " + (h.tagName === "H3" ? "toc-h3" : "toc-h2");
      const a = document.createElement("a");
      a.className = "toc-link";
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/\s*(高频|必考|陷阱)\s*$/, "").trim();
      a.setAttribute("data-target", h.id);
      li.appendChild(a);
      tocList.appendChild(li);
    });

    const tocLinks = Array.from(tocList.querySelectorAll(".toc-link"));
    function updateActiveTOC() {
      const scrollPos = window.scrollY + 110;
      let activeId = headings[0].id;
      for (let i = 0; i < headings.length; i++) {
        if (headings[i].offsetTop <= scrollPos) {
          activeId = headings[i].id;
        } else {
          break;
        }
      }
      tocLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("data-target") === activeId);
      });
    }

    window.addEventListener("scroll", updateActiveTOC, { passive: true });
    updateActiveTOC();
  }

  /* ---------- 5. Offline Global Search (window.SEARCH_INDEX) ---------- */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initGlobalSearch() {
    const input = document.getElementById("global-search-input");
    const resultsBox = document.getElementById("global-search-results");
    if (!input || !resultsBox) return;

    const root = getRootPrefix();

    function performSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        resultsBox.classList.remove("open");
        resultsBox.innerHTML = "";
        return;
      }

      const index = Array.isArray(window.SEARCH_INDEX) ? window.SEARCH_INDEX : [];
      if (index.length === 0) {
        resultsBox.innerHTML = '<div class="search-empty">搜索索引尚未构建完成，请稍后再试。</div>';
        resultsBox.classList.add("open");
        return;
      }

      const terms = q.split(/\s+/).filter(Boolean);
      const matches = [];

      for (let i = 0; i < index.length; i++) {
        const item = index[i];
        const title = (item.title || "").toLowerCase();
        const keywords = (item.keywords || "").toLowerCase();
        const content = (item.content || "").toLowerCase();
        const chapter = (item.chapter || "").toLowerCase();
        const haystack = title + " " + keywords + " " + chapter + " " + content;

        let allMatch = true;
        let score = 0;
        for (let t = 0; t < terms.length; t++) {
          const term = terms[t];
          if (haystack.indexOf(term) === -1) {
            allMatch = false;
            break;
          }
          if (title.indexOf(term) !== -1) score += 10;
          if (keywords.indexOf(term) !== -1) score += 6;
          if (chapter.indexOf(term) !== -1) score += 4;
          score += 1;
        }

        if (allMatch) {
          matches.push({ item: item, score: score });
        }
      }

      matches.sort(function (a, b) {
        return b.score - a.score;
      });

      const top = matches.slice(0, 12);
      if (top.length === 0) {
        resultsBox.innerHTML = '<div class="search-empty">未找到与“' + escapeHTML(query) + '”相关的内容</div>';
        resultsBox.classList.add("open");
        return;
      }

      resultsBox.innerHTML = top
        .map(function (m) {
          const it = m.item;
          const href = root + "/" + it.url.replace(/^\/+/, "");
          return (
            '<a class="search-result-item" href="' + escapeHTML(href) + '">' +
              '<div class="search-result-title">' + escapeHTML(it.title) + "</div>" +
              '<div class="search-result-meta">' + escapeHTML(it.chapter || "课程资料") + "</div>" +
              (it.snippet ? '<div class="search-result-snippet">' + escapeHTML(it.snippet) + "</div>" : "") +
            "</a>"
          );
        })
        .join("");
      resultsBox.classList.add("open");
    }

    input.addEventListener("input", function () {
      performSearch(input.value);
    });

    input.addEventListener("focus", function () {
      if (input.value.trim()) {
        performSearch(input.value);
      }
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search-wrapper")) {
        resultsBox.classList.remove("open");
      }
    });

    document.addEventListener("keydown", function (e) {
      if ((e.key === "/" || (e.ctrlKey && e.key.toLowerCase() === "k")) &&
          document.activeElement !== input &&
          !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
        input.select();
      } else if (e.key === "Escape") {
        resultsBox.classList.remove("open");
        input.blur();
      }
    });
  }

  /* ---------- 6. Lightbox for .figure-card images ---------- */
  function initLightbox() {
    let modal = document.getElementById("lightbox-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "lightbox-modal";
      modal.className = "lightbox-modal";
      modal.innerHTML =
        '<button type="button" class="lightbox-close" aria-label="关闭大图">&times;</button>' +
        '<img id="lightbox-img" src="" alt="放大预览" />' +
        '<div id="lightbox-caption" class="lightbox-caption"></div>';
      document.body.appendChild(modal);
    }

    const modalImg = document.getElementById("lightbox-img");
    const modalCap = document.getElementById("lightbox-caption");

    function closeModal() {
      modal.classList.remove("open");
      modalImg.src = "";
    }

    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.classList.contains("lightbox-close")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });

    document.querySelectorAll(".figure-card img").forEach(function (img) {
      img.addEventListener("click", function () {
        modalImg.src = img.src;
        modalImg.alt = img.alt || "放大图片";
        const card = img.closest(".figure-card");
        const cap = card ? card.querySelector("figcaption") : null;
        modalCap.textContent = cap ? cap.textContent : img.alt || "";
        modal.classList.add("open");
      });
    });
  }

  /* ---------- 7. Verilog Code Box: Copy + Lightweight Highlight ---------- */
  function highlightVerilog(rawText) {
    const escaped = escapeHTML(rawText);
    const tokenRegex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|`\w+|\$\w+|\b\d+'[bdhoBDHO][0-9a-fA-FxXzZ_]+\b|\b\d+\b|\b(?:module|endmodule|input|output|inout|wire|reg|logic|parameter|localparam|assign|always|always_ff|always_comb|posedge|negedge|if|else|case|casex|casez|endcase|default|begin|end|for|while|initial|forever|function|endfunction|task|endtask|generate|endgenerate|genvar)\b)/g;

    return escaped.replace(tokenRegex, function (m) {
      if (m.startsWith("//") || m.startsWith("/*")) return '<span class="vk-cmt">' + m + "</span>";
      if (m.startsWith('"')) return '<span class="vk-str">' + m + "</span>";
      if (m.startsWith("`")) return '<span class="vk-dir">' + m + "</span>";
      if (m.startsWith("$")) return '<span class="vk-sys">' + m + "</span>";
      if (/^\d/.test(m)) return '<span class="vk-num">' + m + "</span>";
      return '<span class="vk-kw">' + m + "</span>";
    });
  }

  function initVerilogBoxes() {
    document.querySelectorAll(".verilog-box").forEach(function (box) {
      const codeEl = box.querySelector("pre code");
      if (codeEl && !codeEl.dataset.highlighted) {
        const raw = codeEl.textContent;
        codeEl.innerHTML = highlightVerilog(raw);
        codeEl.dataset.highlighted = "1";
      }

      const copyBtn = box.querySelector(".verilog-copy-btn");
      if (copyBtn && codeEl) {
        copyBtn.addEventListener("click", function () {
          const text = codeEl.textContent;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
              copyBtn.textContent = "已复制";
              setTimeout(function () {
                copyBtn.textContent = "复制代码";
              }, 1500);
            });
          } else {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand("copy");
              copyBtn.textContent = "已复制";
              setTimeout(function () {
                copyBtn.textContent = "复制代码";
              }, 1500);
            } catch (e) {}
            document.body.removeChild(ta);
          }
        });
      }
    });
  }

  /* ---------- 8. Offline KaTeX Auto-Render ---------- */
  function initMathRender() {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(document.body, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false,
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
        });
      } catch (e) {
        console.warn("KaTeX render warning:", e);
      }
    }
  }

  /* ---------- Shared Storage Bridge ---------- */
  window.DCReviewStore = {
    get: storeGet,
    set: storeSet
  };

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initSidebarDrawer();
    initProgressAndActiveNav();
    initTOC();
    initGlobalSearch();
    initLightbox();
    initVerilogBoxes();
    initMathRender();
    if (window.DCInteractive && typeof window.DCInteractive.refresh === "function") {
      window.DCInteractive.refresh();
    }
  });
})();
