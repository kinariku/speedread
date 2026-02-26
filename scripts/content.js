(() => {
  "use strict";

  const MSG_TOGGLE_POPUP = "speedread-toggle-popup";

  const STORAGE_KEYS = {
    theme: "speedread.theme",
    wpm: "speedread.wpm",
    fontScale: "speedread.fontScale",
    commaWeight: "speedread.commaWeight",
    periodWeight: "speedread.periodWeight",
    paragraphWeight: "speedread.paragraphWeight",
  };

  const THEMES = {
    light: "light",
    dark: "dark",
  };

  const CONFIG = {
    minWpm: 300,
    maxWpm: 1000,
    stepWpm: 50,
    defaultWpm: 500,
    startSlowRatio: 0.8,
    rampDurationMs: 4000,
    defaultFontScale: 1,
    minFontScale: 0.5,
    maxFontScale: 1.5,
    defaultCommaWeight: 1.5,
    minCommaWeight: 1,
    maxCommaWeight: 3,
    defaultPeriodWeight: 2,
    minPeriodWeight: 1,
    maxPeriodWeight: 4,
    defaultParagraphWeight: 4,
    minParagraphWeight: 1,
    maxParagraphWeight: 7,
  };

  const READING_MODES = {
    standard: {
      wpm: CONFIG.defaultWpm,
      commaWeight: CONFIG.defaultCommaWeight,
      periodWeight: CONFIG.defaultPeriodWeight,
      paragraphWeight: CONFIG.defaultParagraphWeight,
    },
    fast: {
      wpm: 700,
      commaWeight: 1.2,
      periodWeight: 1.6,
      paragraphWeight: 2.8,
    },
    slow: {
      wpm: 380,
      commaWeight: 1.9,
      periodWeight: 2.6,
      paragraphWeight: 5.2,
    },
  };

  const ICONS = {
    sun: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M234 26h44v92h-44zM234 394h44v92h-44zM338.025 142.857l65.054-65.054 31.113 31.113-65.054 65.054zM77.815 403.074l65.054-65.054 31.113 31.113-65.054 65.054zM394 234h92v44h-92zM26 234h92v44H26zM338.029 369.14l31.112-31.113 65.054 65.054-31.112 31.112zM77.802 108.92l31.113-31.113 65.054 65.054-31.113 31.112zM256 358a102 102 0 11102-102 102.12 102.12 0 01-102 102z"></path>
      </svg>
    `,
    moon: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M152.62 126.77c0-33 4.85-66.35 17.23-94.77C87.54 67.83 32 151.89 32 247.38 32 375.85 136.15 480 264.62 480c95.49 0 179.55-55.54 215.38-137.85-28.42 12.38-61.8 17.23-94.77 17.23-128.47 0-232.61-104.14-232.61-232.61z"></path>
      </svg>
    `,
    replay: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M320 146s24.36-12-64-12a160 160 0 10160 160" fill="none" stroke="currentColor" stroke-linecap="square" stroke-miterlimit="10" stroke-width="32"></path>
        <path fill="none" stroke="currentColor" stroke-linecap="square" stroke-miterlimit="10" stroke-width="32" d="M256 58l80 80-80 80"></path>
      </svg>
    `,
    prev: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M143.47 64v163.52L416 64v384L143.47 284.48V448H96V64h47.47z"></path>
      </svg>
    `,
    next: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M368.53 64v163.52L96 64v384l272.53-163.52V448H416V64h-47.47z"></path>
      </svg>
    `,
    play: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M96 448l320-192L96 64v384z"></path>
      </svg>
    `,
    pause: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M224 432h-80V80h80zM368 432h-80V80h80z"></path>
      </svg>
    `,
    stop: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M80 80h352v352H80z"></path>
      </svg>
    `,
    settings: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M256 176a80 80 0 1080 80 80.24 80.24 0 00-80-80zm172.72 80a165.53 165.53 0 01-1.64 22.34l48.69 38.12a11.59 11.59 0 012.63 14.78l-46.06 79.52a11.64 11.64 0 01-14.14 4.93l-57.25-23a176.56 176.56 0 01-38.82 22.67l-8.56 60.78a11.93 11.93 0 01-11.51 9.86h-92.12a12 12 0 01-11.51-9.53l-8.56-60.78A169.3 169.3 0 01151.05 393L93.8 416a11.64 11.64 0 01-14.14-4.92L33.6 331.57a11.59 11.59 0 012.63-14.78l48.69-38.12A174.58 174.58 0 0183.28 256a165.53 165.53 0 011.64-22.34l-48.69-38.12a11.59 11.59 0 01-2.63-14.78l46.06-79.52a11.64 11.64 0 0114.14-4.93l57.25 23a176.56 176.56 0 0138.82-22.67l8.56-60.78A11.93 11.93 0 01209.94 26h92.12a12 12 0 0111.51 9.53l8.56 60.78A169.3 169.3 0 01361 119l57.2-23a11.64 11.64 0 0114.14 4.92l46.06 79.52a11.59 11.59 0 01-2.63 14.78l-48.69 38.12a174.58 174.58 0 011.64 22.66z"></path>
      </svg>
    `,
    close: `
      <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path d="M400 145.49L366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49z"></path>
      </svg>
    `,
  };

  const EMBEDDED_APP_LOGO =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAeGVYSWZNTQAqAAAACAAEARoABQAAAAEAAAA+ARsABQAAAAEAAABGASgAAwAAAAEAAgAAh2kABAAAAAEAAABOAAAAAAAAAEgAAAABAAAASAAAAAEAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAMKADAAQAAAABAAAAMAAAAADouFg7AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFi0lEQVRoBe1Ya0xUVxD+9r0Ly24QylueRQHbhCKNbUJTTGhIoyRiI/xBUbFpqbW0GvmjaUpCbMIfYmzT9oc2/jC1SdVEY4QqTZqStBggJRWBAqUCFazCAl3Csi86c9NLYb17d2EXlWSHkLP3nDN35pvXmXMVC0RYx6Rcx7oLqocAPG0PhjwQ8kCAFgiFUIAGDJg95IGATRjgC/zywPDcP2idHMN922yA4oLPrvb1yp9I8a9HejDndsGo0uC1DfEoiU1FpEbni1VY7+/rw7cXLsBoNKJ0zx6kpKX5xefvJoVcM+ekPu/jvjYM26zQKJTgrs9OQGJ1Ydgdl44CAqOQkTQ5MYG9pPTgwACUSiWio6Oxr6oKFfv3Q28wyHD6vyQbQjaXE1aXA6r/1GRldUoVJuw2fDXcjcY/ujBK4LzRYH8/RoeHBeuHhYXBarWisaEBVRUVaG9r88a2onlZAC7yAP97mlmlUAge6Zh+iPr+Dlx78KfgGU/JrPDSbp29YCDL/9bVheqDB9FQXw+LxeLJtqJnWQALQtA8pv+iAC0pNOd24pv7/Tg10Im71uXKuN1u2O32xf3iD61WC147f/YsKsvLcau5WVxa8aj6hMgbl43i/YeJv+BYcJMTpKOd59WUH48cNvxieYAZpx1pYSYh1MxmM0ZHRjBAocTEHhBJwV7UaGChPPn+xg3cGxpC9pYtMJlM4ha/xoABiFI4rDjJ+2an0DH9CCa1BpuiYvDmzhIkJCaip7sbnNRqtRqsvEhKFWUYPd+9cwe3mppgoFzJzsmBYglYca/UKFuFphzzOEFVaJYS2ZsHpF7KecN/L5tjUJaQiTidAX+Pj+Pz06dx9dIlikkFVKS4J7lcLjgdDhQUFuLD48exOTvbc8tjz2sCQJTCJdes1gnnRnFMMjiAmq9fxymK2pmZGUkQzDtvs8FE4Vd56BD2UbLLldw1BcDKuMkbnEM5xkjsTdqMFEMEfm5tRU11NVxO57Jw4v0icZLPz88jLz8fJ+rqkEVhJUX/Z5XUahDmlBQufHb0WKfwKVWqXhpfLSjA9qIiyQolihRL7q8dHag+cAC/9/aKS8vGNQcgSuOSyxWq6eGwMJW3datQSsV1b6NOr8f42BiuXbkiueWJARClL54tflYZkc/b+MQAcB6Eq9R4I3qjoEtXZyc4vHwRJ3RcQgJKSkslt645ADeV03mqRul0uNVm5OGFiA3ouH0bLTdvQqvz3tFyEs/NzSGXQu2Lc+ewKStLEoDPdlqSy89JOykRTgdXaWw6dsSlQUN8P7a0oO7kSdhIOT7UpEgso+8eOeKzjEq/QeqtK5jjg4zL50vmaJQnPI+NeiMsk5P48swZfHfxIvjAklJ+NQdZUAGI94XntAbhvvB6VIIAu4kOr88aGzE0OAg9VRVP5bljFWI9Ph7vkNXfKisDtxj+UNAAOClJldRwbI9KxO74dERp9JiiVplPXT59ubfhVtqTuHXg1oKT9P2jR5GYlOS5RfY5YABcFjnWUylJy+IzkGuKXhTY2d6Oq5cvwxgRsTgn/mCr26jCZGRm4oNjx1BUXCwurWiUBSA2cBwaUgXPQYobqDTujEvFjpgU4fdS6dxlcu/vSXxH0FEFqqTr5duHDyMyMtJzi9/PsgC4TnObTEZehoATlO/LL1JJ5CTl/l+K+CK/tHUW+5vcvDx8VFuL/G3bpNhWNCcLwECJFE5fIizUVnN8i0kapdVjV2waCineBYBeRHJ4JCUnL7vUv1dTE9RLvWw3ynrxjez8SC/slKRhSjVeiYzFLqrpXGn8oaf6WUVUcGB2Gvfo41ZGuBmp1A4/S+TTA8+SslK6rHkvJCU0mHMhAMG05mreFfLAaqwWTJ6QB4JpzdW8K+SB1VgtmDzr3gP/AsbQFITHUjDSAAAAAElFTkSuQmCC";

  const FALLBACK_PARSER = {
    parse(text) {
      return String(text || "")
        .split(/([、。！？,.])/)
        .map((part) => part.trim())
        .filter(Boolean);
    },
  };

  const STATE = {
    popupVisible: false,
    advancedOpen: false,
    completed: false,
    selectedParagraphIndex: 0,
    active: false,
    paused: false,
    baseWpm: loadNumberSetting(STORAGE_KEYS.wpm, CONFIG.defaultWpm, CONFIG.minWpm, CONFIG.maxWpm),
    theme: loadInitialTheme(),
    fontScale: loadNumberSetting(
      STORAGE_KEYS.fontScale,
      CONFIG.defaultFontScale,
      CONFIG.minFontScale,
      CONFIG.maxFontScale
    ),
    commaWeight: loadNumberSetting(
      STORAGE_KEYS.commaWeight,
      CONFIG.defaultCommaWeight,
      CONFIG.minCommaWeight,
      CONFIG.maxCommaWeight
    ),
    periodWeight: loadNumberSetting(
      STORAGE_KEYS.periodWeight,
      CONFIG.defaultPeriodWeight,
      CONFIG.minPeriodWeight,
      CONFIG.maxPeriodWeight
    ),
    paragraphWeight: loadNumberSetting(
      STORAGE_KEYS.paragraphWeight,
      CONFIG.defaultParagraphWeight,
      CONFIG.minParagraphWeight,
      CONFIG.maxParagraphWeight
    ),
    rampAnchorTime: 0,
    elapsedActiveMs: 0,
    paragraphs: [],
    paragraphIndex: 0,
    chunkIndex: 0,
    totalChunks: 0,
    completedChunks: 0,
    timerId: null,
    fullTextCtaTimerId: null,
    pendingStartAbsIndex: null,
    elements: null,
  };

  init();

  function init() {
    if (chrome.runtime && chrome.runtime.onMessage) {
      chrome.runtime.onMessage.addListener((message) => {
        if (message && message.type === MSG_TOGGLE_POPUP) {
          togglePopup();
        }
      });
    }

    document.addEventListener("keydown", handleKeydown, true);
  }

  function handleKeydown(event) {
    if (!STATE.popupVisible) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closePopup();
      return;
    }

    if (isEditableTarget(event.target)) {
      return;
    }

    switch (event.key) {
      case " ":
      case "Spacebar":
        if (STATE.active) {
          event.preventDefault();
          togglePause();
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        setBaseWpm(STATE.baseWpm + CONFIG.stepWpm, { persist: true });
        break;
      case "ArrowDown":
        event.preventDefault();
        setBaseWpm(STATE.baseWpm - CONFIG.stepWpm, { persist: true });
        break;
      case "ArrowLeft":
        event.preventDefault();
        moveChunk(-1);
        break;
      case "ArrowRight":
        event.preventDefault();
        moveChunk(1);
        break;
      default:
        break;
    }
  }

  function isEditableTarget(target) {
    if (!target || !(target instanceof HTMLElement)) {
      return false;
    }
    return Boolean(target.closest("input, textarea, [contenteditable='true'], [role='textbox']"));
  }

  function togglePopup() {
    if (STATE.popupVisible) {
      closePopup();
      return;
    }
    openPopup();
  }

  async function openPopup() {
    const selected = extractSelectedContent();

    ensureUi();
    setTheme(STATE.theme, { persist: false });
    setBaseWpm(STATE.baseWpm, { persist: false });
    setFontScale(STATE.fontScale, { persist: false });
    setCommaWeight(STATE.commaWeight, { persist: false });
    setPeriodWeight(STATE.periodWeight, { persist: false });
    setParagraphWeight(STATE.paragraphWeight, { persist: false });
    setAdvancedOpen(false);
    setFullTextOpen(false);

    let article = null;
    try {
      article = selected || (await extractArticleContent());
    } catch {
      article = null;
    }
    let ready = false;

    if (article) {
      ready = prepareParagraphs(article.paragraphs);
      setSourceLabel(article.source, article.title);
    } else {
      clearParagraphs();
      setSourceLabel("no-source", "");
    }

    STATE.popupVisible = true;
    STATE.elements.root.classList.add("is-visible");
    STATE.elements.root.setAttribute("aria-hidden", "false");

    if (ready) {
      renderPlainChunk("Ready");
      setHintText("");
    } else {
      renderPlainChunk("本文が見つかりません");
      setHintText("この記事から本文を抽出できませんでした。");
    }

    updateHud();
    updateControls();
  }

  function closePopup() {
    if (!STATE.elements) {
      return;
    }

    stopSession({ resetPosition: true });
    setAdvancedOpen(false);
    setFullTextOpen(false);
    STATE.popupVisible = false;
    STATE.elements.root.classList.remove("is-visible");
    STATE.elements.root.setAttribute("aria-hidden", "true");
  }

  function ensureUi() {
    if (STATE.elements) {
      return;
    }

    const root = document.createElement("div");
    root.id = "speedread-shell";
    root.classList.add("theme-light");
    root.setAttribute("aria-hidden", "true");

    root.innerHTML = `
      <div class="speedread-backdrop"></div>
      <section class="speedread-popup" role="dialog" aria-modal="false" aria-label="SpeedRead">
        <header class="speedread-header">
          <button type="button" class="speedread-utility-btn" id="speedread-close" aria-label="Close" title="Close">
            <span class="speedread-icon">${ICONS.close}</span>
          </button>
          <div class="speedread-title-wrap">
            <h2 class="speedread-title" id="speedread-article-title">記事タイトル</h2>
            <span id="speedread-source"></span>
          </div>
          <div class="speedread-header-actions">
            <button type="button" class="speedread-utility-btn" id="speedread-settings" aria-label="Open detailed settings" aria-expanded="false" aria-controls="speedread-advanced-panel" title="Detailed settings">
              <span class="speedread-icon">${ICONS.settings}</span>
            </button>
            <button type="button" class="speedread-utility-btn" id="speedread-theme-toggle" aria-label="Toggle theme" title="Toggle theme">
              <span class="speedread-icon"></span>
            </button>

            <section id="speedread-advanced-panel" class="speedread-advanced" hidden>
              <p class="speedread-panel-title">設定</p>
              <p class="speedread-panel-label">スピード</p>
              <div class="speedread-mode-row" role="group" aria-label="Reading mode">
                <button type="button" class="speedread-chip" id="speedread-mode-slow">ゆっくり</button>
                <button type="button" class="speedread-chip" id="speedread-mode-standard">標準</button>
                <button type="button" class="speedread-chip" id="speedread-mode-fast">速い</button>
              </div>

              <p class="speedread-panel-label">文字サイズ</p>
              <div class="speedread-size-row">
                <input
                  id="speedread-font-scale"
                  class="speedread-size-slider"
                  type="range"
                  min="50"
                  max="150"
                  step="5"
                  aria-label="Text size"
                />
                <span id="speedread-font-quick-value" class="speedread-size-value"></span>
              </div>

              <div class="speedread-fulltext-mode-row">
                <p class="speedread-panel-label">全文表示モード</p>
                <button type="button" class="speedread-switch" id="speedread-fulltext-mode" role="switch" aria-checked="false" aria-label="全文表示モード">
                  <span class="speedread-switch-thumb"></span>
                </button>
              </div>

            </section>
          </div>
        </header>

        <div class="speedread-stage">
          <div class="speedread-focus-line"></div>
          <div id="speedread-chunk" tabindex="0"></div>
          <div class="speedread-focus-line"></div>
          <button type="button" class="speedread-fulltext-trigger" id="speedread-fulltext-trigger">全文表示</button>
          <section id="speedread-fulltext-panel" class="speedread-fulltext-panel" hidden aria-label="全文表示パネル">
            <button type="button" class="speedread-fulltext-close-btn" id="speedread-fulltext-close" aria-label="Close full text" title="Close full text">
              <span class="speedread-icon">${ICONS.close}</span>
            </button>
            <div id="speedread-fulltext-content" class="speedread-fulltext-content"></div>
          </section>
        </div>

        <div class="speedread-control-stack">
          <div id="speedread-hud">
            <span id="speedread-progress"></span>
            <span id="speedread-speed"></span>
            <span id="speedread-status"></span>
          </div>

          <div class="speedread-controls" role="toolbar" aria-label="Playback controls">
            <div class="speedread-transport" role="group" aria-label="Transport controls">
              <button type="button" class="speedread-transport-btn" id="speedread-restart" aria-label="Restart" title="Restart">
                <span class="speedread-icon">${ICONS.replay}</span>
              </button>
              <button type="button" class="speedread-transport-btn" id="speedread-prev" aria-label="Previous chunk" title="Previous chunk">
                <span class="speedread-icon">${ICONS.prev}</span>
              </button>
              <button type="button" class="speedread-transport-btn is-primary" id="speedread-play" aria-label="Play or pause" title="Play or pause">
                <span class="speedread-icon">${ICONS.play}</span>
              </button>
              <button type="button" class="speedread-transport-btn" id="speedread-next" aria-label="Next chunk" title="Next chunk">
                <span class="speedread-icon">${ICONS.next}</span>
              </button>
              <button type="button" class="speedread-transport-btn" id="speedread-stop" aria-label="Stop" title="Stop">
                <span class="speedread-icon">${ICONS.stop}</span>
              </button>
            </div>
          </div>
        </div>

        <p id="speedread-hint"></p>
        <div class="speedread-brand" aria-label="SpeedRead branding">
          <img id="speedread-app-logo" alt="" />
          <span class="speedread-brand-name">SpeedRead</span>
        </div>
      </section>
    `;

    document.documentElement.appendChild(root);

    const elements = {
      root,
      popup: root.querySelector(".speedread-popup"),
      backdrop: root.querySelector(".speedread-backdrop"),
      stageEl: root.querySelector(".speedread-stage"),
      articleTitleEl: root.querySelector("#speedread-article-title"),
      sourceEl: root.querySelector("#speedread-source"),
      chunkEl: root.querySelector("#speedread-chunk"),
      progressEl: root.querySelector("#speedread-progress"),
      speedEl: root.querySelector("#speedread-speed"),
      statusEl: root.querySelector("#speedread-status"),
      settingsBtn: root.querySelector("#speedread-settings"),
      themeToggleBtn: root.querySelector("#speedread-theme-toggle"),
      closeBtn: root.querySelector("#speedread-close"),
      restartBtn: root.querySelector("#speedread-restart"),
      prevBtn: root.querySelector("#speedread-prev"),
      playBtn: root.querySelector("#speedread-play"),
      nextBtn: root.querySelector("#speedread-next"),
      stopBtn: root.querySelector("#speedread-stop"),
      advancedPanel: root.querySelector("#speedread-advanced-panel"),
      fontScaleInput: root.querySelector("#speedread-font-scale"),
      fontQuickValueEl: root.querySelector("#speedread-font-quick-value"),
      modeSlowBtn: root.querySelector("#speedread-mode-slow"),
      modeStandardBtn: root.querySelector("#speedread-mode-standard"),
      modeFastBtn: root.querySelector("#speedread-mode-fast"),
      hintEl: root.querySelector("#speedread-hint"),
      appLogoEl: root.querySelector("#speedread-app-logo"),
      fullTextTriggerBtn: root.querySelector("#speedread-fulltext-trigger"),
      fullTextPanel: root.querySelector("#speedread-fulltext-panel"),
      fullTextCloseBtn: root.querySelector("#speedread-fulltext-close"),
      fullTextContentEl: root.querySelector("#speedread-fulltext-content"),
      fullTextModeBtn: root.querySelector("#speedread-fulltext-mode"),
    };

    if (elements.appLogoEl) {
      elements.appLogoEl.src = EMBEDDED_APP_LOGO;
      if (chrome?.runtime?.getURL) {
        const runtimeLogoUrl = chrome.runtime.getURL("icons/icon48.png");
        elements.appLogoEl.addEventListener(
          "error",
          () => {
            elements.appLogoEl.src = EMBEDDED_APP_LOGO;
          },
          { once: true }
        );
        elements.appLogoEl.src = runtimeLogoUrl;
      }
    }

    const requestClose = (event) => {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      closePopup();
    };

    elements.backdrop.addEventListener("pointerdown", requestClose);
    elements.backdrop.addEventListener("mousedown", requestClose);
    elements.backdrop.addEventListener("touchstart", requestClose, { passive: false });
    elements.backdrop.addEventListener("click", requestClose);
    elements.closeBtn.addEventListener("pointerdown", requestClose);
    elements.closeBtn.addEventListener("mousedown", requestClose);
    elements.closeBtn.addEventListener("touchstart", requestClose, { passive: false });
    elements.closeBtn.addEventListener("click", requestClose);
    elements.themeToggleBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleTheme();
    });

    const toggleAdvancedFromEvent = (event) => {
      event.preventDefault();
      event.stopPropagation();
      setAdvancedOpen(!STATE.advancedOpen);
    };
    elements.settingsBtn.addEventListener("pointerdown", toggleAdvancedFromEvent);
    elements.settingsBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    elements.advancedPanel.addEventListener("click", (event) => {
      event.stopPropagation();
    });
    root.addEventListener("click", (event) => {
      if (!STATE.popupVisible) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }
      if (target instanceof Element) {
        if (target.closest("#speedread-advanced-panel")) {
          return;
        }
        if (target.closest("#speedread-settings")) {
          return;
        }
      }
      const path = typeof event.composedPath === "function" ? event.composedPath() : [];
      const isInsidePopup =
        path.length > 0 ? path.includes(elements.popup) : elements.popup.contains(target);
      const isSettingsHit =
        path.length > 0
          ? path.includes(elements.settingsBtn) || path.includes(elements.advancedPanel)
          : elements.settingsBtn.contains(target) || elements.advancedPanel.contains(target);

      if (STATE.advancedOpen && !isSettingsHit) {
        setAdvancedOpen(false);
      }

      if (!isInsidePopup) {
        closePopup();
      }
    });

    elements.restartBtn.addEventListener("click", startFromBeginning);

    elements.playBtn.addEventListener("pointerdown", () => {
      STATE.pendingStartAbsIndex = getSelectedAbsoluteChunkIndexFromFullText();
    });

    elements.playBtn.addEventListener("click", () => {
      if (!STATE.active) {
        startFromSelectionOrBeginning();
      } else {
        togglePause();
      }
    });

    elements.stopBtn.addEventListener("click", () => {
      stopSession({ resetPosition: true });
    });

    elements.prevBtn.addEventListener("click", () => {
      moveChunk(-1);
    });

    elements.nextBtn.addEventListener("click", () => {
      moveChunk(1);
    });

    elements.fontScaleInput.addEventListener("input", (event) => {
      setFontScale(Number(event.target.value) / 100, { persist: true });
    });
    elements.modeSlowBtn.addEventListener("click", () => {
      applyReadingMode("slow");
    });
    elements.modeStandardBtn.addEventListener("click", () => {
      applyReadingMode("standard");
    });
    elements.modeFastBtn.addEventListener("click", () => {
      applyReadingMode("fast");
    });
    elements.fullTextTriggerBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setFullTextOpen(!isFullTextOpen());
    });
    elements.chunkEl.addEventListener("mouseenter", () => {
      clearFullTextCtaHoverTimer();
      elements.stageEl.classList.add("is-fulltext-cta-hover");
    });
    elements.chunkEl.addEventListener("mouseleave", () => {
      scheduleFullTextCtaHoverOff();
    });
    elements.fullTextTriggerBtn.addEventListener("mouseenter", () => {
      clearFullTextCtaHoverTimer();
      elements.stageEl.classList.add("is-fulltext-cta-hover");
    });
    elements.fullTextTriggerBtn.addEventListener("mouseleave", () => {
      scheduleFullTextCtaHoverOff();
    });
    elements.chunkEl.addEventListener("focus", () => {
      elements.stageEl.classList.add("is-chunk-focused");
    });
    elements.chunkEl.addEventListener("blur", () => {
      elements.stageEl.classList.remove("is-chunk-focused");
    });
    elements.fullTextCloseBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setFullTextOpen(false);
    });
    elements.fullTextModeBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setFullTextOpen(!isFullTextOpen());
    });
    elements.fullTextContentEl.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }
      const item = target.closest("[data-abs-index]");
      if (!(item instanceof HTMLElement)) {
        return;
      }
      const absIndex = Number(item.getAttribute("data-abs-index"));
      if (!Number.isInteger(absIndex)) {
        return;
      }
      STATE.pendingStartAbsIndex = absIndex;
      jumpToAbsoluteChunk(absIndex, {
        autoplay: STATE.active && !STATE.paused,
        keepPaused: STATE.active && STATE.paused,
      });
    });
    STATE.elements = elements;
    updateSettingsUi();
    renderFullTextView();
  }

  function setAdvancedOpen(isOpen) {
    STATE.advancedOpen = Boolean(isOpen);
    if (!STATE.elements) {
      return;
    }

    STATE.elements.advancedPanel.hidden = !STATE.advancedOpen;
    STATE.elements.settingsBtn.classList.toggle("is-active", STATE.advancedOpen);
    STATE.elements.settingsBtn.setAttribute("aria-expanded", String(STATE.advancedOpen));
  }

  function toggleTheme() {
    setTheme(STATE.theme === THEMES.light ? THEMES.dark : THEMES.light, { persist: true });
  }

  function setTheme(theme, options = {}) {
    if (theme !== THEMES.light && theme !== THEMES.dark) {
      return;
    }

    STATE.theme = theme;

    if (STATE.elements) {
      STATE.elements.root.classList.toggle("theme-light", theme === THEMES.light);
      STATE.elements.root.classList.toggle("theme-dark", theme === THEMES.dark);

      const icon = theme === THEMES.dark ? ICONS.sun : ICONS.moon;
      const label = theme === THEMES.dark ? "Switch to light mode" : "Switch to dark mode";
      const iconEl = STATE.elements.themeToggleBtn.querySelector(".speedread-icon");
      if (iconEl) {
        iconEl.innerHTML = icon;
      }
      STATE.elements.themeToggleBtn.setAttribute("aria-label", label);
      STATE.elements.themeToggleBtn.setAttribute("title", label);
    }

    if (options.persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.theme, theme);
      } catch {
        // no-op
      }
    }
  }

  function prepareParagraphs(paragraphs) {
    const parser = getParser();
    const parsedParagraphs = paragraphs
      .map((paragraph) => parser.parse(paragraph).map(normalizeText).filter(Boolean))
      .filter((chunks) => chunks.length > 0);

    if (parsedParagraphs.length === 0) {
      clearParagraphs();
      return false;
    }

    STATE.paragraphs = parsedParagraphs;
    STATE.totalChunks = parsedParagraphs.reduce((sum, paragraph) => sum + paragraph.length, 0);
    STATE.paragraphIndex = 0;
    STATE.chunkIndex = 0;
    STATE.completedChunks = 0;
    STATE.selectedParagraphIndex = 0;
    STATE.completed = false;
    STATE.active = false;
    STATE.paused = false;
    STATE.elapsedActiveMs = 0;
    STATE.rampAnchorTime = 0;
    clearPendingTimer();
    renderFullTextView();
    return true;
  }

  function clearParagraphs() {
    STATE.paragraphs = [];
    STATE.totalChunks = 0;
    STATE.paragraphIndex = 0;
    STATE.chunkIndex = 0;
    STATE.completedChunks = 0;
    STATE.selectedParagraphIndex = 0;
    STATE.completed = false;
    STATE.active = false;
    STATE.paused = false;
    STATE.elapsedActiveMs = 0;
    STATE.rampAnchorTime = 0;
    clearPendingTimer();
    renderFullTextView();
  }

  function setSourceLabel(source, title) {
    if (!STATE.elements) {
      return;
    }

    let label = "No Article";
    if (source === "note") {
      label = "Note";
    } else if (source === "selection") {
      label = "Selection";
    } else if (source === "yahoo-news") {
      label = "Yahoo!ニュース";
    } else if (source === "qiita") {
      label = "Qiita";
    } else if (source === "zenn") {
      label = "Zenn";
    } else if (source === "hatena") {
      label = "Hatena Blog";
    } else if (source === "x") {
      label = "X";
    } else if (source === "generic") {
      label = "Generic";
    }

    const heading = title || label || "No Title";
    STATE.elements.articleTitleEl.textContent = heading;
    STATE.elements.sourceEl.textContent = "";
  }

  function startFromBeginning() {
    if (STATE.paragraphs.length === 0) {
      return;
    }

    clearPendingTimer();
    STATE.completed = false;
    STATE.paragraphIndex = 0;
    STATE.chunkIndex = 0;
    STATE.completedChunks = 0;
    STATE.selectedParagraphIndex = 0;
    STATE.active = true;
    STATE.paused = false;
    STATE.elapsedActiveMs = 0;
    STATE.rampAnchorTime = performance.now();

    renderCurrentChunk();
    queueNextTick();
    setHintText("");
    updateControls();
  }

  function startFromCurrentPosition() {
    if (STATE.paragraphs.length === 0) {
      return;
    }

    clearPendingTimer();
    STATE.completed = false;
    STATE.selectedParagraphIndex = STATE.paragraphIndex;
    STATE.completedChunks = countChunksBeforeParagraph(STATE.paragraphIndex) + STATE.chunkIndex;
    STATE.active = true;
    STATE.paused = false;
    STATE.elapsedActiveMs = 0;
    STATE.rampAnchorTime = performance.now();

    renderCurrentChunk();
    queueNextTick();
    setHintText("");
    updateControls();
  }

  function startFromSelectionOrBeginning() {
    const selectedAbsIndex =
      getSelectedAbsoluteChunkIndexFromFullText() ??
      (Number.isInteger(STATE.pendingStartAbsIndex) ? STATE.pendingStartAbsIndex : null);
    STATE.pendingStartAbsIndex = null;
    if (Number.isInteger(selectedAbsIndex) && selectedAbsIndex >= 0) {
      jumpToAbsoluteChunk(selectedAbsIndex, { autoplay: true });
      return;
    }
    startFromCurrentPosition();
  }

  function getSelectedAbsoluteChunkIndexFromFullText() {
    if (!isFullTextOpen() || !STATE.elements || !STATE.elements.fullTextContentEl) {
      return null;
    }
    const selection = window.getSelection ? window.getSelection() : null;
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      return null;
    }

    const range = selection.getRangeAt(0);
    const root = STATE.elements.fullTextContentEl;
    if (!root.contains(range.commonAncestorContainer)) {
      return null;
    }

    const resolveChunk = (node) => {
      if (!node) {
        return null;
      }
      if (node instanceof Element) {
        return node.closest("[data-abs-index]");
      }
      if (node.parentElement) {
        return node.parentElement.closest("[data-abs-index]");
      }
      return null;
    };

    const startChunk = resolveChunk(range.startContainer);
    if (startChunk instanceof HTMLElement) {
      const absIndex = Number(startChunk.getAttribute("data-abs-index"));
      if (Number.isInteger(absIndex)) {
        return absIndex;
      }
    }
    return null;
  }

  function scheduleFullTextCtaHoverOff() {
    if (!STATE.elements || !STATE.elements.stageEl) {
      return;
    }
    clearFullTextCtaHoverTimer();
    STATE.fullTextCtaTimerId = window.setTimeout(() => {
      if (!STATE.elements) {
        return;
      }
      const isHoveringChunk = STATE.elements.chunkEl.matches(":hover");
      const isHoveringTrigger = STATE.elements.fullTextTriggerBtn.matches(":hover");
      if (!isHoveringChunk && !isHoveringTrigger) {
        STATE.elements.stageEl.classList.remove("is-fulltext-cta-hover");
      }
      STATE.fullTextCtaTimerId = null;
    }, 320);
  }

  function clearFullTextCtaHoverTimer() {
    if (STATE.fullTextCtaTimerId !== null) {
      clearTimeout(STATE.fullTextCtaTimerId);
      STATE.fullTextCtaTimerId = null;
    }
  }

  function togglePause() {
    if (!STATE.active) {
      return;
    }

    STATE.paused = !STATE.paused;

    if (STATE.paused) {
      STATE.elapsedActiveMs += Math.max(0, performance.now() - STATE.rampAnchorTime);
      STATE.rampAnchorTime = 0;
      clearPendingTimer();
    } else {
      STATE.rampAnchorTime = performance.now();
      queueNextTick();
    }

    updateHud();
    updateControls();
  }

  function stopSession(options) {
    const { resetPosition } = options;

    clearPendingTimer();
    STATE.completed = false;
    STATE.active = false;
    STATE.paused = false;
    STATE.elapsedActiveMs = 0;
    STATE.rampAnchorTime = 0;

    if (resetPosition) {
      STATE.paragraphIndex = 0;
      STATE.chunkIndex = 0;
      STATE.completedChunks = 0;
      STATE.selectedParagraphIndex = 0;
      if (STATE.paragraphs.length > 0) {
        renderPlainChunk("Ready");
      }
    }

    updateHud();
    updateControls();
  }

  function queueNextTick() {
    clearPendingTimer();

    if (!STATE.active || STATE.paused) {
      return;
    }

    const chunk = getCurrentChunk();
    if (!chunk) {
      completeSession();
      return;
    }

    STATE.timerId = window.setTimeout(advanceChunk, calculateDelay(chunk));
  }

  function advanceChunk() {
    if (!STATE.active || STATE.paused) {
      return;
    }

    const paragraph = STATE.paragraphs[STATE.paragraphIndex];
    if (!paragraph) {
      completeSession();
      return;
    }

    if (isAtLastChunk()) {
      completeSession();
      return;
    }

    STATE.chunkIndex += 1;
    STATE.completedChunks += 1;

    if (STATE.chunkIndex >= paragraph.length) {
      STATE.paragraphIndex += 1;
      STATE.chunkIndex = 0;
    }

    if (STATE.paragraphIndex >= STATE.paragraphs.length) {
      completeSession();
      return;
    }

    STATE.selectedParagraphIndex = STATE.paragraphIndex;
    renderCurrentChunk();
    queueNextTick();
  }

  function completeSession() {
    clearPendingTimer();
    STATE.active = false;
    STATE.paused = false;
    STATE.completed = true;
    STATE.elapsedActiveMs = 0;
    STATE.rampAnchorTime = 0;

    if (STATE.paragraphs.length > 0) {
      const lastParagraphIndex = STATE.paragraphs.length - 1;
      const lastParagraph = STATE.paragraphs[lastParagraphIndex];
      STATE.paragraphIndex = lastParagraphIndex;
      STATE.selectedParagraphIndex = lastParagraphIndex;
      STATE.chunkIndex = Math.max(lastParagraph.length - 1, 0);
      STATE.completedChunks = STATE.totalChunks;
      renderCurrentChunk();
    }

    setHintText("");
    updateHud();
    updateControls();
  }

  function moveChunk(direction) {
    if (STATE.paragraphs.length === 0) {
      return;
    }

    const currentAbsolute = countChunksBeforeParagraph(STATE.paragraphIndex) + STATE.chunkIndex;
    const maxAbsolute = Math.max(STATE.totalChunks - 1, 0);
    const nextAbsolute = clamp(currentAbsolute + direction, 0, maxAbsolute);
    if (nextAbsolute === currentAbsolute) {
      return;
    }

    jumpToAbsoluteChunk(nextAbsolute, {
      autoplay: STATE.active && !STATE.paused,
      keepPaused: STATE.active && STATE.paused,
    });
  }

  function jumpToParagraph(paragraphIndex, options = {}) {
    const { autoplay = false, keepPaused = false } = options;
    if (STATE.paragraphs.length === 0) {
      return;
    }
    const nextParagraphIndex = clamp(paragraphIndex, 0, Math.max(STATE.paragraphs.length - 1, 0));
    const absolute = countChunksBeforeParagraph(nextParagraphIndex);
    jumpToAbsoluteChunk(absolute, { autoplay, keepPaused });
  }

  function jumpToAbsoluteChunk(absoluteChunkIndex, options = {}) {
    const { autoplay = false, keepPaused = false } = options;
    if (STATE.paragraphs.length === 0 || STATE.totalChunks <= 0) {
      return;
    }

    const nextAbsolute = clamp(absoluteChunkIndex, 0, Math.max(STATE.totalChunks - 1, 0));
    const nextPosition = locateChunkByAbsoluteIndex(nextAbsolute);
    if (!nextPosition) {
      return;
    }

    clearPendingTimer();
    STATE.completed = false;
    STATE.paragraphIndex = nextPosition.paragraphIndex;
    STATE.selectedParagraphIndex = nextPosition.paragraphIndex;
    STATE.chunkIndex = nextPosition.chunkIndex;
    STATE.completedChunks = nextAbsolute;
    STATE.active = autoplay || keepPaused;
    STATE.paused = keepPaused;
    if (autoplay) {
      STATE.elapsedActiveMs = 0;
      STATE.rampAnchorTime = performance.now();
    } else if (keepPaused) {
      STATE.rampAnchorTime = 0;
    } else {
      STATE.rampAnchorTime = 0;
    }
    renderCurrentChunk();
    if (autoplay) {
      queueNextTick();
    }
    updateControls();
  }

  function locateChunkByAbsoluteIndex(absoluteChunkIndex) {
    let remaining = absoluteChunkIndex;
    for (let paragraphIndex = 0; paragraphIndex < STATE.paragraphs.length; paragraphIndex += 1) {
      const paragraphLength = STATE.paragraphs[paragraphIndex].length;
      if (remaining < paragraphLength) {
        return {
          paragraphIndex,
          chunkIndex: remaining,
        };
      }
      remaining -= paragraphLength;
    }

    const lastParagraphIndex = STATE.paragraphs.length - 1;
    if (lastParagraphIndex < 0) {
      return null;
    }
    return {
      paragraphIndex: lastParagraphIndex,
      chunkIndex: Math.max(STATE.paragraphs[lastParagraphIndex].length - 1, 0),
    };
  }

  function countChunksBeforeParagraph(paragraphIndex) {
    let count = 0;
    for (let index = 0; index < paragraphIndex; index += 1) {
      count += STATE.paragraphs[index].length;
    }
    return count;
  }

  function getCurrentChunk() {
    const paragraph = STATE.paragraphs[STATE.paragraphIndex];
    if (!paragraph) {
      return "";
    }
    return paragraph[STATE.chunkIndex] || "";
  }

  function renderCurrentChunk() {
    const chunk = getCurrentChunk();
    if (!chunk) {
      return;
    }

    renderChunkWithOrp(chunk);
    updateHud();
  }

  function renderChunkWithOrp(chunk) {
    if (!STATE.elements) {
      return;
    }

    const chars = Array.from(chunk);
    if (chars.length === 0) {
      STATE.elements.chunkEl.textContent = "";
      return;
    }

    const orpIndex = Math.floor((chars.length - 1) / 2);

    const beforeSpan = document.createElement("span");
    beforeSpan.className = "sr-before";
    beforeSpan.textContent = chars.slice(0, orpIndex).join("");

    const orpSpan = document.createElement("span");
    orpSpan.className = "sr-orp";
    orpSpan.textContent = chars[orpIndex];

    const afterSpan = document.createElement("span");
    afterSpan.className = "sr-after";
    afterSpan.textContent = chars.slice(orpIndex + 1).join("");

    STATE.elements.chunkEl.replaceChildren(beforeSpan, orpSpan, afterSpan);
  }

  function renderPlainChunk(text) {
    if (!STATE.elements) {
      return;
    }
    STATE.elements.chunkEl.textContent = text;
  }

  function setHintText(text) {
    if (!STATE.elements) {
      return;
    }
    STATE.elements.hintEl.textContent = text;
  }

  function updateHud() {
    if (!STATE.elements) {
      return;
    }

    const progressMax = Math.max(STATE.totalChunks, 0);
    let progressCurrent = STATE.completedChunks;

    if (STATE.active && progressMax > 0) {
      progressCurrent = Math.min(STATE.completedChunks + 1, progressMax);
    }

    STATE.elements.progressEl.textContent = `${progressCurrent}/${progressMax}`;
    STATE.elements.speedEl.textContent = `${getDisplayWpm()} WPM`;

    if (STATE.completed) {
      STATE.elements.statusEl.textContent = "PAUSE";
    } else if (STATE.active) {
      STATE.elements.statusEl.textContent = STATE.paused ? "PAUSE" : "PLAY";
    } else if (STATE.paragraphs.length > 0) {
      STATE.elements.statusEl.textContent = "READY";
    } else {
      STATE.elements.statusEl.textContent = "NO TEXT";
    }

    updateFullTextCurrentChunk();
  }

  function updateControls() {
    if (!STATE.elements) {
      return;
    }

    const hasText = STATE.paragraphs.length > 0;

    STATE.elements.restartBtn.disabled = !hasText;
    STATE.elements.playBtn.disabled = !hasText;
    STATE.elements.stopBtn.disabled = !hasText;
    STATE.elements.prevBtn.disabled = !hasText;
    STATE.elements.nextBtn.disabled = !hasText;
    const playIcon = STATE.completed || (STATE.active && !STATE.paused) ? ICONS.pause : ICONS.play;
    const playLabel = STATE.completed || (STATE.active && !STATE.paused) ? "Pause" : "Play";
    const iconEl = STATE.elements.playBtn.querySelector(".speedread-icon");
    if (iconEl) {
      iconEl.innerHTML = playIcon;
    }
    STATE.elements.playBtn.setAttribute("title", playLabel);
    STATE.elements.playBtn.setAttribute("aria-label", playLabel);

    STATE.elements.settingsBtn.classList.toggle("is-active", STATE.advancedOpen);
  }

  function calculateDelay(chunk) {
    let delay = 60000 / getEffectiveWpm();

    if (/[。．.!?！？]/.test(chunk)) {
      delay *= STATE.periodWeight;
    } else if (/[、,]/.test(chunk)) {
      delay *= STATE.commaWeight;
    }

    if (isLastChunkInParagraph()) {
      delay *= STATE.paragraphWeight;
    }

    return delay;
  }

  function isLastChunkInParagraph() {
    const paragraph = STATE.paragraphs[STATE.paragraphIndex];
    if (!paragraph || paragraph.length === 0) {
      return false;
    }
    return STATE.chunkIndex === paragraph.length - 1;
  }

  function isAtLastChunk() {
    if (STATE.paragraphs.length === 0) {
      return false;
    }

    const lastParagraphIndex = STATE.paragraphs.length - 1;
    const lastParagraph = STATE.paragraphs[lastParagraphIndex];
    if (!lastParagraph || lastParagraph.length === 0) {
      return false;
    }

    return STATE.paragraphIndex === lastParagraphIndex && STATE.chunkIndex === lastParagraph.length - 1;
  }

  function getDisplayWpm() {
    return STATE.active ? getEffectiveWpm() : STATE.baseWpm;
  }

  function getEffectiveWpm() {
    const elapsedActiveMs =
      STATE.elapsedActiveMs +
      (STATE.active && !STATE.paused && STATE.rampAnchorTime > 0
        ? Math.max(0, performance.now() - STATE.rampAnchorTime)
        : 0);

    const ramp = Math.min(1, elapsedActiveMs / CONFIG.rampDurationMs);
    const ratio = CONFIG.startSlowRatio + (1 - CONFIG.startSlowRatio) * ramp;
    return clamp(Math.round(STATE.baseWpm * ratio), CONFIG.minWpm, CONFIG.maxWpm);
  }

  function clearPendingTimer() {
    if (STATE.timerId !== null) {
      clearTimeout(STATE.timerId);
      STATE.timerId = null;
    }
  }

  function setBaseWpm(value, options = {}) {
    const next = clampNumber(value, CONFIG.defaultWpm, CONFIG.minWpm, CONFIG.maxWpm);
    STATE.baseWpm = Math.round(next / CONFIG.stepWpm) * CONFIG.stepWpm;
    STATE.baseWpm = clamp(STATE.baseWpm, CONFIG.minWpm, CONFIG.maxWpm);

    if (options.persist) {
      saveNumberSetting(STORAGE_KEYS.wpm, STATE.baseWpm);
    }

    updateHud();
    updateControls();
    updateSettingsUi();
  }

  function setFontScale(value, options = {}) {
    const next = clampNumber(value, CONFIG.defaultFontScale, CONFIG.minFontScale, CONFIG.maxFontScale);
    STATE.fontScale = roundTo(next, 2);

    if (options.persist) {
      saveNumberSetting(STORAGE_KEYS.fontScale, STATE.fontScale);
    }

    applyReaderStyles();
    updateSettingsUi();
  }

  function setCommaWeight(value, options = {}) {
    const next = clampNumber(value, CONFIG.defaultCommaWeight, CONFIG.minCommaWeight, CONFIG.maxCommaWeight);
    STATE.commaWeight = roundTo(next, 2);

    if (options.persist) {
      saveNumberSetting(STORAGE_KEYS.commaWeight, STATE.commaWeight);
    }
    updateSettingsUi();
  }

  function setPeriodWeight(value, options = {}) {
    const next = clampNumber(value, CONFIG.defaultPeriodWeight, CONFIG.minPeriodWeight, CONFIG.maxPeriodWeight);
    STATE.periodWeight = roundTo(next, 2);

    if (options.persist) {
      saveNumberSetting(STORAGE_KEYS.periodWeight, STATE.periodWeight);
    }
    updateSettingsUi();
  }

  function setParagraphWeight(value, options = {}) {
    const next = clampNumber(
      value,
      CONFIG.defaultParagraphWeight,
      CONFIG.minParagraphWeight,
      CONFIG.maxParagraphWeight
    );
    STATE.paragraphWeight = roundTo(next, 2);

    if (options.persist) {
      saveNumberSetting(STORAGE_KEYS.paragraphWeight, STATE.paragraphWeight);
    }
    updateSettingsUi();
  }

  function applyReadingMode(modeKey) {
    const mode = READING_MODES[modeKey];
    if (!mode) {
      return;
    }
    setBaseWpm(mode.wpm, { persist: true });
    setCommaWeight(mode.commaWeight, { persist: true });
    setPeriodWeight(mode.periodWeight, { persist: true });
    setParagraphWeight(mode.paragraphWeight, { persist: true });
  }

  function inferReadingMode() {
    const entries = Object.entries(READING_MODES);
    let bestKey = entries[0][0];
    let bestScore = Number.POSITIVE_INFINITY;

    for (const [key, mode] of entries) {
      const score =
        Math.abs(STATE.baseWpm - mode.wpm) / 50 +
        Math.abs(STATE.commaWeight - mode.commaWeight) +
        Math.abs(STATE.periodWeight - mode.periodWeight) +
        Math.abs(STATE.paragraphWeight - mode.paragraphWeight);
      if (score < bestScore) {
        bestScore = score;
        bestKey = key;
      }
    }

    return bestKey;
  }

  function updateSettingsUi() {
    if (!STATE.elements) {
      return;
    }

    if (STATE.elements.fontQuickValueEl) {
      STATE.elements.fontQuickValueEl.textContent = `${Math.round(STATE.fontScale * 100)}%`;
    }
    if (STATE.elements.fontScaleInput) {
      const fontPercent = Math.round(STATE.fontScale * 100);
      const minPercent = Math.round(CONFIG.minFontScale * 100);
      const maxPercent = Math.round(CONFIG.maxFontScale * 100);
      const progress = ((fontPercent - minPercent) / (maxPercent - minPercent)) * 100;
      STATE.elements.fontScaleInput.value = String(fontPercent);
      STATE.elements.fontScaleInput.style.setProperty("--sr-size-progress", `${clamp(Math.round(progress), 0, 100)}%`);
    }

    const mode = inferReadingMode();
    if (STATE.elements.modeStandardBtn) {
      STATE.elements.modeStandardBtn.classList.toggle("is-active", mode === "standard");
    }
    if (STATE.elements.modeFastBtn) {
      STATE.elements.modeFastBtn.classList.toggle("is-active", mode === "fast");
    }
    if (STATE.elements.modeSlowBtn) {
      STATE.elements.modeSlowBtn.classList.toggle("is-active", mode === "slow");
    }
  }

  function isFullTextOpen() {
    return Boolean(STATE.elements && STATE.elements.fullTextPanel && !STATE.elements.fullTextPanel.hidden);
  }

  function setFullTextOpen(isOpen) {
    if (!STATE.elements || !STATE.elements.fullTextPanel) {
      return;
    }
    const open = Boolean(isOpen);
    STATE.elements.fullTextPanel.hidden = !open;
    STATE.elements.fullTextTriggerBtn.classList.toggle("is-active", open);
    STATE.elements.fullTextModeBtn.classList.toggle("is-active", open);
    STATE.elements.fullTextModeBtn.setAttribute("aria-checked", String(open));
    STATE.elements.stageEl.classList.toggle("is-fulltext-open", open);
    if (open) {
      renderFullTextView();
    }
  }

  function renderFullTextView() {
    if (!STATE.elements || !STATE.elements.fullTextContentEl) {
      return;
    }
    const container = STATE.elements.fullTextContentEl;
    container.replaceChildren();

    if (STATE.paragraphs.length === 0) {
      return;
    }

    const fragment = document.createDocumentFragment();
    let absIndex = 0;
    for (let paragraphIndex = 0; paragraphIndex < STATE.paragraphs.length; paragraphIndex += 1) {
      const row = document.createElement("p");
      row.className = "speedread-fulltext-row";
      const paragraph = STATE.paragraphs[paragraphIndex];
      for (let chunkIndex = 0; chunkIndex < paragraph.length; chunkIndex += 1) {
        const chunk = paragraph[chunkIndex];
        const chunkEl = document.createElement("span");
        chunkEl.className = "speedread-fulltext-chunk";
        chunkEl.textContent = chunk;
        chunkEl.setAttribute("data-abs-index", String(absIndex));
        row.appendChild(chunkEl);
        row.appendChild(document.createTextNode(" "));
        absIndex += 1;
      }
      fragment.appendChild(row);
    }
    container.appendChild(fragment);
    updateFullTextCurrentChunk();
  }

  function updateFullTextCurrentChunk() {
    if (!STATE.elements || !STATE.elements.fullTextContentEl) {
      return;
    }

    const currentAbsolute = countChunksBeforeParagraph(STATE.paragraphIndex) + STATE.chunkIndex;
    const chunks = STATE.elements.fullTextContentEl.querySelectorAll(".speedread-fulltext-chunk");
    chunks.forEach((el) => {
      if (!(el instanceof HTMLElement)) {
        return;
      }
      const absIndex = Number(el.getAttribute("data-abs-index"));
      el.classList.toggle("is-current", absIndex === currentAbsolute);
    });

    if (!isFullTextOpen()) {
      return;
    }

    const currentEl = STATE.elements.fullTextContentEl.querySelector(
      `.speedread-fulltext-chunk[data-abs-index="${String(currentAbsolute)}"]`
    );
    if (currentEl instanceof HTMLElement) {
      currentEl.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function applyReaderStyles() {
    if (!STATE.elements) {
      return;
    }
    STATE.elements.popup.style.setProperty("--sr-font-multiplier", STATE.fontScale.toFixed(2));
  }

  function loadInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === THEMES.light || saved === THEMES.dark) {
        return saved;
      }
    } catch {
      // no-op
    }

    return inferThemeFromPage();
  }

  function loadNumberSetting(key, fallback, min, max) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      return clampNumber(Number(raw), fallback, min, max);
    } catch {
      return fallback;
    }
  }

  function saveNumberSetting(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      // no-op
    }
  }

  function inferThemeFromPage() {
    const sample = document.body || document.documentElement;
    if (!sample) {
      return THEMES.light;
    }

    const cssColor = getComputedStyle(sample).backgroundColor;
    const rgb = parseRgb(cssColor);
    if (!rgb) {
      return THEMES.light;
    }

    const luminance = (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
    return luminance < 0.46 ? THEMES.dark : THEMES.light;
  }

  function parseRgb(value) {
    const match = String(value || "").match(/rgba?\(([^)]+)\)/i);
    if (!match) {
      return null;
    }

    const parts = match[1]
      .split(",")
      .map((item) => Number.parseFloat(item.trim()))
      .filter((number) => Number.isFinite(number));

    if (parts.length < 3) {
      return null;
    }

    return {
      r: clamp(Math.round(parts[0]), 0, 255),
      g: clamp(Math.round(parts[1]), 0, 255),
      b: clamp(Math.round(parts[2]), 0, 255),
    };
  }

  function getParser() {
    if (window.BudouXJa && typeof window.BudouXJa.createParser === "function") {
      return window.BudouXJa.createParser();
    }
    return FALLBACK_PARSER;
  }

  async function extractArticleContent() {
    const host = window.location.hostname.toLowerCase();
    const extractors = [];

    if (/note\.com$/.test(host)) {
      extractors.push({ name: "note", run: extractNote });
    }
    if (/qiita\.com$/.test(host)) {
      extractors.push({ name: "qiita", run: extractQiita });
    }
    if (/zenn\.dev$/.test(host)) {
      extractors.push({ name: "zenn", run: extractZenn });
    }
    if (/hatenablog\.com$/.test(host)) {
      extractors.push({ name: "hatena", run: extractHatena });
    }
    if (/news\.yahoo\.co\.jp$/.test(host)) {
      extractors.push({ name: "yahoo-news", run: extractYahooNews });
    }
    if (/x\.com$/.test(host) || /twitter\.com$/.test(host)) {
      extractors.push({ name: "x", run: extractX });
    }

    extractors.push({ name: "generic", run: extractGeneric });

    for (const extractor of extractors) {
      const rawResult = await extractor.run();
      const result = normalizeExtractResult(rawResult);
      const paragraphs = cleanParagraphs(result.paragraphs);
      if (paragraphs.length > 0) {
        const title = resolveArticleTitle(result.title);
        return {
          source: extractor.name,
          title,
          paragraphs: removeTitleFromParagraphs(paragraphs, title, document.title || ""),
        };
      }
    }

    return null;
  }

  function extractSelectedContent() {
    const selection = window.getSelection ? window.getSelection() : null;
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      return null;
    }

    const selectedText = normalizeText(selection.toString());
    if (!selectedText || selectedText.length < 2) {
      return null;
    }

    const paragraphs = splitByLineBreaks(selection.toString());
    if (paragraphs.length === 0) {
      return null;
    }

    return {
      source: "selection",
      title: "選択テキスト",
      paragraphs,
    };
  }

  function extractNote() {
    return collectParagraphsFromFirstSelector([
      ".p-article__content",
      ".o-noteContentText",
      ".note-common-styles__textnote-body",
      "article",
    ]);
  }

  function extractZenn() {
    return collectParagraphsFromFirstSelector([".znc", "article"]);
  }

  function extractQiita() {
    const title = normalizeText(
      document.querySelector("h1[data-logly-title='true'], article h1")?.textContent || ""
    );

    const container = document.querySelector(".mdContent-inner, .it-MdContent, article");
    if (!container) {
      return { title, paragraphs: [] };
    }

    const paragraphs = collectBlocks(container).filter((line) => !isQiitaNoiseLine(line));
    return {
      title,
      paragraphs: dropLeadingTitleBlock(paragraphs, title),
    };
  }

  function extractHatena() {
    return collectParagraphsFromFirstSelector([".entry-content", "article"]);
  }

  async function extractYahooNews() {
    const first = extractYahooNewsFromDocument(document);
    if (first.paragraphs.length === 0) {
      return first;
    }

    const mergedParagraphs = [...first.paragraphs];
    const visited = new Set([window.location.href]);
    let nextUrl = findYahooNextPageUrl(document, window.location.href);
    let pageCount = 1;

    while (nextUrl && pageCount < 3 && !visited.has(nextUrl)) {
      visited.add(nextUrl);
      const nextDoc = await fetchHtmlDocument(nextUrl);
      if (!nextDoc) {
        break;
      }

      const nextExtract = extractYahooNewsFromDocument(nextDoc);
      if (nextExtract.paragraphs.length === 0) {
        break;
      }
      mergedParagraphs.push(...nextExtract.paragraphs);

      nextUrl = findYahooNextPageUrl(nextDoc, nextUrl);
      pageCount += 1;
    }

    return {
      title: first.title,
      paragraphs: mergedParagraphs,
    };
  }

  function extractYahooNewsFromDocument(doc) {
    const title = extractPreferredDocumentTitle(doc);

    const directBodyNodes = Array.from(
      doc.querySelectorAll(
        "article .article_body.highLightSearchTarget p, article p.highLightSearchTarget, main p.highLightSearchTarget, article p.sc-54nboa-0"
      )
    );

    let paragraphs = directBodyNodes
      .flatMap((node) => splitByLineBreaks(extractYahooParagraphText(node)))
      .filter((line) => line.length >= 2)
      .filter((line) => !isYahooNoiseLine(line));

    if (paragraphs.length === 0) {
      const container =
        doc.querySelector("article") ||
        doc.querySelector("main") ||
        doc.querySelector("[class*='article']") ||
        doc.body;
      if (!container) {
        return { title, paragraphs: [] };
      }
      paragraphs = collectBlocks(container).filter((line) => !isYahooNoiseLine(line));
    }

    return {
      title,
      paragraphs: dropLeadingTitleBlock(paragraphs, title),
    };
  }

  function extractYahooParagraphText(node) {
    if (!(node instanceof HTMLElement)) {
      return normalizeText(node?.textContent || "");
    }

    const cloned = node.cloneNode(true);
    if (!(cloned instanceof HTMLElement)) {
      return normalizeText(node.textContent || "");
    }

    cloned.querySelectorAll("script, style, noscript, iframe").forEach((el) => el.remove());
    cloned.querySelectorAll("a").forEach((anchor) => {
      const text = normalizeText(anchor.textContent || "");
      const href = anchor.getAttribute("href") || "";
      if (/写真を見る/u.test(text) || /\/articles\/gallery\//.test(href)) {
        anchor.remove();
      }
    });

    const raw = normalizeText(cloned.textContent || "");
    return cleanupYahooParagraphText(raw);
  }

  function cleanupYahooParagraphText(text) {
    const cleaned = String(text || "")
      .replace(/【写真を見る】[^。！？\n]*/gu, "")
      .replace(/^\s*["'「『]+/u, "")
      .replace(/["'」』]+\s*$/u, "")
      .trim();
    return normalizeText(cleaned);
  }

  function findYahooNextPageUrl(doc, baseUrl) {
    const candidates = Array.from(doc.querySelectorAll("a[href]"));
    for (const anchor of candidates) {
      const text = normalizeText(anchor.textContent || "");
      if (!/(次へ|次のページ|2ページ目|続きを読む)/u.test(text)) {
        continue;
      }
      const href = anchor.getAttribute("href") || "";
      if (!href) {
        continue;
      }
      const url = new URL(href, baseUrl).href;
      if (/news\.yahoo\.co\.jp\/articles\//.test(url)) {
        return url;
      }
    }

    const relNext = doc.querySelector("link[rel='next']")?.getAttribute("href");
    if (relNext) {
      const url = new URL(relNext, baseUrl).href;
      if (/news\.yahoo\.co\.jp\/articles\//.test(url)) {
        return url;
      }
    }

    return "";
  }

  async function fetchHtmlDocument(url) {
    try {
      const response = await fetch(url, { credentials: "include" });
      if (!response.ok) {
        return null;
      }
      const html = await response.text();
      const parser = new DOMParser();
      return parser.parseFromString(html, "text/html");
    } catch {
      return null;
    }
  }

  function resolveArticleTitle(candidate) {
    const normalizedCandidate = normalizeText(candidate || "");
    if (normalizedCandidate) {
      return normalizedCandidate;
    }
    return extractPreferredDocumentTitle(document);
  }

  function extractPreferredDocumentTitle(doc) {
    const headingCandidates = [];
    const headingNodes = Array.from(
      doc.querySelectorAll(
        "h1.sc-uzx6gd-1, h1[data-logly-title='true'], article h1, main h1, [role='main'] h1, h1"
      )
    );
    for (const node of headingNodes) {
      const text = extractHeadingTitleText(node);
      if (isGenericSiteTitle(text)) {
        continue;
      }
      if (text.length >= 8) {
        headingCandidates.push(text);
      }
    }
    if (headingCandidates.length > 0) {
      headingCandidates.sort((a, b) => b.length - a.length);
      return headingCandidates[0];
    }

    const jsonLdTitle = extractJsonLdHeadline(doc);
    if (jsonLdTitle && !isGenericSiteTitle(jsonLdTitle)) {
      return jsonLdTitle;
    }

    const ogTitleRaw = normalizeText(
      doc.querySelector("meta[property='og:title']")?.getAttribute("content") ||
        doc.querySelector("meta[name='twitter:title']")?.getAttribute("content") ||
        ""
    );
    const ogTitle = normalizeText(
      ogTitleRaw
        .replace(/\s*[-｜|]\s*Yahoo!ニュース\s*$/u, "")
        .replace(/\s*[-｜|]\s*Yahoo! JAPAN\s*$/u, "")
        .replace(/\s*\/\s*X\s*$/u, "")
    );
    if (ogTitle && !isGenericSiteTitle(ogTitle)) {
      return ogTitle;
    }

    const docTitle = normalizeText(stripSiteSuffix(String(doc.title || "")));
    if (docTitle && !isGenericSiteTitle(docTitle)) {
      return docTitle;
    }

    return "";
  }

  function extractHeadingTitleText(node) {
    if (!node) {
      return "";
    }
    if (!(node instanceof HTMLElement)) {
      return normalizeText(node.textContent || "");
    }

    const ownText = Array.from(node.childNodes)
      .filter((child) => child.nodeType === Node.TEXT_NODE)
      .map((child) => normalizeText(child.textContent || ""))
      .filter(Boolean)
      .join(" ");
    if (ownText.length >= 8) {
      return ownText;
    }

    const cloned = node.cloneNode(true);
    if (cloned instanceof HTMLElement) {
      cloned.querySelectorAll("a, button, nav, [aria-hidden='true']").forEach((el) => el.remove());
      const stripped = normalizeText(cloned.textContent || "");
      if (stripped.length >= 8) {
        return stripped;
      }
    }

    return normalizeText(node.textContent || "");
  }

  function extractJsonLdHeadline(doc) {
    const scripts = Array.from(doc.querySelectorAll("script[type='application/ld+json']"));
    for (const script of scripts) {
      const raw = script.textContent || "";
      if (!raw.trim()) {
        continue;
      }
      try {
        const parsed = JSON.parse(raw);
        const candidates = Array.isArray(parsed) ? parsed : [parsed];
        for (const item of candidates) {
          const headline = normalizeText(item?.headline || "");
          if (headline.length >= 8) {
            return headline;
          }
        }
      } catch {
        // no-op
      }
    }
    return "";
  }

  function isGenericSiteTitle(text) {
    const normalized = normalizeText(text);
    if (!normalized) {
      return true;
    }
    return /^(Yahoo!ニュース|Yahoo! JAPAN|ニュース)$/u.test(normalized);
  }

  function extractX() {
    const primaryColumn = document.querySelector("[data-testid='primaryColumn'], main");
    if (!primaryColumn) {
      return [];
    }

    const articleContainer = primaryColumn.querySelector("article, [data-testid='article']");
    if (articleContainer) {
      const longformResult = extractXLongform(primaryColumn, articleContainer);
      if (longformResult && longformResult.paragraphs.length > 0) {
        return longformResult;
      }
    }

    // Xは本文専用ノードを優先し、プロフィール/時刻/表示回数などの周辺メタ情報を避ける。
    const textNodes = Array.from(
      primaryColumn.querySelectorAll("[data-testid='ArticleRichText'], [data-testid='tweetText']")
    );

    const textBlocks = textNodes
      .flatMap((node) => splitByLineBreaks(node.textContent || ""))
      .filter((line) => line.length >= 2);

    const cleanedTextBlocks = filterXNoiseBlocks(textBlocks);
    if (cleanedTextBlocks.length > 0) {
      const title = extractXTitle(primaryColumn, cleanedTextBlocks, articleContainer);
      return {
        title,
        paragraphs: dropLeadingTitleBlock(cleanedTextBlocks, title),
      };
    }

    if (!articleContainer) {
      return { title: "", paragraphs: [] };
    }

    const fallbackBlocks = filterXNoiseBlocks(collectBlocks(articleContainer));
    const title = extractXTitle(primaryColumn, fallbackBlocks, articleContainer);
    return {
      title,
      paragraphs: dropLeadingTitleBlock(fallbackBlocks, title),
    };
  }

  function normalizeExtractResult(result) {
    if (Array.isArray(result)) {
      return { title: "", paragraphs: result };
    }
    if (result && typeof result === "object") {
      const title = normalizeText(result.title || "");
      const paragraphs = Array.isArray(result.paragraphs) ? result.paragraphs : [];
      return { title, paragraphs };
    }
    return { title: "", paragraphs: [] };
  }

  function extractXLongform(primaryColumn, articleContainer) {
    const contentsRoot = articleContainer.querySelector("[data-contents='true']");
    if (!contentsRoot) {
      return null;
    }

    const textBlocks = Array.from(contentsRoot.querySelectorAll("[data-text='true']"))
      .map((node) => normalizeText(node.textContent || ""))
      .filter((line) => line.length >= 2);

    const cleanedTextBlocks = filterXNoiseBlocks(textBlocks);
    if (cleanedTextBlocks.length === 0) {
      return null;
    }

    const title = extractXTitle(primaryColumn, cleanedTextBlocks, articleContainer);
    return {
      title,
      paragraphs: dropLeadingTitleBlock(cleanedTextBlocks, title),
    };
  }

  function extractXTitle(primaryColumn, textBlocks, articleContainer = null) {
    if (articleContainer) {
      const contentsRoot = articleContainer.querySelector("[data-contents='true']");
      const topTitle = normalizeText(
        (contentsRoot?.previousElementSibling && contentsRoot.previousElementSibling.textContent) || ""
      );
      if (topTitle.length > 0) {
        return topTitle;
      }
    }

    const headlineEl = primaryColumn.querySelector(
      "article h1, article h2, [data-testid='article'] h1, [data-testid='article'] h2"
    );
    const headline = normalizeText(headlineEl ? headlineEl.textContent || "" : "");
    if (headline.length > 0) {
      return headline;
    }

    const ogTitle = normalizeText(
      document.querySelector("meta[property='og:title']")?.getAttribute("content") || ""
    );
    if (ogTitle.length > 0) {
      const match = ogTitle.match(/on X:\s*["“](.+?)["”]\s*$/u);
      if (match && match[1]) {
        return normalizeText(match[1]);
      }
      return ogTitle
        .replace(/\s*\/\s*X\s*$/u, "")
        .replace(/\s*on X:\s*$/u, "")
        .trim();
    }

    return normalizeText(textBlocks[0] || "");
  }

  function dropLeadingTitleBlock(blocks, title) {
    if (!title || blocks.length === 0) {
      return blocks;
    }

    const normalizedTitle = normalizeText(title);
    const firstBlock = normalizeText(blocks[0]);
    if (!firstBlock) {
      return blocks;
    }

    if (firstBlock === normalizedTitle) {
      return blocks.slice(1);
    }
    if (firstBlock.startsWith(normalizedTitle) && normalizedTitle.length >= 12) {
      return blocks.slice(1);
    }

    return blocks;
  }

  function removeTitleFromParagraphs(paragraphs, resolvedTitle, rawDocumentTitle) {
    if (!Array.isArray(paragraphs) || paragraphs.length === 0) {
      return [];
    }

    let refined = paragraphs.slice();
    const titleCandidates = [
      normalizeText(resolvedTitle || ""),
      normalizeText(stripSiteSuffix(rawDocumentTitle || "")),
    ].filter(Boolean);

    for (const candidate of titleCandidates) {
      refined = dropLeadingTitleBlock(refined, candidate);
      if (refined.length === 0) {
        break;
      }
    }

    return refined;
  }

  function filterXNoiseBlocks(blocks) {
    return blocks.filter((line) => !isXNoiseLine(line));
  }

  function isQiitaNoiseLine(line) {
    const normalized = normalizeText(line);
    if (!normalized) {
      return true;
    }
    if (/^\s*#/.test(normalized)) {
      return true;
    }
    if (/^Qiita$/i.test(normalized)) {
      return true;
    }
    return false;
  }

  function isYahooNoiseLine(line) {
    const normalized = normalizeText(line);
    if (!normalized) {
      return true;
    }
    if (/^【写真を見る】/u.test(normalized)) {
      return true;
    }
    if (/^■\s*.+/u.test(normalized)) {
      return true;
    }
    if (/^(シェア|コメント|関連|おすすめ)/u.test(normalized)) {
      return true;
    }
    return false;
  }

  function isXNoiseLine(line) {
    const normalized = normalizeText(line);
    if (!normalized) {
      return true;
    }

    if (/^@[\w_]{1,30}$/u.test(normalized)) {
      return true;
    }
    if (/件の表示/u.test(normalized)) {
      return true;
    }
    if (/^(午前|午後)?\d{1,2}:\d{2}\s*·\s*\d{4}年\d{1,2}月\d{1,2}日/u.test(normalized)) {
      return true;
    }
    if (/^\d{4}年\d{1,2}月\d{1,2}日/u.test(normalized)) {
      return true;
    }
    if (/^\d+(?:[.,]\d+)?(?:万)?\s*件の表示$/u.test(normalized)) {
      return true;
    }

    return false;
  }

  function stripSiteSuffix(text) {
    return String(text || "")
      .replace(/\s*[-｜|]\s*Yahoo!ニュース\s*$/u, "")
      .replace(/\s*[-｜|]\s*Yahoo! JAPAN\s*$/u, "")
      .replace(/\s*[-｜|]\s*note\s*$/iu, "")
      .replace(/\s*[-｜|]\s*Qiita\s*$/iu, "")
      .replace(/\s*[-｜|]\s*Zenn\s*$/iu, "")
      .replace(/\s*[-｜|]\s*はてなブログ\s*$/u, "")
      .replace(/\s*[-｜|]\s*X\s*$/u, "")
      .trim();
  }

  function extractGeneric() {
    const candidates = [
      ...Array.from(document.querySelectorAll("article")),
      ...Array.from(document.querySelectorAll("main")),
      ...Array.from(document.querySelectorAll("[role='main']")),
      ...Array.from(
        document.querySelectorAll(
          ".entry-content, .post-content, .article-body, .content-body, .markdown-body"
        )
      ),
    ];

    if (candidates.length === 0) {
      return splitByLineBreaks(document.body ? document.body.textContent : "");
    }

    let best = null;
    let bestScore = -1;

    for (const candidate of candidates) {
      const blocks = collectBlocks(candidate);
      const length = blocks.reduce((sum, block) => sum + block.length, 0);
      const score = length + blocks.length * 120;
      if (score > bestScore) {
        best = candidate;
        bestScore = score;
      }
    }

    return best ? collectBlocks(best) : [];
  }

  function collectParagraphsFromFirstSelector(selectors) {
    for (const selector of selectors) {
      const container = document.querySelector(selector);
      if (!container) {
        continue;
      }
      const blocks = collectBlocks(container);
      if (blocks.length > 0) {
        return blocks;
      }
    }

    return [];
  }

  function collectBlocks(container) {
    const blockSelectors = "h1, h2, h3, p, li, blockquote, pre";
    const nodes = Array.from(container.querySelectorAll(blockSelectors)).filter((node) => {
      if (!(node instanceof HTMLElement)) {
        return false;
      }
      if (node.closest("aside, nav, footer, form, button")) {
        return false;
      }
      if (node.closest("[aria-hidden='true'], [hidden]")) {
        return false;
      }
      return true;
    });

    if (nodes.length === 0) {
      return splitByLineBreaks(container.textContent || "");
    }

    const blocks = nodes
      .map((node) => normalizeText(node.textContent || ""))
      .filter((line) => line.length >= 2);

    return blocks.length > 0 ? blocks : splitByLineBreaks(container.textContent || "");
  }

  function splitByLineBreaks(text) {
    return String(text || "")
      .split(/\n+/)
      .map(normalizeText)
      .filter((line) => line.length >= 2);
  }

  function cleanParagraphs(paragraphs) {
    const seen = new Set();
    const cleaned = [];

    for (const paragraph of paragraphs) {
      const normalized = normalizeText(paragraph);
      if (!normalized || normalized.length < 2) {
        continue;
      }
      if (seen.has(normalized)) {
        continue;
      }
      seen.add(normalized);
      cleaned.push(normalized);
    }

    return cleaned;
  }

  function normalizeText(text) {
    return String(text || "")
      .replace(/\s+/g, " ")
      .replace(/\s+([、。！？])/g, "$1")
      .trim();
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function clampNumber(value, fallback, min, max) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      return fallback;
    }
    return clamp(parsed, min, max);
  }

  function roundTo(value, precision) {
    const unit = 10 ** precision;
    return Math.round(value * unit) / unit;
  }
})();
