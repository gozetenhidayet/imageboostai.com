/* ImageBoostAI – homepage behaviour layer. Runs after the editor scripts; never replaces them. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  /* ── Hero upload zone feeds the existing editor file input ── */
  function loadFiles(files) {
    var input = $('file');
    if (!input || !files || !files.length) return;
    try {
      var dt = new DataTransfer();
      dt.items.add(files[0]);
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    } catch (e) { input.click(); return; }
    var ws = $('workspace');
    if (ws) setTimeout(function () { ws.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  }
  var drop = $('heroDrop');
  if (drop) {
    drop.addEventListener('click', function () { var i = $('file'); if (i) i.click(); });
    drop.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); var i = $('file'); if (i) i.click(); }
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('dragover'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('dragover'); });
    });
    drop.addEventListener('drop', function (e) { loadFiles(e.dataTransfer && e.dataTransfer.files); });
  }
  var fileInput = $('file');
  if (fileInput) {
    fileInput.addEventListener('change', function () {
      if (fileInput.files && fileInput.files.length && drop && drop.matches(':hover,:focus')) {
        var ws = $('workspace');
        if (ws) setTimeout(function () { ws.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
      }
    });
  }

  /* ── Clearer guidance when Apply has nothing to work on yet ── */
  var HINTS = {
    'Object Remover': 'Paint over the object on the preview with the brush or lasso, then press Apply.',
    'Magic Eraser': 'Paint over the spot or object on the preview with the brush or lasso, then press Apply.',
    'AI Inpainting': 'Paint over the area to fill on the preview, then press Apply.',
    'Watermark Remover': 'Paint over the mark on the preview, then press Apply.',
    'Object Replace': 'Paint the area you want to recolor on the preview, choose a color, then press Apply.',
    'Face Retouch': 'Paint over the skin you want to soften on the preview, then press Apply.',
    'Teeth Whitening': 'Paint over the teeth on the preview, then press Apply.',
    'Eye Enhancer': 'Paint over the eyes on the preview, then press Apply.',
    'Photo Collage Maker': 'Add at least one more image with the collage controls, then press Apply.',
    'Background Changer': 'Pick a background color, gradient or image in the controls, then press Apply.',
    'AI Background Generator': 'Pick a background preset in the controls, then press Apply.',
    'Crop Image': 'Choose a ratio or drag a crop rectangle on the preview, then press Crop Selected Area.',
    'Convert Image': 'Click PNG, JPG or WebP in the controls to convert your photo. The download button then shows the result.'
  };
  var GENERIC = /Choose the crop, format or background option|^\s*$/;
  function currentTool() {
    var t = document.querySelector('#selectedTitle');
    return t ? t.textContent.replace(/^\s*[^A-Za-z]+\s*/, '').trim() : '';
  }
  function showHint(name) {
    var st = $('iba-work-status');
    if (!st || !HINTS[name]) return;
    st.textContent = HINTS[name];
    if (typeof window.toast === 'function') { try { window.toast(HINTS[name]); } catch (e) {} }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b || !/Apply/.test(b.textContent)) return;
    var name = (b.textContent.match(/Apply:?\s*(.*)$/) || [])[1];
    name = (name || '').replace(/^[^A-Za-z]+/, '').trim();
    if (!HINTS[name]) name = currentTool().replace(/^[^A-Za-z]+/, '').trim();
    setTimeout(function () {
      var st = $('iba-work-status');
      if (!st) return;
      var txt = st.textContent || '';
      var done = /completed|failed|error|downloaded|Done|ready/i.test(txt);
      if (!done && HINTS[name]) showHint(name);
      else if (GENERIC.test(txt) && HINTS[name]) showHint(name);
    }, 700);
  }, true);
})();
