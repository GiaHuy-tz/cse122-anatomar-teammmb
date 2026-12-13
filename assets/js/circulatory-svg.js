/* Interactive Circulatory System SVG Renderer (8 core organs) */
(function (global) {
  'use strict';

  function renderCirculatorySvg(container, organs, activeOrganId, onSelect) {
    if (!container) return;

    var byId = {};
    organs.forEach(function (o) { byId[o.id] = o; });

    function labelFor(id, fallback) {
      var o = byId[id];
      return o ? (o.order + '. ' + o.name + ' (' + o.latinName + ')') : fallback;
    }

    container.innerHTML = [
      '<svg class="circulatory-svg' + (activeOrganId ? ' has-selection' : '') + '" viewBox="0 0 360 440" role="img" aria-label="Sơ đồ giải phẫu hệ tuần hoàn gồm 8 cơ quan chính">',
      '  <defs>',
      '    <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="0%">',
      '      <stop offset="0%" stop-color="#2563eb"/>',
      '      <stop offset="50%" stop-color="#7c3aed"/>',
      '      <stop offset="100%" stop-color="#dc2626"/>',
      '    </linearGradient>',
      '    <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">',
      '      <stop offset="0%" stop-color="#ef4444"/>',
      '      <stop offset="100%" stop-color="#b91c1c"/>',
      '    </linearGradient>',
      '  </defs>',

      '  <!-- Bóng cơ thể & phổi nền định hướng giải phẫu -->',
      '  <g aria-hidden="true" opacity="0.9">',
      '    <path d="M180 18c26 0 42 18 42 42 0 14-7 26-16 34 26 8 56 26 68 58l18 70c4 14-14 22-22 10l-16-46v182c0 22-14 48-34 48h-80c-20 0-34-26-34-48V186l-16 46c-8 12-26 4-22-10l18-70c12-32 42-50 68-58-9-8-16-20-16-34 0-24 16-42 42-42z" fill="#e5f1ee" stroke="#c3dad4" stroke-width="2"/>',
      '    <!-- Bóng 2 phổi mờ -->',
      '    <path d="M148 136c-28 6-46 36-46 72 0 24 12 38 28 38 14 0 22-12 24-30V146c0-6-2-10-6-10z" fill="#d7ebe6" stroke="#b9d6cf" stroke-width="1.5"/>',
      '    <path d="M212 136c28 6 46 36 46 72 0 24-12 38-28 38-14 0-22-12-24-30V146c0-6 2-10 6-10z" fill="#d7ebe6" stroke="#b9d6cf" stroke-width="1.5"/>',
      '    <text x="116" y="132" font-size="10" fill="#5b7873" font-weight="600">Phổi phải</text>',
      '    <text x="210" y="132" font-size="10" fill="#5b7873" font-weight="600">Phổi trái</text>',
      '  </g>',

      '  <!-- 3. Tĩnh mạch chủ trên & dưới -->',
      '  <g id="org-vena-cava" class="svg-organ" data-organ-id="vena-cava" tabindex="0" role="button" aria-label="' + labelFor('vena-cava', 'Tĩnh mạch chủ') + '">',
      '    <path d="M146 76v92M146 232v108M124 98l22 18" fill="none" stroke="#2563eb" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>',
      '    <path d="M146 76v92M146 232v108" fill="none" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 8"/>',
      '    <circle class="organ-ring organ-pulse" cx="146" cy="126" r="14" fill="none" stroke="#0e7c6b" stroke-width="2.5"/>',
      '    <circle cx="146" cy="126" r="9" fill="#1d4ed8" stroke="#fff" stroke-width="2"/>',
      '    <text x="146" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">3</text>',
      '  </g>',

      '  <!-- 2. Động mạch chủ -->',
      '  <g id="org-aorta" class="svg-organ" data-organ-id="aorta" tabindex="0" role="button" aria-label="' + labelFor('aorta', 'Động mạch chủ') + '">',
      '    <path d="M174 166c0-42 4-68 24-68 18 0 26 20 26 52v190" fill="none" stroke="#dc2626" stroke-width="13" stroke-linecap="round"/>',
      '    <path d="M188 100V74M202 98V72M216 105V80" fill="none" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round"/>',
      '    <path d="M174 166c0-42 4-68 24-68 18 0 26 20 26 52v190" fill="none" stroke="#fca5a5" stroke-width="2.5" stroke-dasharray="6 8"/>',
      '    <circle class="organ-ring organ-pulse" cx="198" cy="100" r="15" fill="none" stroke="#0e7c6b" stroke-width="2.5"/>',
      '    <circle cx="198" cy="100" r="9" fill="#b91c1c" stroke="#fff" stroke-width="2"/>',
      '    <text x="198" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">2</text>',
      '  </g>',

      '  <!-- 4. Động mạch phổi -->',
      '  <g id="org-pulmonary-artery" class="svg-organ" data-organ-id="pulmonary-artery" tabindex="0" role="button" aria-label="' + labelFor('pulmonary-artery', 'Động mạch phổi') + '">',
      '    <path d="M176 178v-32c0-8 14-14 48-10M176 146c-12-8-34-10-54-6" fill="none" stroke="#3b82f6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
      '    <circle class="organ-ring organ-pulse" cx="222" cy="140" r="14" fill="none" stroke="#0e7c6b" stroke-width="2.5"/>',
      '    <circle cx="222" cy="140" r="9" fill="#2563eb" stroke="#fff" stroke-width="2"/>',
      '    <text x="222" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">4</text>',
      '  </g>',

      '  <!-- 5. Tĩnh mạch phổi -->',
      '  <g id="org-pulmonary-vein" class="svg-organ" data-organ-id="pulmonary-vein" tabindex="0" role="button" aria-label="' + labelFor('pulmonary-vein', 'Tĩnh mạch phổi') + '">',
      '    <path d="M250 184c-18 0-32 4-46 10M250 202c-18-2-32 0-46 4M114 190c14 2 24 4 36 8" fill="none" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>',
      '    <circle class="organ-ring organ-pulse" cx="246" cy="193" r="14" fill="none" stroke="#0e7c6b" stroke-width="2.5"/>',
      '    <circle cx="246" cy="193" r="9" fill="#dc2626" stroke="#fff" stroke-width="2"/>',
      '    <text x="246" y="197" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">5</text>',
      '  </g>',

      '  <!-- 1. Tim -->',
      '  <g id="org-heart" class="svg-organ" data-organ-id="heart" tabindex="0" role="button" aria-label="' + labelFor('heart', 'Tim') + '">',
      '    <path d="M180 170c-14-18-42-12-44 12-2 28 24 52 46 66 22-14 48-36 44-64-3-24-30-30-46-14z" fill="url(#heartGrad)" stroke="#7f1d1d" stroke-width="2.2"/>',
      '    <!-- Vách ngăn buồng tim mờ -->',
      '    <path d="M180 176v64M144 198h76" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" stroke-dasharray="3 3"/>',
      '    <circle class="organ-ring organ-pulse" cx="164" cy="184" r="14" fill="none" stroke="#ffffff" stroke-width="2.5"/>',
      '    <circle cx="164" cy="184" r="9" fill="#0e7c6b" stroke="#fff" stroke-width="2"/>',
      '    <text x="164" y="188" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">1</text>',
      '  </g>',

      '  <!-- 6. Hệ thống van tim -->',
      '  <g id="org-valves" class="svg-organ" data-organ-id="heart-valves" tabindex="0" role="button" aria-label="' + labelFor('heart-valves', 'Hệ thống van tim') + '">',
      '    <ellipse cx="168" cy="204" rx="8" ry="4.5" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>',
      '    <ellipse cx="194" cy="204" rx="8" ry="4.5" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>',
      '    <circle cx="180" cy="190" r="4.5" fill="#fde68a" stroke="#78350f" stroke-width="1.4"/>',
      '    <circle class="organ-ring organ-pulse" cx="180" cy="204" r="15" fill="none" stroke="#fbbf24" stroke-width="2.5"/>',
      '    <circle cx="180" cy="204" r="9" fill="#d97706" stroke="#fff" stroke-width="2"/>',
      '    <text x="180" y="208" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">6</text>',
      '  </g>',

      '  <!-- 7. Hệ mạch vành -->',
      '  <g id="org-coronary" class="svg-organ" data-organ-id="coronary-vessels" tabindex="0" role="button" aria-label="' + labelFor('coronary-vessels', 'Hệ mạch vành') + '">',
      '    <path d="M188 184c12 10 16 24 10 40M195 202c-8 10-14 22-12 36M196 212c10 4 16 10 18 18" fill="none" stroke="#ffedd5" stroke-width="3.6" stroke-linecap="round"/>',
      '    <path d="M188 184c12 10 16 24 10 40M195 202c-8 10-14 22-12 36M196 212c10 4 16 10 18 18" fill="none" stroke="#ff7a59" stroke-width="2" stroke-linecap="round"/>',
      '    <circle class="organ-ring organ-pulse" cx="204" cy="226" r="13" fill="none" stroke="#ff7a59" stroke-width="2.5"/>',
      '    <circle cx="204" cy="226" r="9" fill="#ea580c" stroke="#fff" stroke-width="2"/>',
      '    <text x="204" y="230" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">7</text>',
      '  </g>',

      '  <!-- 8. Hệ mao mạch ngoại vi -->',
      '  <g id="org-capillaries" class="svg-organ" data-organ-id="capillaries" tabindex="0" role="button" aria-label="' + labelFor('capillaries', 'Hệ mao mạch ngoại vi') + '">',
      '    <rect x="116" y="336" width="138" height="58" rx="16" fill="rgba(255,255,255,0.75)" stroke="url(#capGrad)" stroke-width="2.5"/>',
      '    <path d="M146 340c0 16 12 22 38 22s40-6 40-22M146 352c14 10 64 10 78 0M146 368c16-10 62-10 78 0M146 382c18 6 60 6 78 0M166 344v44M186 342v46M206 344v44" fill="none" stroke="url(#capGrad)" stroke-width="2.6" stroke-linecap="round"/>',
      '    <circle class="organ-ring organ-pulse" cx="185" cy="365" r="15" fill="none" stroke="#0e7c6b" stroke-width="2.5"/>',
      '    <circle cx="185" cy="365" r="9.5" fill="#7c3aed" stroke="#fff" stroke-width="2"/>',
      '    <text x="185" y="369" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">8</text>',
      '    <text x="185" y="410" text-anchor="middle" font-size="10.5" fill="#3b5752" font-weight="600">Mạng mao mạch trao đổi khí tại mô</text>',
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

  global.AnatomarCirculatorySVG = {
    render: renderCirculatorySvg
  };
})(window);
