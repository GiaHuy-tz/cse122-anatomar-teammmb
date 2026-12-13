/* Module: Interactive Skeletal System SVG Renderer (6 regions, MSD Manuals 3D-inspired) */
(function (global) {
  'use strict';

  function renderSkeletalSvg(container, organs, activeOrganId, onSelect, viewOptions) {
    if (!container) return;
    var opts = viewOptions || {};
    var viewMode = opts.viewMode || 'normal'; // normal | fade | isolate
    var showLabels = opts.showLabels !== false;

    var byId = {};
    organs.forEach(function (o) { byId[o.id] = o; });

    function labelFor(id, fallback) {
      var o = byId[id];
      return o ? (o.order + '. ' + o.name + ' (' + o.latinName + ')') : fallback;
    }

    var svgClasses = ['circulatory-svg', 'skeletal-svg'];
    if (activeOrganId) svgClasses.push('has-selection');
    if (viewMode === 'fade') svgClasses.push('mode-fade');
    if (viewMode === 'isolate') svgClasses.push('mode-isolate');
    if (!showLabels) svgClasses.push('hide-pins');

    container.innerHTML = [
      '<svg class="' + svgClasses.join(' ') + '" viewBox="0 0 360 440" role="img" aria-label="Mô hình giải phẫu hệ thống xương gồm 6 vùng chính">',
      '  <defs>',
      '    <linearGradient id="boneGrad" x1="0%" y1="0%" x2="100%" y2="100%">',
      '      <stop offset="0%" stop-color="#f8fafc"/>',
      '      <stop offset="100%" stop-color="#cbd5e1"/>',
      '    </linearGradient>',
      '  </defs>',

      '  <!-- Bóng cơ thể mờ kiểu phòng giải phẫu số -->',
      '  <g aria-hidden="true" opacity="0.22">',
      '    <path d="M180 14c24 0 38 16 38 38 0 13-6 24-14 31 24 7 50 24 62 54l20 82c4 13-12 20-20 9l-18-52v220c0 16-12 30-26 30h-84c-14 0-26-14-26-30V176l-18 52c-8 11-24 4-20-9l20-82c12-30 38-47 62-54-8-7-14-18-14-31 0-22 14-38 38-38z" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>',
      '  </g>',

      '  <!-- 2. Cột sống (Columna vertebralis) -->',
      '  <g id="skel-spine" class="svg-organ" data-organ-id="spine" tabindex="0" role="button" aria-label="' + labelFor('spine', 'Cột sống') + '">',
      '    <rect x="173" y="84" width="14" height="148" rx="6" fill="url(#boneGrad)" stroke="#64748b" stroke-width="1.6"/>',
      '    <path d="M174 96h12M174 108h12M174 120h12M174 132h12M174 144h12M174 156h12M174 168h12M174 180h12M174 192h12M174 204h12M174 216h12" stroke="#94a3b8" stroke-width="1.5"/>',
      '    <g class="organ-pin">',
      '      <circle class="organ-ring organ-pulse" cx="180" cy="196" r="14" fill="none" stroke="#38bdf8" stroke-width="2.5"/>',
      '      <circle cx="180" cy="196" r="9" fill="#0284c7" stroke="#fff" stroke-width="2"/>',
      '      <text x="180" y="200" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">2</text>',
      '    </g>',
      '  </g>',

      '  <!-- 3. Lồng ngực & Xương ức (Cavea thoracis) -->',
      '  <g id="skel-thorax" class="svg-organ" data-organ-id="thoracic-cage" tabindex="0" role="button" aria-label="' + labelFor('thoracic-cage', 'Lồng ngực và xương ức') + '">',
      '    <rect x="175" y="108" width="10" height="58" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>',
      '    <path d="M175 114c-26 0-42 8-44 20M185 114c26 0 42 8 44 20M175 126c-30 0-46 10-46 24M185 126c30 0 46 10 46 24M175 138c-30 2-46 12-44 26M185 138c30 2 46 12 44 26M175 150c-26 4-40 14-38 24M185 150c26 4 40 14 38 24M175 162c-20 4-32 10-32 18M185 162c20 4 32 10 32 18" fill="none" stroke="url(#boneGrad)" stroke-width="5.2" stroke-linecap="round"/>',
      '    <g class="organ-pin">',
      '      <circle class="organ-ring organ-pulse" cx="206" cy="140" r="14" fill="none" stroke="#38bdf8" stroke-width="2.5"/>',
      '      <circle cx="206" cy="140" r="9" fill="#0e7c6b" stroke="#fff" stroke-width="2"/>',
      '      <text x="206" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">3</text>',
      '    </g>',
      '  </g>',

      '  <!-- 1. Xương sọ (Cranium) -->',
      '  <g id="skel-cranium" class="svg-organ" data-organ-id="cranium" tabindex="0" role="button" aria-label="' + labelFor('cranium', 'Xương sọ') + '">',
      '    <path d="M180 22c-22 0-34 15-34 34 0 11 5 20 11 26v8c0 5 6 9 13 9h20c7 0 13-4 13-9v-8c6-6 11-15 11-26 0-19-12-34-34-34z" fill="url(#boneGrad)" stroke="#475569" stroke-width="2"/>',
      '    <circle cx="168" cy="54" r="6.5" fill="#0f172a"/>',
      '    <circle cx="192" cy="54" r="6.5" fill="#0f172a"/>',
      '    <path d="M177 66l3-6 3 6z" fill="#0f172a"/>',
      '    <path d="M168 78h24" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>',
      '    <g class="organ-pin">',
      '      <circle class="organ-ring organ-pulse" cx="180" cy="38" r="14" fill="none" stroke="#38bdf8" stroke-width="2.5"/>',
      '      <circle cx="180" cy="38" r="9" fill="#0284c7" stroke="#fff" stroke-width="2"/>',
      '      <text x="180" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">1</text>',
      '    </g>',
      '  </g>',

      '  <!-- 4. Đai vai & Chi trên (Membrum superius) -->',
      '  <g id="skel-upper-limb" class="svg-organ" data-organ-id="upper-limb" tabindex="0" role="button" aria-label="' + labelFor('upper-limb', 'Đai vai và chi trên') + '">',
      '    <!-- Xương đòn -->',
      '    <path d="M174 106c-18-6-36-6-52 2M186 106c18-6 36-6 52 2" fill="none" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>',
      '    <!-- Cánh tay + cẳng tay trái & phải -->',
      '    <path d="M122 110l-14 66-14 60M238 110l14 66 14 60" fill="none" stroke="url(#boneGrad)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
      '    <circle cx="122" cy="110" r="7" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>',
      '    <circle cx="238" cy="110" r="7" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>',
      '    <g class="organ-pin">',
      '      <circle class="organ-ring organ-pulse" cx="108" cy="176" r="14" fill="none" stroke="#ff7a59" stroke-width="2.5"/>',
      '      <circle cx="108" cy="176" r="9" fill="#ea580c" stroke="#fff" stroke-width="2"/>',
      '      <text x="108" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">4</text>',
      '    </g>',
      '  </g>',

      '  <!-- 5. Khung chậu (Pelvis) -->',
      '  <g id="skel-pelvis" class="svg-organ" data-organ-id="pelvis" tabindex="0" role="button" aria-label="' + labelFor('pelvis', 'Khung chậu') + '">',
      '    <path d="M140 218c-12 0-18 14-14 28 4 14 16 24 28 24 10 0 18-6 26-12 8 6 16 12 26 12 12 0 24-10 28-24 4-14-2-28-14-28-12 0-22 10-40 10s-28-10-40-10z" fill="url(#boneGrad)" stroke="#475569" stroke-width="2"/>',
      '    <ellipse cx="158" cy="248" rx="9" ry="7" fill="#0f2529"/>',
      '    <ellipse cx="202" cy="248" rx="9" ry="7" fill="#0f2529"/>',
      '    <g class="organ-pin">',
      '      <circle class="organ-ring organ-pulse" cx="180" cy="242" r="14" fill="none" stroke="#fbbf24" stroke-width="2.5"/>',
      '      <circle cx="180" cy="242" r="9" fill="#d97706" stroke="#fff" stroke-width="2"/>',
      '      <text x="180" y="246" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">5</text>',
      '    </g>',
      '  </g>',

      '  <!-- 6. Xương đùi & Chi dưới (Femur & Membrum inferius) -->',
      '  <g id="skel-lower-limb" class="svg-organ" data-organ-id="lower-limb" tabindex="0" role="button" aria-label="' + labelFor('lower-limb', 'Xương đùi và chi dưới') + '">',
      '    <!-- Xương đùi + chày/mác trái & phải -->',
      '    <path d="M148 264l6 74 2 76M212 264l-6 74-2 76" fill="none" stroke="url(#boneGrad)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>',
      '    <circle cx="154" cy="338" r="7.5" fill="#f8fafc" stroke="#64748b" stroke-width="1.6"/>',
      '    <circle cx="206" cy="338" r="7.5" fill="#f8fafc" stroke="#64748b" stroke-width="1.6"/>',
      '    <path d="M142 418h20M198 418h20" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>',
      '    <g class="organ-pin">',
      '      <circle class="organ-ring organ-pulse" cx="208" cy="316" r="14" fill="none" stroke="#38bdf8" stroke-width="2.5"/>',
      '      <circle cx="208" cy="316" r="9" fill="#2563eb" stroke="#fff" stroke-width="2"/>',
      '      <text x="208" y="320" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">6</text>',
      '    </g>',
      '  </g>',
      '</svg>'
    ].join('\n');

    var svg = container.querySelector('svg');
    var nodes = svg.querySelectorAll('.svg-organ');

    nodes.forEach(function (node) {
      var id = node.getAttribute('data-organ-id');
      if (id === activeOrganId) {
        node.classList.add('is-active');
        node.setAttribute('aria-pressed', 'true');
      } else {
        node.setAttribute('aria-pressed', 'false');
      }

      node.addEventListener('click', function () {
        if (typeof onSelect === 'function') onSelect(id);
      });

      node.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (typeof onSelect === 'function') onSelect(id);
        }
      });
    });
  }

  global.AnatomarSkeletalSVG = {
    render: renderSkeletalSvg
  };
})(window);
