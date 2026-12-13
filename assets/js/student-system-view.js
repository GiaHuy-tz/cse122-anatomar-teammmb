/* Controller: Trang Học theo hệ cơ quan (Hệ tuần hoàn - 8 cơ quan) */
(function () {
  'use strict';

  var state = {
    mode: 'real', // real | loading | empty | error
    dataSource: 'Đang kết nối...',
    systems: [],
    organs: [],
    quizzes: [],
    notes: [],
    activeSystemId: 'circulatory',
    activeOrganId: 'heart',
    searchQuery: '',
    masteryFilter: 'all', // all | mastered | unmastered
    zoom: 1,
    quizIndex: 0,
    quizFilterByOrgan: false,
    quizAnswers: {}, // { quizId: selectedOptionIndex }
    errorMessage: ''
  };

  var els = {};

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function announce(msg) {
    if (els.liveRegion) {
      els.liveRegion.textContent = '';
      setTimeout(function () {
        els.liveRegion.textContent = msg;
      }, 30);
    }
  }

  function getSystemOrgans() {
    return state.organs
      .filter(function (o) { return o.systemId === state.activeSystemId; })
      .sort(function (a, b) { return a.order - b.order; });
  }

  function getFilteredOrgans() {
    var q = state.searchQuery.trim().toLowerCase();
    return getSystemOrgans().filter(function (o) {
      if (state.masteryFilter === 'mastered' && !o.mastered) return false;
      if (state.masteryFilter === 'unmastered' && o.mastered) return false;
      if (!q) return true;
      var hay = (o.name + ' ' + o.latinName + ' ' + o.group + ' ' + o.function + ' ' + o.location).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function getActiveOrgan() {
    var sysOrgans = getSystemOrgans();
    var found = sysOrgans.find(function (o) { return o.id === state.activeOrganId; });
    return found || sysOrgans[0] || null;
  }

  function getNoteForOrgan(organId) {
    return state.notes.find(function (n) { return n.organId === organId; }) || null;
  }

  function getActiveQuizzes() {
    var list = state.quizzes.filter(function (q) { return q.systemId === state.activeSystemId; });
    if (state.quizFilterByOrgan && state.activeOrganId) {
      var filtered = list.filter(function (q) { return q.organId === state.activeOrganId; });
      if (filtered.length > 0) return filtered;
    }
    return list;
  }

  function renderStateToolbar() {
    var pills = document.querySelectorAll('[data-demo-state]');
    pills.forEach(function (btn) {
      var m = btn.getAttribute('data-demo-state');
      btn.setAttribute('aria-pressed', String(m === state.mode));
    });
    if (els.sourceBadge) {
      els.sourceBadge.textContent = state.mode === 'error'
        ? 'Nguồn: Lỗi kết nối'
        : 'Nguồn: ' + state.dataSource;
    }
  }

  function renderSystemChips() {
    if (!els.systemChips) return;
    if (!state.systems.length) {
      els.systemChips.innerHTML = '';
      return;
    }
    els.systemChips.innerHTML = state.systems.map(function (sys) {
      var pressed = sys.id === state.activeSystemId;
      return '<button type="button" class="chip" data-system-id="' + escapeHtml(sys.id) + '" aria-pressed="' + pressed + '">' +
        escapeHtml(sys.name) + (sys.organCount > 0 ? ' (' + sys.organCount + ')' : '') +
        '</button>';
    }).join('');

    els.systemChips.querySelectorAll('.chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeSystemId = btn.getAttribute('data-system-id');
        state.searchQuery = '';
        state.masteryFilter = 'all';
        state.quizIndex = 0;
        var first = getSystemOrgans()[0];
        state.activeOrganId = first ? first.id : null;
        if (state.mode !== 'real') state.mode = 'real';
        renderAll();
        announce('Đã chuyển sang ' + btn.textContent);
      });
    });
  }

  function renderHeaderSummary() {
    var sys = state.systems.find(function (s) { return s.id === state.activeSystemId; });
    var sysOrgans = getSystemOrgans();
    var masteredCount = sysOrgans.filter(function (o) { return o.mastered; }).length;
    var pct = sysOrgans.length ? Math.round((masteredCount / sysOrgans.length) * 100) : 0;

    if (els.pageTitle) {
      els.pageTitle.textContent = sys ? sys.name : 'Hệ tuần hoàn';
    }
    if (els.pageSub) {
      els.pageSub.innerHTML = sys
        ? escapeHtml(sys.latinName) + ' · <strong>' + sysOrgans.length + ' cơ quan chính</strong> · Đã thuộc <strong style="color:var(--brand)">' + masteredCount + '/' + sysOrgans.length + ' (' + pct + '%)</strong>'
        : 'Đang tải thông tin hệ cơ quan...';
    }
  }

  function renderLoadingView() {
    els.mainWorkspace.innerHTML = [
      '<div class="study-grid" aria-busy="true" aria-label="Đang tải dữ liệu giải phẫu">',
      '  <div class="card card-body">',
      '    <div class="skeleton" style="height:22px;width:45%;margin-bottom:12px"></div>',
      '    <div class="skeleton" style="height:380px;width:100%;border-radius:12px"></div>',
      '  </div>',
      '  <div class="stack-col">',
      '    <div class="card card-body">',
      '      <div class="skeleton" style="height:20px;width:55%;margin-bottom:14px"></div>',
      '      <div class="skeleton" style="height:44px;width:100%;margin-bottom:8px"></div>',
      '      <div class="skeleton" style="height:44px;width:100%;margin-bottom:8px"></div>',
      '      <div class="skeleton" style="height:44px;width:100%;margin-bottom:8px"></div>',
      '      <div class="skeleton" style="height:44px;width:92%"></div>',
      '    </div>',
      '    <div class="card card-body">',
      '      <div class="skeleton" style="height:20px;width:40%;margin-bottom:12px"></div>',
      '      <div class="skeleton" style="height:90px;width:100%"></div>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');
  }

  function renderErrorView() {
    els.mainWorkspace.innerHTML = [
      '<section class="card" role="alert" aria-live="assertive">',
      '  <div class="state-box">',
      '    <div class="state-ico is-err" aria-hidden="true">',
      '      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.3 3.2 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.2a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
      '    </div>',
      '    <h3>Không thể tải học liệu từ Mock API</h3>',
      '    <p>' + escapeHtml(state.errorMessage || 'Kết nối tới db.json bị gián đoạn. Vui lòng kiểm tra máy chủ cục bộ (json-server hoặc Live Server) rồi thử lại.') + '</p>',
      '    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px">',
      '      <button type="button" class="btn btn-primary" id="btnRetryLoad">Thử tải lại dữ liệu</button>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('');

    var retryBtn = $('btnRetryLoad');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        state.mode = 'real';
        initLoad(false);
      });
    }
  }

  function renderEmptySystemView() {
    var sys = state.systems.find(function (s) { return s.id === state.activeSystemId; });
    els.mainWorkspace.innerHTML = [
      '<section class="card" aria-live="polite">',
      '  <div class="state-box">',
      '    <div class="state-ico" aria-hidden="true">',
      '      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 1 5 0"/></svg>',
      '    </div>',
      '    <h3>Chưa có học liệu cho ' + escapeHtml(sys ? sys.name : 'hệ cơ quan này') + '</h3>',
      '    <p>Trong phạm vi lát cắt dọc TASK-01, dữ liệu đầy đủ 8 cơ quan + sơ đồ SVG + trắc nghiệm nhanh đã sẵn sàng ở <strong>Hệ tuần hoàn</strong>. Các hệ khác sẽ được nhóm bổ sung ở các sprint kế tiếp.</p>',
      '    <button type="button" class="btn btn-primary" id="btnBackCirculatory">Quay lại Hệ tuần hoàn (8 cơ quan)</button>',
      '  </div>',
      '</section>'
    ].join('');

    var backBtn = $('btnBackCirculatory');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        state.mode = 'real';
        state.activeSystemId = 'circulatory';
        state.activeOrganId = 'heart';
        renderAll();
      });
    }
  }

  function bloodBadgeHtml(organ) {
    if (organ.bloodType === 'oxygenated') {
      return '<span class="badge badge-arterial">' + escapeHtml(organ.bloodLabel) + '</span>';
    }
    if (organ.bloodType === 'deoxygenated') {
      return '<span class="badge badge-venous">' + escapeHtml(organ.bloodLabel) + '</span>';
    }
    return '<span class="badge badge-info">' + escapeHtml(organ.bloodLabel) + '</span>';
  }

  function renderMainContent() {
    var sysOrgans = getSystemOrgans();
    if (state.mode === 'empty' || sysOrgans.length === 0) {
      renderEmptySystemView();
      return;
    }

    var activeOrgan = getActiveOrgan();
    var filteredOrgans = getFilteredOrgans();
    var masteredCount = sysOrgans.filter(function (o) { return o.mastered; }).length;
    var pct = Math.round((masteredCount / sysOrgans.length) * 100);
    var activeNote = activeOrgan ? getNoteForOrgan(activeOrgan.id) : null;

    els.mainWorkspace.innerHTML = [
      '<div class="study-grid">',
      '  <!-- CỘT TRÁI: SƠ ĐỒ SVG + CHI TIẾT CƠ QUAN -->',
      '  <div class="stack-col">',
      '    <section class="card" aria-labelledby="svgCardTitle">',
      '      <div class="card-head">',
      '        <div>',
      '          <h2 class="card-title" id="svgCardTitle">Sơ đồ SVG Hệ tuần hoàn (8 cơ quan)</h2>',
      '          <p class="card-sub">Bấm hoặc dùng phím Tab + Enter trên sơ đồ để tô sáng cơ quan và xem tooltip</p>',
      '        </div>',
      '        <div style="display:flex;align-items:center;gap:6px">',
      '          <button type="button" class="icon-btn" id="btnZoomOut" aria-label="Thu nhỏ sơ đồ">−</button>',
      '          <button type="button" class="icon-btn" id="btnZoomReset" aria-label="Đặt lại tỉ lệ sơ đồ" style="width:auto;padding:0 10px;font-size:0.78rem;font-weight:700">' + Math.round(state.zoom * 100) + '%</button>',
      '          <button type="button" class="icon-btn" id="btnZoomIn" aria-label="Phóng to sơ đồ">+</button>',
      '        </div>',
      '      </div>',
      '      <div class="card-body">',
      '        <div class="svg-stage-wrap">',
      '          <div class="svg-zoom-inner" id="svgMount" style="transform:scale(' + state.zoom + ')"></div>',
      activeOrgan ? [
      '          <aside class="svg-tooltip" role="tooltip" id="organTooltip" style="right:12px;top:12px">',
      '            <div class="svg-tooltip-head">',
      '              <span class="svg-tooltip-title">' + activeOrgan.order + '. ' + escapeHtml(activeOrgan.name) + '</span>',
      '              <span class="badge ' + (activeOrgan.mastered ? 'badge-ok' : 'badge-warn') + '">' + (activeOrgan.mastered ? 'Đã thuộc' : 'Đang học') + '</span>',
      '            </div>',
      '            <div class="svg-tooltip-latin">' + escapeHtml(activeOrgan.latinName) + ' · ' + escapeHtml(activeOrgan.group) + '</div>',
      '            <p><strong>Vị trí:</strong> ' + escapeHtml(activeOrgan.location) + '</p>',
      '            <p><strong>Chức năng:</strong> ' + escapeHtml(activeOrgan.function) + '</p>',
      '          </aside>'
      ].join('') : '',
      '        </div>',
      '        <div class="svg-legend" aria-label="Chú giải màu mạch máu">',
      '          <span class="legend-item"><i class="legend-dot" style="background:#dc2626"></i>Máu giàu O₂ (Động mạch / TM phổi)</span>',
      '          <span class="legend-item"><i class="legend-dot" style="background:#2563eb"></i>Máu nghèo O₂ (Tĩnh mạch / ĐM phổi)</span>',
      '          <span class="legend-item"><i class="legend-dot" style="background:#d97706"></i>Van tim</span>',
      '          <span class="legend-item"><i class="legend-dot" style="background:#7c3aed"></i>Mao mạch trao đổi khí</span>',
      '        </div>',
      '      </div>',
      '    </section>',

      activeOrgan ? [
      '    <section class="card" aria-labelledby="organDetailTitle">',
      '      <div class="card-head">',
      '        <div>',
      '          <h2 class="card-title" id="organDetailTitle">Chi tiết học liệu: ' + escapeHtml(activeOrgan.name) + ' <span style="font-weight:400;color:var(--muted);font-style:italic">(' + escapeHtml(activeOrgan.latinName) + ')</span></h2>',
      '          <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">' + bloodBadgeHtml(activeOrgan) + '<span class="badge badge-neutral">' + escapeHtml(activeOrgan.group) + '</span></div>',
      '        </div>',
      '        <button type="button" class="btn btn-sm ' + (activeOrgan.mastered ? 'btn-soft' : 'btn-primary') + '" id="btnToggleMastered" aria-pressed="' + activeOrgan.mastered + '">',
      activeOrgan.mastered ? '✓ Đã thuộc cơ quan này' : 'Đánh dấu đã thuộc',
      '        </button>',
      '      </div>',
      '      <div class="card-body detail-grid">',
      '        <div class="detail-block"><h4>Vị trí giải phẫu</h4><p>' + escapeHtml(activeOrgan.location) + '</p></div>',
      '        <div class="detail-block"><h4>Chức năng sinh lý</h4><p>' + escapeHtml(activeOrgan.function) + '</p></div>',
      '        <div class="detail-block"><h4>Cấu tạo trọng tâm (Y1)</h4><p>' + escapeHtml(activeOrgan.structure) + '</p></div>',
      '        <div class="detail-block detail-tip"><h4>Mẹo ghi nhớ lâm sàng</h4><p>' + escapeHtml(activeOrgan.clinicalTip) + '</p></div>',
      '      </div>',
      '    </section>'
      ].join('') : '',
      '  </div>',

      '  <!-- CỘT PHẢI: DANH SÁCH 8 CƠ QUAN + GHI CHÚ -->',
      '  <div class="stack-col">',
      '    <section class="card" aria-labelledby="organListTitle">',
      '      <div class="card-head">',
      '        <div>',
      '          <h2 class="card-title" id="organListTitle">Danh sách 8 cơ quan chính</h2>',
      '          <p class="card-sub">Tiến độ ghi nhớ: ' + masteredCount + '/' + sysOrgans.length + ' cơ quan (' + pct + '%)</p>',
      '          <div class="progress-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ ghi nhớ hệ tuần hoàn"><div class="progress-fill" style="width:' + pct + '%"></div></div>',
      '        </div>',
      '        <span class="badge badge-ok">' + sysOrgans.length + ' cơ quan</span>',
      '      </div>',
      '      <div class="card-body">',
      '        <div class="list-controls">',
      '          <label for="organSearchInput" class="sr-only">Tìm cơ quan trong hệ tuần hoàn</label>',
      '          <input id="organSearchInput" class="search-input" type="search" placeholder="Tìm cơ quan (vd: Tim, Aorta, Van...)" value="' + escapeHtml(state.searchQuery) + '">',
      '          <label for="masteryFilterSelect" class="sr-only">Lọc theo trạng thái thuộc</label>',
      '          <select id="masteryFilterSelect" class="filter-select">',
      '            <option value="all"' + (state.masteryFilter === 'all' ? ' selected' : '') + '>Tất cả</option>',
      '            <option value="mastered"' + (state.masteryFilter === 'mastered' ? ' selected' : '') + '>Đã thuộc</option>',
      '            <option value="unmastered"' + (state.masteryFilter === 'unmastered' ? ' selected' : '') + '>Chưa thuộc</option>',
      '          </select>',
      '        </div>',
      filteredOrgans.length > 0
        ? '<ul class="organ-list">' + filteredOrgans.map(function (org) {
            var isAct = activeOrgan && org.id === activeOrgan.id;
            return '<li><button type="button" class="organ-btn' + (isAct ? ' is-active' : '') + '" data-select-organ="' + escapeHtml(org.id) + '" aria-current="' + (isAct ? 'true' : 'false') + '">' +
              '<span class="organ-btn-left"><span class="organ-num">0' + org.order + '</span><span><span class="organ-name">' + escapeHtml(org.name) + '</span><span class="organ-latin">' + escapeHtml(org.latinName) + '</span></span></span>' +
              '<span class="badge ' + (org.mastered ? 'badge-ok' : 'badge-neutral') + '">' + (org.mastered ? 'Đã thuộc' : 'Chưa thuộc') + '</span>' +
              '</button></li>';
          }).join('') + '</ul>'
        : '<div class="state-box" style="padding:22px 12px"><h3>Không tìm thấy cơ quan phù hợp</h3><p>Không có cơ quan nào khớp với từ khóa hoặc bộ lọc hiện tại.</p><button type="button" class="btn btn-soft btn-sm" id="btnResetFilter">Xóa bộ lọc</button></div>',
      '      </div>',
      '    </section>',

      '    <section class="card" aria-labelledby="noteCardTitle">',
      '      <div class="card-head">',
      '        <div>',
      '          <h2 class="card-title" id="noteCardTitle">Ghi chú ôn tập cá nhân</h2>',
      '          <p class="card-sub">Dành cho: <strong>' + escapeHtml(activeOrgan ? activeOrgan.name : 'Chưa chọn') + '</strong></p>',
      '        </div>',
      '        <span class="badge ' + (activeNote ? 'badge-ok' : 'badge-neutral') + '" id="noteStatusBadge">' + (activeNote ? 'Đã lưu' : 'Chưa có ghi chú') + '</span>',
      '      </div>',
      '      <div class="card-body">',
      activeNote
        ? '<label for="noteInput" class="sr-only">Nội dung ghi chú</label><textarea id="noteInput" class="note-textarea" placeholder="Nhập ghi chú về vị trí, chức năng hoặc mốc lâm sàng...">' + escapeHtml(activeNote.content) + '</textarea>' +
          '<div class="note-actions"><button type="button" class="btn btn-ghost btn-sm" id="btnDeleteNote">Xóa ghi chú</button><button type="button" class="btn btn-primary btn-sm" id="btnSaveNote">Lưu ghi chú</button></div>'
        : '<div class="state-box" style="padding:18px 10px" id="noteEmptyBox">' +
            '<p>Chưa có ghi chú nào cho <strong>' + escapeHtml(activeOrgan ? activeOrgan.name : '') + '</strong>. Thêm ghi chú ngắn để ôn tập trước giờ thực hành giải phẫu.</p>' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnStartNote">+ Thêm ghi chú mới</button>' +
          '</div>' +
          '<div id="noteEditorWrap" hidden>' +
            '<label for="noteInput" class="sr-only">Nội dung ghi chú</label>' +
            '<textarea id="noteInput" class="note-textarea" placeholder="Ví dụ: Mốc nghe van tim, hướng dòng máu, mẹo nhớ..."></textarea>' +
            '<div class="note-actions"><button type="button" class="btn btn-ghost btn-sm" id="btnCancelNote">Hủy</button><button type="button" class="btn btn-primary btn-sm" id="btnSaveNote">Lưu ghi chú</button></div>' +
          '</div>',
      '      </div>',
      '    </section>',
      '  </div>',
      '</div>',

      '<!-- TRẮC NGHIỆM NHANH KÈM GIẢI THÍCH -->',
      '<section class="card quiz-section" id="quickQuizSection" aria-labelledby="quizSectionTitle"></section>'
    ].join('');

    // Mount SVG
    if (window.AnatomarCirculatorySVG) {
      window.AnatomarCirculatorySVG.render($('svgMount'), sysOrgans, activeOrgan ? activeOrgan.id : null, function (organId) {
        selectOrgan(organId);
      });
    }

    bindWorkspaceEvents(activeOrgan, activeNote);
    renderQuizSection();
  }

  function renderQuizSection() {
    var sec = $('quickQuizSection');
    if (!sec) return;
    var quizzes = getActiveQuizzes();
    if (!quizzes.length) {
      sec.innerHTML = '<div class="state-box"><h3>Chưa có câu hỏi trắc nghiệm</h3><p>Hệ cơ quan này chưa có bộ câu hỏi nhanh.</p></div>';
      return;
    }
    if (state.quizIndex >= quizzes.length) state.quizIndex = 0;

    var q = quizzes[state.quizIndex];
    var chosen = Object.prototype.hasOwnProperty.call(state.quizAnswers, q.id) ? state.quizAnswers[q.id] : null;
    var answeredCount = quizzes.filter(function (item) {
      return Object.prototype.hasOwnProperty.call(state.quizAnswers, item.id);
    }).length;
    var correctCount = quizzes.filter(function (item) {
      return state.quizAnswers[item.id] === item.correctIndex;
    }).length;
    var relatedOrgan = state.organs.find(function (o) { return o.id === q.organId; });
    var letters = ['A', 'B', 'C', 'D'];

    sec.innerHTML = [
      '<div class="card-head">',
      '  <div>',
      '    <h2 class="card-title" id="quizSectionTitle">Trắc nghiệm nhanh kèm giải thích</h2>',
      '    <p class="card-sub">Câu ' + (state.quizIndex + 1) + '/' + quizzes.length + ' · Đúng ' + correctCount + '/' + answeredCount + ' câu đã làm' + (relatedOrgan ? ' · Liên quan: <strong>' + escapeHtml(relatedOrgan.name) + '</strong>' : '') + '</p>',
      '  </div>',
      '  <div style="display:flex;gap:8px;flex-wrap:wrap">',
      '    <button type="button" class="btn btn-ghost btn-sm" id="btnHighlightQuizOrgan">Tô sáng cơ quan liên quan</button>',
      '    <button type="button" class="btn btn-soft btn-sm" id="btnResetQuiz">Làm lại bộ câu</button>',
      '  </div>',
      '</div>',
      '<div class="card-body">',
      '  <p class="quiz-question-text">Câu ' + (state.quizIndex + 1) + ': ' + escapeHtml(q.question) + '</p>',
      '  <div class="quiz-options" role="group" aria-label="Các phương án trả lời">',
      q.options.map(function (opt, idx) {
        var cls = 'quiz-option';
        if (chosen !== null) {
          if (idx === q.correctIndex) cls += ' is-correct';
          else if (idx === chosen) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-quiz-opt="' + idx + '"' + (chosen !== null ? ' disabled' : '') + '>' +
          '<span class="quiz-letter">' + letters[idx] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
          '</button>';
      }).join(''),
      '  </div>',
      chosen !== null ? [
      '  <div class="quiz-feedback ' + (chosen === q.correctIndex ? 'is-ok' : 'is-err') + '" role="status">',
      '    <strong>' + (chosen === q.correctIndex ? '✓ Chính xác!' : '✗ Chưa chính xác — Đáp án đúng là ' + letters[q.correctIndex] + '.') + '</strong>',
      '    <p style="margin:6px 0 4px"><strong>Giải thích giải phẫu:</strong> ' + escapeHtml(q.explanation) + '</p>',
      '    <p style="margin:0"><strong>Mẹo ghi nhớ:</strong> ' + escapeHtml(q.memoryTip) + '</p>',
      '  </div>'
      ].join('') : '',
      '  <div class="quiz-nav">',
      '    <button type="button" class="btn btn-ghost btn-sm" id="btnPrevQuiz"' + (state.quizIndex === 0 ? ' disabled' : '') + '>← Câu trước</button>',
      '    <span style="font-size:0.84rem;color:var(--muted)">Đã trả lời ' + answeredCount + '/' + quizzes.length + ' câu</span>',
      '    <button type="button" class="btn btn-primary btn-sm" id="btnNextQuiz"' + (state.quizIndex >= quizzes.length - 1 ? ' disabled' : '') + '>Câu tiếp theo →</button>',
      '  </div>',
      '</div>'
    ].join('');

    sec.querySelectorAll('[data-quiz-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-quiz-opt'));
        state.quizAnswers[q.id] = idx;
        renderQuizSection();
        announce(idx === q.correctIndex ? 'Trả lời đúng! ' + q.explanation : 'Chưa đúng. ' + q.explanation);
      });
    });

    var prevBtn = $('btnPrevQuiz');
    var nextBtn = $('btnNextQuiz');
    var resetBtn = $('btnResetQuiz');
    var hlBtn = $('btnHighlightQuizOrgan');

    if (prevBtn) prevBtn.addEventListener('click', function () {
      if (state.quizIndex > 0) { state.quizIndex--; renderQuizSection(); }
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      if (state.quizIndex < quizzes.length - 1) { state.quizIndex++; renderQuizSection(); }
    });
    if (resetBtn) resetBtn.addEventListener('click', function () {
      state.quizAnswers = {};
      state.quizIndex = 0;
      renderQuizSection();
      announce('Đã đặt lại bộ câu hỏi trắc nghiệm');
    });
    if (hlBtn && relatedOrgan) hlBtn.addEventListener('click', function () {
      selectOrgan(relatedOrgan.id);
      var svgCard = $('svgCardTitle');
      if (svgCard) svgCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function bindWorkspaceEvents(activeOrgan, activeNote) {
    var zoomIn = $('btnZoomIn');
    var zoomOut = $('btnZoomOut');
    var zoomReset = $('btnZoomReset');

    if (zoomIn) zoomIn.addEventListener('click', function () {
      state.zoom = Math.min(1.4, Number((state.zoom + 0.15).toFixed(2)));
      renderMainContent();
    });
    if (zoomOut) zoomOut.addEventListener('click', function () {
      state.zoom = Math.max(0.8, Number((state.zoom - 0.15).toFixed(2)));
      renderMainContent();
    });
    if (zoomReset) zoomReset.addEventListener('click', function () {
      state.zoom = 1;
      renderMainContent();
    });

    var searchInput = $('organSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        var pos = e.target.selectionStart;
        renderMainContent();
        var nextInput = $('organSearchInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    var filterSelect = $('masteryFilterSelect');
    if (filterSelect) {
      filterSelect.addEventListener('change', function (e) {
        state.masteryFilter = e.target.value;
        renderMainContent();
      });
    }

    var resetFilterBtn = $('btnResetFilter');
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', function () {
        state.searchQuery = '';
        state.masteryFilter = 'all';
        renderMainContent();
      });
    }

    document.querySelectorAll('[data-select-organ]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectOrgan(btn.getAttribute('data-select-organ'));
      });
    });

    var toggleMastered = $('btnToggleMastered');
    if (toggleMastered && activeOrgan) {
      toggleMastered.addEventListener('click', async function () {
        activeOrgan.mastered = !activeOrgan.mastered;
        await window.AnatomarAPI.toggleOrganMastered(activeOrgan.id, activeOrgan.mastered);
        renderAll();
        announce(activeOrgan.mastered ? 'Đã đánh dấu đã thuộc ' + activeOrgan.name : 'Đã bỏ đánh dấu thuộc ' + activeOrgan.name);
      });
    }

    var startNote = $('btnStartNote');
    var cancelNote = $('btnCancelNote');
    if (startNote) {
      startNote.addEventListener('click', function () {
        var emptyBox = $('noteEmptyBox');
        var wrap = $('noteEditorWrap');
        if (emptyBox) emptyBox.hidden = true;
        if (wrap) {
          wrap.hidden = false;
          var ta = $('noteInput');
          if (ta) ta.focus();
        }
      });
    }
    if (cancelNote) {
      cancelNote.addEventListener('click', function () {
        renderMainContent();
      });
    }

    var saveNote = $('btnSaveNote');
    if (saveNote && activeOrgan) {
      saveNote.addEventListener('click', async function () {
        var ta = $('noteInput');
        var val = ta ? ta.value : '';
        var saved = await window.AnatomarAPI.saveOrganNote(activeOrgan.id, val, activeNote);
        state.notes = state.notes.filter(function (n) { return n.organId !== activeOrgan.id; });
        if (saved) state.notes.push(saved);
        renderMainContent();
        announce('Đã lưu ghi chú cho ' + activeOrgan.name);
      });
    }

    var delNote = $('btnDeleteNote');
    if (delNote && activeOrgan) {
      delNote.addEventListener('click', async function () {
        await window.AnatomarAPI.saveOrganNote(activeOrgan.id, '', activeNote);
        state.notes = state.notes.filter(function (n) { return n.organId !== activeOrgan.id; });
        renderMainContent();
        announce('Đã xóa ghi chú cho ' + activeOrgan.name);
      });
    }
  }

  function selectOrgan(organId) {
    state.activeOrganId = organId;
    var org = getActiveOrgan();
    renderMainContent();
    if (org) {
      announce('Đang chọn cơ quan ' + org.name + ' (' + org.latinName + '). Vị trí: ' + org.location);
    }
  }

  function renderAll() {
    renderStateToolbar();
    renderSystemChips();
    renderHeaderSummary();

    if (state.mode === 'loading') {
      renderLoadingView();
    } else if (state.mode === 'error') {
      renderErrorView();
    } else {
      renderMainContent();
    }
  }

  async function initLoad(simulateError) {
    state.mode = 'loading';
    renderAll();

    try {
      var data = await window.AnatomarAPI.loadDatabase({ simulateError: Boolean(simulateError) });
      // Brief minimum skeleton visibility so real loading state is perceptible
      await new Promise(function (r) { setTimeout(r, 260); });
      state.systems = data.systems;
      state.organs = data.organs;
      state.quizzes = data.quizzes;
      state.notes = data.notes;
      state.dataSource = data.source;
      state.errorMessage = '';
      state.mode = 'real';

      var params = new URLSearchParams(window.location.search);
      var qState = params.get('state');
      if (qState === 'loading' || qState === 'empty' || qState === 'error') {
        state.mode = qState;
      }
      renderAll();
    } catch (err) {
      state.errorMessage = err && err.message ? err.message : 'Lỗi tải dữ liệu db.json';
      state.mode = 'error';
      renderAll();
    }
  }

  function setupMobileDrawer() {
    var btn = $('btnMobileMenu');
    var sidebar = $('appSidebar');
    var backdrop = $('sidebarBackdrop');
    if (!btn || !sidebar || !backdrop) return;

    function close() {
      sidebar.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
      var open = sidebar.classList.toggle('is-open');
      backdrop.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });

    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  function setupDemoToolbar() {
    document.querySelectorAll('[data-demo-state]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-demo-state');
        if (next === 'real') {
          if (!state.organs.length) {
            initLoad(false);
          } else {
            state.mode = 'real';
            state.activeSystemId = 'circulatory';
            renderAll();
          }
        } else if (next === 'error') {
          state.errorMessage = 'Mô phỏng lỗi kết nối Mock API (HTTP 503 - Service Unavailable). Bấm "Thử tải lại dữ liệu" để khôi phục.';
          state.mode = 'error';
          renderAll();
        } else {
          state.mode = next;
          renderAll();
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    els.systemChips = $('systemChips');
    els.pageTitle = $('pageTitle');
    els.pageSub = $('pageSub');
    els.mainWorkspace = $('mainWorkspace');
    els.liveRegion = $('liveRegion');
    els.sourceBadge = $('dataSourceBadge');

    setupMobileDrawer();
    setupDemoToolbar();
    initLoad(false);
  });
})();
