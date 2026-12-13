/* AnatomAR Mock API Client (json-server :3000 + fallback ../data/db.json) */
(function (global) {
  'use strict';

  var JSON_SERVER_BASE = 'http://localhost:3000';
  var STATIC_DB_URL = '../data/db.json';
  var STORAGE_MASTERY_KEY = 'anatomar_mastery_v1';
  var STORAGE_NOTES_KEY = 'anatomar_notes_v1';

  var activeMode = 'db.json';

  function fetchWithTimeout(url, options, timeoutMs) {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = null;
    var opts = Object.assign({}, options || {});
    if (controller) {
      opts.signal = controller.signal;
      timer = setTimeout(function () {
        controller.abort();
      }, timeoutMs || 1800);
    }
    return fetch(url, opts).finally(function () {
      if (timer) clearTimeout(timer);
    });
  }

  function readLocalMap(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}');
    } catch (e) {
      return {};
    }
  }

  function writeLocalMap(key, map) {
    try {
      localStorage.setItem(key, JSON.stringify(map));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function mergeLocalOverrides(data) {
    var masteryMap = readLocalMap(STORAGE_MASTERY_KEY);
    var notesMap = readLocalMap(STORAGE_NOTES_KEY);

    var organs = (data.organs || []).map(function (org) {
      if (Object.prototype.hasOwnProperty.call(masteryMap, org.id)) {
        return Object.assign({}, org, { mastered: Boolean(masteryMap[org.id]) });
      }
      return org;
    });

    var notesByOrgan = {};
    (data.notes || []).forEach(function (n) {
      notesByOrgan[n.organId] = n;
    });
    Object.keys(notesMap).forEach(function (organId) {
      if (notesMap[organId] === null) {
        delete notesByOrgan[organId];
      } else {
        notesByOrgan[organId] = notesMap[organId];
      }
    });

    return {
      systems: data.systems || [],
      organs: organs,
      quizzes: data.quizzes || [],
      notes: Object.keys(notesByOrgan).map(function (k) { return notesByOrgan[k]; }),
      source: activeMode
    };
  }

  async function loadDatabase(options) {
    var opts = options || {};
    if (opts.simulateError) {
      await new Promise(function (r) { setTimeout(r, 420); });
      throw new Error('Không thể kết nối tới Mock API (ERR_MOCK_API_UNAVAILABLE). Hãy kiểm tra json-server hoặc tệp data/db.json.');
    }

    // 1) Try json-server on localhost:3000 first (only when running over http/https)
    if (window.location.protocol !== 'file:') {
      try {
        var resList = await Promise.all([
          fetchWithTimeout(JSON_SERVER_BASE + '/systems', {}, 900),
          fetchWithTimeout(JSON_SERVER_BASE + '/organs', {}, 900),
          fetchWithTimeout(JSON_SERVER_BASE + '/quizzes', {}, 900),
          fetchWithTimeout(JSON_SERVER_BASE + '/notes', {}, 900)
        ]);
        if (resList.every(function (r) { return r.ok; })) {
          var payloads = await Promise.all(resList.map(function (r) { return r.json(); }));
          activeMode = 'json-server (localhost:3000)';
          return {
            systems: payloads[0],
            organs: payloads[1],
            quizzes: payloads[2],
            notes: payloads[3],
            source: activeMode
          };
        }
      } catch (err) {
        // Fallback to static data/db.json
      }
    }

    // 2) Fallback: fetch ../data/db.json directly
    var resp = await fetchWithTimeout(STATIC_DB_URL, { cache: 'no-store' }, 3000);
    if (!resp.ok) {
      throw new Error('Không tải được tệp data/db.json (HTTP ' + resp.status + ').');
    }
    var db = await resp.json();
    activeMode = 'data/db.json (mock)';
    return mergeLocalOverrides(db);
  }

  async function toggleOrganMastered(organId, mastered) {
    if (activeMode.indexOf('json-server') === 0) {
      try {
        await fetchWithTimeout(JSON_SERVER_BASE + '/organs/' + encodeURIComponent(organId), {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mastered: mastered })
        }, 1500);
        return true;
      } catch (e) {
        // Fall through to localStorage
      }
    }
    var map = readLocalMap(STORAGE_MASTERY_KEY);
    map[organId] = mastered;
    writeLocalMap(STORAGE_MASTERY_KEY, map);
    return true;
  }

  async function saveOrganNote(organId, content, existingNote) {
    var trimmed = (content || '').trim();
    var now = new Date().toISOString();

    if (activeMode.indexOf('json-server') === 0) {
      try {
        if (!trimmed && existingNote && existingNote.id) {
          await fetchWithTimeout(JSON_SERVER_BASE + '/notes/' + encodeURIComponent(existingNote.id), {
            method: 'DELETE'
          }, 1500);
          return null;
        }
        if (existingNote && existingNote.id) {
          var patchRes = await fetchWithTimeout(JSON_SERVER_BASE + '/notes/' + encodeURIComponent(existingNote.id), {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content: trimmed, updatedAt: now })
          }, 1500);
          return await patchRes.json();
        }
        var postRes = await fetchWithTimeout(JSON_SERVER_BASE + '/notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: 'note-' + organId, organId: organId, content: trimmed, updatedAt: now })
        }, 1500);
        return await postRes.json();
      } catch (e) {
        // Fall through to localStorage
      }
    }

    var map = readLocalMap(STORAGE_NOTES_KEY);
    if (!trimmed) {
      map[organId] = null;
      writeLocalMap(STORAGE_NOTES_KEY, map);
      return null;
    }
    var saved = { id: 'note-' + organId, organId: organId, content: trimmed, updatedAt: now };
    map[organId] = saved;
    writeLocalMap(STORAGE_NOTES_KEY, map);
    return saved;
  }

  global.AnatomarAPI = {
    loadDatabase: loadDatabase,
    toggleOrganMastered: toggleOrganMastered,
    saveOrganNote: saveOrganNote
  };
})(window);
