/* =========================================================
   ClinicHatyai — สคริปต์ส่วนกลาง (shared logic + i18n)
   ========================================================= */
(function () {
  'use strict';

  var D = window.CH_DATA;
  var STATIC_CLINICS = D.CLINICS.slice();
  var STATIC_CATEGORIES = D.CATEGORIES.slice();
  var STATIC_AREAS = D.AREAS.slice();
  var A = window.CH_ARTICLES || { ARTICLES: [], ARTICLE_CATS: [] };
  var STATIC_ARTICLES = A.ARTICLES.slice();
  var ART_CATS = A.ARTICLE_CATS || [];

  /* ---------- ภาษา ---------- */
  var LANG = 'th';
  try { LANG = localStorage.getItem('ch_lang') || 'th'; } catch (e) {}
  function lang() { return LANG; }
  function t(th, en) { return LANG === 'en' ? en : th; }
  function setLang(l) {
    LANG = (l === 'en') ? 'en' : 'th';
    try { localStorage.setItem('ch_lang', LANG); } catch (e) {}
    document.documentElement.lang = LANG;
    applyLang();
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === LANG);
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: LANG }));
  }
  function applyLang() {
    document.querySelectorAll('[data-th]').forEach(function (el) {
      var val = el.getAttribute('data-' + LANG);
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll('[data-th-ph]').forEach(function (el) {
      var val = el.getAttribute('data-' + LANG + '-ph');
      if (val !== null) el.setAttribute('placeholder', val);
    });
  }

  /* ---------- ไอคอน SVG ---------- */
  var ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    google: '<svg viewBox="0 0 24 24"><path fill="#4285f4" d="M22 12.2c0-.8-.1-1.4-.2-2.1H12.2v3.9h5.5c-.2 1.3-1 3.2-2.8 4.4l-.1.2 4 3.1.3.1c2.6-2.4 4-5.9 4-9.6"/><path fill="#34a853" d="M12.2 22c3.6 0 6.7-1.2 8.9-3.3l-4.2-3.3c-1.1.8-2.7 1.3-4.6 1.3-3.5 0-6.5-2.3-7.6-5.5l-.2 0-4.2 3.2-.1.2C2.4 19.4 7 22 12.2 22"/><path fill="#fbbc04" d="M4.6 13.2C4.3 12.4 4.2 11.7 4.2 11s.1-1.4.3-2.1L4.5 8.7l-4.2-3.3-.1.1C-.2 6.8-1 8.8-1 11s.8 4.2 2.2 5.6"/><path fill="#ea4335" d="M12.2 4.5c2.5 0 4.2 1.1 5.2 2l3.8-3.7C18.9 0.8 15.8 0 12.2 0 7 0 2.4 2.6 0.3 6.8l4.3 3.3c1.1-3.2 4.1-5.6 7.6-5.6"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="#1877f2"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07"/></svg>'
  };

  var DAYS = {
    th: ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์', 'อาทิตย์'],
    en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  };

  /* ---------- ตัวช่วย ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function todayIndex() { return (new Date().getDay() + 6) % 7; }
  function nowMinutes() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function toMin(hhmm) { var p = hhmm.split(':'); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
  function openStatus(clinic) {
    var h = clinic.hours[todayIndex()];
    if (!h) return { open: false, text: t('ปิดวันนี้', 'Closed today') };
    var n = nowMinutes(), o = toMin(h[0]), c = toMin(h[1]);
    if (n >= o && n < c) return { open: true, text: t('เปิดอยู่ · ปิด ' + h[1], 'Open · closes ' + h[1]) };
    if (n < o) return { open: false, text: t('ปิดอยู่ · เปิด ' + h[0], 'Closed · opens ' + h[0]) };
    return { open: false, text: t('ปิดแล้ววันนี้', 'Closed for today') };
  }
  function starsHtml(rating, cls) {
    var full = Math.round(rating), s = '';
    for (var i = 1; i <= 5; i++) s += (i <= full) ? '★' : '<span style="color:var(--line)">★</span>';
    return '<span class="stars' + (cls ? ' ' + cls : '') + '">' + s + '</span>';
  }
  function clinicById(id) { return D.CLINICS.filter(function (c) { return c.id === id; })[0]; }
  function categoryById(id) {
    return D.CATEGORIES.filter(function (c) { return c.id === id; })[0]
      || { id: id, emoji: '🏥', color: '#7c8aa0', th: 'อื่นๆ', en: 'Other' };
  }
  function areaById(id) {
    return D.AREAS.filter(function (a) { return a.id === id; })[0]
      || { id: id, th: '-', en: '-' };
  }
  function catCount(catId) { return D.CLINICS.filter(function (c) { return c.category === catId; }).length; }
  function areaCount(areaId) { return D.CLINICS.filter(function (c) { return c.area === areaId; }).length; }
  function coverStyle(color) {
    return 'background: radial-gradient(circle at 28% 20%, rgba(255,255,255,.42), transparent 58%), ' + color + ';';
  }
  function cssColor(v) {
    var m = /var\((--[\w-]+)\)/.exec(v);
    if (m) return getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() || '#0fb89b';
    return v;
  }

  /* ---------- การ์ดคลินิก ---------- */
  function clinicCardHtml(clinic, opts) {
    opts = opts || {};
    var cat = categoryById(clinic.category);
    var area = areaById(clinic.area);
    var st = openStatus(clinic);
    var rankHtml = '';
    if (opts.rank) {
      rankHtml = '<span class="rank-badge' + (opts.rank <= 3 ? ' gold' : '') + '">'
        + (opts.rank <= 3 ? '🏆 ' : '') + t('อันดับ ', 'Rank ') + opts.rank + '</span>';
    }
    var promoHtml;
    if (clinic.adRank) promoHtml = '<span class="badge badge-ad">📢 ' + t('โฆษณา', 'Ad') + '</span>';
    else if (clinic.promoted) promoHtml = '<span class="badge badge-promoted">★ ' + t('แนะนำ', 'Featured') + '</span>';
    else promoHtml = '<span></span>';
    var tags = (clinic.tags[LANG] || []).slice(0, 3).map(function (tg) {
      return '<span class="tag">' + esc(tg) + '</span>';
    }).join('');
    var statusBadge = '<span class="badge ' + (st.open ? 'badge-open' : 'badge-closed')
      + '"><span class="dot"></span>' + esc(st.text) + '</span>';
    var coverStyleStr, coverInner;
    if (clinic.image) {
      coverStyleStr = 'background-image:url(' + clinic.image + ');background-size:cover;background-position:center;';
      coverInner = '';
    } else {
      coverStyleStr = coverStyle(cat.color);
      coverInner = '<span>' + cat.emoji + '</span>';
    }
    return ''
      + '<a class="clinic-card" href="clinic-detail.html?id=' + clinic.id + '">'
      +   '<div class="clinic-cover" style="' + coverStyleStr + '">'
      +     '<div class="cover-badges">' + (rankHtml || '<span></span>') + promoHtml + '</div>'
      +     coverInner
      +   '</div>'
      +   '<div class="clinic-body">'
      +     '<div class="clinic-cat" style="color:' + cat.color + '">' + esc(cat[LANG]) + '</div>'
      +     '<h3>' + esc(clinic.name[LANG])
      +       (clinic.verified ? ' <span title="' + t('ยืนยันแล้ว', 'Verified')
              + '" style="color:var(--primary)">✔</span>' : '') + '</h3>'
      +     '<div class="clinic-meta">' + ICONS.pin + '<span>' + esc(area[LANG])
      +       ' · ' + D.PRICE_LABEL[clinic.price] + '</span></div>'
      +     '<div class="clinic-meta">' + ICONS.clock + statusBadge + '</div>'
      +     '<div class="clinic-tags">' + tags + '</div>'
      +     '<div class="clinic-foot">'
      +       '<span class="rating">' + starsHtml(clinic.rating)
      +         '<span class="score">' + clinic.rating.toFixed(1) + '</span>'
      +         '<span class="count">(' + clinic.reviews + ')</span></span>'
      +       '<span class="btn btn-sm btn-outline">' + t('ดูคลินิก', 'View') + '</span>'
      +     '</div>'
      +   '</div>'
      + '</a>';
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast'; el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  /* ---------- localStorage helpers ---------- */
  function loadJSON(key, def) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? def : v; }
    catch (e) { return def; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  /* ---------- Auth — ล็อกอินด้วยอีเมล / Google / Facebook ---------- */
  var USER_KEY = 'ch_user';
  var authUser = loadJSON(USER_KEY, null);

  function emitAuth() {
    renderAuthSlot();
    document.dispatchEvent(new CustomEvent('authchange', { detail: authUser }));
  }
  function saveUser(u) { authUser = u; saveJSON(USER_KEY, u); emitAuth(); }
  function logoutUser() {
    authUser = null;
    try { localStorage.removeItem(USER_KEY); } catch (e) {}
    emitAuth();
  }

  var DEMO_USERS = {
    google:   { email: 'demo.user@gmail.com',   name: 'Google User (เดโม)',   provider: 'google'   },
    facebook: { email: 'demo.user@facebook.com', name: 'Facebook User (เดโม)', provider: 'facebook' }
  };
  function loginAs(provider) {
    var u = DEMO_USERS[provider];
    if (!u) return;
    saveUser({
      email: u.email, name: u.name, provider: u.provider,
      since: new Date().toISOString().slice(0, 10)
    });
    closeLoginModal();
    toast(t('เข้าสู่ระบบด้วย ' + (provider === 'google' ? 'Google' : 'Facebook') + ' สำเร็จ (โหมดสาธิต)',
            'Signed in via ' + (provider === 'google' ? 'Google' : 'Facebook') + ' (demo mode)'));
  }

  var auth = {
    user: function () { return authUser; },
    isLoggedIn: function () { return !!authUser; },
    logout: function () { logoutUser(); },
    openLogin: function (cb) { openLoginModal(cb); },
    loginAs: function (p) { loginAs(p); }
  };

  /* ---------- คลังรีวิว (review store) ---------- */
  var RV_USER_KEY = 'ch_user_reviews';
  var RV_DEL_KEY  = 'ch_deleted_reviews';

  function sampleEmail(name) { return 'member' + (1000 + hashStr(name) % 9000) + '@email.com'; }

  var reviews = {
    listFor: function (clinicId) {
      var deleted = loadJSON(RV_DEL_KEY, []);
      var clinic = clinicById(clinicId);
      var out = [];
      if (clinic && clinic.reviewsList) {
        clinic.reviewsList.forEach(function (rv, i) {
          out.push({
            id: clinicId + ':s' + i, source: 'sample', clinicId: clinicId,
            name: rv.name, email: sampleEmail(rv.name),
            rating: rv.rating, date: rv.date, th: rv.th, en: rv.en
          });
        });
      }
      ((loadJSON(RV_USER_KEY, {}))[clinicId] || []).forEach(function (rv) {
        out.push({
          id: rv.id, source: 'user', clinicId: clinicId,
          name: rv.name, email: rv.email,
          rating: rv.rating, date: rv.date, th: rv.text, en: rv.text
        });
      });
      out = out.filter(function (r) { return deleted.indexOf(r.id) === -1; });
      out.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
      return out;
    },
    countFor: function (id) { return reviews.listFor(id).length; },
    add: function (clinicId, data) {
      var store = loadJSON(RV_USER_KEY, {});
      if (!store[clinicId]) store[clinicId] = [];
      var r = {
        id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: data.name, email: data.email, rating: data.rating,
        text: data.text, date: new Date().toISOString().slice(0, 10)
      };
      store[clinicId].unshift(r);
      saveJSON(RV_USER_KEY, store);
      return r;
    },
    remove: function (id) {
      var d = loadJSON(RV_DEL_KEY, []);
      if (d.indexOf(id) === -1) { d.push(id); saveJSON(RV_DEL_KEY, d); }
    },
    all: function () {
      var out = [];
      D.CLINICS.forEach(function (c) { reviews.listFor(c.id).forEach(function (r) { out.push(r); }); });
      out.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
      return out;
    },
    flags: function (review) {
      var t0 = (review.th || review.en || '').trim(), f = [];
      if (t0.length < 12) f.push({ th: 'ข้อความสั้นผิดปกติ', en: 'Unusually short' });
      if (/(https?:\/\/|www\.|\.com|\.net|line\.me)/i.test(t0)) f.push({ th: 'มีลิงก์ภายนอก', en: 'Contains a link' });
      if (/(.)\1{4,}/.test(t0)) f.push({ th: 'ตัวอักษรซ้ำผิดปกติ', en: 'Repeated characters' });
      if (/(@[a-z0-9_.]{2,}|line\s?id|ไอดีไลน์|ทักไลน์|แอดไลน์)/i.test(t0)) f.push({ th: 'อ้างถึงไลน์ไอดี/ติดต่อ', en: 'LINE ID / contact spam' });
      if (/\d{9,}/.test(t0.replace(/[\s-]/g, ''))) f.push({ th: 'มีเบอร์โทรศัพท์', en: 'Contains a phone number' });
      if (/(ส่วนลด|โปรโมชั|ราคาถูก|ขายดี|สั่งซื้อ|คลิกเลย|ด่วน|discount|promo|cheap|buy now)/i.test(t0)) f.push({ th: 'เนื้อหาคล้ายโฆษณา', en: 'Looks promotional' });
      return f;
    }
  };

  /* ---------- หมวดหมู่ & พื้นที่ (taxonomy store with overrides) ---------- */
  var CAT_KEY  = 'ch_custom_categories';
  var AREA_KEY = 'ch_custom_areas';
  var COVR_KEY = 'ch_category_overrides';   // { id: partialPatch }
  var AOVR_KEY = 'ch_area_overrides';       // { id: partialPatch }

  function rebuildTaxonomy() {
    var cov = loadJSON(COVR_KEY, {});
    var aov = loadJSON(AOVR_KEY, {});
    var customCats = loadJSON(CAT_KEY, []);
    var customAreas = loadJSON(AREA_KEY, []);
    D.CATEGORIES = STATIC_CATEGORIES.map(function (c) {
      return cov[c.id] ? Object.assign({}, c, cov[c.id]) : c;
    }).concat(customCats.map(function (c) {
      return cov[c.id] ? Object.assign({}, c, cov[c.id]) : c;
    }));
    D.AREAS = STATIC_AREAS.map(function (a) {
      return aov[a.id] ? Object.assign({}, a, aov[a.id]) : a;
    }).concat(customAreas.map(function (a) {
      return aov[a.id] ? Object.assign({}, a, aov[a.id]) : a;
    }));
  }

  var taxonomy = {
    isCustomCategory: function (id) {
      return loadJSON(CAT_KEY, []).some(function (c) { return c.id === id; });
    },
    isCustomArea: function (id) {
      return loadJSON(AREA_KEY, []).some(function (a) { return a.id === id; });
    },
    addCategory: function (cat) {
      var list = loadJSON(CAT_KEY, []);
      list.push(cat); saveJSON(CAT_KEY, list); rebuildTaxonomy();
    },
    addArea: function (area) {
      var list = loadJSON(AREA_KEY, []);
      list.push(area); saveJSON(AREA_KEY, list); rebuildTaxonomy();
    },
    removeCategory: function (id) {
      saveJSON(CAT_KEY, loadJSON(CAT_KEY, []).filter(function (c) { return c.id !== id; }));
      // ลบ override ของหมวดนี้ด้วย
      var cov = loadJSON(COVR_KEY, {}); delete cov[id]; saveJSON(COVR_KEY, cov);
      rebuildTaxonomy();
    },
    removeArea: function (id) {
      saveJSON(AREA_KEY, loadJSON(AREA_KEY, []).filter(function (a) { return a.id !== id; }));
      var aov = loadJSON(AOVR_KEY, {}); delete aov[id]; saveJSON(AOVR_KEY, aov);
      rebuildTaxonomy();
    },
    editCategory: function (id, patch) {
      var cov = loadJSON(COVR_KEY, {});
      cov[id] = Object.assign({}, cov[id] || {}, patch);
      saveJSON(COVR_KEY, cov);
      rebuildTaxonomy();
    },
    editArea: function (id, patch) {
      var aov = loadJSON(AOVR_KEY, {});
      aov[id] = Object.assign({}, aov[id] || {}, patch);
      saveJSON(AOVR_KEY, aov);
      rebuildTaxonomy();
    },
    resetCategory: function (id) {
      var cov = loadJSON(COVR_KEY, {}); delete cov[id]; saveJSON(COVR_KEY, cov);
      rebuildTaxonomy();
    },
    resetArea: function (id) {
      var aov = loadJSON(AOVR_KEY, {}); delete aov[id]; saveJSON(AOVR_KEY, aov);
      rebuildTaxonomy();
    },
    genId: function (prefix) {
      return (prefix || 'x') + Date.now().toString(36) + Math.random().toString(36).slice(2, 4);
    }
  };

  /* ---------- คลังคลินิก (clinic store) ---------- */
  var CC_KEY   = 'ch_custom_clinics';
  var COV_KEY  = 'ch_clinic_overrides';
  var CDEL_KEY = 'ch_deleted_clinics';

  function isStaticClinic(id) {
    for (var i = 0; i < STATIC_CLINICS.length; i++) if (STATIC_CLINICS[i].id === id) return true;
    return false;
  }
  function rebuildClinics() {
    var overrides = loadJSON(COV_KEY, {});
    var custom = loadJSON(CC_KEY, []);
    var deleted = loadJSON(CDEL_KEY, []);
    var base = STATIC_CLINICS.map(function (c) { return overrides[c.id] ? overrides[c.id] : c; });
    D.CLINICS = base.concat(custom).filter(function (c) { return deleted.indexOf(c.id) === -1; });
  }

  var clinics = {
    all: function () { return D.CLINICS; },
    isStatic: isStaticClinic,
    isCustom: function (id) {
      return loadJSON(CC_KEY, []).some(function (c) { return c.id === id; });
    },
    genId: function () {
      return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    },
    save: function (clinic) {
      if (isStaticClinic(clinic.id)) {
        var ov = loadJSON(COV_KEY, {});
        ov[clinic.id] = clinic;
        saveJSON(COV_KEY, ov);
      } else {
        var custom = loadJSON(CC_KEY, []);
        var found = false;
        for (var i = 0; i < custom.length; i++) {
          if (custom[i].id === clinic.id) { custom[i] = clinic; found = true; break; }
        }
        if (!found) custom.push(clinic);
        saveJSON(CC_KEY, custom);
      }
      rebuildClinics();
    },
    remove: function (id) {
      if (isStaticClinic(id)) {
        var del = loadJSON(CDEL_KEY, []);
        if (del.indexOf(id) === -1) { del.push(id); saveJSON(CDEL_KEY, del); }
      } else {
        saveJSON(CC_KEY, loadJSON(CC_KEY, []).filter(function (c) { return c.id !== id; }));
      }
      rebuildClinics();
    },
    restore: function (id) {
      var ov = loadJSON(COV_KEY, {});
      if (ov[id]) { delete ov[id]; saveJSON(COV_KEY, ov); }
      saveJSON(CDEL_KEY, loadJSON(CDEL_KEY, []).filter(function (x) { return x !== id; }));
      rebuildClinics();
    },
    customCount: function () { return loadJSON(CC_KEY, []).length; },
    adRanked: function (catId) {
      return D.CLINICS.filter(function (c) { return c.category === catId && c.adRank; })
        .sort(function (a, b) { return a.adRank - b.adRank; });
    }
  };

  /* ---------- คลังโฆษณาหน้าแรก (ads store) ---------- */
  var ADS_KEY = 'ch_ads';

  var ads = {
    all: function () { return loadJSON(ADS_KEY, []); },
    active: function () { return ads.all().filter(function (a) { return a.active !== false; }); },
    save: function (ad) {
      var list = ads.all();
      var found = false;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === ad.id) { list[i] = ad; found = true; break; }
      }
      if (!found) list.push(ad);
      saveJSON(ADS_KEY, list);
    },
    remove: function (id) {
      saveJSON(ADS_KEY, ads.all().filter(function (a) { return a.id !== id; }));
    },
    toggle: function (id) {
      var list = ads.all();
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) { list[i].active = list[i].active === false; break; }
      }
      saveJSON(ADS_KEY, list);
    },
    genId: function () { return 'ad' + Date.now().toString(36) + Math.random().toString(36).slice(2, 4); }
  };

  /* ---------- คลังบทความ (articles store) ---------- */
  var AR_KEY     = 'ch_custom_articles';
  var AR_OVR_KEY = 'ch_article_overrides';
  var AR_DEL_KEY = 'ch_deleted_articles';
  var ARTICLES_MERGED = [];

  function rebuildArticles() {
    var overrides = loadJSON(AR_OVR_KEY, {});
    var custom = loadJSON(AR_KEY, []);
    var deleted = loadJSON(AR_DEL_KEY, []);
    var base = STATIC_ARTICLES.map(function (a) {
      return overrides[a.id] ? Object.assign({}, a, overrides[a.id]) : a;
    });
    ARTICLES_MERGED = base.concat(custom).filter(function (a) {
      return deleted.indexOf(a.id) === -1;
    });
  }

  var articles = {
    all: function () { return ARTICLES_MERGED; },
    cats: function () { return ART_CATS; },
    byId: function (id) { return ARTICLES_MERGED.filter(function (a) { return a.id === id; })[0]; },
    catById: function (id) {
      return ART_CATS.filter(function (c) { return c.id === id; })[0]
        || { id: id, emoji: '📄', color: '#7c8aa0', th: id, en: id };
    },
    byCategory: function (catId) {
      return ARTICLES_MERGED.filter(function (a) { return a.category === catId; });
    },
    featured: function () {
      return ARTICLES_MERGED.filter(function (a) { return a.featured; });
    },
    latest: function (n) {
      return ARTICLES_MERGED.slice()
        .sort(function (a, b) { return (b.publishedAt || '').localeCompare(a.publishedAt || ''); })
        .slice(0, n || 3);
    },
    catCount: function (catId) {
      return ARTICLES_MERGED.filter(function (a) { return a.category === catId; }).length;
    },
    isStatic: function (id) {
      return STATIC_ARTICLES.some(function (a) { return a.id === id; });
    },
    isCustom: function (id) {
      return loadJSON(AR_KEY, []).some(function (a) { return a.id === id; });
    },
    genId: function () {
      return 'art-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    },
    save: function (article) {
      if (articles.isStatic(article.id)) {
        var ov = loadJSON(AR_OVR_KEY, {});
        ov[article.id] = article;
        saveJSON(AR_OVR_KEY, ov);
      } else {
        var list = loadJSON(AR_KEY, []);
        var found = false;
        for (var i = 0; i < list.length; i++) {
          if (list[i].id === article.id) { list[i] = article; found = true; break; }
        }
        if (!found) list.push(article);
        saveJSON(AR_KEY, list);
      }
      rebuildArticles();
    },
    remove: function (id) {
      if (articles.isStatic(id)) {
        var del = loadJSON(AR_DEL_KEY, []);
        if (del.indexOf(id) === -1) { del.push(id); saveJSON(AR_DEL_KEY, del); }
      } else {
        saveJSON(AR_KEY, loadJSON(AR_KEY, []).filter(function (a) { return a.id !== id; }));
      }
      rebuildArticles();
    },
    customCount: function () { return loadJSON(AR_KEY, []).length; }
  };

  rebuildTaxonomy();
  rebuildClinics();
  rebuildArticles();

  /* ---------- Modal ล็อกอิน ---------- */
  var loginCb = null, otpCode = null, otpEmail = '', otpName = '';

  function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

  function loginStep1Html() {
    return '<div class="modal-icon">✉️</div>'
      + '<h3>' + t('เข้าสู่ระบบ', 'Sign in') + '</h3>'
      + '<p class="modal-sub">' + t('เลือกวิธีเข้าสู่ระบบที่สะดวกที่สุดสำหรับคุณ',
          'Choose the sign-in method most convenient for you.') + '</p>'
      + '<div class="social-btns">'
      +   '<button type="button" class="btn-social btn-google" data-prov="google">'
      +     ICONS.google + '<span>' + t('ดำเนินการต่อด้วย Google', 'Continue with Google') + '</span></button>'
      +   '<button type="button" class="btn-social btn-facebook" data-prov="facebook">'
      +     ICONS.facebook + '<span>' + t('ดำเนินการต่อด้วย Facebook', 'Continue with Facebook') + '</span></button>'
      + '</div>'
      + '<div class="modal-divider"><span>' + t('หรือใช้อีเมล', 'or use email') + '</span></div>'
      + '<form id="chForm1">'
      + '<div class="field"><label>' + t('อีเมล', 'Email') + '</label>'
      +   '<input class="input" id="chEmail" type="email" required placeholder="you@email.com"></div>'
      + '<div class="field"><label>' + t('ชื่อที่จะแสดง', 'Display name') + '</label>'
      +   '<input class="input" id="chName" required placeholder="' + t('เช่น สมหญิง จ.', 'e.g. Alex T.') + '"></div>'
      + '<button class="btn btn-primary btn-block" type="submit">'
      +   t('ส่งรหัสยืนยัน', 'Send verification code') + '</button>'
      + '</form>';
  }
  function loginStep2Html() {
    return '<div class="modal-icon">🔑</div>'
      + '<h3>' + t('ยืนยันอีเมลของคุณ', 'Verify your email') + '</h3>'
      + '<p class="modal-sub">' + t('เราส่งรหัส 6 หลักไปที่', 'We sent a 6-digit code to')
      +   ' <b>' + esc(otpEmail) + '</b></p>'
      + '<div class="otp-hint">' + t('โหมดสาธิต — รหัสของคุณคือ', 'Demo mode — your code is')
      +   ' <b>' + otpCode + '</b></div>'
      + '<form id="chForm2">'
      + '<div class="field"><input class="input otp-input" id="chCode" maxlength="6" '
      +   'inputmode="numeric" autocomplete="one-time-code" required></div>'
      + '<button class="btn btn-primary btn-block" type="submit">'
      +   t('ยืนยันเข้าสู่ระบบ', 'Verify & sign in') + '</button>'
      + '</form>'
      + '<button class="btn-ghost" id="chBack" style="display:block;margin:12px auto 0;font-size:13px">'
      +   '← ' + t('แก้ไขอีเมล', 'Change email') + '</button>';
  }

  function openLoginModal(cb) {
    loginCb = (typeof cb === 'function') ? cb : null;
    var ov = document.getElementById('chLoginModal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'chLoginModal'; ov.className = 'modal-overlay';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) { if (e.target === ov) closeLoginModal(); });
    }
    ov.innerHTML = '<div class="modal-card">'
      + '<button class="modal-close" id="chMClose" aria-label="close">✕</button>'
      + '<div id="chBody">' + loginStep1Html() + '</div></div>';
    ov.classList.add('open');
    bindStep1();
    document.getElementById('chMClose').addEventListener('click', closeLoginModal);
    var em = document.getElementById('chEmail');
    if (em) em.focus();
  }
  function closeLoginModal() {
    var ov = document.getElementById('chLoginModal');
    if (ov) ov.classList.remove('open');
  }
  function bindStep1() {
    document.querySelectorAll('.btn-social[data-prov]').forEach(function (b) {
      b.addEventListener('click', function () {
        loginAs(b.getAttribute('data-prov'));
        if (loginCb) loginCb();
      });
    });
    var f = document.getElementById('chForm1');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('chEmail').value.trim();
      var name = document.getElementById('chName').value.trim();
      if (!validEmail(email)) { toast(t('กรุณากรอกอีเมลให้ถูกต้อง', 'Please enter a valid email')); return; }
      if (!name) { toast(t('กรุณากรอกชื่อที่จะแสดง', 'Please enter a display name')); return; }
      otpEmail = email; otpName = name;
      otpCode = String(Math.floor(100000 + Math.random() * 900000));
      document.getElementById('chBody').innerHTML = loginStep2Html();
      bindStep2();
      var c = document.getElementById('chCode');
      if (c) c.focus();
    });
  }
  function bindStep2() {
    var f = document.getElementById('chForm2');
    if (f) f.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = document.getElementById('chCode').value.trim();
      if (code !== otpCode) { toast(t('รหัสยืนยันไม่ถูกต้อง', 'Incorrect code')); return; }
      saveUser({ email: otpEmail, name: otpName, since: new Date().toISOString().slice(0, 10) });
      closeLoginModal();
      toast(t('เข้าสู่ระบบสำเร็จ — ยินดีต้อนรับ!', 'Signed in — welcome!'));
      if (loginCb) loginCb();
    });
    var back = document.getElementById('chBack');
    if (back) back.addEventListener('click', function () {
      document.getElementById('chBody').innerHTML = loginStep1Html();
      bindStep1();
    });
  }

  /* ---------- ชิปสถานะผู้ใช้ในเฮดเดอร์ ---------- */
  function renderAuthSlot() {
    var slot = document.getElementById('authSlot');
    if (!slot) return;
    if (authUser) {
      var label = authUser.name || authUser.email;
      var initial = (label || '?').trim().charAt(0).toUpperCase();
      var provIcon = '';
      if (authUser.provider === 'google') provIcon = '<span class="prov-mark" title="Google">G</span>';
      else if (authUser.provider === 'facebook') provIcon = '<span class="prov-mark fb" title="Facebook">f</span>';
      slot.innerHTML = '<div class="auth-wrap">'
        + '<button class="user-chip" id="authChip">'
        +   '<span class="avatar-sm">' + esc(initial) + '</span>'
        +   '<span class="uc-name">' + esc(label) + '</span>' + provIcon + '</button>'
        + '<div class="auth-menu" id="authMenu">'
        +   '<div class="am-name">' + esc(authUser.name || '') + '</div>'
        +   '<div class="am-email">' + esc(authUser.email) + '</div>'
        +   '<button class="btn btn-outline btn-sm btn-block" id="authLogout">'
        +     t('ออกจากระบบ', 'Log out') + '</button>'
        + '</div></div>';
      document.getElementById('authChip').addEventListener('click', function (e) {
        e.stopPropagation();
        document.getElementById('authMenu').classList.toggle('open');
      });
      document.getElementById('authLogout').addEventListener('click', function () {
        logoutUser();
        toast(t('ออกจากระบบแล้ว', 'Logged out'));
      });
    } else {
      slot.innerHTML = '<button class="btn btn-outline btn-sm" id="authLoginBtn">👤 '
        + t('เข้าสู่ระบบ', 'Log in') + '</button>';
      document.getElementById('authLoginBtn').addEventListener('click', function () {
        openLoginModal();
      });
    }
  }

  /* ---------- เปิดเผยเป็น API ---------- */
  window.CH = {
    lang: lang, setLang: setLang, t: t, ICONS: ICONS, DAYS: DAYS,
    esc: esc, starsHtml: starsHtml, openStatus: openStatus,
    clinicById: clinicById, categoryById: categoryById, areaById: areaById,
    catCount: catCount, areaCount: areaCount, coverStyle: coverStyle, cssColor: cssColor,
    clinicCardHtml: clinicCardHtml, todayIndex: todayIndex, toast: toast,
    auth: auth, reviews: reviews, clinics: clinics, taxonomy: taxonomy, ads: ads, articles: articles,
    loadJSON: loadJSON, saveJSON: saveJSON, data: D
  };

  /* ---------- เริ่มต้นเมื่อโหลดหน้า ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.lang = LANG;
    applyLang();
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === LANG);
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
    renderAuthSlot();
    document.addEventListener('langchange', renderAuthSlot);
    document.addEventListener('click', function () {
      var m = document.getElementById('authMenu');
      if (m) m.classList.remove('open');
    });
    var navToggle = document.querySelector('.nav-toggle');
    var mobileMenu = document.querySelector('.mobile-menu');
    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', function () { mobileMenu.classList.toggle('open'); });
    }
    document.querySelectorAll('.faq-q').forEach(function (q) {
      q.addEventListener('click', function () { q.parentElement.classList.toggle('open'); });
    });
    document.querySelectorAll('.js-year').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length > 1) {
          var target = document.querySelector(id);
          if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
        }
      });
    });
  });
})();
