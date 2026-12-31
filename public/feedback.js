(function () {
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbzquEqUXTurl4KLeg1AJkXuaNcho8_6bCGtUqF-ASeaEazRykVs02mNpRtZc_E6XHeh/exec';
  const COOLDOWN_MS = 15000;
  const MAX_CANVAS_DIM = 1200;
  const DEFAULT_TYPES = ['Wrong answer key', 'Wrong explanation', 'Typo or unclear', 'Suggestion'];

  let root = null;
  let els = null;
  let activeOpts = null;
  let selectedType = DEFAULT_TYPES[0];
  let lastSentAt = 0;

  // Red-marker canvas state
  let baseImg = null;
  let strokes = [];
  let currentStroke = null;
  let drawing = false;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ensureModal() {
    if (root) return;

    root = document.createElement('div');
    root.id = 'geoFeedbackModal';
    root.className = 'gfb-backdrop gfb-hidden';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'gfbTitle');

    root.innerHTML = `
      <div class="gfb-card">
        <div class="gfb-head">
          <h2 class="gfb-title" id="gfbTitle">Spotted a mistake?</h2>
          <button type="button" class="gfb-close" id="gfbClose" aria-label="Close report dialog">
            <span>Close</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <form class="gfb-body" id="gfbForm" novalidate>
          <div class="gfb-context gfb-hidden" id="gfbContext"></div>

          <fieldset class="gfb-fieldset">
            <legend class="gfb-label">What looks wrong?</legend>
            <div class="gfb-chips" id="gfbChips" role="radiogroup" aria-label="Report type"></div>
          </fieldset>

          <div>
            <div class="gfb-label-row">
              <label class="gfb-label" for="gfbMsg">Details</label>
              <span class="gfb-counter" id="gfbCounter">0 / 1000</span>
            </div>
            <textarea id="gfbMsg" class="gfb-textarea" rows="3" maxlength="1000" placeholder="Describe the error, reference, or correct value..." required></textarea>
          </div>

          <!-- Image + Red Marker Annotator -->
          <div class="gfb-img-box">
            <div class="gfb-label-row" style="margin-bottom:0">
              <span class="gfb-label">Image &amp; red marker <span class="gfb-opt">(optional)</span></span>
              <span class="gfb-paste-hint">Upload or Ctrl+V paste</span>
            </div>

            <div class="gfb-img-actions">
              <button type="button" class="gfb-btn" id="gfbUploadBtn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5L5 20"/></svg>
                <span>Attach image</span>
              </button>
              <button type="button" class="gfb-btn gfb-hidden" id="gfbCaptureBtn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>
                <span id="gfbCaptureLabel">Capture diagram</span>
              </button>
              <input type="file" id="gfbFileInput" accept="image/*" style="display:none" />
            </div>

            <div class="gfb-editor gfb-hidden" id="gfbEditor">
              <div class="gfb-editor-bar">
                <span class="gfb-pen-pill"><span class="gfb-pen-dot"></span>Red marker — draw on image</span>
                <div class="gfb-editor-tools">
                  <button type="button" class="gfb-btn" id="gfbUndoBtn" disabled>Undo</button>
                  <button type="button" class="gfb-btn" id="gfbClearMarksBtn" disabled>Clear marks</button>
                  <button type="button" class="gfb-btn" id="gfbRemoveImgBtn">Remove</button>
                </div>
              </div>
              <div class="gfb-canvas-wrap">
                <canvas id="gfbCanvas" class="gfb-canvas"></canvas>
              </div>
            </div>
          </div>

          <div>
            <label class="gfb-label" for="gfbContact">Contact <span class="gfb-opt">(optional)</span></label>
            <input id="gfbContact" type="text" class="gfb-input" maxlength="120" autocomplete="email" placeholder="Email or handle if you'd like a reply" />
          </div>

          <div class="gfb-hp" aria-hidden="true">
            <label for="gfbWebsite">Website</label>
            <input id="gfbWebsite" type="text" tabindex="-1" autocomplete="off" />
          </div>

          <p class="gfb-note">
            Only your message, optional marked image, optional contact, and page context are sent — nothing is sent automatically.
          </p>

          <div class="gfb-error gfb-hidden" id="gfbError" role="alert"></div>

          <div class="gfb-actions">
            <button type="button" class="gfb-btn" id="gfbCancel">Cancel</button>
            <button type="submit" class="gfb-submit" id="gfbSubmit" disabled>Send report</button>
          </div>
        </form>

        <div class="gfb-success gfb-hidden" id="gfbSuccess">
          <div class="gfb-success-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <h3>Report received</h3>
          <p id="gfbSuccessText">Thanks for helping keep GeoTopia accurate.</p>
          <button type="button" class="gfb-submit" id="gfbDone">Done</button>
        </div>
      </div>
    `;

    document.body.appendChild(root);

    els = {
      title: root.querySelector('#gfbTitle'),
      close: root.querySelector('#gfbClose'),
      form: root.querySelector('#gfbForm'),
      context: root.querySelector('#gfbContext'),
      chips: root.querySelector('#gfbChips'),
      msg: root.querySelector('#gfbMsg'),
      counter: root.querySelector('#gfbCounter'),
      contact: root.querySelector('#gfbContact'),
      website: root.querySelector('#gfbWebsite'),
      error: root.querySelector('#gfbError'),
      cancel: root.querySelector('#gfbCancel'),
      submit: root.querySelector('#gfbSubmit'),
      success: root.querySelector('#gfbSuccess'),
      successText: root.querySelector('#gfbSuccessText'),
      done: root.querySelector('#gfbDone'),
      uploadBtn: root.querySelector('#gfbUploadBtn'),
      captureBtn: root.querySelector('#gfbCaptureBtn'),
      captureLabel: root.querySelector('#gfbCaptureLabel'),
      fileInput: root.querySelector('#gfbFileInput'),
      editor: root.querySelector('#gfbEditor'),
      canvas: root.querySelector('#gfbCanvas'),
      undoBtn: root.querySelector('#gfbUndoBtn'),
      clearMarksBtn: root.querySelector('#gfbClearMarksBtn'),
      removeImgBtn: root.querySelector('#gfbRemoveImgBtn'),
    };

    bindEvents();
  }

  function showError(msg) {
    if (!els) return;
    if (!msg) {
      els.error.textContent = '';
      els.error.classList.add('gfb-hidden');
    } else {
      els.error.textContent = msg;
      els.error.classList.remove('gfb-hidden');
    }
  }

  function updateSubmitState() {
    if (!els) return;
    els.counter.textContent = `${els.msg.value.length} / 1000`;
    els.submit.disabled = els.msg.value.trim().length < 3;
  }

  function updateMarkButtons() {
    if (!els) return;
    const hasMarks = strokes.length > 0;
    els.undoBtn.disabled = !hasMarks;
    els.clearMarksBtn.disabled = !hasMarks;
  }

  function clearImage() {
    baseImg = null;
    strokes = [];
    currentStroke = null;
    drawing = false;
    if (els) {
      els.fileInput.value = '';
      els.editor.classList.add('gfb-hidden');
      updateMarkButtons();
    }
  }

  function redrawCanvas() {
    if (!els || !baseImg) return;
    const canvas = els.canvas;
    const ctx = canvas.getContext('2d');
    const isPaper = document.documentElement.getAttribute('data-theme') === 'paper';

    ctx.fillStyle = isPaper ? '#FFFFFF' : '#071A2B';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(baseImg, 0, 0, canvas.width, canvas.height);

    const penWidth = Math.max(4, Math.round(Math.max(canvas.width, canvas.height) * 0.0065));
    const drawList = currentStroke ? strokes.concat([currentStroke]) : strokes;

    for (let i = 0; i < drawList.length; i++) {
      const pts = drawList[i];
      if (!pts.length) continue;

      const trace = () => {
        ctx.beginPath();
        if (pts.length === 1) {
          ctx.arc(pts[0].x, pts[0].y, penWidth * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let j = 1; j < pts.length; j++) {
            ctx.lineTo(pts[j].x, pts[j].y);
          }
          ctx.stroke();
        }
      };

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // White contrast halo so red marker reads clearly on both Night & Paper screenshots
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = penWidth + 3;
      trace();

      // Bold red marker stroke
      ctx.strokeStyle = '#EF4444';
      ctx.fillStyle = '#EF4444';
      ctx.lineWidth = penWidth;
      trace();
    }
  }

  function loadImageFromSrc(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      if (!src.startsWith('data:') && !src.startsWith('blob:')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) return reject(new Error('Could not read image dimensions.'));

        const scale = Math.min(1, MAX_CANVAS_DIM / Math.max(w, h));
        els.canvas.width = Math.max(1, Math.round(w * scale));
        els.canvas.height = Math.max(1, Math.round(h * scale));

        baseImg = img;
        strokes = [];
        currentStroke = null;
        els.editor.classList.remove('gfb-hidden');
        redrawCanvas();
        updateMarkButtons();
        showError('');
        resolve();
      };
      img.onerror = () => reject(new Error('Could not load that image.'));
      img.src = src;
    });
  }

  function loadImageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showError('Please choose an image file (PNG, JPG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      loadImageFromSrc(String(reader.result)).catch((err) => showError(err.message));
    };
    reader.readAsDataURL(file);
  }

  function exportAnnotatedDataUrl() {
    if (!baseImg || !els) return '';
    redrawCanvas();
    let out = els.canvas.toDataURL('image/jpeg', 0.82);
    if (out.length > 700000) {
      out = els.canvas.toDataURL('image/jpeg', 0.65);
    }
    return out;
  }

  function getCanvasPoint(e) {
    const rect = els.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * els.canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * els.canvas.height,
    };
  }

  function renderChips(types) {
    const list = (types && types.length) ? types : DEFAULT_TYPES;
    selectedType = list[0];
    els.chips.innerHTML = list.map((t, idx) => (
      `<button type="button" class="gfb-chip${idx === 0 ? ' active' : ''}" data-type="${esc(t)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${esc(t)}</button>`
    )).join('');
  }

  function setChipType(type) {
    selectedType = type;
    els.chips.querySelectorAll('.gfb-chip').forEach((chip) => {
      const active = chip.dataset.type === type;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function isOpen() {
    return Boolean(root && !root.classList.contains('gfb-hidden'));
  }

  function close() {
    if (!root) return;
    root.classList.add('gfb-hidden');
    const trig = activeOpts && activeOpts.triggerEl;
    activeOpts = null;
    if (trig && document.contains(trig)) trig.focus();
  }

  function open(opts) {
    ensureModal();
    activeOpts = opts || {};

    els.title.textContent = activeOpts.title || 'Spotted a mistake?';

    if (activeOpts.contextLabel) {
      els.context.innerHTML = `<strong>${esc(activeOpts.contextLabel)}</strong>`;
      els.context.classList.remove('gfb-hidden');
    } else {
      els.context.textContent = '';
      els.context.classList.add('gfb-hidden');
    }

    renderChips(activeOpts.reportTypes);

    if (typeof activeOpts.captureFn === 'function') {
      els.captureLabel.textContent = activeOpts.captureLabel || 'Capture diagram';
      els.captureBtn.classList.remove('gfb-hidden');
    } else {
      els.captureBtn.classList.add('gfb-hidden');
    }

    els.msg.value = '';
    els.website.value = '';
    clearImage();
    showError('');
    els.form.classList.remove('gfb-hidden');
    els.success.classList.add('gfb-hidden');
    els.submit.textContent = 'Send report';
    updateSubmitState();

    root.classList.remove('gfb-hidden');
    requestAnimationFrame(() => els.msg.focus());
  }

  function bindEvents() {
    els.close.addEventListener('click', close);
    els.cancel.addEventListener('click', close);
    els.done.addEventListener('click', close);
    root.addEventListener('click', (e) => {
      if (e.target === root) close();
    });

    els.chips.addEventListener('click', (e) => {
      const chip = e.target.closest('.gfb-chip');
      if (chip && chip.dataset.type) setChipType(chip.dataset.type);
    });

    els.msg.addEventListener('input', () => {
      showError('');
      updateSubmitState();
    });

    els.uploadBtn.addEventListener('click', () => els.fileInput.click());
    els.fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadImageFile(file);
    });

    els.captureBtn.addEventListener('click', async () => {
      if (!activeOpts || typeof activeOpts.captureFn !== 'function') return;
      showError('');
      els.captureBtn.disabled = true;
      try {
        const src = await activeOpts.captureFn();
        if (!src) throw new Error('No diagram available to capture right now.');
        await loadImageFromSrc(src);
      } catch (err) {
        showError(err && err.message ? err.message : 'Could not capture diagram.');
      } finally {
        els.captureBtn.disabled = false;
      }
    });

    // Red-marker pointer drawing (touch + mouse + stylus)
    els.canvas.addEventListener('pointerdown', (e) => {
      if (!baseImg) return;
      e.preventDefault();
      els.canvas.setPointerCapture(e.pointerId);
      drawing = true;
      currentStroke = [getCanvasPoint(e)];
      redrawCanvas();
    });

    els.canvas.addEventListener('pointermove', (e) => {
      if (!drawing || !currentStroke) return;
      e.preventDefault();
      currentStroke.push(getCanvasPoint(e));
      redrawCanvas();
    });

    const finishStroke = () => {
      if (!drawing) return;
      drawing = false;
      if (currentStroke && currentStroke.length) {
        strokes.push(currentStroke);
      }
      currentStroke = null;
      redrawCanvas();
      updateMarkButtons();
    };
    els.canvas.addEventListener('pointerup', finishStroke);
    els.canvas.addEventListener('pointercancel', finishStroke);

    els.undoBtn.addEventListener('click', () => {
      strokes.pop();
      redrawCanvas();
      updateMarkButtons();
    });

    els.clearMarksBtn.addEventListener('click', () => {
      strokes = [];
      redrawCanvas();
      updateMarkButtons();
    });

    els.removeImgBtn.addEventListener('click', clearImage);

    // Ctrl+V screenshot paste anywhere while modal is open
    document.addEventListener('paste', (e) => {
      if (!isOpen() || !e.clipboardData) return;
      const items = e.clipboardData.items || [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.startsWith('image/')) {
          const blob = items[i].getAsFile();
          if (blob) {
            e.preventDefault();
            loadImageFile(blob);
            return;
          }
        }
      }
    });

    // Escape to close (capture phase so page shortcuts don't fire behind modal)
    document.addEventListener('keydown', (e) => {
      if (!isOpen()) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    }, true);

    // Submit report
    els.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!activeOpts) return;

      const message = els.msg.value.trim();
      if (message.length < 3) return;

      const waitMs = COOLDOWN_MS - (Date.now() - lastSentAt);
      if (waitMs > 0) {
        showError(`Please wait ${Math.ceil(waitMs / 1000)}s before sending another report.`);
        return;
      }

      let screenshot = '';
      try {
        screenshot = exportAnnotatedDataUrl();
      } catch (_) {
        showError('Could not process that image. Remove it or attach a screenshot file instead.');
        return;
      }

      const payload = {
        reportType: selectedType,
        qid: activeOpts.qid || 'GENERAL',
        exam: activeOpts.exam || '',
        year: activeOpts.year ? String(activeOpts.year) : '',
        qno: activeOpts.qno ? String(activeOpts.qno) : '',
        subject: activeOpts.subject || '',
        picked: activeOpts.picked || '',
        message,
        contact: els.contact.value.trim(),
        website: els.website.value.trim(),
        source: activeOpts.source || 'GeoTopia',
        pageUrl: window.location.href,
        screenshot,
      };

      els.submit.disabled = true;
      els.submit.textContent = screenshot ? 'Uploading…' : 'Sending…';
      showError('');

      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
          redirect: 'follow',
        });

        let data = { ok: res.ok };
        try { data = await res.json(); } catch (_) {}

        if (!res.ok || data.ok === false) {
          throw new Error(data.error || 'Could not send report. Please try again.');
        }

        lastSentAt = Date.now();
        els.successText.textContent = activeOpts.successMessage || 'Thanks for helping keep GeoTopia accurate. Your report has been logged.';
        els.form.classList.add('gfb-hidden');
        els.success.classList.remove('gfb-hidden');
        els.done.focus();
      } catch (err) {
        showError(err && err.message ? err.message : 'Network error. Please try again.');
        els.submit.textContent = 'Send report';
        updateSubmitState();
      }
    });
  }

  window.GeoFeedback = { open, close, isOpen };
})();
