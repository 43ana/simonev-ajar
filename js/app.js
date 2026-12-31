/* SIMONEV-Ajar versi 3. Kerangka dan logika tampilan utama. EPBM, bukti AMI, dan capaian CPL ada di evaluasi.js. Tidak ada rahasia di berkas ini. */
'use strict';
/* ============================================================ DASAR */
const HTTPS = 'https:' + '/' + '/';
const IKON = {"layout-dashboard": "<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>", "book-open": "<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>", "database": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>", "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"/><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"/><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"/><path d=\"M4 22h16\"/><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"/>", "users": "<path d=\"M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1\"/><path d=\"M22 16v-1a3 3 0 0 0-3-3h-4\"/><circle cx=\"16\" cy=\"5\" r=\"3\"/><circle cx=\"8\" cy=\"11\" r=\"3\"/>", "calendar-check": "<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"m9 15 2 2 4-4\"/>", "clipboard-check": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>", "file-chart-column": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M8 18v-1\"/><path d=\"M12 18v-6\"/><path d=\"M16 18v-3\"/>", "megaphone": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"/><path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"/><path d=\"M8 6v8\"/>", "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "log-out": "<path d=\"m16 17 5-5-5-5\"/><path d=\"M21 12H9\"/><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/>", "menu": "<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>", "search": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>", "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>", "arrow-left": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>", "chevron-left": "<path d=\"m15 18-6-6 6-6\"/>", "chevron-right": "<path d=\"m9 18 6-6-6-6\"/>", "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>", "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>", "download": "<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>", "upload": "<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>", "clipboard-paste": "<path d=\"M12 14h8\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v2.37\"/><path d=\"m17 17 3-3-3-3\"/><path d=\"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37\"/><rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/>", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>", "trash-2": "<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>", "user-check": "<path d=\"m16 11 2 2 4-4\"/><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>", "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\"/><circle cx=\"12\" cy=\"8\" r=\"6\"/>", "percent": "<line x1=\"19\" x2=\"5\" y1=\"5\" y2=\"19\"/><circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"/>", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>", "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>", "ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>", "calendar-days": "<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M8 13h.01\"/><path d=\"M12 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M8 17h.01\"/><path d=\"M12 17h.01\"/><path d=\"M16 17h.01\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>", "medal": "<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\"/><path d=\"M11 12 5.12 2.2\"/><path d=\"m13 12 5.88-9.8\"/><path d=\"M8 7h8\"/><circle cx=\"12\" cy=\"17\" r=\"5\"/><path d=\"M12 18v-2h-.5\"/>", "arrow-right": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>", "cloud-upload": "<path d=\"M12 13v8\"/><path d=\"M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742\"/><path d=\"m9 16 3-3 3 3\"/>", "cloud-check": "<path d=\"m17 15-5.5 5.5L9 18\"/><path d=\"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327\"/>", "cloud-off": "<path d=\"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057\"/><path d=\"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78\"/><path d=\"m2 2 20 20\"/>", "loader-circle": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\"/>", "user-round-plus": "<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M19 16v6\"/><path d=\"M22 19h-6\"/>", "link": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/><path d=\"m9 15 6-6\"/>", "paperclip": "<path d=\"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\"/>", "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>", "list-checks": "<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>", "file-down": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3 3 3-3\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>", "arrow-left-right": "<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>", "contact": "<path d=\"M16 2v2\"/><path d=\"M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\"/><path d=\"M8 2v2\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>", "send": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/><path d=\"M20.7 3.3 9.34 14.66\"/>", "tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "smartphone": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>", "merge": "<path d=\"m8 6 4-4 4 4\"/><path d=\"M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22\"/><path d=\"m20 22-5-5\"/>", "ban": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M4.929 4.929 19.07 19.071\"/>", "clipboard-pen": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5.5\"/><path d=\"M4 13.5V6a2 2 0 0 1 2-2h2\"/><path d=\"M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/>", "folder-check": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/><path d=\"m9 13 2 2 4-4\"/>", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>", "arrow-up": "<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>", "arrow-down": "<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>", "message-square-text": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/><path d=\"M13 8H7\"/><path d=\"M17 12H7\"/>"};

const mentah = (s) => ({ r: s });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const satu = (v) => v === null || v === undefined || v === false || v === true ? '' : Array.isArray(v) ? v.map(satu).join('') : typeof v === 'object' && 'r' in v ? v.r : esc(v);
/** Semua nilai yang disisipkan otomatis diamankan. */
const h = (t, ...v) => mentah(t.reduce((a, s, i) => a + satu(v[i - 1]) + s));
const ic = (n) => mentah('<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (IKON[n] || '') + '</svg>');
const $ = (s, e) => (e || document).querySelector(s);
const $$ = (s, e) => Array.from((e || document).querySelectorAll(s));
const uuid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
const salin = (o) => JSON.parse(JSON.stringify(o));
const angkaDari = (s) => { s = String(s === null || s === undefined ? '' : s).trim().replace(',', '.'); return s === '' ? '' : /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN; };
const pct = (x) => x === null ? '\u2014' : H.ang(x, 1) + '%';
const inisial = (n) => n.replace(/\b(Dr|Drs|Prof|H|Hj|dr)\.\s*/g, '').split(',')[0].trim().split(/\s+/).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
const tglKini = () => { const d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };

/* Penyimpanan perangkat. Dibungkus try karena mode privat bisa memblokirnya. */
const GUDANG = {
  ambil(k) { try { return JSON.parse(localStorage.getItem('simonev.' + k)); } catch (e) { return null; } },
  taruh(k, v) { try { v === null ? localStorage.removeItem('simonev.' + k) : localStorage.setItem('simonev.' + k, JSON.stringify(v)); } catch (e) { /* penuh atau diblokir: aplikasi tetap jalan dari memori */ } }
};

const S = { token: null, habis: 0, D: null, sidik: '', hal: { n: 'dashboard' }, f: {}, draf: {}, nd: {}, antre: [], versi: 0, kal: {}, panel: '', masuk: 'masuk', mod: {}, pilih: {}, pasang: null, server: {} };

/* ============================================================ SERVER DAN ANTREAN SIMPAN */

const GAS_URL = String((window.CONFIG || {}).GAS_URL || '');
const SIAP_URL = /^https:\/\/script\.google\.com\/(a\/)?macros\/.+\/exec$/.test(GAS_URL) || /^http:\/\/localhost[:/]/.test(GAS_URL);
/** Hanya membaca, jadi aman diulang otomatis saat jaringan tersendat. */
const BACA = { muat: 1, hangat: 1, berkas: 1, kontakMuat: 1, notifMuat: 1, kontakDetail: 1 };
/** Pekerjaan server yang memang lama. */
const LAMA = { unggah: 1, laporanPdf: 1, migrasiPindai: 1, migrasiJalankan: 1, akunMassal: 1, buatSemester: 1, notifProses: 1, kontakImpor: 1 };
const jeda = (ms) => new Promise((ya) => setTimeout(ya, ms));

/** Satu-satunya tempat yang berbicara dengan server. text/plain membuat browser tidak mengirim permintaan OPTIONS. */
async function panggil(aksi, data) {
  const isi = Object.assign({}, data);
  if (S.D && !isi.semester) isi.semester = S.D.sem.id;
  if (S.D && !isi.peran) isi.peran = S.D.peran;
  if (!SIAP_URL) throw { kode: 'KONFIG', pesan: 'Alamat server belum diisi di js/config.js.' };
  const badan = JSON.stringify({ aksi, token: S.token, data: isi });
  for (let coba = 0; ; coba++) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), LAMA[aksi] ? 330000 : 45000);
    let r;
    try {
      const q = await fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: badan, redirect: 'follow', credentials: 'omit', signal: c.signal });
      const s = await q.text();
      try { r = JSON.parse(s); } catch (e) { r = { ok: false, kode: 'JARINGAN', pesan: 'Jawaban server tidak dikenali. Periksa alamat /exec dan akses "Siapa saja".' }; }
    } catch (e) { r = { ok: false, kode: 'JARINGAN', pesan: c.signal.aborted ? 'Server terlalu lama menjawab. Coba lagi.' : 'Tidak bisa terhubung ke server. Periksa koneksi internet Anda.' }; }
    clearTimeout(t);
    if (r.v) S.server = { v: r.v, ms: r.ms, cached: !!r.cached };
    if (r.ok) return r.data;
    if (coba < 2 && ((r.kode === 'JARINGAN' && BACA[aksi] && navigator.onLine) || r.kode === 'SIBUK')) { await jeda(700 * (coba + 1) + Math.random() * 500); continue; }
    throw r;
  }
}

function simpanLokal() {
  if (!S.D) return;
  clearTimeout(simpanLokal.t);
  simpanLokal.t = setTimeout(() => S.D && GUDANG.taruh('data', { token: S.token, habis: S.habis, D: S.D, sidik: S.sidik }), 150);
}
const kunciAntre = () => 'antre.' + S.D.saya.id;
const simpanAntre = () => GUDANG.taruh(kunciAntre(), S.antre.length ? S.antre.map((a) => ({ aksi: a.aksi, data: a.data, pesan: a.pesan })) : null);

/** Data berubah di layar lebih dulu, lalu dikirim di belakang. */
function berubah() { S.versi++; if (S.D) delete S.D._ix; simpanLokal(); }
function kirim(aksi, data, pesan, ubah) {
  if (ubah) ubah(S.D);
  berubah();
  data.semester = S.D.sem.id; data.peran = S.D.peran;
  const akhir = S.antre[S.antre.length - 1];
  if (aksi === 'simpanNilai' && akhir && akhir.aksi === aksi && !akhir.jalan && akhir.data.k === data.k && !data.alasan && !akhir.data.alasan) {
    data.ubah.forEach((c) => { const a = akhir.data.ubah.find((x) => x.nim === c.nim && x.id === c.id); a ? (a.b = c.b) : akhir.data.ubah.push(c); });
  } else S.antre.push({ aksi, data, pesan, coba: 0 });
  simpanAntre();
  proses();
}
function proses() {
  gambarSinkron();
  const a = S.antre[0];
  if (!a || a.jalan || !S.token) return;
  clearTimeout(proses.t);
  a.jalan = true; gambarSinkron();
  panggil(a.aksi, a.data).then(() => {
    S.antre.shift(); simpanAntre();
    if (a.pesan) toast(a.pesan, 'sukses');
    proses();
    if (!S.antre.length) { clearTimeout(proses.s); proses.s = setTimeout(segar, 1500); }
  }, (e) => {
    a.jalan = false; a.coba++;
    if (e.kode === 'SESI') { sesiHabis(); return; }
    if (e.kode === 'JARINGAN' || e.kode === 'SIBUK' || (e.kode === 'GALAT' && a.coba < 4)) {
      // Jeda acak supaya banyak pengguna tidak mencoba lagi pada detik yang sama.
      const jeda = Math.min(60000, 1500 * Math.pow(2, Math.min(a.coba, 6)) * (0.6 + Math.random() * 0.8));
      gambarSinkron();
      proses.t = setTimeout(proses, jeda);
      return;
    }
    S.antre.shift(); simpanAntre();
    modal('Perubahan tidak tersimpan', h`<p>${e.pesan}</p>`, [{ t: 'Muat data terbaru', u: 1, a: 'tutup' }]);
    S.draf = {}; S.nd = {};
    proses();
    segar(true);
  });
}
function gambarSinkron() {
  const el = $('#sinkron'); if (!el) return;
  const a = S.antre[0], n = S.antre.length;
  el.className = 'sinkron' + (a && a.jalan ? ' jalan' : '');
  el.innerHTML = !n ? '' : a.jalan ? ic('loader-circle').r + '<span>Menyimpan</span>' : ic('cloud-off').r + '<span>Menunggu jaringan (' + n + ')</span>';
}

/** Memuat data terbaru di belakang layar tanpa mengganggu orang yang sedang mengetik. */
async function segar(paksa) {
  if (!S.token || !S.D || (S.antre.length && !paksa) || (segar.jalan && !paksa)) return;
  const v = S.versi; segar.jalan = true;
  try {
    const r = await panggil('muat', paksa ? {} : { sidik: S.sidik });
    segar.kali = Date.now();
    if (r.sama || !S.D || (S.versi !== v && !paksa)) return;
    S.D = r.D; S.sidik = r.sidik; simpanLokal();
    const f = document.activeElement, sibuk = $('#dlg').open || (f && /INPUT|TEXTAREA|SELECT/.test(f.tagName)) || Object.keys(S.draf).some((k) => S.draf[k].kotor);
    if (paksa || !sibuk) gambarIsi(true);
  } catch (e) { if (e.kode === 'SESI') sesiHabis(); else if (paksa) toast(e.pesan, 'galat'); } finally { segar.jalan = false; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { proses(); if (Date.now() - (segar.kali || 0) > 120000) segar(); } });
window.addEventListener('online', () => proses());

/** Pekerjaan yang hasilnya harus ditunggu, misalnya membuat sandi. */
async function tunggu(el, fn) {
  if (el && el.disabled) return null;
  const isi = el && el.innerHTML;
  if (el) { el.disabled = true; el.classList.add('memuat'); el.innerHTML = ic('loader-circle').r + ' Memproses'; }
  try { return await fn(); } catch (e) {
    if (e.kode === 'SESI') sesiHabis(); else toast(e.pesan || 'Terjadi gangguan. Coba lagi.', 'galat');
    if (!e.kode) console.error(e);
    return null;
  } finally { if (el && el.isConnected) { el.disabled = false; el.classList.remove('memuat'); el.innerHTML = isi; } }
}

/* ============================================================ KOMPONEN */

function toast(teks, jenis) {
  const d = document.createElement('div');
  d.className = jenis || ''; d.innerHTML = ic(jenis === 'galat' ? 'circle-alert' : 'circle-check').r + '<span>' + esc(teks) + '</span>';
  $('#toast').append(d);
  setTimeout(() => d.remove(), jenis === 'galat' ? 7000 : 3500);
}

let MODAL = {};
function modal(judul, isi, tombol, opsi) {
  const d = $('#dlg'); MODAL = opsi || {};
  d.className = MODAL.lebar ? 'lebar' : '';
  d.innerHTML = h`<form method="dialog" novalidate><div class="dj"><h2 id="dlg-judul">${judul}</h2><button type="button" class="bulat" data-a="tutup" aria-label="Tutup">${ic('x')}</button></div><div class="di">${isi}</div>
    ${tombol && tombol.length ? h`<div class="dk">${tombol.map((t) => h`<button type="${t.kirim ? 'submit' : 'button'}" class="t ${t.u ? 'u' : ''} ${t.b ? 'b' : ''}" data-a="${t.a || 'kirimForm'}">${t.t}</button>`)}</div>` : ''}</form>`.r;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
const tutup = () => { const d = $('#dlg'); if (d.open) d.close(); };
document.addEventListener('submit', (e) => { e.preventDefault(); });

/** Isian standar. t: teks, email, tanggal, angka, area, pilih, banyak, berkas, mhs, centang */
function isian(f, v) {
  const n = 'f-' + f.k, w = f.wajib ? h` <span class="galat" aria-hidden="true">*</span>` : '';
  const a = mentah(`id="${n}" name="${f.k}" data-f="${f.k}" aria-describedby="${n}-s"`);
  const s = h`<span class="pesan-salah" id="${n}-s"></span>`, ket = f.ket ? h`<span class="kecil redup">${f.ket}</span>` : '';
  let el;
  if (f.t === 'banyak') return h`<fieldset class="isian ${f.lebar ? 'lebar' : ''}" data-w="${f.k}" style="border:0;padding:0;margin-inline:0;min-width:0"><legend class="l">${f.l}${w}</legend><div class="pilihan">${f.opsi.map(([x, l]) => h`<label><input type="checkbox" data-f="${f.k}" value="${x}" ${(v || []).includes(x) ? mentah('checked') : ''}>${l}</label>`)}</div>${ket}${s}</fieldset>`;
  if (f.t === 'centang') return h`<label class="centang ${f.lebar ? 'lebar' : ''}"><span>${f.l}</span><input class="sakelar" type="checkbox" role="switch" ${a} ${v ? mentah('checked') : ''}></label>`;
  if (f.t === 'pilih') el = h`<select class="k" ${a}>${f.kosong !== undefined ? h`<option value="">${f.kosong}</option>` : ''}${f.opsi.map((o) => { const [x, l] = Array.isArray(o) ? o : [o, o]; return h`<option value="${x}" ${String(v) === String(x) ? mentah('selected') : ''}>${l}</option>`; })}</select>`;
  else if (f.t === 'area') el = h`<textarea class="k" ${a} rows="3" placeholder="${f.contoh || ''}">${v || ''}</textarea>`;
  else if (f.t === 'mhs') el = h`<input class="k" ${a} list="${n}-d" autocomplete="off" placeholder="Ketik nama atau NIM" value="${v ? labelMhs(v) : ''}"><datalist id="${n}-d">${S.D.mhs.map((m) => h`<option value="${labelMhs(m.nim)}"></option>`)}</datalist>`;
  else if (f.t === 'berkas') {
    const drv = v && v.startsWith('drive:');
    el = h`<div class="jatuh" data-jatuh="${f.k}"><button type="button" class="t" data-a="pilihBerkas" data-k="${f.k}">${ic('cloud-upload')} Pilih berkas</button><input type="file" hidden data-berkas="${f.k}" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"><div class="kecil redup" data-nama="${f.k}" style="margin-bottom:10px">${drv ? h`Berkas tersimpan: ${namaBerkas(v)}` : 'PDF, gambar, Word, atau Excel. Paling besar 10 MB.'}</div><input class="k" type="url" ${a} data-lama="${drv ? v : ''}" placeholder="Atau tempel tautan https" value="${drv ? '' : v || ''}"></div>`;
  } else el = h`<input class="k" ${a} type="${{ email: 'email', tanggal: 'date', sandi: 'password' }[f.t] || 'text'}" ${f.t === 'angka' ? mentah('inputmode="decimal"') : ''} ${f.maks ? mentah('max="' + esc(f.maks) + '"') : ''} placeholder="${f.contoh || ''}" value="${v === undefined || v === null ? '' : v}" ${f.kunci ? mentah('readonly') : ''} autocomplete="off">`;
  return h`<div class="isian ${f.lebar || f.t === 'area' || f.t === 'berkas' ? 'lebar' : ''}" data-w="${f.k}"><label class="l" for="${n}">${f.l}${w}</label>${el}${ket}${s}</div>`;
}
const labelMhs = (nim) => H.mhs(S.D, nim).nama + ' \u2014 ' + nim;
const namaBerkas = (r) => r.startsWith('drive:') ? r.split('~')[1] : r;

function salahDi(k, pesan) {
  const w = $(`[data-w="${k}"]`, $('#dlg')); if (!w) { toast(pesan, 'galat'); return; }
  w.classList.add('salah'); $('.pesan-salah', w).textContent = pesan;
  const i = $('[data-f]', w); if (i) { i.setAttribute('aria-invalid', 'true'); if (!$('[aria-invalid]', $('#dlg')) || $('[aria-invalid]', $('#dlg')) === i) i.focus(); }
}
/** Dialog formulir. simpan(nilai) boleh mengembalikan {k, pesan} untuk menandai isian yang salah. */
function formulir(judul, daftar, nilai, simpan, opsi) {
  opsi = opsi || {}; nilai = nilai || {};
  modal(judul, h`${opsi.atas || ''}<div class="dua">${daftar.map((f) => isian(f, nilai[f.k]))}</div>${opsi.bawah || ''}`, [{ t: 'Batal', a: 'tutup' }, { t: opsi.tombol || 'Simpan', u: 1, kirim: 1 }], { lebar: opsi.lebar, daftar, simpan, tujuan: opsi.tujuan, k: opsi.k });
}
async function kirimForm(el) {
  const M = MODAL, d = $('#dlg'); if (!M.simpan || el.disabled) return;
  $$('.salah', d).forEach((x) => x.classList.remove('salah')); $$('[aria-invalid]', d).forEach((x) => x.removeAttribute('aria-invalid'));
  const v = {}; let salah = false; const cacat = (k, p) => { if (!salah) salahDi(k, p); salah = true; };
  (M.daftar || []).forEach((f) => {
    const e = $(`[data-f="${f.k}"]`, d);
    if (f.t === 'banyak') v[f.k] = $$(`[data-f="${f.k}"]:checked`, d).map((x) => x.value);
    else if (f.t === 'centang') v[f.k] = e.checked;
    else if (f.t === 'mhs') { const m = e.value.match(/(\d{5,15})\s*$/), ada = m && S.D.mhs.some((x) => x.nim === m[1]); v[f.k] = ada ? m[1] : ''; if (e.value && !ada) cacat(f.k, 'Pilih mahasiswa dari daftar.'); }
    else if (f.t === 'berkas') { v[f.k] = e.value.trim() || e.dataset.lama || ''; if (v[f.k] && !v[f.k].startsWith('drive:') && !/^https:\/\/\S+$/.test(v[f.k])) cacat(f.k, 'Tautan harus diawali https.'); }
    else v[f.k] = e.value.trim();
    if (f.t === 'angka' && Number.isNaN(angkaDari(v[f.k]))) cacat(f.k, f.l + ' harus berupa angka.');
    const berkas = f.t === 'berkas' && $(`[data-berkas="${f.k}"]`, d).files[0];
    if (f.wajib && (Array.isArray(v[f.k]) ? !v[f.k].length : !v[f.k]) && !berkas) cacat(f.k, f.l + ' wajib diisi.');
  });
  if (salah) return;
  for (const f of (M.daftar || []).filter((x) => x.t === 'berkas')) {
    const b = $(`[data-berkas="${f.k}"]`, d).files[0]; if (!b) continue;
    const r = await tunggu(el, () => unggah(b, M.tujuan, M.k)); if (!r) return; v[f.k] = r;
  }
  const r = await M.simpan(v, el);
  if (r && r.pesan) salahDi(r.k, r.pesan); else if (r !== false) { if (MODAL === M) tutup(); }
}
async function unggah(berkas, tujuan, k) {
  if (berkas.size > 10 * 1048576) throw { kode: 'VALIDASI', pesan: 'Berkas paling besar 10 MB. Untuk video, isi tautan.' };
  const isi = await new Promise((ya, tidak) => { const r = new FileReader(); r.onload = () => ya(String(r.result).split(',')[1] || ''); r.onerror = () => tidak({ kode: 'VALIDASI', pesan: 'Berkas tidak bisa dibaca.' }); r.readAsDataURL(berkas); });
  return (await panggil('unggah', { tujuan, k, nama: berkas.name, isi })).ref;
}
function tanya(judul, isi, tombol, ya, bahaya) { modal(judul, h`<p>${isi}</p>`, [{ t: 'Batal', a: 'tutup' }, { t: tombol, u: !bahaya, b: bahaya, kirim: 1 }], { simpan: ya }); }

function unduhBlob(blob, nama) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nama; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
const keBlob = (b64, tipe) => { const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: tipe }); };

/** Tautan bukti atau berkas Drive. Berkas dibuka di dalam dialog, bukan tab baru. */
const tombolBerkas = (ref, teks) => !ref ? '' : ref.startsWith('drive:') ? h`<button class="tautan" type="button" data-a="lihatBerkas" data-ref="${ref}">${ic('paperclip')} ${teks || namaBerkas(ref)}</button>` : h`<a class="tautan" href="${ref}" target="_blank" rel="noopener noreferrer">${ic('link')} ${teks || 'Buka tautan'}</a>`;

/* --- Tabel dengan saringan, dihitung di browser --- */
const TABEL = {};
function tabel(id, def) {
  TABEL[id] = def; const f = S.f[id] || (S.f[id] = { q: '', hal: 0 });
  return h`${def.cari || def.saring ? h`<div class="kartu saring">${def.cari ? h`<div class="cari">${ic('search')}<input class="k" type="search" data-i="cariTabel" data-id="${id}" placeholder="${def.cari}" aria-label="${def.cari}" value="${f.q}"></div>` : ''}${(def.saring || []).map((s) => h`<select class="k" data-i="saringTabel" data-id="${id}" data-k="${s.k}" aria-label="${s.l}"><option value="">${s.l}</option>${s.opsi.map((o) => { const [x, l] = Array.isArray(o) ? o : [o, o]; return h`<option value="${x}" ${f[s.k] === x ? mentah('selected') : ''}>${l}</option>`; })}</select>`)}</div>` : ''}<div class="kartu" id="tb-${id}">${isiTabel(id)}</div>`;
}
function isiTabel(id) {
  const T = TABEL[id], f = S.f[id], q = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  let b = T.baris;
  (T.saring || []).forEach((s) => { if (f[s.k]) b = b.filter((r) => { const v = s.dari(r); return Array.isArray(v) ? v.includes(f[s.k]) : String(v) === f[s.k]; }); });
  if (q.length) b = b.filter((r) => { const t = T.teks(r).toLowerCase(); return q.every((x) => t.includes(x)); });
  T.lihat = b;
  if (!b.length) return T.baris.length ? kosong('search', 'Tidak ada data yang cocok dengan pencarian ini.') : T.kosong || kosong('file-text', 'Belum ada data.');
  const per = T.per || 25, maks = Math.ceil(b.length / per) - 1; f.hal = Math.min(f.hal, maks);
  const a = f.hal * per, lihat = b.slice(a, a + per);
  return h`<table class="tb"><thead><tr>${T.kolom.map((k) => h`<th scope="col">${k.l || h`<span class="sr">Aksi</span>`}</th>`)}</tr></thead><tbody>${lihat.map((r) => h`<tr>${T.kolom.map((k, i) => h`<td data-l="${k.l}" class="${i === 0 ? 'pokok' : ''} ${k.l ? '' : 'aksi-td'}">${k.v(r)}</td>`)}</tr>`)}</tbody></table>
    ${b.length > per ? h`<div class="halaman"><span class="kecil redup">Menampilkan ${a + 1}\u2013${a + lihat.length} dari ${b.length}</span><div class="aksi"><button class="t" data-a="halTabel" data-id="${id}" data-d="-1" ${f.hal ? '' : mentah('disabled')}>Sebelumnya</button><button class="t" data-a="halTabel" data-id="${id}" data-d="1" ${f.hal < maks ? '' : mentah('disabled')}>Berikutnya</button></div></div>` : ''}`;
}
const gambarTabel = (id) => { const e = $('#tb-' + id); if (e) e.innerHTML = isiTabel(id).r; };
const kosong = (i, teks, tombol) => h`<div class="kosong"><span class="ubin">${ic(i)}</span><p>${teks}</p>${tombol || ''}</div>`;
const lencana = (t, w) => h`<span class="c ${w || ''}">${t}</span>`;
const dua = (a, b) => h`<div class="tebal">${a}</div><div class="kecil redup">${b}</div>`;
const lencanaHadir = (p) => { const s = H.statusHadir(S.D, p); return p === null ? h`<span class="redup">\u2014</span>` : lencana(pct(p) + ' ' + s.t, s.w); };
const lencanaSesuai = (s) => s ? lencana(s, { Sesuai: 'hijau', Sebagian: 'kuning', 'Tidak Sesuai': 'merah' }[s]) : lencana('Belum diisi', 'kuning');
const W_TINGKAT = { Lokal: 'biru', Nasional: 'ungu', Internasional: 'marun' }, W_PRESTASI = { Menunggu: '', Terverifikasi: 'hijau', 'Perlu Perbaikan': 'kuning' };

/* --- Grafik --- */
function batang(daftar, opsi) {
  opsi = opsi || {}; const maks = opsi.maks || Math.max(1, ...daftar.map((d) => d.n));
  if (!daftar.length) return h`<p class="redup">Belum ada data.</p>`;
  return daftar.map((d) => h`<div class="bt"><div class="l1"><span title="${d.l}">${d.l}</span><b class="angka">${opsi.pct ? pct(d.n) : H.ang(d.n)}</b></div><div class="jl"><i class="${opsi.rendah && d.n !== null && d.n < opsi.rendah ? 'rendah' : ''}" style="width:${d.n === null ? 0 : Math.max(0, d.n) / maks * 100}%"></i></div></div>`);
}
function donat(s) {
  if (!s.total) return h`<p class="redup">Belum ada presensi yang tersimpan.</p>`;
  const b = [['Hadir', s.M, '--seri-m'], ['Tidak hadir', s.TM, '--seri-tm'], ['Dispensasi', s.D, '--seri-d'], ['Sakit', s.S, '--seri-s']], K = 2 * Math.PI * 40; let mulai = 0;
  const p = (n) => H.ang(n / s.total * 100, 1) + '%';
  return h`<div class="donat"><svg viewBox="0 0 100 100" role="img" aria-label="Hadir ${p(s.M)}"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--jalur)" stroke-width="13"/>${b.map(([l, n, w]) => { const L = n / s.total * K, x = h`<circle cx="50" cy="50" r="40" fill="none" stroke="var(${w})" stroke-width="13" stroke-dasharray="${Math.max(0, L - (L > 3 ? 1 : 0))} ${K}" stroke-dashoffset="${-mulai}" transform="rotate(-90 50 50)"><title>${l} ${p(n)}</title></circle>`; mulai += L; return n ? x : ''; })}<text x="50" y="49" text-anchor="middle" font-size="16" font-weight="800" fill="var(--teks)">${H.ang(s.M / s.total * 100, 0)}%</text><text x="50" y="62" text-anchor="middle" font-size="8" fill="var(--redup)">Hadir</text></svg>
    <ul>${b.map(([l, n, w]) => h`<li><span class="titik" style="background:var(${w})"></span>${l}<b class="angka">${p(n)}</b></li>`)}</ul></div>`;
}

/* --- Kalender --- */
function acara(t) {
  const D = S.D, a = D.agenda.filter((x) => t >= x.mulai && t <= x.selesai).map((x) => ({ j: x.jenis, t: x.judul }));
  H.periodeEpbm(D).forEach((P) => { if (t >= P.buka && t <= P.tutup) a.push({ j: 'EPBM', t: H.NAMA_EPBM[P.jenis] }); });
  if (D.peran === 'Dosen' || D.peran === 'Mahasiswa') D.kelas.forEach((K) => { if (H.tanggalRencana(D, K.id).includes(t)) a.push({ j: 'Kelas', t: H.mk(D, K.mk).nama + ' ' + K.nama + ', ' + K.jam }); });
  return a;
}
function kalender() {
  const kini = tglKini(), b = S.kal.b || (S.kal.b = kini.slice(0, 7)), pl = S.kal.p || kini, awal = b + '-01', g = (new Date(awal + 'T00:00:00Z').getUTCDay() + 6) % 7;
  const mulai = H.tambahHari(awal, -g), sel = []; for (let i = 0; i < 42; i++) { const t = H.tambahHari(mulai, i); if (i >= 35 && t.slice(0, 7) !== b) break; sel.push(t); }
  return h`<div class="kartu" id="kal"><div class="kj"><h2>Kalender Akademik</h2><div class="aksi"><button class="bulat" data-a="kalGeser" data-d="-1" aria-label="Bulan sebelumnya">${ic('chevron-left')}</button><span class="kecil tebal">${H.BULAN[b.slice(5) - 1]} ${b.slice(0, 4)}</span><button class="bulat" data-a="kalGeser" data-d="1" aria-label="Bulan berikutnya">${ic('chevron-right')}</button></div></div>
    <div class="kal">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((x) => h`<span>${x}</span>`)}${sel.map((t, i) => { const a = acara(t); return h`<button data-a="kalPilih" data-t="${t}" class="${t.slice(0, 7) !== b ? 'luar' : ''} ${i % 7 === 6 || a.some((x) => x.j === 'Libur') ? 'lbr' : ''} ${t === kini ? 'kini' : ''} ${t === pl && t !== kini ? 'pl' : ''}" aria-label="${H.tgl(t)}${a.length ? ', ' + a.length + ' agenda' : ''}">${Number(t.slice(8))}${a.length ? h`<em>${a.slice(0, 3).map((x) => h`<i class="${x.j}"></i>`)}</em>` : ''}</button>`; })}</div>
    <div style="margin-top:10px"><div class="kecil tebal" style="margin-bottom:6px">${H.namaHari(pl)}, ${H.tgl(pl)}</div>${acara(pl).length ? acara(pl).map((x) => h`<div class="ag"><span>${x.t}</span>${lencana(x.j, { Libur: 'merah', 'Batas nilai': 'kuning', Kelas: 'biru', EPBM: 'ungu' }[x.j])}</div>`) : h`<p class="kecil redup">Tidak ada agenda.</p>`}</div></div>`;
}

/* ============================================================ KERANGKA DAN NAVIGASI */

const MENU = {
  Admin: [['dashboard', 'Dashboard', 'layout-dashboard'], ['kelas', 'Kelas', 'book-open'], ['induk', 'Data Induk', 'database'], ['prestasi', 'Prestasi', 'trophy'], ['epbm', 'EPBM', 'clipboard-pen'], ['ami', 'Bukti AMI', 'folder-check'], ['akun', 'Akun', 'users'], ['dispensasi', 'Dispensasi', 'calendar-check'], ['laporan', 'Laporan', 'file-chart-column'], ['umum', 'Pengumuman', 'megaphone'], ['kontak', 'Kontak', 'contact'], ['notif', 'WhatsApp & Notifikasi', 'message-circle'], ['atur', 'Pengaturan', 'settings']],
  Dosen: [['dashboard', 'Dashboard', 'layout-dashboard'], ['kelas', 'Kelas Saya', 'book-open'], ['laporan', 'Laporan', 'file-chart-column'], ['umum', 'Pengumuman', 'megaphone']],
  Kaprodi: [['dashboard', 'Dashboard Prodi', 'layout-dashboard'], ['kelas', 'Monitoring Kelas', 'book-open'], ['cpl', 'Capaian CPL', 'target'], ['ami', 'Bukti AMI', 'folder-check'], ['prestasi', 'Prestasi & Dispensasi', 'trophy'], ['laporan', 'Laporan', 'file-chart-column'], ['umum', 'Pengumuman', 'megaphone']],
  Mahasiswa: [['dashboard', 'Beranda', 'layout-dashboard'], ['kelas', 'Kelas Saya', 'book-open'], ['epbm', 'Isi EPBM', 'clipboard-pen'], ['prestasi', 'Prestasi Saya', 'trophy'], ['umum', 'Pengumuman', 'megaphone']]
};
const SINGKAT = { 'Dashboard Prodi': 'Dashboard', 'Monitoring Kelas': 'Kelas', 'Kelas Saya': 'Kelas', 'Data Induk': 'Data', 'Prestasi & Dispensasi': 'Prestasi', 'Prestasi Saya': 'Prestasi', Pengumuman: 'Info', 'Capaian CPL': 'CPL', 'Bukti AMI': 'AMI', 'Isi EPBM': 'EPBM' };

function ke(hal, opsi) {
  opsi = opsi || {};
  S.hal = hal; S.panel = '';
  tutup(); gambarPanel();
  if (!opsi.kembali) { try { history.pushState({ hal }, ''); } catch (e) { /* mode tertentu melarang riwayat */ } }
  gambarIsi(); window.scrollTo(0, 0);
}
window.addEventListener('popstate', (e) => { if (S.D && e.state && e.state.hal) ke(e.state.hal, { kembali: true }); });

function gambar() {
  if (!S.D) return gambarMasuk();
  const m = MENU[S.D.peran], b = m.length > 5 ? m.slice(0, 4) : m, u = S.D.saya;
  $('#app').innerHTML = h`<div class="kerangka ${GUDANG.ambil('ciut') ? 'ciut' : ''}">
    <aside class="samping"><div class="mk"><span>${ic('graduation-cap')}</span><b>SIMONEV-Ajar</b><small>Monitoring Pembelajaran</small></div><nav aria-label="Menu utama">${m.map(([n, l, i]) => h`<button data-a="ke" data-n="${n}">${ic(i)} ${l}</button>`)}</nav><div class="luar"><button data-a="keluar">${ic('log-out')} Keluar</button></div></aside>
    <div><header class="atas"><button class="bulat hanya-lebar" data-a="ciut" aria-label="Buka atau tutup menu">${ic('menu')}</button><div class="judul"><span class="merek">${ic('graduation-cap')}<span>SIMONEV-Ajar</span></span><span class="nama-hal"></span></div>
      <button class="sinkron" id="sinkron" data-a="sinkron" aria-live="polite"></button><div class="cari">${ic('search')}<input class="k" type="search" data-i="cariMenu" placeholder="Cari menu atau kelas" aria-label="Cari menu atau kelas"></div>
      <button class="bulat" data-a="panel" data-p="lonceng" aria-label="Pemberitahuan">${ic('bell')}<span class="hitung" hidden></span></button>
      <button class="saya" data-a="panel" data-p="saya" aria-label="Menu akun"><span class="inisial">${inisial(u.nama)}</span><span class="teks"><b>${u.nama}</b><small>${S.D.peran === 'Admin' ? 'Admin / Tim MD' : S.D.peran}</small></span></button></header>
      <div id="panel"></div><main id="isi" tabindex="-1"></main></div>
    <nav class="bawah" aria-label="Menu bawah">${b.map(([n, l, i]) => h`<button data-a="ke" data-n="${n}">${ic(i)}<span>${SINGKAT[l] || l}</span></button>`)}${m.length > 5 ? h`<button data-a="panel" data-p="lain">${ic('ellipsis')}<span>Lainnya</span></button>` : ''}</nav></div>`.r;
  gambarIsi(); gambarSinkron();
}

function gambarIsi(tetap) {
  if (!S.D) return;
  const m = MENU[S.D.peran]; let x = m.find((y) => y[0] === S.hal.n);
  if (!x) { S.hal = { n: 'dashboard' }; x = m[0]; }
  $$('[data-a="ke"][data-n]', $('.samping')).concat($$('.bawah [data-n]')).forEach((b) => { const on = b.dataset.n === S.hal.n; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  $('.nama-hal').textContent = x[1];
  let isi;
  try { isi = HAL[S.hal.n](); } catch (e) { console.error(e); isi = h`<div class="kartu">${kosong('triangle-alert', 'Halaman ini gagal ditampilkan. Muat ulang datanya.', h`<button class="t u" data-a="muatUlang">Muat ulang</button>`)}</div>`; }
  const arsip = S.D.sem.aktif ? '' : h`<div class="info kuning">${ic('history')}<div>Anda melihat arsip <b>${S.D.sem.nama}</b>. Data hanya bisa dibaca. <button class="tautan" data-a="gantiSemester" data-id="">Kembali ke semester aktif</button></div></div>`;
  $('#isi').innerHTML = satu([arsip, isi]);
  const n = pemberitahuan().filter((p) => p.baru).length, l = $('.hitung'); l.hidden = !n; l.textContent = n;
  if (!tetap) $('#isi').focus({ preventScroll: true });
}

function pemberitahuan() {
  const D = S.D, lihat = GUDANG.ambil('lihat.' + D.saya.id) || '', a = [];
  if (D.peran === 'Dosen') D.kelas.forEach((K) => { const u = H.usulanDispen(D, K.id).length; if (u) a.push({ i: 'calendar-check', t: u + ' usulan dispensasi', s: H.label(D, K), hal: { n: 'kelas', id: K.id, tab: 'presensi' }, baru: 1 }); });
  if (D.peran === 'Admin') { const n = D.prestasi.filter((p) => p.status === 'Menunggu').length; if (n) a.push({ i: 'trophy', t: n + ' prestasi menunggu verifikasi', s: 'Periksa bukti yang diajukan mahasiswa', hal: { n: 'prestasi' }, baru: 1 }); }
  if (D.peran === 'Mahasiswa') D.prestasi.filter((p) => p.status === 'Perlu Perbaikan').forEach((p) => a.push({ i: 'trophy', t: 'Prestasi perlu perbaikan', s: p.kegiatan, hal: { n: 'prestasi' }, baru: 1 }));
  a.push(...pemberitahuanEpbm());
  D.umum.filter((p) => p.aktif && p.tanggal <= tglKini()).slice(0, 8).forEach((p) => a.push({ i: 'megaphone', t: p.judul, s: H.tgl(p.tanggal), hal: { n: 'umum' }, baru: p.tanggal + p.id > lihat }));
  return a;
}
function gambarPanel(cari) {
  const el = $('#panel'); if (!el) return;
  const D = S.D, P = S.panel, brs = (i, l, a, d, s) => h`<button class="b" data-a="${a}" ${mentah(Object.keys(d || {}).map((k) => 'data-' + k + '="' + esc(d[k]) + '"').join(' '))}>${ic(i)}<span style="min-width:0"><span class="tebal">${l}</span>${s ? h`<br><span class="kecil redup">${s}</span>` : ''}</span></button>`;
  const hal = (x) => ({ hal: JSON.stringify(x) });
  let isi = '';
  if (P === 'lonceng') { const a = pemberitahuan(); isi = a.length ? a.map((x) => brs(x.i, x.t, 'keHal', hal(x.hal), x.s)) : h`<p class="redup" style="padding:12px">Belum ada pemberitahuan.</p>`; }
  if (P === 'lain') isi = MENU[D.peran].slice(4).map(([n, l, i]) => brs(i, l, 'ke', { n })).concat(brs('log-out', 'Keluar', 'keluar'));
  if (P === 'saya') isi = [h`<div style="padding:8px 10px"><b>${D.saya.nama}</b><div class="kecil redup">${D.saya.nim || D.saya.email}</div></div>`,
    D.saya.peran.filter((p) => p !== D.peran).map((p) => brs('arrow-left-right', 'Beralih ke ' + p, 'gantiPeran', { p })), brs(document.documentElement.dataset.tema === 'gelap' ? 'sun' : 'moon', document.documentElement.dataset.tema === 'gelap' ? 'Mode terang' : 'Mode gelap', 'tema'), brs('refresh-cw', 'Muat ulang data', 'muatUlang'), bisaPasang() ? brs('smartphone', 'Pasang aplikasi', 'pasangApp') : '', brs('key-round', 'Ganti kata sandi', 'gantiSandi'), brs('log-out', 'Keluar', 'keluar')];
  if (P === 'cari') {
    const q = cari.toLowerCase(), m = MENU[D.peran].filter((x) => x[1].toLowerCase().includes(q)).map(([n, l, i]) => brs(i, l, 'ke', { n })), k = D.kelas.filter((K) => H.label(D, K).toLowerCase().includes(q)).slice(0, 8).map((K) => brs('book-open', H.mk(D, K.mk).nama, 'keHal', hal({ n: 'kelas', id: K.id }), K.mk + ' ' + K.nama + ', ' + K.hari + ' ' + K.jam));
    isi = m.concat(k); if (!isi.length) isi = h`<p class="redup" style="padding:12px">Tidak ada menu atau kelas yang cocok.</p>`;
  }
  el.innerHTML = P ? h`<div class="panel" ${P === 'lain' ? mentah('style="top:auto;bottom:70px;position:fixed"') : mentah('style="position:fixed"')}>${isi}</div>`.r : '';
}

/* ============================================================ MASUK */

function gambarMasuk() {
  const M = S.masuk;
  const sandi = (id, l, ac) => h`<div class="isian" data-w="${id}"><label class="l" for="${id}">${l}</label><div class="mata"><input class="k" type="password" id="${id}" autocomplete="${ac}" data-i="ketikSandi"><button type="button" class="bulat" data-a="mata" aria-label="Tampilkan kata sandi">${ic('eye')}</button></div><span class="pesan-salah" role="alert"></span></div>`;
  const syarat = h`<ul class="syarat" id="syarat"><li>${ic('check')} Minimal 8 karakter</li><li>${ic('check')} Memuat huruf dan angka</li><li>${ic('check')} Kedua isian sama</li></ul>`;
  const isi = {
    masuk: h`<h1 style="font-size:24px">Masuk</h1><p class="redup" style="margin:4px 0 24px">Gunakan NIM untuk mahasiswa atau email terdaftar untuk dosen, kaprodi, dan admin.</p>
      <div class="isian" data-w="identitas"><label class="l" for="identitas">NIM atau email</label><input class="k" id="identitas" autocomplete="username" autocapitalize="none" spellcheck="false" value="${S.identitas || ''}"></div>${sandi('sandi', 'Kata sandi', 'current-password')}
      <div style="text-align:right;margin-top:-12px"><button type="button" class="tautan" data-a="lupa">Lupa kata sandi</button></div><button class="t u penuh" data-a="masuk" type="submit">Masuk</button>`,
    lupa: h`<h1 style="font-size:24px">Lupa kata sandi</h1><p class="redup" style="margin:4px 0 24px">Tautan untuk membuat sandi baru dikirim ke email akun Anda.</p><div class="isian" data-w="identitas"><label class="l" for="identitas">NIM atau email</label><input class="k" id="identitas" autocapitalize="none" value="${S.identitas || ''}"><span class="pesan-salah" role="alert"></span></div><button class="t u penuh" data-a="kirimLupa" type="submit">Kirim tautan</button><button type="button" class="tautan" data-a="keMasuk">${ic('arrow-left')} Kembali ke halaman masuk</button>`,
    baru: h`<h1 style="font-size:24px">Buat kata sandi baru</h1><p class="redup" style="margin:4px 0 24px">${S.kodeReset ? 'Kata sandi lama tidak berlaku lagi setelah ini.' : 'Sandi awal hanya untuk masuk pertama kali.'}</p>${sandi('s1', 'Kata sandi baru', 'new-password')}${sandi('s2', 'Ulangi kata sandi baru', 'new-password')}${syarat}<button class="t u penuh" data-a="simpanSandi" type="submit">Simpan kata sandi</button>`
  }[M];
  $('#app').innerHTML = h`<div class="masuk"><section class="masuk-kiri"><svg class="lintasan" viewBox="0 0 600 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true"><rect x="60" y="60" width="480" height="780" rx="240"/><rect x="100" y="100" width="400" height="700" rx="200"/><rect x="140" y="140" width="320" height="620" rx="160"/><rect x="180" y="180" width="240" height="540" rx="120" stroke-dasharray="10 10"/><path d="M60 450h120M420 450h120"/></svg><div class="mk"><span>${ic('graduation-cap')}</span>SIMONEV-Ajar</div><p class="slogan">Satu tempat terpadu untuk presensi, jurnal mengajar, nilai, dan prestasi Prodi Pendidikan Kepelatihan Olahraga.</p><p class="kaki kecil">Fakultas Pendidikan Olahraga dan Kesehatan</p></section><section class="masuk-kanan"><form novalidate>${isi}</form></section></div>`.r;
}
const salahMasuk = (id, p) => { const w = $(`[data-w="${id}"]`); w.classList.add('salah'); $('.pesan-salah', w).textContent = p; };

function terimaMasuk(r) {
  S.token = r.token; S.habis = Date.now() + 5.9 * 3600000;
  if (r.wajib) { S.D = null; S.masuk = 'baru'; S.kodeReset = ''; return gambar(); }
  S.D = r.muat.D; S.sidik = r.muat.sidik; S.hal = { n: 'dashboard' }; S.draf = {}; S.nd = {}; S.f = {}; S.mod = {}; S.pilih = {}; S.kodeReset = '';
  S.antre = (GUDANG.ambil(kunciAntre()) || []).map((a) => Object.assign(a, { coba: 0 }));
  try { history.replaceState({ hal: S.hal }, ''); } catch (e) { /* abaikan */ }
  simpanLokal(); gambar(); window.scrollTo(0, 0); proses(); siapkanModul();
}
function sesiHabis() {
  if (!S.D) return;
  S.identitas = S.D.saya.nim || S.D.saya.email; S.D = null; S.token = null; S.mod = {}; S.pilih = {}; S.masuk = 'masuk';
  clearTimeout(simpanLokal.t); GUDANG.taruh('data', null); tutup(); gambar(); toast('Sesi berakhir. Silakan masuk lagi.' + (S.antre.length ? ' Perubahan yang belum terkirim tetap disimpan.' : ''), 'galat');
}

/* ============================================================ DASHBOARD */

const GAMBAR = mentah('<svg class="gb" viewBox="0 0 220 130" aria-hidden="true"><ellipse cx="112" cy="121" rx="100" ry="6" fill="#8B1A2B" opacity=".12"/><rect x="30" y="98" width="108" height="21" rx="4" fill="#8B1A2B"/><rect x="38" y="102" width="100" height="13" fill="#fff"/><path d="M42 106h92M42 110h92" stroke="#D9C5C8"/><rect x="42" y="77" width="94" height="21" rx="4" fill="#D99A2B"/><rect x="42" y="81" width="86" height="13" fill="#fff"/><path d="M46 85h78M46 89h78" stroke="#E5D9BF"/><rect x="34" y="56" width="100" height="21" rx="4" fill="#B5495B"/><rect x="42" y="60" width="92" height="13" fill="#fff"/><path d="M46 64h84M46 68h84" stroke="#D9C5C8"/><g fill="#2F7D4F"><path d="M20 82c-12-14-10-30 0-38 8 12 8 26 0 38z"/><path d="M20 84c2-16 12-26 24-26-2 16-12 26-24 26z"/></g><path d="M8 90h24l-3 29H11z" fill="#fff" stroke="#D8DDE2" stroke-width="2"/><rect x="172" y="44" width="10" height="9" rx="2" fill="#52606D"/><path d="M196 56l6-6" stroke="#52606D" stroke-width="5" stroke-linecap="round"/><circle cx="177" cy="84" r="33" fill="#8B1A2B"/><circle cx="177" cy="84" r="26" fill="#fff"/><path d="M177 62v5M177 101v5M155 84h5M194 84h5" stroke="#52606D" stroke-width="2.5" stroke-linecap="round"/><path d="M177 84l10-13" stroke="#C53030" stroke-width="3" stroke-linecap="round"/><circle cx="177" cy="84" r="3.5" fill="#1F2933"/><path d="M58 40a11 11 0 1 1 9 11h-2l-2 5h-9l2-6z" transform="translate(28 -2)" fill="#F0B94A"/><circle cx="96" cy="38" r="5" fill="#fff"/><path d="M106 32h16v8h-16z" fill="#F0B94A"/></svg>');

const spanduk = (ket, tombol) => { const j = new Date().getHours(); return h`<section class="spanduk"><div><div class="tebal">Selamat ${j < 11 ? 'pagi' : j < 15 ? 'siang' : j < 18 ? 'sore' : 'malam'},</div><div class="nama">${S.D.saya.nama.split(',')[0]}!</div><p>${ket}</p>${tombol}</div>${GAMBAR}</section>`; };
const tombolKe = (hal, t, i, u) => h`<button class="t ${u ? 'u' : ''}" data-a="keHal" data-hal="${JSON.stringify(hal)}">${i ? ic(i) : ''} ${t}</button>`;
const angkaKartu = (a) => h`<div class="grid angka-kartu">${a.map(([i, l, n, k], x) => h`<div class="kartu ak"><span class="ubin w${x + 1}">${ic(i)}</span><div><div class="kecil redup">${l}</div><div class="n">${n}</div><div class="kecil tebal ket${x + 1}">${k}</div></div></div>`)}</div>`;
const akses = (a) => h`<div class="kartu"><div class="kj"><h2>Akses Cepat</h2></div><div class="akses">${a.map(([l, i, hal], x) => h`<button data-a="keHal" data-hal="${JSON.stringify(hal)}"><span class="ubin w${x % 5 + 1}">${ic(i)}</span>${l}</button>`)}</div></div>`;
const kartuUmum = () => { const a = S.D.umum.filter((p) => p.aktif && p.tanggal <= tglKini()).slice(0, 3); return h`<div class="kartu"><div class="kj"><h2>Pengumuman</h2><button class="tautan" data-a="ke" data-n="umum">Lihat semua</button></div>${a.length ? a.map((p, i) => h`<div class="umum"><span class="ubin w${i + 1}">${ic('megaphone')}</span><div><h3>${p.judul}</h3><p class="kecil redup potong">${p.isi}</p><div class="tgl">${H.tgl(p.tanggal)}</div></div></div>`) : kosong('megaphone', 'Belum ada pengumuman.')}</div>`; };
const kartuDonat = (kelas) => h`<div class="kartu"><div class="kj"><h2>Kehadiran</h2></div>${donat(H.sebaranHadir(S.D, kelas))}</div>`;
const kelasPendek = (K) => K.mk + ' ' + K.nama + ' \u00B7 ' + H.mk(S.D, K.mk).nama;
const jadwal = (K) => K.hari + ' ' + K.jam + (K.ruang ? ', ' + K.ruang : '');
function kartuBatang(judul, daftar, opsi) { const x = daftar.filter((d) => d.n !== null).sort((a, b) => a.n - b.n), b = x.slice(0, 8); return h`<div class="kartu"><div class="kj"><h2>${judul}</h2>${x.length > 8 ? h`<span class="kecil redup">8 terendah dari ${x.length} kelas</span>` : ''}</div>${batang(b, opsi)}</div>`; }
function kartuHuruf(kelas) {
  const n = {}; let t = 0; H.HURUF.forEach((x) => { n[x] = 0; });
  kelas.forEach((K) => H.peserta(S.D, K.id).forEach((r) => { const v = H.nilai(S.D, K.id, r).huruf; if (v) { n[v]++; t++; } }));
  const m = Math.max(1, ...Object.values(n));
  return h`<div class="kartu"><div class="kj"><h2>Sebaran nilai huruf</h2></div>${t ? h`<div class="tegak">${H.HURUF.map((x) => h`<div><span class="angka">${n[x]}</span><i style="height:${n[x] / m * 130}px"></i><b>${x}</b></div>`)}</div>` : h`<p class="redup">Belum ada nilai yang lengkap.</p>`}</div>`;
}
const pertemuanTerlewat = (K) => { const D = S.D, l = H.tanggalRencana(D, K.id).filter((t) => t < D.hariIni).length; return Math.max(0, l - H.terlaksana(D, K.id).length) + (H.ix(D).jurnal[K.id] || []).filter((j) => !j.materi).length; };

const DASH = {
  Dosen() {
    const D = S.D, K = D.kelas, kini = K.filter((k) => k.hari.split(', ').includes(H.namaHari(tglKini())) && !H.selesai(D, k.id)).sort((a, b) => a.jam < b.jam ? -1 : 1);
    const sudah = (k) => (H.ix(D).jurnal[k.id] || []).some((j) => j.tgl === tglKini()), next = kini.find((k) => !sudah(k)), nim = new Set(D.psr.map((p) => p.nim)), tl = K.reduce((a, k) => a + H.terlaksana(D, k.id).length, 0), n = K.reduce((a, k) => a + k.n, 0), ks = H.kesesuaian(D, K);
    return [spanduk(next ? 'Kelas berikutnya: ' + H.mk(D, next.mk).nama + ' ' + next.nama + ' pukul ' + next.jam + (next.ruang ? ' di ' + next.ruang : '') + '.' : 'Tidak ada presensi yang menunggu hari ini.', tombolKe(next ? { n: 'kelas', id: next.id, tab: 'presensi' } : { n: 'kelas' }, next ? 'Isi presensi' : 'Buka kelas', 'clipboard-check', 1)),
      angkaKartu([['book-open', 'Kelas Diampu', K.length, D.sem.nama], ['users', 'Mahasiswa', nim.size, 'Peserta kelas'], ['calendar-check', 'Pertemuan', tl + '/' + n, 'Sudah terlaksana'], ['user-check', 'Kehadiran', pct(H.rataHadir(D, K)), 'Rata-rata kelas'], ['file-text', 'Kesesuaian RPS', pct(ks), 'Pertemuan sesuai']]),
      h`<div class="grid g21"><div class="kartu"><div class="kj"><h2>Kelas Hari Ini</h2><button class="tautan" data-a="ke" data-n="kelas">Lihat semua kelas</button></div>${kini.length ? h`<table class="tb"><thead><tr><th>Mata kuliah</th><th>Jam</th><th>Ruang</th><th>Pertemuan</th><th>Presensi</th><th><span class="sr">Aksi</span></th></tr></thead><tbody>${kini.map((k) => h`<tr><td class="pokok">${dua(H.mk(D, k.mk).nama, k.mk + ' ' + k.nama)}</td><td data-l="Jam">${k.jam}</td><td data-l="Ruang">${k.ruang}</td><td data-l="Pertemuan">${H.terlaksana(D, k.id).length} / ${k.n}</td><td data-l="Presensi">${sudah(k) ? lencana('Sudah diisi', 'hijau') : lencana('Belum diisi', 'kuning')}</td><td class="aksi-td">${tombolKe({ n: 'kelas', id: k.id, tab: 'presensi' }, 'Buka')}</td></tr>`)}</tbody></table>` : kosong('calendar-days', 'Tidak ada kelas yang dijadwalkan hari ini.')}</div>${kartuUmum()}</div>`,
      h`<div class="grid g3">${kalender()}${akses([['Presensi', 'clipboard-check', { n: 'kelas', tuju: 'presensi' }], ['Nilai', 'award', { n: 'kelas', tuju: 'nilai' }], ['Bobot', 'percent', { n: 'kelas', tuju: 'bobot' }], ['RPS', 'list-checks', { n: 'kelas', tuju: 'rps' }], ['Bukti AMI', 'folder-check', { n: 'kelas', tuju: 'ami' }], ['EPBM', 'clipboard-pen', { n: 'kelas', tuju: 'epbm' }], ['Laporan', 'file-chart-column', { n: 'laporan' }]])}${kartuDonat(K)}</div>`,
      h`<div class="grid g2">${kartuBatang('Kehadiran rata-rata per kelas', K.map((k) => ({ l: kelasPendek(k), n: H.rataHadir(D, [k]) })), { maks: 100, pct: 1, rendah: 70 })}${kartuHuruf(K)}</div>`];
  },
  Admin() {
    const D = S.D, K = D.kelas, b = K.filter((k) => H.kurang(D, k.id).length), P = D.prestasi.filter((p) => p.status === 'Menunggu').length, kn = D.akun.filter((a) => a.kunci > Date.now()).length;
    return [spanduk(K.length ? K.length - b.length + ' dari ' + K.length + ' kelas sudah dikelola.' : 'Mulai dengan mengisi akun dosen, data mahasiswa, lalu kelas.', tombolKe({ n: K.length ? 'kelas' : 'akun' }, K.length ? 'Kelola kelas' : 'Tambah akun dosen', 'book-open', 1)),
      angkaKartu([['book-open', 'Kelas Aktif', K.length, D.sem.nama], ['users', 'Dosen', D.dosen.filter((d) => d.aktif).length, 'Akun aktif'], ['graduation-cap', 'Mahasiswa', D.mhs.filter((m) => m.status === 'Aktif').length, 'Status aktif'], ['trophy', 'Prestasi Menunggu', P, 'Perlu diverifikasi'], ['lock', 'Akun Terkunci', kn, 'Salah sandi 5 kali']]),
      h`<div class="grid g21"><div class="kartu"><div class="kj"><h2>Kelas yang Belum Dikelola</h2><button class="tautan" data-a="ke" data-n="kelas">Lihat semua kelas</button></div>${b.length ? h`<table class="tb"><thead><tr><th>Mata kuliah</th><th>Dosen</th><th>Jadwal</th><th>Yang kurang</th></tr></thead><tbody>${b.slice(0, 6).map((k) => h`<tr><td class="pokok"><button class="tautan" data-a="keHal" data-hal="${JSON.stringify({ n: 'kelas', id: k.id })}">${kelasPendek(k)}</button></td><td data-l="Dosen">${H.namaDosen(D, k) || lencana('Belum ada', 'merah')}</td><td data-l="Jadwal">${k.hari} ${k.jam}</td><td data-l="Yang kurang">${H.kurang(D, k.id).join(', ')}</td></tr>`)}</tbody></table>` : kosong('circle-check', K.length ? 'Semua kelas sudah dikelola.' : 'Belum ada kelas untuk semester ini.')}</div>${kartuUmum()}</div>`,
      h`<div class="grid g3">${kalender()}${akses([['Data Induk', 'database', { n: 'induk' }], ['Kelas', 'book-open', { n: 'kelas' }], ['Akun', 'users', { n: 'akun' }], ['EPBM', 'clipboard-pen', { n: 'epbm' }], ['Bukti AMI', 'folder-check', { n: 'ami' }], ['Laporan', 'file-chart-column', { n: 'laporan' }]])}${kartuDonat(K)}</div>`,
      h`<div class="grid g2">${kartuBatang('Kehadiran rata-rata per kelas', K.map((k) => ({ l: kelasPendek(k), n: H.rataHadir(D, [k]) })), { maks: 100, pct: 1, rendah: 70 })}${kartuBatang('Kesesuaian RPS per kelas', K.map((k) => ({ l: kelasPendek(k), n: H.kesesuaian(D, [k]) })), { maks: 100, pct: 1, rendah: 70 })}</div>`];
  },
  Kaprodi() {
    const D = S.D, K = D.kelas, b = K.filter((k) => !H.kurang(D, k.id).length).length, V = D.prestasi.filter((p) => p.status === 'Terverifikasi');
    const m = []; K.forEach((k) => { const q = H.kurang(D, k.id), r = H.rataHadir(D, [k]), l = pertemuanTerlewat(k); if (q.length) m.push([k, 'Kurang: ' + q.join(', '), 'Belum Dikelola', 'merah']); else if (r !== null && r <= 70) m.push([k, 'Kehadiran rata-rata ' + pct(r), 'Perlu perhatian', 'merah']); else if (l) m.push([k, l + ' pertemuan belum diisi jurnalnya', 'Tertunda', 'kuning']); });
    const th = Array.from(new Set(V.map((p) => p.tanggal.slice(0, 4)))).sort().slice(-4), jm = (t, x) => V.filter((p) => p.tanggal.startsWith(t) && p.tingkat === x).length, mx = Math.max(1, ...th.map((t) => V.filter((p) => p.tanggal.startsWith(t)).length));
    return [spanduk(b + ' dari ' + K.length + ' kelas sudah dikelola.', tombolKe({ n: 'kelas' }, 'Lihat monitoring kelas', 'eye', 1)),
      angkaKartu([['book-open', 'Kelas Dikelola', b + '/' + K.length, D.sem.nama], ['user-check', 'Kehadiran', pct(H.rataHadir(D, K)), 'Rata-rata mahasiswa'], ['file-text', 'Kesesuaian RPS', pct(H.kesesuaian(D, K)), 'Semua kelas'], ['trophy', 'Prestasi', V.length, 'Terverifikasi'], ['folder-check', 'Bukti AMI', pct(H.rataBukti(D, K)), 'Rata-rata kelengkapan']]),
      h`<div class="grid g21"><div class="kartu"><div class="kj"><h2>Kelas yang Perlu Perhatian</h2><button class="tautan" data-a="ke" data-n="kelas">Lihat semua</button></div>${m.length ? h`<table class="tb"><thead><tr><th>Mata kuliah</th><th>Dosen</th><th>Masalah</th><th>Status</th></tr></thead><tbody>${m.slice(0, 6).map(([k, t, s, w]) => h`<tr><td class="pokok"><button class="tautan" data-a="keHal" data-hal="${JSON.stringify({ n: 'kelas', id: k.id })}">${kelasPendek(k)}</button></td><td data-l="Dosen">${H.namaDosen(D, k) || 'Belum ada'}</td><td data-l="Masalah">${t}</td><td data-l="Status">${lencana(s, w)}</td></tr>`)}</tbody></table>` : kosong('circle-check', 'Tidak ada kelas yang perlu perhatian.')}</div>${kartuUmum()}</div>`,
      h`<div class="grid g3">${kalender()}${akses([['Monitoring', 'book-open', { n: 'kelas' }], ['Capaian CPL', 'target', { n: 'cpl' }], ['Bukti AMI', 'folder-check', { n: 'ami' }], ['Prestasi', 'trophy', { n: 'prestasi', tab: 'prestasi' }], ['Dispensasi', 'calendar-check', { n: 'prestasi', tab: 'dispensasi' }], ['Laporan', 'file-chart-column', { n: 'laporan' }]])}${kartuDonat(K)}</div>`,
      h`<div class="grid g2">${kartuCpl()}${kartuPasangan(K)}</div>`,
      h`<div class="grid g2">${kartuBatang('Kehadiran rata-rata per kelas', K.map((k) => ({ l: kelasPendek(k), n: H.rataHadir(D, [k]) })), { maks: 100, pct: 1, rendah: 70 })}${kartuBatang('Kesesuaian RPS per kelas', K.map((k) => ({ l: kelasPendek(k), n: H.kesesuaian(D, [k]) })), { maks: 100, pct: 1, rendah: 70 })}${kartuHuruf(K)}
        <div class="kartu"><div class="kj"><h2>Prestasi menurut tingkat</h2></div>${th.length ? [th.map((t) => h`<div class="bt"><div class="l1"><span>${t}</span><b>${V.filter((p) => p.tanggal.startsWith(t)).length}</b></div><div class="jl">${[['Lokal', '#E3A3AC'], ['Nasional', '#C0566A'], ['Internasional', '#8B1A2B']].map(([x, w]) => jm(t, x) ? h`<i title="${x} ${jm(t, x)}" style="width:${jm(t, x) / mx * 100}%;background:${w}"></i>` : '')}</div><div class="kecil redup">Lokal ${jm(t, 'Lokal')}, Nasional ${jm(t, 'Nasional')}, Internasional ${jm(t, 'Internasional')}</div></div>`)] : h`<p class="redup">Belum ada prestasi terverifikasi.</p>`}</div></div>`];
  },
  Mahasiswa() {
    const D = S.D, K = D.kelas, t = K.filter((k) => k.terbit).length;
    return [spanduk(t + ' dari ' + K.length + ' nilai kelas sudah terbit.', tombolKe({ n: 'kelas' }, 'Lihat kelas saya', 'book-open', 1)),
      angkaKartu([['book-open', 'Kelas Diikuti', K.length, D.sem.nama], ['award', 'Nilai Terbit', t + '/' + K.length, 'Semester ini'], ['trophy', 'Prestasi', D.prestasi.filter((p) => p.status === 'Terverifikasi').length, 'Terverifikasi'], ['user-check', 'Kehadiran', pct(H.rataHadir(D, K)), 'Rata-rata kelas']]), infoEpbmMhs(),
      h`<div class="grid g21"><div class="kartu"><div class="kj"><h2>Kelas dan Nilai</h2></div>${K.length ? h`<table class="tb"><thead><tr><th>Mata kuliah</th><th>Jadwal</th><th>Kehadiran</th><th>Nilai</th></tr></thead><tbody>${K.map((k) => { const r = H.peserta(D, k.id)[0]; return h`<tr><td class="pokok"><button class="tautan" data-a="keHal" data-hal="${JSON.stringify({ n: 'kelas', id: k.id })}">${kelasPendek(k)}</button></td><td data-l="Jadwal">${k.hari} ${k.jam}</td><td data-l="Kehadiran">${lencanaHadir(H.hadir(D, k.id, r).pct)}</td><td data-l="Nilai">${k.terbit ? h`<b>${H.nilai(D, k.id, r).huruf}</b>` : lencana('Belum terbit')}</td></tr>`; })}</tbody></table>` : kosong('book-open', 'Anda belum terdaftar di kelas mana pun.')}</div>${kartuUmum()}</div>`,
      h`<div class="grid g3">${kalender()}${akses([['Kelas Saya', 'book-open', { n: 'kelas' }], ['Isi EPBM', 'clipboard-pen', { n: 'epbm' }], ['Prestasi', 'trophy', { n: 'prestasi' }], ['Pengumuman', 'megaphone', { n: 'umum' }]])}${kartuDonat(K)}</div>`];
  }
};

/* ============================================================ HALAMAN */

const kepala = (j, k, aksi) => h`<div class="kepala"><div><h1>${j}</h1>${k ? h`<p class="redup kecil">${k}</p>` : ''}</div>${aksi ? h`<div class="aksi">${aksi}</div>` : ''}</div>`;
const tb = (a, t, i, u, d) => h`<button class="t ${u ? 'u' : ''}" data-a="${a}" ${mentah(Object.keys(d || {}).map((k) => 'data-' + k + '="' + esc(d[k]) + '"').join(' '))}>${i ? ic(i) : ''} ${t}</button>`;
const tik = (a, l, i, d) => h`<button class="t ik" data-a="${a}" aria-label="${l}" title="${l}" ${mentah(Object.keys(d || {}).map((k) => 'data-' + k + '="' + esc(d[k]) + '"').join(' '))}>${ic(i)}</button>`;
const tabs = (daftar, aktif) => h`<div class="tab" role="tablist">${daftar.map(([k, l]) => h`<button role="tab" aria-selected="${k === aktif ? 'true' : 'false'}" class="${k === aktif ? 'on' : ''}" data-a="tab" data-k="${k}">${l}</button>`)}</div>`;
const tahunPrestasi = () => Array.from(new Set(S.D.prestasi.map((p) => p.tanggal.slice(0, 4)))).sort().reverse();
const unik = (a) => Array.from(new Set(a.filter(Boolean))).sort();
const pilihSemester = () => h`<select class="k" style="width:auto;min-height:44px" data-i="semester" aria-label="Semester">${S.D.semua.map((s) => h`<option value="${s.id}" ${s.id === S.D.sem.id ? mentah('selected') : ''}>${s.nama}</option>`)}</select>`;
const bisa = () => S.D.sem.aktif;

const HAL = {
  dashboard: () => DASH[S.D.peran](),
  kelas: () => S.hal.id && H.ix(S.D).kelas[S.hal.id] ? (S.D.peran === 'Mahasiswa' ? kelasMhs() : kelasDetail()) : daftarKelas(),
  induk: halInduk, akun: halAkun, laporan: halLaporan, umum: halUmum, atur: halAtur,
  dispensasi: () => satu2(kepala('Dispensasi', 'Izin resmi mahasiswa, misalnya karena pertandingan.', [tb('excel', 'Unduh Excel', 'download', 0, { j: 'dispensasi' }), tb('pdf', 'Unduh PDF', 'file-down', 0, { j: 'dispensasi' }), bisa() ? tb('dispen', 'Catat dispensasi', 'plus', 1) : '']), tabelDispen(S.D.kelas)),
  prestasi: () => S.D.peran === 'Mahasiswa' ? prestasiSaya() : halPrestasi(),
  epbm: () => S.D.peran === 'Mahasiswa' ? isiEpbm() : halEpbm(), ami: () => halAmi(), cpl: () => halCpl()
};
const satu2 = (...a) => a;

/* --- Daftar kelas --- */
function daftarKelas() {
  const D = S.D, P = D.peran, tuju = S.hal.tuju, buka = (K) => JSON.stringify({ n: 'kelas', id: K.id, tab: tuju });
  if (P === 'Dosen' || P === 'Mahasiswa') {
    return [kepala('Kelas Saya', tuju ? 'Pilih kelas untuk membuka ' + ({ presensi: 'jurnal dan presensi', nilai: 'nilai', bobot: 'bobot', rps: 'RPS', ami: 'bukti AMI', epbm: 'EPBM' }[tuju]) + '.' : 'Semester ' + D.sem.nama, pilihSemester()),
      D.kelas.length ? h`<div class="grid g3">${D.kelas.map((K) => {
        const tl = H.terlaksana(D, K.id).length, r = P === 'Mahasiswa' && H.peserta(D, K.id)[0], kr = r ? [] : H.kurang(D, K.id);
        return h`<button class="kartu kk" data-a="keHal" data-hal="${buka(K)}"><div class="aksi" style="justify-content:space-between"><span class="kecil tebal redup">${K.mk} ${K.nama}</span>${r ? lencanaHadir(H.hadir(D, K.id, r).pct) : kr.length ? lencana('Belum Dikelola', 'merah') : lencana('Dikelola', 'hijau')}</div><h2>${H.mk(D, K.mk).nama}</h2><p class="redup">${jadwal(K)}</p><p class="kecil redup" style="margin-top:8px">${tl} dari ${K.n} pertemuan${r ? '' : ', ' + H.peserta(D, K.id).length + ' mahasiswa'}${kr.length ? '. Kurang: ' + kr.join(', ') : ''}</p><div style="margin-top:10px">${K.terbit ? (r ? lencana('Nilai ' + H.nilai(D, K.id, r).huruf, 'marun') : lencana('Nilai terbit', 'hijau')) : lencana('Nilai belum terbit')}</div></button>`;
      })}</div>` : h`<div class="kartu">${kosong('book-open', 'Belum ada kelas untuk semester ini.')}</div>`];
  }
  const adm = P === 'Admin';
  return [kepala(adm ? 'Kelas' : 'Monitoring Kelas', 'Semester ' + D.sem.nama, [pilihSemester(), tb('excel', 'Unduh Excel', 'download', 0, { j: 'rekap' }), adm && bisa() ? [tb('impor', 'Tempel daftar kelas', 'clipboard-paste', 0, { j: 'kelas' }), tb('kelasForm', 'Tambah kelas', 'plus', 1)] : '']),
    tabel('kelas', {
      baris: D.kelas, cari: 'Mata kuliah atau dosen', teks: (K) => H.label(D, K) + ' ' + H.namaDosen(D, K), kosong: kosong('book-open', 'Belum ada kelas.' + (adm ? ' Tambahkan kelas pertama.' : ''), adm && bisa() ? tb('kelasForm', 'Tambah kelas', 'plus', 1) : ''),
      saring: [{ k: 'mk', l: 'Semua mata kuliah', opsi: unik(D.kelas.map((K) => K.mk)).map((x) => [x, x + ' ' + H.mk(D, x).nama]), dari: (K) => K.mk }, { k: 'kls', l: 'Semua kelas', opsi: unik(D.kelas.map((K) => K.nama)), dari: (K) => K.nama }, { k: 'dsn', l: 'Semua dosen', opsi: D.dosen.map((d) => [d.id, d.nama]), dari: (K) => K.dosen }, { k: 'st', l: 'Semua status', opsi: ['Dikelola', 'Belum Dikelola'], dari: (K) => H.kurang(D, K.id).length ? 'Belum Dikelola' : 'Dikelola' }],
      kolom: [{ l: 'Kelas', v: (K) => dua(H.mk(D, K.mk).nama, K.mk + ' ' + K.nama) }, { l: 'Dosen', v: (K) => H.namaDosen(D, K) || lencana('Belum ada', 'merah') }, { l: 'Jadwal', v: jadwal }, { l: 'Peserta', v: (K) => H.peserta(D, K.id).length }, { l: 'Kehadiran', v: (K) => { const p = H.rataHadir(D, [K]); return p !== null && p <= 70 ? lencana(pct(p) + ' Rendah', 'merah') : pct(p); } }, { l: 'RPS', v: (K) => { const p = H.kesesuaian(D, [K]); return p !== null && p <= 70 ? lencana(pct(p) + ' Rendah', 'merah') : pct(p); } }, { l: 'Nilai', v: (K) => K.terbit ? lencana('Terbit', 'hijau') : lencana('Belum terbit') }, { l: 'Status', v: (K) => H.kurang(D, K.id).length ? lencana('Belum Dikelola', 'merah') : lencana('Dikelola', 'hijau') }, { l: '', v: (K) => tombolKe({ n: 'kelas', id: K.id }, adm ? 'Buka' : 'Lihat') }]
    })];
}

/* --- Detail kelas untuk Dosen, Admin, Kaprodi --- */
function kelasDetail() {
  const D = S.D, K = H.ix(D).kelas[S.hal.id], P = D.peran;
  const T = P === 'Dosen' ? [['presensi', 'Jurnal & Presensi'], ['nilai', 'Nilai'], ['bobot', 'Bobot'], ['rps', 'RPS'], ['ami', 'Bukti AMI'], ['epbm', 'EPBM'], ['rekap', 'Rekap']] : P === 'Admin' ? [['rekap', 'Rekap kelas'], ['peserta', 'Peserta'], ['rps', 'RPS'], ['ami', 'Bukti AMI'], ['epbm', 'EPBM']] : [['rekap', 'Rekap kelas'], ['rps', 'RPS'], ['ami', 'Bukti AMI'], ['epbm', 'EPBM']];
  if (!T.some((t) => t[0] === S.hal.tab)) S.hal.tab = T[0][0];
  const tab = S.hal.tab, isi = { presensi: tabPresensi, nilai: tabNilai, bobot: tabBobot, rps: tabRps, rekap: tabRekap, peserta: tabPeserta, ami: tabAmi, epbm: tabEpbm }[tab](K);
  return [h`<button class="tautan" data-a="ke" data-n="kelas">${ic('arrow-left')} Kembali ke daftar kelas</button>`,
    kepala(H.mk(D, K.mk).nama, K.mk + ' ' + K.nama + ', ' + jadwal(K) + '. Dosen: ' + (H.namaDosen(D, K) || 'belum ditetapkan'), P === 'Admin' && bisa() ? [tb('kelasForm', 'Ubah kelas', 'pencil', 0, { id: K.id }), tb('hapusKelas', 'Hapus', 'trash-2', 0, { id: K.id })] : ''), tabs(T, tab), isi];
}

/* --- Jurnal dan presensi --- */
function drafPertemuan(K, ke) {
  const id = K.id + '|' + ke; if (S.draf[id]) return S.draf[id];
  const D = S.D, j = (H.ix(D).jurnal[K.id] || []).find((x) => x.ke === ke), r = (H.ix(D).rps[K.id] || []).find((x) => x.ke === ke) || {}, tr = H.tanggalRencana(D, K.id)[ke - 1], kini = tglKini();
  const hariCocok = K.hari.split(', ').includes(H.namaHari(kini));
  const d = { dasar: j ? salin(j) : null, tgl: j ? j.tgl : tr && tr <= kini && !(hariCocok && tr < H.tambahHari(kini, -13)) ? tr : kini, materi: j && j.materi || r.materi || '', metode: j && j.metode || r.metode || '', sesuai: j && j.sesuai || 'Sesuai', catatan: j ? j.catatan : '', dok: j ? j.dok : '', p: {}, sentuh: {}, kotor: false };
  H.peserta(D, K.id).forEach((x) => { d.p[x.nim] = x.p[ke - 1] || (H.dispenPada(D, x.nim, d.tgl) ? 'TM.D' : 'M'); });
  return (S.draf[id] = d);
}
function pertemuanAktif(K) {
  if (S.hal.ke) return S.hal.ke;
  const tl = H.terlaksana(S.D, K.id); let n = 1; while (n < K.n && tl.includes(n)) n++;
  return (S.hal.ke = n);
}
const hitungP = (d) => { const n = { M: 0, TM: 0, 'TM.D': 0, 'TM.S': 0 }; Object.values(d.p).forEach((s) => n[s]++); return n; };
const kotakHitung = (d) => { const n = hitungP(d); return h`<div class="hM">Hadir <b>${n.M}</b></div><div class="hTM">Tidak hadir <b>${n.TM}</b></div><div class="hD">Dispensasi <b>${n['TM.D']}</b></div><div class="hS">Sakit <b>${n['TM.S']}</b></div>`; };
function tabPresensi(K) {
  const D = S.D, n = pertemuanAktif(K), d = drafPertemuan(K, n), ps = H.peserta(D, K.id), tl = H.terlaksana(D, K.id), r = (H.ix(D).rps[K.id] || []).find((x) => x.ke === n), baca = !bisa();
  if (!ps.length) return h`<div class="kartu">${kosong('users', 'Kelas ini belum memiliki peserta. Minta Admin prodi menempel daftar mahasiswa dari SPOT.')}</div>`;
  const us = H.usulanDispen(D, K.id), tr = H.tanggalRencana(D, K.id), opsi = Array.from({ length: K.n }, (_, i) => i + 1), mati = baca ? mentah('disabled') : '';
  return h`${us.length && !baca ? h`<div class="info kuning">${ic('calendar-check')}<div><b>${us.length} usulan dispensasi menunggu konfirmasi</b><div class="kecil">${us.slice(0, 3).map((u) => H.mhs(D, u.nim).nama + ' (P' + u.ke + ')').join(', ')}${us.length > 3 ? ', dan lainnya' : ''}</div><button class="t" style="margin-top:8px" data-a="usulan" data-id="${K.id}">Periksa usulan</button></div></div>` : ''}
    <div class="kartu"><div class="isian" style="margin:0"><label class="l" for="pilih-ke">Pertemuan</label><select class="k" id="pilih-ke" data-i="pertemuan">${opsi.map((i) => { const j = (H.ix(D).jurnal[K.id] || []).find((x) => x.ke === i); return h`<option value="${i}" ${i === n ? mentah('selected') : ''}>Pertemuan ${i}${j ? ', ' + H.tgl(j.tgl) : tr[i - 1] ? ', rencana ' + H.tgl(tr[i - 1]) : ''}${tl.includes(i) ? ' (tersimpan)' : ''}</option>`; })}</select></div></div>
    <div class="kartu"><div class="kj"><h2>Jurnal pertemuan ${n} dari ${K.n}</h2>${tl.includes(n) ? lencana(d.dasar && d.dasar.materi ? 'Tersimpan' : 'Jurnal belum diisi', d.dasar && d.dasar.materi ? 'hijau' : 'kuning') : lencana('Belum diisi', 'kuning')}</div>
      <p class="kecil redup" style="margin-bottom:14px">Rencana RPS: ${r ? r.materi + (r.cpmk ? ' (' + r.cpmk + ')' : '') : 'belum diisi untuk pertemuan ini.'}</p>
      <div class="dua"><div class="isian"><label class="l" for="j-tgl">Tanggal</label><input class="k" type="date" id="j-tgl" data-i="jurnal" data-k="tgl" max="${tglKini()}" value="${d.tgl}" ${mati}></div><div class="isian"><label class="l" for="j-metode">Metode</label><input class="k" id="j-metode" data-i="jurnal" data-k="metode" value="${d.metode}" ${mati}></div>
      <div class="isian lebar" id="w-materi"><label class="l" for="j-materi">Materi yang terlaksana</label><textarea class="k" id="j-materi" data-i="jurnal" data-k="materi" ${mati}>${d.materi}</textarea><span class="pesan-salah">Materi wajib diisi.</span></div>
      <div class="isian lebar"><span class="l" id="l-sesuai">Kesesuaian dengan RPS</span><div class="tiga" role="group" aria-labelledby="l-sesuai">${['Sesuai', 'Sebagian', 'Tidak Sesuai'].map((s) => h`<button type="button" data-a="sesuai" data-s="${s}" aria-pressed="${d.sesuai === s ? 'true' : 'false'}" ${mati}>${s}</button>`)}</div></div>
      <div class="isian lebar" id="w-catatan" ${d.sesuai === 'Sesuai' && !d.catatan ? mentah('hidden') : ''}><label class="l" for="j-catatan">Catatan <span class="galat">*</span></label><textarea class="k" id="j-catatan" data-i="jurnal" data-k="catatan" ${mati}>${d.catatan}</textarea><span class="pesan-salah">Jelaskan apa yang berbeda dari RPS.</span></div>
      <div class="isian lebar" style="margin:0"><span class="l">Dokumentasi (opsional)</span><div class="aksi">${d.dok ? tombolBerkas(d.dok) : ''}${baca ? '' : tb('dokJurnal', d.dok ? 'Ganti' : 'Tambah dokumentasi', 'paperclip')}</div></div></div></div>
    <div class="kartu"><div class="kj"><h2>Presensi mahasiswa</h2>${baca ? '' : tb('semuaHadir', 'Semua Hadir', 'check')}</div><div class="hit4" id="hit4">${kotakHitung(d)}</div>
      ${ps.map((x) => { const m = H.mhs(D, x.nim), dp = H.dispenPada(D, x.nim, d.tgl); return h`<div class="pm"><div><div class="tebal">${m.nama}</div><div class="kecil redup">${x.nim}</div>${dp ? h`<div class="kecil" style="color:var(--tk)">Usulan dispensasi ${H.rentang(dp.mulai, dp.selesai)}${dp.surat ? '' : ' (Belum Ada Surat)'}</div>` : d.p[x.nim] === 'TM.D' ? h`<div class="kecil" style="color:var(--tk)">Dispensasi belum dicatat</div>` : ''}</div><div class="p4" role="group" aria-label="Status ${m.nama}">${['M', 'TM', 'TM.D', 'TM.S'].map((s) => h`<button type="button" data-a="status" data-nim="${x.nim}" data-s="${s}" aria-pressed="${d.p[x.nim] === s ? 'true' : 'false'}" ${mati}>${s}</button>`)}</div></div>`; })}
      <p class="kecil redup" style="padding-top:12px;border-top:1px solid var(--garis)">M hadir, TM tidak hadir, TM.D dispensasi, TM.S sakit.</p>${baca ? '' : h`<button class="tautan" data-a="dispen" data-k="${K.id}">${ic('plus')} Catat dispensasi mahasiswa</button>`}</div>
    ${baca ? '' : h`<div class="lekat"><button class="t u penuh" data-a="simpanPertemuan">Simpan jurnal dan presensi</button></div>`}`;
}
function simpanPertemuan() {
  const K = H.ix(S.D).kelas[S.hal.id], n = S.hal.ke, d = drafPertemuan(K, n);
  const cek = (id, x) => { const w = $('#w-' + id); w.classList.toggle('salah', x); if (x) { w.hidden = false; $('.k', w).focus(); } return x; };
  if (cek('materi', !d.materi.trim()) || cek('catatan', d.sesuai !== 'Sesuai' && !d.catatan.trim())) return;
  if (!d.tgl || d.tgl > tglKini()) { toast('Tanggal pertemuan tidak boleh di masa depan.', 'galat'); return; }
  const j = { tgl: d.tgl, materi: d.materi.trim(), metode: d.metode.trim(), sesuai: d.sesuai, catatan: d.catatan.trim(), dok: d.dok || '' }, ubah = [];
  H.peserta(S.D, K.id).forEach((x) => { const l = x.p[n - 1] || '', b = d.p[x.nim]; if (l !== b) ubah.push({ nim: x.nim, l, b }); });
  kirim('simpanPertemuan', { k: K.id, ke: n, jurnal: j, dasar: d.dasar, ubah }, 'Jurnal dan presensi pertemuan ' + n + ' tersimpan.', (D) => {
    ubah.forEach((c) => { const r = D.psr.find((x) => x.k === K.id && x.nim === c.nim); while (r.p.length < n) r.p.push(''); r.p[n - 1] = c.b; });
    const lama = D.jurnal.find((x) => x.k === K.id && x.ke === n); if (lama) Object.assign(lama, j); else D.jurnal.push(Object.assign({ k: K.id, ke: n }, j));
  });
  delete S.draf[K.id + '|' + n]; gambarIsi(true);
}

/* --- Nilai --- */
const nilaiSel = (k, r, id) => { const o = S.nd[k] && S.nd[k][r.nim + '|' + id]; return o ? o.b : typeof r.v[id] === 'number' ? r.v[id] : ''; };
const teksHuruf = (n) => n.huruf ? h`<b>${n.huruf}</b>${n.ubah ? h` <span class="kecil redup">(ditetapkan)</span>` : ''}` : n.lengkap ? h`<span class="kecil redup">Bobot belum 100%</span>` : lencana('Belum Lengkap', 'kuning');
function tabNilai(K) {
  const D = S.D, km = H.komponen(D, K.id), ps = H.peserta(D, K.id), tot = H.totalBobot(D, K.id), kr = ps.filter((r) => !H.nilai(D, K.id, r).huruf).length, baca = !bisa(), nd = Object.keys(S.nd[K.id] || {}).length;
  if (!km.length) return h`<div class="kartu">${kosong('percent', 'Susun bobot komponen nilai lebih dulu.', tb('tab', 'Buka tab Bobot', '', 1, { k: 'bobot' }))}</div>`;
  if (!ps.length) return h`<div class="kartu">${kosong('users', 'Kelas ini belum memiliki peserta.')}</div>`;
  const siap = !kr && tot === 100;
  return h`<div class="kartu"><div class="kj"><div><h2>${K.terbit ? 'Nilai terbit ' + H.tgl(K.terbit) : 'Nilai belum terbit'}</h2><p class="kecil redup" id="ket-nilai">${ketNilai(K)}</p></div>${baca ? '' : h`<div class="aksi">${tb('impor', 'Tempel dari Excel', 'clipboard-paste', 0, { j: 'nilai', k: K.id })}${K.terbit ? '' : h`<button class="t u" id="terbit" data-a="terbitkan" ${siap ? '' : mentah('disabled')}>Terbitkan</button>`}</div>`}</div>
    <div class="gulir" style="max-height:70vh"><table class="gn"><thead><tr><th class="lk" scope="col">Mahasiswa</th>${km.map((c) => h`<th scope="col">${c.nama} ${H.ang(c.bobot)}%</th>`)}<th scope="col">Akhir</th><th scope="col">Huruf</th><th scope="col">Kehadiran</th><th scope="col"><span class="sr">Aksi</span></th></tr></thead><tbody>
    ${ps.map((r, y) => { const m = H.mhs(D, r.nim), n = H.nilai(D, K.id, r); return h`<tr data-nim="${r.nim}"><td class="lk">${dua(m.nama, r.nim)}</td>${km.map((c, x) => { const v = nilaiSel(K.id, r, c.id); return h`<td><input inputmode="decimal" class="${v === '' ? 'ks' : ''}" data-i="nilai" data-nim="${r.nim}" data-id="${c.id}" data-x="${x}" data-y="${y}" value="${v === '' ? '' : H.ang(v)}" placeholder="Kosong" aria-label="${c.nama} ${m.nama}" ${baca ? mentah('disabled') : ''}></td>`; })}<td class="angka tebal" data-r="akhir">${H.ang(n.akhir)}</td><td data-r="huruf">${teksHuruf(n)}</td><td>${lencanaHadir(H.hadir(D, K.id, r).pct)}</td><td>${baca ? '' : tb('huruf', 'Ubah', '', 0, { nim: r.nim })}</td></tr>`; })}</tbody></table></div>
    <p class="kecil redup" style="margin-top:10px">Nilai 0 sampai 100. Sel kosong tidak dihitung sebagai nol. Anda juga bisa menempel beberapa sel sekaligus dari Excel langsung ke tabel.</p></div>
    ${K.terbit && nd && !baca ? h`<div class="lekat" id="bar-nilai"><div class="isi"><label class="l" for="alasan">Nilai sudah terbit. Alasan perubahan (${nd} sel)</label><input class="k" id="alasan" placeholder="Misalnya koreksi nilai UAS"></div>${tb('batalNilai', 'Batalkan')}${tb('simpanNilaiTerbit', 'Simpan perubahan', '', 1)}</div>` : ''}`;
}
function ketNilai(K) { const D = S.D, tot = H.totalBobot(D, K.id), kr = H.peserta(D, K.id).filter((r) => !H.nilai(D, K.id, r).huruf).length; return tot !== 100 ? 'Total bobot ' + H.ang(tot) + '%. Kelas belum bisa diterbitkan sebelum total bobot tepat 100%.' : kr ? kr + ' mahasiswa Belum Lengkap' : 'Semua nilai lengkap'; }
/** Menyalin perubahan ke data lokal dan menghitung ulang nilai akhir kelas yang sudah terbit. */
function terapkanNilai(D, k, ubah) {
  ubah.forEach((c) => { const r = D.psr.find((x) => x.k === k && x.nim === c.nim); if (c.b === '') delete r.v[c.id]; else r.v[c.id] = c.b; });
  hitungLokal(D, k);
}
function hitungLokal(D, k) {
  delete D._ix; const K = H.ix(D).kelas[k], t = K.terbit; if (!t) return;
  K.terbit = ''; D.psr.filter((x) => x.k === k).forEach((r) => { const n = H.nilai(D, k, r); r.a = Object.assign({ h: '', alasan: '' }, r.a, { n: n.akhir === null ? '' : n.akhir, hh: n.hitung }); }); K.terbit = t;
}
function ubahNilai(k, sel) {
  const D = S.D, K = H.ix(D).kelas[k], ubah = [];
  sel.forEach(({ nim, id, b }) => { const r = H.peserta(D, k).find((x) => x.nim === nim), l = typeof r.v[id] === 'number' ? r.v[id] : ''; if (K.terbit) { const o = S.nd[k] || (S.nd[k] = {}); if (l === b) delete o[nim + '|' + id]; else o[nim + '|' + id] = { nim, id, l, b }; } else if (l !== b) ubah.push({ nim, id, l, b }); });
  if (K.terbit) { const f = document.activeElement, g = $('.gulir'), ps = g && [g.scrollLeft, g.scrollTop]; const ada = !!$('#bar-nilai'), perlu = Object.keys(S.nd[k]).length > 0; if (ada !== perlu || sel.length > 1) { const s = f && f.dataset && f.dataset.id && [f.dataset.nim, f.dataset.id]; gambarIsi(true); if ($('.gulir')) [$('.gulir').scrollLeft, $('.gulir').scrollTop] = ps; if (s) { const q = $(`input[data-nim="${s[0]}"][data-id="${s[1]}"]`); if (q) q.focus(); } } else if (perlu) $('#bar-nilai .l').textContent = 'Nilai sudah terbit. Alasan perubahan (' + Object.keys(S.nd[k]).length + ' sel)'; return; }
  if (!ubah.length) return;
  kirim('simpanNilai', { k, ubah }, '', (x) => terapkanNilai(x, k, ubah));
  // Hanya baris yang berubah yang digambar ulang, supaya pengetikan tidak terganggu.
  Array.from(new Set(ubah.map((c) => c.nim))).forEach((nim) => { const tr = $(`.gn tr[data-nim="${nim}"]`), n = H.nilai(D, k, H.peserta(D, k).find((x) => x.nim === nim)); if (!tr) return; $('[data-r="akhir"]', tr).textContent = H.ang(n.akhir); $('[data-r="huruf"]', tr).innerHTML = satu(teksHuruf(n)); });
  if ($('#ket-nilai')) { $('#ket-nilai').textContent = ketNilai(K); const t = $('#terbit'); if (t) t.disabled = ketNilai(K) !== 'Semua nilai lengkap'; }
}

/* --- Bobot --- */
const WARNA_B = ['#8B1A2B', '#A63A4C', '#C0566A', '#D07C8A', '#DF9FA9', '#E9BCC3', '#6F1321', '#B5707C'];
function drafBobot(K) { const id = K.id + '|bobot'; return S.draf[id] || (S.draf[id] = { dasar: salin(H.komponen(S.D, K.id)), baru: salin(H.komponen(S.D, K.id)), kotor: false }); }
const totalDraf = (d) => H.bulat(d.baru.reduce((a, c) => a + (angkaDari(c.bobot) || 0), 0), 2);
const ringkasBobot = (d) => { const t = totalDraf(d); return h`<div class="kj"><h2>Total bobot ${H.ang(t)}%</h2>${t === 100 ? lencana('Sudah tepat', 'hijau') : lencana(t < 100 ? 'Kurang ' + H.ang(100 - t) + '%' : 'Lebih ' + H.ang(t - 100) + '%', 'merah')}</div><div class="bilah" aria-hidden="true">${d.baru.map((c, i) => h`<i style="width:${(angkaDari(c.bobot) || 0) / Math.max(100, t) * 100}%;background:${WARNA_B[i % 8]}"></i>`)}</div>${t === 100 ? '' : h`<p class="galat kecil" style="margin-bottom:12px">Kelas belum bisa diterbitkan sebelum total bobot tepat 100%.</p>`}`; };
function tabBobot(K) {
  const D = S.D, d = drafBobot(K), cp = D.cpmk.filter((c) => c.mk === K.mk), baca = !bisa(), m = baca ? mentah('disabled') : '';
  return h`<div class="kartu"><div id="ringkas-bobot">${ringkasBobot(d)}</div>
    ${d.baru.map((c, i) => h`<div class="kb"><select class="k j" data-i="bobot" data-n="${i}" data-k="jenis" aria-label="Jenis komponen" ${m}>${['Partisipasi', 'Proyek', 'Tugas', 'Kuis', 'UTS', 'UAS'].map((x) => h`<option ${x === c.jenis ? mentah('selected') : ''}>${x}</option>`)}</select><input class="k" data-i="bobot" data-n="${i}" data-k="nama" value="${c.nama}" aria-label="Nama komponen" ${m}><input class="k angka" inputmode="decimal" data-i="bobot" data-n="${i}" data-k="bobot" value="${String(c.bobot).replace('.', ',')}" aria-label="Bobot persen ${c.nama}" ${m}><select class="k cp" data-i="bobot" data-n="${i}" data-k="cpmk" aria-label="Tautan CPMK" ${m}><option value="">Tanpa CPMK</option>${cp.map((x) => h`<option value="${x.id}" ${x.id === c.cpmk ? mentah('selected') : ''}>${x.kode} ${x.deskripsi.slice(0, 50)}</option>`)}</select>${baca ? '' : tik('hapusKomponen', 'Hapus ' + c.nama, 'trash-2', { n: i })}</div>`)}
    ${d.baru.length ? '' : kosong('percent', 'Belum ada komponen nilai.', baca ? '' : tb('contohBobot', 'Pakai susunan umum', '', 0))}
    ${baca ? '' : h`${K.terbit ? h`<div class="isian" id="w-ab" style="margin-top:12px"><label class="l" for="alasan-b">Nilai sudah terbit. Alasan perubahan</label><input class="k" id="alasan-b"><span class="pesan-salah">Alasan wajib diisi.</span></div>` : ''}<div class="aksi" style="justify-content:space-between;padding-top:16px;border-top:1px solid var(--garis)">${tb('tambahKomponen', 'Tambah komponen', 'plus')}${tb('simpanBobot', 'Simpan bobot', '', 1)}</div>`}</div>`;
}

/* --- RPS --- */
function tabRps(K) {
  const D = S.D, R = {}, J = {}, tr = H.tanggalRencana(D, K.id), ks = H.hitungSesuai(D, K.id), p = H.kesesuaian(D, [K]), ubah = bisa() && D.peran !== 'Kaprodi';
  (H.ix(D).rps[K.id] || []).forEach((r) => { R[r.ke] = r; }); (H.ix(D).jurnal[K.id] || []).forEach((j) => { J[j.ke] = j; });
  const ada = Object.keys(R).length, link = H.mk(D, K.mk).link_rps, aksi = ubah ? [tb('impor', 'Tempel dari RPS', 'clipboard-paste', 0, { j: 'rps', k: K.id }), tb('rpsForm', ada ? 'Ubah rencana' : 'Isi rencana', 'pencil', !ada, { id: K.id })] : [];
  if (!ada && !Object.keys(J).length) return h`<div class="kartu">${kosong('list-checks', 'Rencana RPS belum diisi.', h`<div class="aksi" style="justify-content:center">${aksi}</div>`)}</div>`;
  return h`<div class="kartu"><div class="kj"><div style="flex:1 1 260px"><h2>Rencana dan realisasi, kesesuaian ${pct(p)}</h2><p class="kecil redup">${ks.dari ? ks.sesuai + ' pertemuan Sesuai dari ' + ks.dari + ' yang direncanakan sampai hari ini' : 'Isi rencana RPS untuk menghitung kesesuaian'}</p><div class="jl" style="margin-top:8px;max-width:420px"><i style="width:${p || 0}%"></i></div></div><div class="aksi">${link ? tombolBerkas(link, 'Dokumen RPS') : ''}${aksi}${tb('pdf', 'Unduh jurnal PDF', 'file-down', 0, { j: 'jurnal', kelas: K.id })}</div></div>
    <table class="tb"><thead><tr><th>Pertemuan</th><th>Rencana materi</th><th>Metode</th><th>CPMK</th><th>Jurnal</th><th>Kesesuaian</th></tr></thead><tbody>${Array.from({ length: K.n }, (_, i) => i + 1).map((n) => { const r = R[n] || {}, j = J[n], t = tr[n - 1]; return h`<tr><td class="pokok"><b>${n}</b></td><td data-l="Rencana materi">${r.materi || '\u2014'}</td><td data-l="Metode">${r.metode || '\u2014'}</td><td data-l="CPMK">${r.cpmk || '\u2014'}</td><td data-l="Jurnal">${j ? h`<div>${H.tgl(j.tgl)}${j.materi && j.materi !== r.materi ? h`<div class="kecil redup">${j.materi}</div>` : ''}${j.catatan ? h`<div class="kecil redup">Catatan: ${j.catatan}</div>` : ''}${j.dok ? tombolBerkas(j.dok) : ''}</div>` : t ? h`<span class="redup">Rencana ${H.tgl(t)}</span>` : '\u2014'}</td><td data-l="Kesesuaian">${j ? lencanaSesuai(j.sesuai) : t === tglKini() ? lencana('Hari ini') : t && t < tglKini() ? lencana('Belum diisi', 'kuning') : lencana('Belum waktunya')}</td></tr>`; })}</tbody></table></div>`;
}

/* --- Rekap dan peserta --- */
function tabRekap(K) {
  const D = S.D, tl = H.terlaksana(D, K.id).length;
  return [H.selesai(D, K.id) ? '' : h`<div class="info">${ic('info')}<div>Status kehadiran bersifat <b>Sementara</b> selama semester berjalan. Terlaksana ${tl} dari ${K.n} pertemuan.${K.terbit ? '' : ' Nilai belum terbit.'}</div></div>`,
    h`<div class="aksi" style="margin-bottom:16px">${tb('excel', 'Unduh Excel', 'download', 0, { j: 'rekap', kelas: K.id })}${tb('pdf', 'Unduh PDF', 'file-down', 0, { j: 'rekap', kelas: K.id })}</div>`,
    tabel('rekap', { per: 60, baris: H.peserta(D, K.id), cari: 'Nama atau NIM', teks: (r) => H.mhs(D, r.nim).nama + ' ' + r.nim, kosong: kosong('users', 'Kelas ini belum memiliki peserta.'), kolom: [{ l: 'Mahasiswa', v: (r) => dua(H.mhs(D, r.nim).nama, r.nim) }, { l: 'Hadir', v: (r) => { const x = H.hadir(D, K.id, r); return x.M + ' dari ' + x.total; } }, { l: 'TM', v: (r) => H.hadir(D, K.id, r).TM }, { l: 'TM.D', v: (r) => H.hadir(D, K.id, r).D }, { l: 'TM.S', v: (r) => H.hadir(D, K.id, r).S }, { l: 'Kehadiran', v: (r) => lencanaHadir(H.hadir(D, K.id, r).pct) }, { l: 'Nilai akhir', v: (r) => H.ang(H.nilai(D, K.id, r).akhir) }, { l: 'Huruf', v: (r) => teksHuruf(H.nilai(D, K.id, r)) }, { l: '', v: (r) => tb('rinciMhs', 'Rincian', '', 0, { nim: r.nim }) }] })];
}
const petak = (K, r) => h`<div class="petak">${Array.from({ length: K.n }, (_, i) => { const s = r.p[i] || ''; return h`<div class="${s ? s.replace('TM.', '') : 'x'}">P${i + 1}<b>${s || '\u2013'}</b></div>`; })}</div>`;
const batangNilai = (K, r) => batang(H.komponen(S.D, K.id).map((c) => ({ l: c.nama + ' ' + H.ang(c.bobot) + '%', n: typeof r.v[c.id] === 'number' ? r.v[c.id] : null })), { maks: 100 });
function tabPeserta(K) {
  const D = S.D;
  return [bisa() ? h`<div class="aksi" style="margin-bottom:16px">${tb('impor', 'Tempel peserta dari SPOT', 'clipboard-paste', 1, { j: 'peserta', k: K.id })}${tb('tambahPeserta', 'Tambah satu', 'plus', 0, { k: K.id })}</div>` : '',
    tabel('peserta', { per: 60, baris: H.peserta(D, K.id), cari: 'Nama atau NIM', teks: (r) => H.mhs(D, r.nim).nama + ' ' + r.nim, kosong: kosong('users', 'Belum ada peserta. Tempel daftar dari SPOT untuk mengisi sekaligus.'), kolom: [{ l: 'Mahasiswa', v: (r) => dua(H.mhs(D, r.nim).nama, r.nim) }, { l: 'Jenis kelamin', v: (r) => ({ L: 'Laki-laki', P: 'Perempuan' }[H.mhs(D, r.nim).jk] || '\u2014') }, { l: 'Angkatan', v: (r) => H.mhs(D, r.nim).angkatan || '\u2014' }, { l: '', v: (r) => bisa() ? tb('keluarkan', 'Keluarkan', '', 0, { nim: r.nim, k: K.id }) : '' }] })];
}

/* --- Detail kelas mahasiswa --- */
function kelasMhs() {
  const D = S.D, K = H.ix(D).kelas[S.hal.id], r = H.peserta(D, K.id)[0], x = H.hadir(D, K.id, r), n = H.nilai(D, K.id, r), st = H.statusHadir(D, x.pct);
  return [h`<button class="tautan" data-a="ke" data-n="kelas">${ic('arrow-left')} Kembali ke kelas saya</button>`, kepala(H.mk(D, K.mk).nama, K.mk + ' ' + K.nama + ', ' + jadwal(K) + '. Dosen: ' + H.namaDosen(D, K)),
    h`<div class="grid angka-kartu"><div class="kartu"><div class="kecil redup">Kehadiran</div><div class="n" style="font-size:24px;font-weight:800">${pct(x.pct)}</div>${lencana(st.t, st.w)}${H.selesai(D, K.id) || x.pct === null ? '' : h` <span class="kecil redup">Sementara</span>`}</div><div class="kartu"><div class="kecil redup">Dihadiri</div><div style="font-size:24px;font-weight:800">${x.M} dari ${x.total}</div><span class="kecil redup">Pertemuan terlaksana</span></div>${K.terbit ? h`<div class="kartu"><div class="kecil redup">Nilai huruf</div><div style="font-size:24px;font-weight:800;color:var(--pada-muda)">${n.huruf}</div></div><div class="kartu"><div class="kecil redup">Nilai akhir</div><div class="angka" style="font-size:24px;font-weight:800">${H.ang(n.akhir)}</div></div>` : ''}</div>`,
    h`<div class="grid g2"><div class="kartu"><div class="kj"><h2>Riwayat presensi</h2><span class="kecil redup">${K.n} pertemuan</span></div>${petak(K, r)}<p class="kecil redup" style="margin-top:10px">M hadir, TM tidak hadir, D dispensasi, S sakit.</p></div><div class="kartu"><div class="kj"><h2>Nilai per komponen</h2></div>${K.terbit ? batangNilai(K, r) : kosong('lock', 'Nilai belum diterbitkan dosen.')}</div></div>`, kartuTindakMhs(K),
    h`<div class="kartu"><div class="kj"><h2>Rencana pembelajaran</h2>${H.mk(D, K.mk).link_rps ? tombolBerkas(H.mk(D, K.mk).link_rps, 'Dokumen RPS') : ''}</div>${(H.ix(D).rps[K.id] || []).length ? h`<table class="tb"><thead><tr><th>Pertemuan</th><th>Materi</th><th>Metode</th></tr></thead><tbody>${H.ix(D).rps[K.id].slice().sort((a, b) => a.ke - b.ke).map((q) => h`<tr><td class="pokok"><b>Pertemuan ${q.ke}</b></td><td data-l="Materi">${q.materi}</td><td data-l="Metode">${q.metode || '\u2014'}</td></tr>`)}</tbody></table>` : h`<p class="redup">Rencana RPS belum diisi dosen.</p>`}</div>`];
}

/* --- Prestasi dan dispensasi --- */
function prestasiSaya() {
  const a = S.D.prestasi.slice().sort((x, y) => x.tanggal < y.tanggal ? 1 : -1);
  return [kepala('Prestasi Saya', 'Hanya prestasi terverifikasi yang masuk laporan prodi.', tb('prestasiForm', 'Ajukan prestasi', 'plus', 1)), a.length ? h`<div class="grid g3">${a.map((p) => h`<div class="kartu"><div class="aksi" style="justify-content:space-between;margin-bottom:8px">${lencana(p.tingkat, W_TINGKAT[p.tingkat])}${lencana(p.status, W_PRESTASI[p.status])}</div><h2>${p.kegiatan}</h2><p>${p.capaian}</p><p class="kecil redup">${p.cabang}, ${H.tgl(p.tanggal)}</p>${p.status === 'Perlu Perbaikan' ? h`<div class="info kuning" style="margin:12px 0 0">${ic('circle-alert')}<div>Catatan admin: ${p.catatan}</div></div>` : ''}<div class="aksi" style="margin-top:8px">${tombolBerkas(p.bukti, 'Lihat bukti')}${p.status !== 'Terverifikasi' ? tb('prestasiForm', 'Ubah', 'pencil', 0, { id: p.id }) : ''}</div></div>`)}</div>` : h`<div class="kartu">${kosong('medal', 'Belum ada prestasi. Ajukan yang pertama.', tb('prestasiForm', 'Ajukan prestasi', 'plus', 1))}</div>`];
}
function halPrestasi() {
  const D = S.D, adm = D.peran === 'Admin', tab = adm ? 'prestasi' : S.hal.tab || 'prestasi', V = D.prestasi.filter((p) => adm || p.status === 'Terverifikasi'), n = (t) => D.prestasi.filter((p) => p.status === 'Terverifikasi' && p.tingkat === t).length;
  const unduh = (j) => [tb('excel', 'Unduh Excel', 'download', 0, { j }), tb('pdf', 'Unduh PDF', 'file-down', 0, { j })];
  return [kepala(adm ? 'Prestasi' : 'Prestasi & Dispensasi', adm ? 'Hanya yang terverifikasi masuk laporan. Unduhan mengikuti saringan di bawah.' : 'Prestasi terverifikasi dan izin resmi mahasiswa.', unduh(tab)), adm ? '' : tabs([['prestasi', 'Prestasi'], ['dispensasi', 'Dispensasi']], tab),
    tab === 'dispensasi' ? tabelDispen(D.kelas) : [angkaKartu([['map-pin', 'Lokal', n('Lokal'), 'Terverifikasi'], ['medal', 'Nasional', n('Nasional'), 'Terverifikasi'], ['globe', 'Internasional', n('Internasional'), 'Terverifikasi']].concat(adm ? [['clock', 'Menunggu', D.prestasi.filter((p) => p.status === 'Menunggu').length, 'Perlu diperiksa']] : [])), h`<div style="height:16px"></div>`,
      tabel('prestasi', { baris: V.slice().sort((a, b) => (a.status === 'Menunggu' ? 0 : 1) - (b.status === 'Menunggu' ? 0 : 1) || (a.tanggal < b.tanggal ? 1 : -1)), cari: 'Nama, NIM, atau kegiatan', teks: (p) => H.mhs(D, p.nim).nama + ' ' + p.nim + ' ' + p.kegiatan + ' ' + p.capaian, kosong: kosong('medal', 'Belum ada prestasi yang tercatat.'),
        saring: [{ k: 'tingkat', l: 'Semua tingkat', opsi: ['Lokal', 'Nasional', 'Internasional'], dari: (p) => p.tingkat }, { k: 'tahun', l: 'Semua tahun', opsi: tahunPrestasi(), dari: (p) => p.tanggal.slice(0, 4) }, { k: 'angkatan', l: 'Semua angkatan', opsi: unik(V.map((p) => H.mhs(D, p.nim).angkatan)), dari: (p) => H.mhs(D, p.nim).angkatan }, { k: 'cabang', l: 'Semua cabang', opsi: unik(V.map((p) => p.cabang)), dari: (p) => p.cabang }].concat(adm ? [{ k: 'status', l: 'Semua status', opsi: ['Menunggu', 'Terverifikasi', 'Perlu Perbaikan'], dari: (p) => p.status }] : []),
        kolom: [{ l: 'Mahasiswa', v: (p) => dua(H.mhs(D, p.nim).nama, p.nim) }, { l: 'Kegiatan', v: (p) => p.kegiatan }, { l: 'Tingkat', v: (p) => lencana(p.tingkat, W_TINGKAT[p.tingkat]) }, { l: 'Capaian', v: (p) => p.capaian }, { l: 'Tanggal', v: (p) => H.tgl(p.tanggal) }, { l: 'Status', v: (p) => lencana(p.status, W_PRESTASI[p.status]) }, { l: '', v: (p) => tb('periksa', adm && p.status === 'Menunggu' ? 'Periksa' : 'Lihat', '', adm && p.status === 'Menunggu', { id: p.id }) }] })]];
}
function tabelDispen(kelas) {
  const D = S.D, adm = D.peran === 'Admin', per = H.rekapDispen(D, kelas), ada = new Set(per.map((x) => x.d && x.d.id)), b = per.concat(D.dispen.filter((d) => !ada.has(d.id)).map((d) => ({ d, k: null, nim: d.nim, n: 0 })));
  return tabel('dispen', { baris: b, cari: 'Nama atau NIM mahasiswa', teks: (x) => H.mhs(D, x.nim).nama + ' ' + x.nim, kosong: kosong('calendar-check', 'Belum ada dispensasi pada semester ini.'),
    saring: [{ k: 'mk', l: 'Semua mata kuliah', opsi: unik(kelas.map((K) => K.mk)).map((x) => [x, H.mk(D, x).nama]), dari: (x) => x.k ? x.k.mk : '' }, { k: 'surat', l: 'Semua status surat', opsi: ['Surat lengkap', 'Belum Ada Surat'], dari: (x) => x.d && x.d.surat ? 'Surat lengkap' : 'Belum Ada Surat' }],
    kolom: [{ l: 'Mahasiswa', v: (x) => dua(H.mhs(D, x.nim).nama, x.nim) }, { l: 'Mata kuliah', v: (x) => x.k ? H.mk(D, x.k.mk).nama + ' ' + x.k.nama : '\u2014' }, { l: 'Alasan', v: (x) => x.d ? dua(x.d.alasan, x.d.kegiatan) : lencana('Belum dicatat', 'kuning') }, { l: 'Tanggal', v: (x) => x.d ? H.rentang(x.d.mulai, x.d.selesai) : '\u2014' }, { l: 'TM.D', v: (x) => x.n + ' pertemuan' }, { l: 'Surat', v: (x) => x.d && x.d.surat ? [lencana('Surat lengkap', 'hijau'), ' ', tombolBerkas(x.d.surat, 'Lihat')] : lencana('Belum Ada Surat', 'kuning') }, { l: '', v: (x) => adm && bisa() ? (x.d ? [tik('dispen', 'Ubah dispensasi', 'pencil', { id: x.d.id }), tik('hapusDispen', 'Hapus dispensasi', 'trash-2', { id: x.d.id })] : tb('dispen', 'Catat', '', 0, { nim: x.nim })) : '' }] });
}

/* --- Data induk --- */
const F_INDUK = {
  mhs: { l: 'mahasiswa', kunci: 'nim', isi: [{ k: 'nim', l: 'NIM', wajib: 1 }, { k: 'nama', l: 'Nama lengkap', wajib: 1 }, { k: 'jk', l: 'Jenis kelamin', t: 'pilih', kosong: 'Belum diisi', opsi: [['L', 'Laki-laki'], ['P', 'Perempuan']] }, { k: 'angkatan', l: 'Angkatan', contoh: '2025' }, { k: 'prodi', l: 'Prodi' }, { k: 'status', l: 'Status', t: 'pilih', opsi: ['Aktif', 'Cuti', 'Lulus', 'Tidak Aktif'] }], awal: { prodi: 'Pendidikan Kepelatihan Olahraga', status: 'Aktif' } },
  mk: { l: 'mata kuliah', kunci: 'kode', isi: [{ k: 'kode', l: 'Kode', wajib: 1, contoh: 'PL379' }, { k: 'nama', l: 'Nama mata kuliah', wajib: 1 }, { k: 'sks', l: 'SKS', t: 'angka' }, { k: 'semester', l: 'Semester', t: 'angka' }, { k: 'kelompok', l: 'Kelompok', lebar: 1 }, { k: 'link_rps', l: 'Dokumen RPS', t: 'berkas' }], tujuan: 'RPS' },
  cpl: { l: 'CPL', kunci: 'id', isi: [{ k: 'id', l: 'Kode CPL', wajib: 1, contoh: 'CPL-1' }, { k: 'aspek', l: 'Aspek', contoh: 'Sikap' }, { k: 'deskripsi', l: 'Deskripsi', t: 'area', wajib: 1 }] },
  cpmk: { l: 'CPMK', kunci: 'id', isi: [{ k: 'mk', l: 'Mata kuliah', t: 'pilih', wajib: 1, kosong: 'Pilih mata kuliah', opsi: [] }, { k: 'kode', l: 'Kode CPMK', wajib: 1, contoh: 'CPMK-1' }, { k: 'bobot', l: 'Bobot di RPS (%)', t: 'angka' }, { k: 'deskripsi', l: 'Deskripsi', t: 'area', wajib: 1 }] },
  umum: { l: 'pengumuman', kunci: 'id', isi: [{ k: 'judul', l: 'Judul', wajib: 1, lebar: 1, contoh: 'Batas pengisian nilai akhir' }, { k: 'isi', l: 'Isi pengumuman', t: 'area', wajib: 1 }, { k: 'tanggal', l: 'Tanggal', t: 'tanggal', wajib: 1 }, { k: 'aktif', l: 'Tampilkan', t: 'centang' }, { k: 'tujuan', l: 'Tampilkan untuk', t: 'banyak', wajib: 1, lebar: 1, opsi: [['Dosen', 'Dosen'], ['Mahasiswa', 'Mahasiswa'], ['Kaprodi', 'Kaprodi'], ['Admin', 'Admin']] }] },
  agenda: { l: 'agenda', kunci: 'id', isi: [{ k: 'judul', l: 'Judul', wajib: 1, lebar: 1 }, { k: 'jenis', l: 'Jenis', t: 'pilih', opsi: ['Libur', 'Batas nilai', 'Lainnya'], lebar: 1 }, { k: 'mulai', l: 'Tanggal mulai', t: 'tanggal', wajib: 1 }, { k: 'selesai', l: 'Tanggal selesai', t: 'tanggal' }] }
};
function halInduk() {
  const D = S.D, tab = S.hal.tab || 'mhs', aksi = (j) => (r) => [tik('data', 'Ubah', 'pencil', { j, id: r[F_INDUK[j].kunci] }), tik('hapusData', 'Hapus', 'trash-2', { j, id: r[F_INDUK[j].kunci] })];
  const T = {
    mhs: () => tabel('mhs', { baris: D.mhs, cari: 'Cari nama atau NIM', teks: (m) => m.nama + ' ' + m.nim, kosong: kosong('users', 'Belum ada mahasiswa. Tempel daftar dari SPOT untuk mengisi sekaligus.', tb('impor', 'Tempel dari SPOT', 'clipboard-paste', 1, { j: 'mhs' })), saring: [{ k: 'a', l: 'Semua angkatan', opsi: unik(D.mhs.map((m) => m.angkatan)).reverse(), dari: (m) => m.angkatan }, { k: 's', l: 'Semua status', opsi: ['Aktif', 'Cuti', 'Lulus', 'Tidak Aktif'], dari: (m) => m.status }], kolom: [{ l: 'Mahasiswa', v: (m) => dua(m.nama, m.nim) }, { l: 'Jenis kelamin', v: (m) => ({ L: 'Laki-laki', P: 'Perempuan' }[m.jk] || '\u2014') }, { l: 'Angkatan', v: (m) => m.angkatan || '\u2014' }, { l: 'Prodi', v: (m) => m.prodi || '\u2014' }, { l: 'Status', v: (m) => lencana(m.status, m.status === 'Aktif' ? 'hijau' : '') }, { l: '', v: aksi('mhs') }] }),
    mk: () => tabel('mk', { baris: D.mk, cari: 'Cari kode atau nama', teks: (m) => m.kode + ' ' + m.nama, saring: [{ k: 's', l: 'Semua semester', opsi: unik(D.mk.map((m) => m.semester)), dari: (m) => m.semester }, { k: 'k', l: 'Semua kelompok', opsi: unik(D.mk.map((m) => m.kelompok)), dari: (m) => m.kelompok }], kolom: [{ l: 'Mata kuliah', v: (m) => dua(m.nama, m.kode) }, { l: 'SKS', v: (m) => m.sks }, { l: 'Semester', v: (m) => m.semester }, { l: 'Kelompok', v: (m) => m.kelompok }, { l: 'RPS', v: (m) => m.link_rps ? tombolBerkas(m.link_rps, 'Lihat') : lencana('Belum ada') }, { l: '', v: aksi('mk') }] }),
    cpmk: () => [h`<div class="kartu"><div class="kj"><h2>CPL</h2>${tb('data', 'Tambah CPL', 'plus', 0, { j: 'cpl' })}</div>${D.cpl.length ? h`<table class="tb"><thead><tr><th>Kode</th><th>Aspek</th><th>Deskripsi</th><th></th></tr></thead><tbody>${D.cpl.map((c) => h`<tr><td class="pokok"><b>${c.id}</b></td><td data-l="Aspek">${c.aspek}</td><td data-l="Deskripsi">${c.deskripsi}</td><td class="aksi-td">${aksi('cpl')(c)}</td></tr>`)}</tbody></table>` : h`<p class="redup">Belum ada CPL. Setelah CPL dan CPMK terisi, petakan keduanya di tabel bawah.</p>`}</div>`, infoPeta(), tabel('cpmk', { baris: D.cpmk, cari: 'Cari mata kuliah atau CPMK', teks: (c) => c.mk + ' ' + H.mk(D, c.mk).nama + ' ' + c.kode + ' ' + c.deskripsi, kosong: kosong('list-checks', 'Belum ada CPMK. Setelah diisi, dosen bisa menautkannya ke komponen nilai.'), kolom: [{ l: 'CPMK', v: (c) => dua(c.kode, c.mk + ' ' + H.mk(D, c.mk).nama) }, { l: 'Deskripsi', v: (c) => c.deskripsi }, { l: 'Bobot', v: (c) => c.bobot === '' ? '\u2014' : H.ang(c.bobot) + '%' }, { l: 'CPL terkait', v: selPeta }, { l: '', v: aksi('cpmk') }] })],
    migrasi: halMigrasi
  };
  return [kepala('Data Induk', 'Data mahasiswa, mata kuliah, serta CPL dan CPMK program studi.', tab === 'migrasi' ? '' : [tb('impor', tab === 'mhs' ? 'Tempel dari SPOT' : 'Tempel dari Excel', 'clipboard-paste', 0, { j: tab }), tb('data', 'Tambah ' + F_INDUK[tab].l, 'plus', 1, { j: tab })]), tabs([['mhs', 'Mahasiswa'], ['mk', 'Mata Kuliah'], ['cpmk', 'CPL & CPMK'], ['migrasi', 'Impor Spreadsheet Lama']], tab), T[tab]()];
}
function halMigrasi() {
  const G = S.mig, D = S.D;
  return [h`<div class="kartu"><h2>Impor presensi dari spreadsheet lama</h2><p class="redup" style="margin:6px 0 14px">Spreadsheet lama hanya dibaca, tidak diubah. Yang diambil: daftar mahasiswa, presensi, dan tanggal pertemuan. Data yang sudah ada di aplikasi tidak ditimpa. Nilai tidak ikut karena bobot tiap sheet berbeda, jadi tempelkan lewat tab Nilai.</p><div class="isian"><label class="l" for="mig-url">Tautan Google Spreadsheet lama</label><input class="k" id="mig-url" type="url" value="${G ? G.url : ''}" placeholder="Tempel tautan lengkap di sini"></div>${bisa() ? tb('migPindai', 'Pindai spreadsheet', 'search', 1) : ''}</div>`,
    G && G.daftar ? h`<div class="kartu"><div class="kj"><h2>${G.daftar.length} sheet kelas ditemukan</h2><span class="kecil redup">${G.nama}</span></div>${G.sisa.length ? h`<p class="galat">Belum sempat dipindai: ${G.sisa.join(', ')}</p>` : ''}${G.daftar.length ? h`<table class="tb"><thead><tr><th>Sheet lama</th><th>Isi</th><th>Kelas tujuan</th><th></th></tr></thead><tbody>${G.daftar.map((s, i) => h`<tr><td class="pokok">${dua(s.judul || s.sheet, s.sheet)}</td><td data-l="Isi">${s.mhs} mahasiswa, ${s.pertemuan} pertemuan</td><td data-l="Kelas tujuan"><select class="k" data-i="migKelas" data-n="${i}" aria-label="Kelas tujuan untuk ${s.sheet}"><option value="">Pilih kelas</option>${D.kelas.map((K) => h`<option value="${K.id}" ${s.k === K.id ? mentah('selected') : ''}>${kelasPendek(K)}</option>`)}</select></td><td class="aksi-td">${s.hasil ? lencana('Sudah diimpor', 'hijau') : tb('migCoba', 'Pratinjau', '', 0, { n: i })}</td></tr>`)}</tbody></table>` : kosong('file-text', 'Tidak ada sheet yang memuat kolom NIM dan NAMA.')}</div>` : ''];
}

/* --- Akun --- */
function halAkun() {
  const D = S.D, st = (a) => !a.aktif ? 'Nonaktif' : a.kunci > Date.now() ? 'Terkunci' : a.pernah ? 'Aktif' : 'Belum masuk', tanpa = D.mhs.filter((m) => m.status === 'Aktif' && !D.akun.some((a) => a.nim === m.nim)).length;
  return [kepala('Akun', 'Sandi awal dibuat acak dan wajib diganti saat pertama masuk.', [tb('impor', 'Tempel daftar dosen', 'clipboard-paste', 0, { j: 'dosen' }), tanpa ? tb('akunMassal', 'Buat ' + Math.min(400, tanpa) + ' akun mahasiswa', 'users') : '', tb('akunForm', 'Tambah akun', 'user-round-plus', 1)]),
    tabel('akun', { baris: D.akun, cari: 'Nama, email, atau NIM', teks: (a) => a.nama + ' ' + a.email + ' ' + a.nim, saring: [{ k: 'p', l: 'Semua peran', opsi: ['Admin', 'Dosen', 'Kaprodi', 'Mahasiswa'], dari: (a) => a.peran }, { k: 's', l: 'Semua status', opsi: ['Aktif', 'Belum masuk', 'Terkunci', 'Nonaktif'], dari: st }], kolom: [{ l: 'Pengguna', v: (a) => h`<div style="display:flex;gap:12px;align-items:center"><span class="inisial">${inisial(a.nama)}</span><div style="min-width:0">${dua(a.nama, a.email || a.nim)}</div></div>` }, { l: 'Peran', v: (a) => a.peran.map((p) => [lencana(p), ' ']) }, { l: 'Status', v: (a) => { const s = st(a); return [lencana(s, { Aktif: 'hijau', Terkunci: 'merah' }[s]), s === 'Terkunci' ? h` <span class="kecil redup">${Math.ceil((a.kunci - Date.now()) / 60000)} menit</span>` : '']; } }, { l: '', v: (a) => [tik('akunForm', 'Ubah akun', 'pencil', { id: a.id }), a.id === D.saya.id ? '' : [tb('resetSandi', 'Atur ulang sandi', '', 0, { id: a.id }), h`<button class="t ${a.aktif ? 'm' : ''}" data-a="statusAkun" data-id="${a.id}">${a.aktif ? 'Nonaktifkan' : 'Aktifkan'}</button>`]] }] })];
}

/* --- Laporan --- */
function halLaporan() {
  const D = S.D, f = S.f.lap || (S.f.lap = {}), P = D.peran, cek = H.laporan;
  const K = D.kelas.filter((k) => (!f.mk || k.mk === f.mk) && (!f.dosen || k.dosen.includes(f.dosen))), sel = (k, l, o) => h`<select class="k" data-i="saringLap" data-k="${k}" aria-label="${l}"><option value="">${l}</option>${o.map(([x, t]) => h`<option value="${x}" ${f[k] === x ? mentah('selected') : ''}>${t}</option>`)}</select>`;
  const R = [['rekap', 'Rekap presensi dan nilai', 'Satu lembar untuk setiap kelas', 'clipboard-check'], ['jurnal', 'Jurnal mengajar dan kesesuaian RPS', 'Rencana dibandingkan dengan pelaksanaan', 'list-checks'], ['dispensasi', 'Mahasiswa dispensasi', 'Jumlah TM.D, alasan, dan kelengkapan surat', 'calendar-check'], ['prestasi', 'Prestasi mahasiswa menurut tingkat', 'Hanya yang sudah terverifikasi', 'trophy'], ['epbm', 'Rekap EPBM dan tindak lanjut', 'Muncul setelah periode ditutup dan pengisi cukup', 'clipboard-pen'], ['ami', 'Kelengkapan bukti AMI', 'Delapan dokumen setiap kelas', 'folder-check'], ['capaian', 'Capaian CPL dan CPMK', 'Dari komponen nilai yang ditautkan ke CPMK', 'target']].concat(P === 'Dosen' ? [] : [['prodi', 'Laporan prodi untuk AMI dan LAMDIK', 'Ringkasan satu semester dalam satu PDF', 'file-text']]);
  return [kepala('Laporan', P === 'Dosen' ? 'Berisi data kelas yang Anda ampu.' : 'Berisi data semua kelas.'), h`<div class="kartu saring">${pilihSemester()}${sel('mk', 'Semua mata kuliah', unik(D.kelas.map((k) => k.mk)).map((x) => [x, x + ' ' + H.mk(D, x).nama]))}${sel('kelas', 'Semua kelas', K.map((k) => [k.id, kelasPendek(k)]))}${P === 'Dosen' ? '' : sel('dosen', 'Semua dosen', D.dosen.map((d) => [d.id, d.nama]))}</div>`,
    h`<div class="kartu">${R.map(([j, t, k, i], x) => { const ada = cek(D, j, f).bagian.length; return h`<div class="umum" style="align-items:center;flex-wrap:wrap"><span class="ubin w${x % 5 + 1}">${ic(i)}</span><div style="flex:1 1 200px"><h3>${t}</h3><p class="kecil redup">${ada ? k : 'Belum ada data untuk filter ini.'}</p></div>${ada ? h`<div class="aksi">${j === 'prodi' ? '' : tb('excel', 'Excel', 'download', 0, { j, lap: 1 })}${tb('pdf', 'PDF', 'download', 0, { j, lap: 1 })}</div>` : ''}</div>`; })}</div>`];
}

/* --- Pengumuman dan agenda --- */
function halUmum() {
  const D = S.D, adm = D.peran === 'Admin', kini = tglKini(), tab = S.hal.tab || 'umum', dt = D.agenda.filter((a) => a.selesai >= kini);
  if (D.umum[0]) { const b = D.umum.filter((p) => p.tanggal <= kini)[0]; if (b) GUDANG.taruh('lihat.' + D.saya.id, b.tanggal + b.id); }
  const w = { Libur: 'merah', 'Batas nilai': 'kuning' }, tj = D.umum.filter((p) => adm || p.tanggal <= kini);
  const kiri = tab === 'agenda' ? h`<div class="kartu">${D.agenda.length ? h`<table class="tb"><thead><tr><th>Agenda</th><th>Tanggal</th><th>Jenis</th><th></th></tr></thead><tbody>${D.agenda.map((a) => h`<tr><td class="pokok tebal">${a.judul}</td><td data-l="Tanggal">${H.rentang(a.mulai, a.selesai)}</td><td data-l="Jenis">${lencana(a.jenis, w[a.jenis])}</td><td class="aksi-td">${tik('data', 'Ubah agenda', 'pencil', { j: 'agenda', id: a.id })}${tik('hapusData', 'Hapus agenda', 'trash-2', { j: 'agenda', id: a.id })}</td></tr>`)}</tbody></table>` : kosong('calendar-days', 'Belum ada agenda. Hari libur juga dipakai untuk menghitung jadwal pertemuan.')}</div>`
    : h`<div>${tj.length ? tj.map((p, i) => h`<div class="kartu umum" style="border-top:1px solid var(--garis);padding:16px"><span class="ubin w${i % 5 + 1}">${ic('megaphone')}</span><div><h3>${p.judul}</h3><p class="redup">${p.isi}</p><div class="tgl">${H.tgl(p.tanggal)}</div>${adm ? h`<div class="kecil redup">Tampil untuk: ${p.tujuan.join(', ')}${p.aktif ? '' : ' (disembunyikan)'}</div>` : ''}</div>${adm ? h`<div class="aksi" style="align-self:flex-start">${tik('data', 'Ubah pengumuman', 'pencil', { j: 'umum', id: p.id })}${tik('hapusData', 'Hapus pengumuman', 'trash-2', { j: 'umum', id: p.id })}</div>` : ''}</div>`) : h`<div class="kartu">${kosong('megaphone', 'Belum ada pengumuman.')}</div>`}</div>`;
  return [kepala('Pengumuman', 'Informasi dari prodi untuk dosen dan mahasiswa.', adm ? tb('data', tab === 'agenda' ? 'Tambah agenda' : 'Tulis pengumuman', 'plus', 1, { j: tab }) : ''), adm ? tabs([['umum', 'Pengumuman'], ['agenda', 'Agenda Kalender']], tab) : '', h`<div class="grid g21">${kiri}<div>${kalender()}<div class="kartu"><h2>Agenda berikutnya</h2>${dt.length ? dt.slice(0, 6).map((a) => h`<div class="ag"><span>${H.rentang(a.mulai, a.selesai)}<br><b>${a.judul}</b></span>${lencana(a.jenis, w[a.jenis])}</div>`) : h`<p class="redup">Belum ada agenda mendatang.</p>`}</div></div></div>`];
}

/* --- Pengaturan --- */
function halAtur() {
  const D = S.D, d = S.draf.atur || (S.draf.atur = Object.assign(salin(D.atur), { kotor: false })), HB = H.HURUF.slice(0, 9), LB = { lolos: 'Lolos di atas (%)', peringatan: 'Peringatan di atas (%)', pertimbangan: 'Pertimbangan di atas (%)' };
  return [kepala('Pengaturan', 'Berlaku untuk semua kelas.'), h`<div class="grid g2">
    <div class="kartu"><h2>Semester aktif</h2><p class="kecil redup" style="margin:4px 0 12px">Semester lain menjadi arsip yang hanya bisa dilihat.</p>${D.semua.map((s) => h`<div class="ag"><div><b>${s.nama}</b><div class="kecil redup">Mulai ${H.tgl(s.mulai)}</div></div>${s.id === (S.semAktif || (D.sem.aktif ? D.sem.id : '')) ? lencana('Aktif', 'hijau') : tb('aktifkan', 'Aktifkan', '', 0, { id: s.id })}</div>`)}<div class="aksi" style="margin-top:12px">${tb('semesterBaru', 'Buat semester baru', 'plus')}</div></div>
    <div class="kartu"><h2>Aturan izin</h2>${[['tmd', 'Hitung dispensasi (TM.D) sebagai hadir'], ['tms', 'Hitung sakit (TM.S) sebagai hadir']].map(([k, l]) => h`<label class="centang"><span>${l}</span><input class="sakelar" type="checkbox" role="switch" data-i="atur" data-k="${k}" ${d[k] ? mentah('checked') : ''}></label>`)}<hr style="border:0;border-top:1px solid var(--garis);margin:12px 0"><h3>Data dari spreadsheet</h3><p class="kecil redup" style="margin:4px 0 10px">Tekan ini setelah mengubah isi spreadsheet database secara langsung.</p>${tb('segarkan', 'Segarkan data', 'refresh-cw')}</div>
    <div class="kartu"><h2>Batas bawah nilai huruf</h2>${d.resmi ? '' : h`<div class="info kuning" style="margin:10px 0">${ic('triangle-alert')}<div>Angka contoh. Ganti dengan pedoman resmi UPI, lalu centang pernyataan di bawah.</div></div>`}<div class="tiga" style="margin-top:12px">${HB.map((x) => h`<div class="isian" data-w="h${x}" style="margin-bottom:8px"><label class="l" for="h-${x}">${x}</label><input class="k angka" inputmode="decimal" id="h-${x}" data-i="atur" data-k="huruf" data-x="${x}" value="${String(d.huruf[x]).replace('.', ',')}"></div>`)}</div><p class="galat kecil" id="salah-huruf" hidden>Batas harus lebih kecil dari huruf di atasnya.</p><p class="kecil redup">Nilai di bawah batas D menjadi E. Nilai yang sudah terbit tidak berubah.</p><label class="centang"><span>Angka ini sudah sesuai pedoman resmi UPI</span><input class="sakelar" type="checkbox" role="switch" data-i="atur" data-k="resmi" ${d.resmi ? mentah('checked') : ''}></label></div>
    <div class="kartu"><h2>Batas kehadiran</h2><div style="margin-top:12px">${Object.keys(LB).map((k) => h`<div class="isian" data-w="p${k}"><label class="l" for="p-${k}">${LB[k]}</label><input class="k angka" inputmode="decimal" id="p-${k}" data-i="atur" data-k="hadir" data-x="${k}" value="${String(d.hadir[k]).replace('.', ',')}"></div>`)}</div><p class="galat kecil" id="salah-hadir" hidden>Batas harus menurun dari Lolos ke Pertimbangan.</p><p class="kecil tebal galat">${H.ang(angkaDari(d.hadir.pertimbangan))}% ke bawah: Belum Lolos</p></div></div>`,
    h`<div class="lekat" id="bar-atur" ${d.kotor ? '' : mentah('hidden')} style="margin-top:16px"><span class="isi">Ada perubahan yang belum disimpan</span>${tb('batalAtur', 'Batalkan')}${tb('simpanAtur', 'Simpan pengaturan', '', 1)}</div>`];
}

/* ============================================================ TEMPEL DARI EXCEL ATAU SPOT */

const potongBaris = (t) => t.replace(/\r/g, '').split('\n').map((b) => (b.includes('\t') ? b.split('\t') : b.includes(';') ? b.split(';') : b.split(/\s{2,}/)).map((x) => x.trim().replace(/^"|"$/g, ''))).filter((b) => b.some(Boolean));
const norma = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
/** Kolom dikenali dari judulnya. Tanpa judul, dipakai urutan kolom atau tebakan dari isinya. */
function uraiTempel(teks, kolom, tebak) {
  const b = potongBaris(teks); if (!b.length) return [];
  for (let r = 0; r < Math.min(5, b.length); r++) {
    const p = {}; b[r].forEach((x, i) => { const n = norma(x), k = kolom.find((c) => !(c.k in p) && (c.alias || [c.l]).some((a) => norma(a) === n)); if (k) p[k.k] = i; });
    if (Object.keys(p).length >= Math.min(2, kolom.length)) return b.slice(r + 1).map((x) => { const o = {}; kolom.forEach((c) => { o[c.k] = c.k in p ? x[p[c.k]] || '' : ''; }); return o; });
  }
  if (tebak) return b.map(tebak);
  return b.map((x) => { const o = {}; kolom.forEach((c, i) => { o[c.k] = x[i] || ''; }); return o; });
}
const tebakMhs = (x) => { const nim = x.find((v) => /^\d{5,15}$/.test(v)) || '', jk = x.find((v) => /^[LP]$/i.test(v)) || '', nama = x.filter((v) => /[A-Za-z]{2}/.test(v) && v !== jk).sort((a, b) => b.length - a.length)[0] || ''; return { nim, nama, jk, angkatan: x.find((v) => /^20\d{2}$/.test(v)) || '', prodi: '' }; };
const K_MHS = [{ k: 'nim', l: 'NIM', alias: ['NIM', 'No Induk Mahasiswa', 'Nomor Induk Mahasiswa'] }, { k: 'nama', l: 'Nama', alias: ['Nama', 'Nama Mahasiswa', 'Nama Lengkap'] }, { k: 'jk', l: 'L/P', alias: ['L/P', 'JK', 'Jenis Kelamin', 'Kelamin'] }, { k: 'angkatan', l: 'Angkatan' }, { k: 'prodi', l: 'Prodi', alias: ['Prodi', 'Program Studi'] }];
const rapiMhs = (r) => ({ nim: r.nim.replace(/\s/g, ''), nama: r.nama.replace(/\s+/g, ' '), jk: /^(l|laki)/i.test(r.jk) ? 'L' : /^(p|w)/i.test(r.jk) ? 'P' : '', angkatan: /^\d{4}$/.test(r.angkatan) ? r.angkatan : /^\d{7}$/.test(r.nim) ? '20' + r.nim.slice(0, 2) : '', prodi: r.prodi || 'Pendidikan Kepelatihan Olahraga', status: 'Aktif' });
const cekMhs = (r) => !r.nim ? 'NIM kosong' : !/^\d{5,15}$/.test(r.nim) ? 'NIM tidak valid' : !r.nama ? 'Nama kosong' : '';

const IMPOR = {
  mhs: () => ({ judul: 'Tempel data mahasiswa', kolom: K_MHS, tebak: tebakMhs, rapi: rapiMhs, kunci: 'nim', cek: (r) => cekMhs(r) || (S.D.mhs.some((m) => m.nim === r.nim) ? 'NIM sudah terdaftar' : ''), simpan: (b) => kirim('imporData', { jenis: 'mhs', baris: b }, b.length + ' mahasiswa tersimpan.', (D) => { D.mhs.push(...b); }) }),
  peserta: (k) => ({ judul: 'Tempel peserta dari SPOT', kolom: K_MHS, tebak: tebakMhs, rapi: rapiMhs, kunci: 'nim', ket: 'Mahasiswa yang belum terdaftar akan ditambahkan ke Data Induk.', cek: (r) => cekMhs(r) || (S.D.psr.some((p) => p.k === k && p.nim === r.nim) ? 'Sudah menjadi peserta' : ''), simpan: (b) => kirim('simpanPeserta', { k, tambah: b }, b.length + ' peserta tersimpan.', (D) => { b.forEach((r) => { if (!D.mhs.some((m) => m.nim === r.nim)) D.mhs.push(r); D.psr.push({ k, nim: r.nim, p: [], v: {}, a: null }); }); }) }),
  mk: () => ({ judul: 'Tempel mata kuliah', kolom: [{ k: 'kode', l: 'Kode', alias: ['Kode', 'Kode MK'] }, { k: 'nama', l: 'Nama', alias: ['Nama', 'Mata Kuliah', 'Nama Mata Kuliah'] }, { k: 'sks', l: 'SKS' }, { k: 'semester', l: 'Semester' }, { k: 'kelompok', l: 'Kelompok' }], rapi: (r) => Object.assign(r, { kode: r.kode.toUpperCase().replace(/\s/g, ''), link_rps: '' }), kunci: 'kode', cek: (r) => !/^[A-Z]{1,4}\d{2,5}[A-Z]?$/.test(r.kode) ? 'Kode tidak valid' : !r.nama ? 'Nama kosong' : S.D.mk.some((m) => m.kode === r.kode) ? 'Kode sudah terdaftar' : '', simpan: (b) => kirim('imporData', { jenis: 'mk', baris: b }, b.length + ' mata kuliah tersimpan.', (D) => { D.mk.push(...b); }) }),
  cpmk: () => ({ judul: 'Tempel CPMK', kolom: [{ k: 'mk', l: 'Kode MK' }, { k: 'kode', l: 'Kode CPMK', alias: ['Kode CPMK', 'CPMK'] }, { k: 'deskripsi', l: 'Deskripsi' }, { k: 'bobot', l: 'Bobot' }], rapi: (r) => Object.assign(r, { id: uuid(), mk: r.mk.toUpperCase().replace(/\s/g, ''), bobot: angkaDari(r.bobot.replace('%', '')) }), kunci: (r) => r.mk + '|' + r.kode, cek: (r) => !S.D.mk.some((m) => m.kode === r.mk) ? 'Kode MK tidak dikenal' : !r.kode || !r.deskripsi ? 'Kode atau deskripsi kosong' : Number.isNaN(r.bobot) ? 'Bobot bukan angka' : S.D.cpmk.some((c) => c.mk === r.mk && c.kode === r.kode) ? 'CPMK sudah ada' : '', simpan: (b) => kirim('imporData', { jenis: 'cpmk', baris: b }, b.length + ' CPMK tersimpan.', (D) => { D.cpmk.push(...b); }) }),
  dosen: () => ({ judul: 'Tempel daftar dosen', kolom: [{ k: 'nama', l: 'Nama', alias: ['Nama', 'Nama Dosen'] }, { k: 'email', l: 'Email', alias: ['Email', 'E-mail', 'Alamat Email'] }], rapi: (r) => ({ nama: r.nama, email: r.email.toLowerCase() }), kunci: 'email', cek: (r) => !r.nama ? 'Nama kosong' : !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(r.email) ? 'Email tidak valid' : S.D.akun.some((a) => a.email === r.email) ? 'Email sudah memiliki akun' : '', tunggu: (b) => panggil('akunMassal', { dosen: b }).then((r) => { sandiMassal(r.daftar, 'Email'); segar(true); return false; }) }),
  kelas: () => ({
    judul: 'Tempel daftar kelas', ket: 'Beberapa dosen dipisah dengan garis tegak ( | ). Dosen dicocokkan dari email atau nama akunnya.', kolom: [{ k: 'mk', l: 'Kode MK', alias: ['Kode MK', 'Kode', 'Mata Kuliah'] }, { k: 'nama', l: 'Kelas', alias: ['Kelas', 'Nama Kelas'] }, { k: 'hari', l: 'Hari' }, { k: 'jam', l: 'Jam', alias: ['Jam', 'Pukul'] }, { k: 'ruang', l: 'Ruang' }, { k: 'dsn', l: 'Dosen', alias: ['Dosen', 'Dosen Pengampu', 'Pengampu'] }, { k: 'n', l: 'Pertemuan', alias: ['Pertemuan', 'Jumlah Pertemuan'] }],
    rapi: (r) => { const D = S.D, hr = r.hari.split(/[,&/]+/).map((x) => x.trim()).filter(Boolean).map((x) => x[0].toUpperCase() + x.slice(1).toLowerCase()).map((x) => x === "Jum'at" ? 'Jumat' : x); const ds = r.dsn.split('|').map((x) => x.trim()).filter(Boolean).map((x) => { const a = D.akun.find((y) => y.peran.includes('Dosen') && (y.email === x.toLowerCase() || norma(y.nama) === norma(x))); return a ? a.id : null; }); return { id: uuid(), mk: (r.mk.toUpperCase().match(/[A-Z]{2}\s?\d{3}/) || [r.mk])[0].replace(/\s/g, ''), nama: r.nama, hari: hr.join(', '), jam: r.jam, ruang: r.ruang, n: r.n === '32' ? 32 : 16, dosen: ds.filter(Boolean), asing: ds.includes(null), dsn: r.dsn, terbit: '' }; },
    kunci: (r) => r.mk + '|' + r.nama.toLowerCase(), cek: (r) => !S.D.mk.some((m) => m.kode === r.mk) ? 'Kode MK tidak dikenal' : !r.nama ? 'Nama kelas kosong' : !r.hari || r.hari.split(', ').some((x) => !H.HARI.includes(x)) ? 'Hari tidak valid' : !r.jam ? 'Jam kosong' : r.asing ? 'Dosen belum memiliki akun' : S.D.kelas.some((K) => K.mk === r.mk && K.nama.toLowerCase() === r.nama.toLowerCase()) ? 'Kelas sudah ada' : '',
    simpan: (b) => { b.forEach((r) => { delete r.asing; delete r.dsn; }); kirim('simpanKelas', { daftar: salin(b) }, b.length + ' kelas tersimpan.', (D) => { D.kelas.push(...b); }); }
  }),
  rps: (k) => {
    const K = H.ix(S.D).kelas[k], lama = salin(H.ix(S.D).rps[k] || []); let urut = 0;
    return { judul: 'Tempel rencana dari RPS', ket: lama.length ? 'Rencana yang sekarang akan diganti seluruhnya.' : '', kolom: [{ k: 'ke', l: 'Pertemuan', alias: ['Pertemuan', 'Pertemuan ke', 'Minggu', 'Minggu ke', 'No'] }, { k: 'materi', l: 'Materi', alias: ['Materi', 'Bahan Kajian', 'Materi Pembelajaran', 'Pokok Bahasan'] }, { k: 'metode', l: 'Metode', alias: ['Metode', 'Metode Pembelajaran', 'Bentuk Pembelajaran'] }, { k: 'cpmk', l: 'CPMK' }], awal: () => { urut = 0; }, rapi: (r) => { urut++; return Object.assign(r, { k, ke: Number((r.ke.match(/\d+/) || [urut])[0]) }); }, kunci: 'ke', cek: (r) => r.ke < 1 || r.ke > K.n ? 'Pertemuan di luar 1 sampai ' + K.n : !r.materi ? 'Materi kosong' : '', simpan: (b) => simpanRps(k, lama, b) };
  },
  nilai: (k) => {
    const D = S.D, km = H.komponen(D, k), ps = H.peserta(D, k);
    return { judul: 'Tempel nilai dari Excel', ket: 'Urutan kolom: NIM, lalu ' + km.map((c) => c.nama).join(', ') + '. Sel kosong tidak mengubah nilai yang ada.', kolom: [{ k: 'nim', l: 'NIM' }].concat(km.map((c) => ({ k: c.id, l: c.nama, alias: [c.nama, c.nama + ' ' + H.ang(c.bobot) + '%'] }))), rapi: (r) => { km.forEach((c) => { r[c.id] = angkaDari(r[c.id]); }); return r; }, kunci: 'nim', cek: (r) => !ps.some((p) => p.nim === r.nim) ? 'Bukan peserta kelas ini' : km.some((c) => r[c.id] !== '' && !(r[c.id] >= 0 && r[c.id] <= 100)) ? 'Nilai harus 0 sampai 100' : '', simpan: (b) => { const s = []; b.forEach((r) => km.forEach((c) => { if (r[c.id] !== '') s.push({ nim: r.nim, id: c.id, b: r[c.id] }); })); ubahNilai(k, s); gambarIsi(true); } };
  }
};
let TEMPEL = null;
function bukaTempel(j, k) {
  TEMPEL = IMPOR[j](k); TEMPEL.siap = [];
  modal(TEMPEL.judul, h`<p class="redup">Salin tabel dari Excel, SPOT, atau RPS, lalu tempel di sini. Kolom: ${TEMPEL.kolom.map((c) => c.l).join(', ')}.</p>${TEMPEL.ket ? h`<p class="kecil redup" style="margin-top:6px">${TEMPEL.ket}</p>` : ''}<textarea class="k" style="margin:12px 0;font-size:14px;min-height:120px" data-i="tempel" aria-label="Tempel data di sini" placeholder="Tempel di sini"></textarea><div id="pratinjau"></div>`, [{ t: 'Batal', a: 'tutup' }, { t: 'Simpan', u: 1, a: 'simpanTempel' }], { lebar: 1 });
  $('[data-a="simpanTempel"]').disabled = true;
}
function pratinjau(teks) {
  const T = TEMPEL; if (T.awal) T.awal();
  const lihat = {}, kn = typeof T.kunci === 'function' ? T.kunci : (r) => r[T.kunci], b = uraiTempel(teks, T.kolom, T.tebak).map((r) => { const x = T.rapi(r); let s = T.cek(x); const key = kn(x); if (!s && lihat[key]) s = 'Ganda di data tempelan'; if (!s) lihat[key] = 1; return { x, s }; });
  T.siap = b.filter((r) => !r.s).map((r) => r.x); const n = {}; b.forEach((r) => { if (r.s) n[r.s] = (n[r.s] || 0) + 1; });
  const urut = b.map((r, i) => ({ ...r, i })).sort((a, c) => (a.s ? 0 : 1) - (c.s ? 0 : 1)).slice(0, 60);
  $('#pratinjau').innerHTML = b.length ? h`<div class="aksi" style="margin-bottom:12px">${lencana(T.siap.length + ' siap disimpan', 'hijau')}${Object.keys(n).map((s) => lencana(n[s] + ' ' + s, 'merah'))}</div><div class="gulir" style="max-height:300px"><table class="gn"><thead><tr><th>Baris</th>${T.kolom.map((c) => h`<th>${c.l}</th>`)}<th>Keterangan</th></tr></thead><tbody>${urut.map((r) => h`<tr class="${r.s ? 'masalah' : ''}" ${r.s ? mentah('style="background:var(--lm)"') : ''}><td>${r.i + 1}</td>${T.kolom.map((c) => h`<td>${r.x[c.k] === undefined ? '' : String(r.x[c.k])}</td>`)}<td class="kecil tebal" style="color:var(${r.s ? '--tm' : '--th'})">${r.s || 'Siap disimpan'}</td></tr>`)}</tbody></table></div>${b.length > 60 ? h`<p class="kecil redup">Ditampilkan 60 dari ${b.length} baris, yang bermasalah lebih dulu.</p>` : ''}`.r : '';
  const t = $('[data-a="simpanTempel"]'); t.disabled = !T.siap.length; t.textContent = T.siap.length ? 'Simpan ' + T.siap.length + ' data' : 'Simpan';
}
function simpanRps(k, dasar, baru) {
  const b = baru.filter((r) => r.materi || r.metode || r.cpmk).map((r) => ({ k, ke: r.ke, materi: r.materi, metode: r.metode, cpmk: r.cpmk }));
  kirim('simpanRps', { k, dasar, baru: b }, 'Rencana RPS tersimpan.', (D) => { D.rps = D.rps.filter((r) => r.k !== k).concat(b); });
  Object.keys(S.draf).forEach((x) => { if (x.startsWith(k + '|') && !S.draf[x].kotor) delete S.draf[x]; });
}

/* ============================================================ UNDUH EXCEL (dibuat di browser, tanpa menunggu server) */

const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function zip(berkas) {
  const enc = new TextEncoder(), bag = [], pusat = []; let pos = 0;
  const w = (a) => { const b = new Uint8Array(a.reduce((x, y) => x + y[1], 0)), d = new DataView(b.buffer); let p = 0; a.forEach(([v, n]) => { n === 2 ? d.setUint16(p, v, true) : d.setUint32(p, v, true); p += n; }); return b; };
  berkas.forEach(([nama, isi]) => {
    const n = enc.encode(nama), d = enc.encode(isi); let c = 0xFFFFFFFF; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); c = (c ^ 0xFFFFFFFF) >>> 0;
    const inti = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x5A21, 2], [c, 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]];
    bag.push(w([[0x04034b50, 4]].concat(inti)), n, d);
    pusat.push(w([[0x02014b50, 4], [20, 2]].concat(inti, [[0, 2], [0, 2], [0, 2], [0, 4], [pos, 4]])), n);
    pos += 30 + n.length + d.length;
  });
  const uk = pusat.reduce((a, b) => a + b.length, 0);
  return new Blob(bag.concat(pusat, [w([[0x06054b50, 4], [0, 2], [0, 2], [berkas.length, 2], [berkas.length, 2], [uk, 4], [pos, 4], [0, 2]])]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function buatXlsx(L) {
  const x = (s) => esc(String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')), KP = '<' + '?xml version="1.0" encoding="UTF-8" standalone="yes"?' + '>', NS = 'http:' + '/' + '/schemas.openxmlformats.org/', M = NS + 'spreadsheetml/2006/main', RL = NS + 'officeDocument/2006/relationships', PR = NS + 'package/2006/relationships', CT = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
  const kol = (i) => { let s = ''; for (i++; i; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(65 + (i - 1) % 26) + s; return s; }, pakai = {};
  const nama = L.bagian.map((b, i) => { let n = (b.lembar || 'Lembar ' + (i + 1)).replace(/[\\/*?:[\]]/g, ' ').slice(0, 28), k = 1; const a = n; while (pakai[n.toLowerCase()]) n = a + ' ' + ++k; pakai[n.toLowerCase()] = 1; return n; });
  const sel = (v, r, c, s) => v === '' || v === null || v === undefined ? '' : typeof v === 'number' ? '<c r="' + kol(c) + r + '"' + (s ? ' s="' + s + '"' : '') + '><v>' + v + '</v></c>' : '<c r="' + kol(c) + r + '" t="inlineStr"' + (s ? ' s="' + s + '"' : '') + '><is><t xml:space="preserve">' + x(v) + '</t></is></c>';
  const f = [['[Content_Types].xml', KP + '<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + CT + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + CT + 'styles+xml"/>' + nama.map((_, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="' + CT + 'worksheet+xml"/>').join('') + '</Types>'],
    ['_rels/.rels', KP + '<Relationships xmlns="' + PR + '"><Relationship Id="rId1" Type="' + RL + '/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', KP + '<workbook xmlns="' + M + '" xmlns:r="' + RL + '"><sheets>' + nama.map((n, i) => '<sheet name="' + x(n) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', KP + '<Relationships xmlns="' + PR + '">' + nama.map((_, i) => '<Relationship Id="rId' + (i + 1) + '" Type="' + RL + '/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') + '<Relationship Id="rIdS" Type="' + RL + '/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', KP + '<styleSheet xmlns="' + M + '"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><color rgb="FF8B1A2B"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF8B1A2B"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/><xf xfId="0" fontId="2" fillId="2" applyFont="1" applyFill="1"/></cellXfs></styleSheet>']];
  L.bagian.forEach((b, i) => {
    const lebar = b.kolom.map((k, c) => Math.min(50, Math.max(6, String(k).length + 2, ...b.baris.map((r) => String(r[c] === undefined ? '' : r[c]).length + 2))));
    const baris = [[1, [L.judul], 1], [2, [b.judul]], [3, [b.ket || '']], [5, b.kolom, 2]].concat(b.baris.map((r, n) => [6 + n, r]));
    f.push(['xl/worksheets/sheet' + (i + 1) + '.xml', KP + '<worksheet xmlns="' + M + '"><sheetViews><sheetView workbookViewId="0"><pane ySplit="5" topLeftCell="A6" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' + lebar.map((l, c) => '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + l + '" customWidth="1"/>').join('') + '</cols><sheetData>' + baris.map(([n, r, s]) => '<row r="' + n + '">' + r.map((v, c) => sel(v, n, c, s)).join('') + '</row>').join('') + '</sheetData></worksheet>']);
  });
  return zip(f);
}
const saringLaporan = (d) => d.lap ? Object.assign({}, S.f.lap) : d.kelas ? { kelas: d.kelas } : d.j === 'prestasi' ? Object.assign({}, S.f.prestasi, { q: undefined }) : d.j === 'dispensasi' ? { mk: (S.f.dispen || {}).mk } : d.j === 'rekap' ? { mk: (S.f.kelas || {}).mk, dosen: (S.f.kelas || {}).dsn } : {};

/* ============================================================ AKSI */

function sandiMassal(daftar, kol) {
  if (!daftar.length) { tutup(); toast('Semua sudah memiliki akun.', 'sukses'); return; }
  S.sandi = { judul: 'Sandi awal SIMONEV-Ajar', bagian: [{ judul: 'Rahasia. Bagikan satu per satu dan hapus berkas ini setelah selesai.', lembar: 'Sandi awal', kolom: [kol, 'Nama', 'Sandi awal'], baris: daftar }] };
  modal(daftar.length + ' akun dibuat', h`<div class="info kuning">${ic('triangle-alert')}<div>Daftar sandi ini hanya ditampilkan sekali. Unduh sekarang sebelum menutup.</div></div><div class="gulir" style="max-height:260px"><table class="gn"><thead><tr><th>${kol}</th><th>Nama</th><th>Sandi awal</th></tr></thead><tbody>${daftar.map((r) => h`<tr><td>${r[0]}</td><td>${r[1]}</td><td><code>${r[2]}</code></td></tr>`)}</tbody></table></div>`, [{ t: 'Tutup', a: 'tutup' }, { t: 'Unduh Excel', u: 1, a: 'unduhSandi' }], { lebar: 1 });
}
function sandiSatu(sandi) { modal('Sandi sementara baru', h`<div class="sandi"><span id="sandi-baru">${sandi}</span><button type="button" class="t" data-a="salinSandi">${ic('copy')} Salin</button></div><p class="kecil redup">Sandi ini hanya ditampilkan sekali. Pengguna wajib menggantinya saat pertama masuk.</p>`, [{ t: 'Selesai', u: 1, a: 'tutup' }]); }
async function gantiLihat(ubah) { const r = await tunggu(null, () => panggil('muat', ubah)); if (!r) return false; S.D = r.D; S.sidik = r.sidik; S.draf = {}; S.nd = {}; S.f = {}; simpanLokal(); return true; }
function tungguAntre(teks) { if (S.antre.length) { toast('Tunggu sampai perubahan terakhir selesai dikirim, lalu ' + teks + ' lagi.', 'galat'); return true; } return false; }

const A = {
  ke: (d) => ke({ n: d.n }), keHal: (d) => ke(JSON.parse(d.hal)), tutup, kirimForm: (d, el) => kirimForm(el),
  tab: (d) => { S.hal = Object.assign({}, S.hal, { tab: d.k }); try { history.replaceState({ hal: S.hal }, ''); } catch (e) { /* abaikan */ } gambarIsi(); },
  panel: (d) => { S.panel = S.panel === d.p ? '' : d.p; gambarPanel(); }, ciut: () => { const c = $('.kerangka').classList.toggle('ciut'); GUDANG.taruh('ciut', c || null); },
  tema: () => { const g = document.documentElement.dataset.tema !== 'gelap'; document.documentElement.dataset.tema = g ? 'gelap' : ''; GUDANG.taruh('tema', g ? 'gelap' : null); S.panel = ''; gambarPanel(); },
  muatUlang: async () => { S.panel = ''; gambarPanel(); if (tungguAntre('muat ulang')) return; S.draf = {}; S.nd = {}; await segar(true); toast('Data terbaru sudah dimuat.', 'sukses'); },
  sinkron: () => { const a = S.antre[0]; if (a && !a.jalan) { clearTimeout(proses.t); proses(); } },
  keluar: () => {
    const p = () => { GUDANG.taruh('data', null); clearTimeout(simpanLokal.t); S.D = null; S.token = null; S.antre = []; S.mod = {}; S.pilih = {}; S.masuk = 'masuk'; S.identitas = ''; S.panel = ''; tutup(); gambar(); };
    if (S.antre.length) tanya('Keluar sekarang?', S.antre.length + ' perubahan belum terkirim. Perubahan itu tetap disimpan di perangkat ini dan dikirim saat Anda masuk lagi.', 'Keluar', p, 1); else p();
  },
  gantiPeran: async (d) => { S.panel = ''; gambarPanel(); if (tungguAntre('ganti peran')) return; if (await gantiLihat({ peran: d.p })) { S.hal = { n: 'dashboard' }; gambar(); siapkanModul(); } },
  gantiSemester: async (d) => { if (tungguAntre('ganti semester')) return; if (S.D.sem.aktif) S.semAktif = S.D.sem.id; const id = d.id || S.semAktif || 'aktif'; if (await gantiLihat({ semester: id })) { if (S.hal.id) S.hal = { n: 'kelas' }; gambarIsi(); } },

  /* masuk */
  mata: (d, el) => { const i = $('input', el.parentNode), t = i.type === 'password'; i.type = t ? 'text' : 'password'; el.innerHTML = ic(t ? 'eye-off' : 'eye').r; el.setAttribute('aria-label', t ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'); },
  masuk: async (d, el) => {
    const i = $('#identitas').value.trim(), s = $('#sandi').value; $$('.salah').forEach((x) => x.classList.remove('salah')); S.identitas = i;
    if (!i || !s) { salahMasuk('sandi', 'Isi NIM atau email dan kata sandi.'); return; }
    const r = await tunggu(el, () => panggil('masuk', { identitas: i, sandi: s }).catch((e) => { salahMasuk('sandi', e.pesan); return null; })); if (r) terimaMasuk(r);
  },
  lupa: () => { S.identitas = $('#identitas').value; S.masuk = 'lupa'; gambar(); }, keMasuk: () => { S.masuk = 'masuk'; gambar(); },
  kirimLupa: async (d, el) => { const i = $('#identitas').value.trim(); if (!i) return salahMasuk('identitas', 'Isi NIM atau email Anda.'); const r = await tunggu(el, () => panggil('lupaSandi', { identitas: i })); if (r) { S.masuk = 'masuk'; gambar(); modal('Periksa email Anda', h`<p>${r.pesan}</p>`, [{ t: 'Mengerti', u: 1, a: 'tutup' }]); } },
  simpanSandi: async (d, el) => { const a = $('#s1').value, b = $('#s2').value; $$('.salah').forEach((x) => x.classList.remove('salah')); if (a.length < 8 || !/[A-Za-z]/.test(a) || !/\d/.test(a)) return salahMasuk('s1', 'Kata sandi belum memenuhi syarat.'); if (a !== b) return salahMasuk('s2', 'Kedua isian belum sama.'); const r = await tunggu(el, () => S.kodeReset ? panggil('aturUlang', { kode: S.kodeReset, baru: a }) : panggil('gantiSandi', { baru: a })); if (r) terimaMasuk(r); },
  gantiSandi: () => { S.panel = ''; gambarPanel(); formulir('Ganti kata sandi', [{ k: 'lama', l: 'Kata sandi lama', t: 'sandi', wajib: 1, lebar: 1 }, { k: 'baru', l: 'Kata sandi baru', t: 'sandi', wajib: 1, ket: 'Minimal 8 karakter, memuat huruf dan angka.' }, { k: 'ulang', l: 'Ulangi kata sandi baru', t: 'sandi', wajib: 1 }], {}, async (v, el) => { if (v.baru !== v.ulang) return { k: 'ulang', pesan: 'Kedua isian belum sama.' }; const r = await tunggu(el, () => panggil('gantiSandi', v)); if (!r) return false; S.token = r.token; S.habis = Date.now() + 5.9 * 3600000; simpanLokal(); toast('Kata sandi diganti.', 'sukses'); }); },

  /* tabel, kalender, berkas, laporan */
  halTabel: (d) => { S.f[d.id].hal += Number(d.d); gambarTabel(d.id); },
  kalGeser: (d) => { const [t, b] = S.kal.b.split('-').map(Number), x = new Date(Date.UTC(t, b - 1 + Number(d.d), 1)); S.kal.b = x.toISOString().slice(0, 7); $('#kal').outerHTML = kalender().r; }, kalPilih: (d) => { S.kal.p = d.t; S.kal.b = d.t.slice(0, 7); $('#kal').outerHTML = kalender().r; },
  pilihBerkas: (d) => $(`[data-berkas="${d.k}"]`).click(),
  lihatBerkas: async (d, el) => {
    const r = await tunggu(el, () => panggil('berkas', { ref: d.ref })); if (!r) return; S.berkas = { blob: keBlob(r.isi, r.tipe), nama: r.nama };
    const g = r.tipe.startsWith('image/'); modal(r.nama, g ? h`<img alt="Pratinjau ${r.nama}" style="max-width:100%;border-radius:10px" src="data:${r.tipe};base64,${r.isi}">` : kosong('file-text', 'Berkas ini tidak bisa dipratinjau di sini. Unduh untuk membukanya.'), [{ t: 'Tutup', a: 'tutup' }, { t: 'Unduh', u: 1, a: 'unduhBerkas' }], { lebar: g });
  },
  unduhBerkas: () => unduhBlob(S.berkas.blob, S.berkas.nama),
  excel: (d) => { const L = H.laporan(S.D, d.j, saringLaporan(d)); if (!L.bagian.length) return toast('Belum ada data untuk diunduh.', 'galat'); unduhBlob(buatXlsx(L), L.berkas + ' ' + S.D.sem.nama.replace('/', '-') + '.xlsx'); },
  pdf: async (d, el) => { if (tungguAntre('unduh')) return; const r = await tunggu(el, () => panggil('laporanPdf', { jenis: d.j, saring: saringLaporan(d) })); if (r) unduhBlob(keBlob(r.isi, r.tipe), r.nama); },
  unduhSandi: () => unduhBlob(buatXlsx(S.sandi), 'Sandi awal.xlsx'),
  salinSandi: async () => { const t = $('#sandi-baru').textContent; try { await navigator.clipboard.writeText(t); toast('Sandi disalin.', 'sukses'); } catch (e) { const r = document.createRange(); r.selectNodeContents($('#sandi-baru')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast('Tekan Ctrl+C untuk menyalin.', 'sukses'); } },

  /* presensi */
  status: (d, el) => { const x = S.draf[S.hal.id + '|' + S.hal.ke]; x.p[d.nim] = d.s; x.sentuh[d.nim] = 1; x.kotor = true; $$('button', el.parentNode).forEach((b) => b.setAttribute('aria-pressed', b === el ? 'true' : 'false')); $('#hit4').innerHTML = kotakHitung(x).r; },
  semuaHadir: () => { const x = S.draf[S.hal.id + '|' + S.hal.ke]; Object.keys(x.p).forEach((n) => { x.p[n] = 'M'; x.sentuh[n] = 1; }); x.kotor = true; $$('.p4 button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === 'M' ? 'true' : 'false')); $('#hit4').innerHTML = kotakHitung(x).r; },
  sesuai: (d, el) => { const x = S.draf[S.hal.id + '|' + S.hal.ke]; x.sesuai = d.s; x.kotor = true; $$('button', el.parentNode).forEach((b) => b.setAttribute('aria-pressed', b === el ? 'true' : 'false')); $('#w-catatan').hidden = d.s === 'Sesuai' && !x.catatan; if (d.s !== 'Sesuai') $('#j-catatan').focus(); },
  simpanPertemuan,
  dokJurnal: () => { const x = S.draf[S.hal.id + '|' + S.hal.ke]; formulir('Dokumentasi pertemuan', [{ k: 'dok', l: 'Berkas atau tautan', t: 'berkas' }], { dok: x.dok }, (v) => { x.dok = v.dok; x.kotor = true; gambarIsi(true); }, { tujuan: 'Jurnal', k: S.hal.id }); },
  usulan: (d) => {
    const u = H.usulanDispen(S.D, d.id);
    modal('Konfirmasi dispensasi', h`<p class="redup" style="margin-bottom:12px">Presensi berikut berada di rentang tanggal dispensasi. Yang dicentang akan diubah menjadi TM.D.</p>${u.map((x, i) => h`<label class="centang"><span><b>${H.mhs(S.D, x.nim).nama}</b><br><span class="kecil redup">Pertemuan ${x.ke}, ${H.tgl(x.tgl)}. Sekarang ${x.l}. ${x.d.alasan}</span></span><input type="checkbox" data-us="${i}" checked></label>`)}`, [{ t: 'Batal', a: 'tutup' }, { t: 'Ubah menjadi TM.D', u: 1, kirim: 1 }], { simpan: () => {
      const p = {}; u.forEach((x, i) => { if ($(`[data-us="${i}"]`).checked) (p[x.ke] = p[x.ke] || { ke: x.ke, ubah: [] }).ubah.push({ nim: x.nim, l: x.l, b: 'TM.D' }); }); const a = Object.values(p); if (!a.length) return;
      kirim('ubahPresensi', { k: d.id, pertemuan: a }, 'Dispensasi dikonfirmasi.', (D) => a.forEach((q) => q.ubah.forEach((c) => { D.psr.find((r) => r.k === d.id && r.nim === c.nim).p[q.ke - 1] = 'TM.D'; }))); Object.keys(S.draf).forEach((k) => { if (k.startsWith(d.id + '|') && !S.draf[k].kotor) delete S.draf[k]; }); gambarIsi(true);
    } });
  },

  /* nilai, bobot, rps */
  huruf: (d) => {
    const D = S.D, k = S.hal.id, r = H.peserta(D, k).find((x) => x.nim === d.nim), n = H.nilai(D, k, r), a = r.a || {};
    formulir('Ubah huruf akhir', [{ k: 'huruf', l: 'Huruf akhir', t: 'pilih', kosong: 'Ikuti hitungan aplikasi', opsi: H.HURUF }, { k: 'remedial', l: 'Hasil remedial', t: 'centang' }, { k: 'alasan', l: 'Alasan', t: 'area', wajib: 1 }], { huruf: a.h || '', remedial: a.rem, alasan: a.alasan || '' }, (v) => {
      kirim('ubahHuruf', { k, nim: d.nim, huruf: v.huruf, alasan: v.alasan, remedial: v.remedial, lama: a.h || '' }, 'Huruf akhir tersimpan.', (X) => { const q = X.psr.find((x) => x.k === k && x.nim === d.nim); q.a = Object.assign({ n: '', hh: '' }, q.a, { h: v.huruf, alasan: v.alasan, rem: v.remedial }); }); gambarIsi(true);
    }, { tombol: 'Simpan perubahan', atas: h`<p class="tebal">${H.mhs(D, d.nim).nama}</p><div class="info">${ic('info')}<div>Nilai hitungan aplikasi: <b>${H.ang(n.akhir)}${n.hitung ? ' (' + n.hitung + ')' : ', Belum Lengkap'}</b></div></div>` });
  },
  batalNilai: () => { S.nd[S.hal.id] = {}; gambarIsi(true); },
  simpanNilaiTerbit: () => { const k = S.hal.id, al = $('#alasan').value.trim(), u = Object.values(S.nd[k]); if (!al) { $('#alasan').classList.add('salah'); $('#alasan').focus(); return toast('Alasan wajib diisi.', 'galat'); } kirim('simpanNilai', { k, ubah: u, alasan: al }, 'Perubahan nilai tersimpan.', (D) => terapkanNilai(D, k, u)); S.nd[k] = {}; gambarIsi(true); },
  terbitkan: () => {
    const k = S.hal.id, n = H.peserta(S.D, k).length; if (tungguAntre('terbitkan')) return;
    tanya('Terbitkan nilai kelas ini?', h`${n} mahasiswa akan langsung bisa melihat nilainya. Setelah terbit, setiap perubahan wajib disertai alasan.${S.D.atur.resmi ? '' : h`<br><br><b>Batas nilai huruf masih angka contoh.</b> Pastikan Admin sudah menyesuaikannya dengan pedoman UPI.`}`, 'Terbitkan', async (v, el) => { const r = await tunggu(el, () => panggil('terbitkan', { k })); if (!r) return false; toast('Nilai sudah terbit.', 'sukses'); segar(true); });
  },
  tambahKomponen: () => { const d = drafBobot(H.ix(S.D).kelas[S.hal.id]); d.baru.push({ id: uuid(), k: S.hal.id, jenis: 'Tugas', nama: 'Tugas', bobot: 0, cpmk: '' }); d.kotor = true; gambarIsi(true); },
  contohBobot: () => { const d = drafBobot(H.ix(S.D).kelas[S.hal.id]); d.baru = [['Partisipasi', 10], ['Kuis', 10], ['Tugas', 10], ['UTS', 20], ['Proyek', 20], ['UAS', 30]].map(([n, b]) => ({ id: uuid(), k: S.hal.id, jenis: n, nama: n, bobot: b, cpmk: '' })); d.kotor = true; gambarIsi(true); },
  hapusKomponen: (d) => { const x = drafBobot(H.ix(S.D).kelas[S.hal.id]), c = x.baru[d.n], hp = () => { x.baru.splice(d.n, 1); x.kotor = true; gambarIsi(true); }; if (H.peserta(S.D, S.hal.id).some((r) => typeof r.v[c.id] === 'number')) tanya('Hapus komponen ' + c.nama + '?', 'Komponen ini sudah memiliki nilai. Nilainya tidak akan dihitung lagi setelah bobot disimpan.', 'Hapus', hp, 1); else hp(); },
  simpanBobot: () => {
    const k = S.hal.id, K = H.ix(S.D).kelas[k], d = drafBobot(K), al = K.terbit ? $('#alasan-b').value.trim() : '', baru = d.baru.map((c, i) => ({ id: c.id, k, jenis: c.jenis, nama: c.nama.trim(), bobot: angkaDari(c.bobot), cpmk: c.cpmk || '', urut: i + 1 }));
    if (baru.some((c) => !c.nama || c.bobot === '' || !(c.bobot >= 0 && c.bobot <= 100))) return toast('Setiap komponen perlu nama dan bobot 0 sampai 100.', 'galat');
    if (K.terbit && !al) { $('#w-ab').classList.add('salah'); return $('#alasan-b').focus(); } if (K.terbit && totalDraf(d) !== 100) return toast('Nilai sudah terbit, jadi total bobot harus tetap 100%.', 'galat');
    kirim('simpanBobot', { k, dasar: d.dasar, baru, alasan: al }, 'Bobot tersimpan.', (D) => { D.komponen = D.komponen.filter((c) => c.k !== k).concat(salin(baru)); hitungLokal(D, k); }); delete S.draf[k + '|bobot']; gambarIsi(true);
  },
  rpsForm: (d) => {
    const K = H.ix(S.D).kelas[d.id], lama = salin(H.ix(S.D).rps[d.id] || []), R = {}; lama.forEach((r) => { R[r.ke] = r; });
    modal('Rencana RPS', h`${Array.from({ length: K.n }, (_, i) => { const r = R[i + 1] || {}; return h`<div class="kartu" data-rps="${i + 1}"><h3 style="margin-bottom:8px">Pertemuan ${i + 1}</h3><input class="k" data-r="materi" aria-label="Materi pertemuan ${i + 1}" placeholder="Materi" value="${r.materi || ''}"><div class="dua" style="margin-top:8px;gap:8px"><input class="k" data-r="metode" aria-label="Metode pertemuan ${i + 1}" placeholder="Metode" value="${r.metode || ''}"><input class="k" data-r="cpmk" aria-label="CPMK pertemuan ${i + 1}" placeholder="CPMK" value="${r.cpmk || ''}"></div></div>`; })}`, [{ t: 'Batal', a: 'tutup' }, { t: 'Simpan rencana', u: 1, kirim: 1 }], { lebar: 1, simpan: () => { simpanRps(d.id, lama, $$('[data-rps]').map((e) => ({ ke: Number(e.dataset.rps), materi: $('[data-r="materi"]', e).value.trim(), metode: $('[data-r="metode"]', e).value.trim(), cpmk: $('[data-r="cpmk"]', e).value.trim() }))); gambarIsi(true); } });
  },
  rinciMhs: (d) => { const D = S.D, K = H.ix(D).kelas[S.hal.id], r = H.peserta(D, K.id).find((x) => x.nim === d.nim), n = H.nilai(D, K.id, r); modal(H.mhs(D, d.nim).nama, h`<p class="redup kecil" style="margin-bottom:12px">${d.nim}, ${K.mk} ${K.nama}</p><h3 style="margin-bottom:8px">Riwayat presensi</h3>${petak(K, r)}<h3 style="margin:18px 0 8px">Nilai per komponen</h3>${batangNilai(K, r)}<p>Nilai akhir <b>${H.ang(n.akhir)}</b>, huruf <b>${n.huruf || 'Belum Lengkap'}</b></p>${n.ubah ? h`<p class="kecil redup">Huruf ditetapkan dosen${r.a.rem ? ' (remedial)' : ''}: ${r.a.alasan}</p>` : ''}`, [{ t: 'Tutup', a: 'tutup' }]); },

  /* dispensasi dan prestasi */
  dispen: (d) => {
    const D = S.D, x = D.dispen.find((r) => r.id === d.id);
    formulir(x ? 'Ubah dispensasi' : 'Catat dispensasi', [{ k: 'nim', l: 'Mahasiswa', t: 'mhs', wajib: 1, lebar: 1 }, { k: 'mulai', l: 'Tanggal mulai', t: 'tanggal', wajib: 1 }, { k: 'selesai', l: 'Tanggal selesai', t: 'tanggal', wajib: 1 }, { k: 'alasan', l: 'Alasan', wajib: 1, contoh: 'Pertandingan resmi' }, { k: 'kegiatan', l: 'Kegiatan' }, { k: 'surat', l: 'Surat tugas atau izin resmi', t: 'berkas' }, { k: 'prestasi', l: 'Prestasi terkait (opsional)', t: 'pilih', kosong: 'Tidak ada', lebar: 1, opsi: D.prestasi.map((p) => [p.id, H.mhs(D, p.nim).nama + ': ' + p.kegiatan]) }], x || { nim: d.nim }, (v) => {
      if (v.selesai < v.mulai) return { k: 'selesai', pesan: 'Tidak boleh sebelum tanggal mulai.' }; if (v.prestasi && D.prestasi.find((p) => p.id === v.prestasi).nim !== v.nim) return { k: 'prestasi', pesan: 'Prestasi ini milik mahasiswa lain.' };
      const r = Object.assign({ id: x ? x.id : uuid() }, v); kirim('simpanDispensasi', { rec: r }, 'Dispensasi tersimpan.', (Q) => { const l = Q.dispen.find((y) => y.id === r.id); l ? Object.assign(l, r) : Q.dispen.push(r); }); Object.keys(S.draf).forEach((k) => { if (!S.draf[k].kotor) delete S.draf[k]; }); gambarIsi(true);
    }, { tujuan: 'Dispensasi', bawah: h`<div class="info">${ic('info')}<div>Presensi pada tanggal ini diusulkan sebagai TM.D dan dikonfirmasi dosen masing-masing.</div></div>` });
  },
  hapusDispen: (d) => tanya('Hapus catatan dispensasi?', 'Presensi TM.D yang sudah tersimpan tidak ikut berubah.', 'Hapus', () => { kirim('hapusDispensasi', { id: d.id }, 'Dispensasi dihapus.', (D) => { D.dispen = D.dispen.filter((r) => r.id !== d.id); }); gambarIsi(true); }, 1),
  prestasiForm: (d) => { const x = S.D.prestasi.find((p) => p.id === d.id); formulir(x ? 'Ubah pengajuan' : 'Ajukan prestasi', [{ k: 'kegiatan', l: 'Nama kegiatan', wajib: 1, lebar: 1, contoh: 'Kejurnas Atletik' }, { k: 'tingkat', l: 'Tingkat', t: 'pilih', opsi: ['Lokal', 'Nasional', 'Internasional'] }, { k: 'cabang', l: 'Cabang olahraga', wajib: 1, contoh: 'Atletik' }, { k: 'capaian', l: 'Capaian', wajib: 1, contoh: 'Juara 1' }, { k: 'penyelenggara', l: 'Penyelenggara' }, { k: 'tanggal', l: 'Tanggal', t: 'tanggal', wajib: 1, maks: tglKini() }, { k: 'bukti', l: 'Bukti', t: 'berkas', wajib: 1 }], x, (v) => { if (v.tanggal > tglKini()) return { k: 'tanggal', pesan: 'Tanggal tidak boleh di masa depan.' }; const r = Object.assign({ id: x ? x.id : uuid(), nim: S.D.saya.nim, status: 'Menunggu', catatan: '', verifikator: '' }, v); kirim('simpanPrestasi', { rec: r }, 'Pengajuan terkirim.', (D) => { const l = D.prestasi.find((p) => p.id === r.id); l ? Object.assign(l, r, { status: 'Menunggu', catatan: '' }) : D.prestasi.push(r); }); gambarIsi(true); }, { tombol: 'Kirim pengajuan', tujuan: 'Prestasi' }); },
  periksa: (d) => {
    const D = S.D, p = D.prestasi.find((x) => x.id === d.id), dp = D.dispen.filter((x) => x.prestasi === p.id), adm = D.peran === 'Admin';
    modal(adm ? 'Periksa pengajuan' : 'Rincian prestasi', h`<div class="aksi" style="margin-bottom:14px">${lencana(p.tingkat, W_TINGKAT[p.tingkat])}${lencana(p.status, W_PRESTASI[p.status])}</div><dl class="rinci">${[['Mahasiswa', H.mhs(D, p.nim).nama + ' (' + p.nim + ')'], ['Cabang olahraga', p.cabang], ['Kegiatan', p.kegiatan], ['Capaian', p.capaian], ['Penyelenggara', p.penyelenggara || '\u2014'], ['Tanggal', H.tgl(p.tanggal)]].map(([l, v]) => h`<div><dt>${l}</dt><dd>${v}</dd></div>`)}</dl>${tombolBerkas(p.bukti, 'Lihat bukti')}${dp.map((x) => h`<div class="info">${ic('calendar-check')}<div><b>Dispensasi terkait</b><br>${x.kegiatan || x.alasan}, ${H.rentang(x.mulai, x.selesai)}</div></div>`)}${p.verifikator ? h`<p class="kecil redup">Diperiksa oleh ${p.verifikator}</p>` : ''}${adm ? isian({ k: 'catatan', l: 'Catatan untuk mahasiswa', t: 'area', contoh: 'Isi jika berkas perlu diperbaiki' }, p.catatan) : ''}`, adm ? [{ t: 'Minta perbaikan', a: 'perbaiki' }, { t: 'Verifikasi', u: 1, a: 'verifikasi' }] : [{ t: 'Tutup', a: 'tutup' }]); S.periksa = p;
  },
  verifikasi: () => A._periksa('Terverifikasi'), perbaiki: () => A._periksa('Perlu Perbaikan'),
  _periksa: (st) => { const p = S.periksa, c = $('[data-f="catatan"]').value.trim(); if (st === 'Perlu Perbaikan' && !c) return salahDi('catatan', 'Tulis apa yang perlu diperbaiki.'); kirim('periksaPrestasi', { id: p.id, status: st, catatan: c, lama: p.status }, st === 'Terverifikasi' ? 'Prestasi terverifikasi.' : 'Permintaan perbaikan terkirim.', (D) => Object.assign(D.prestasi.find((x) => x.id === p.id), { status: st, catatan: c, verifikator: D.saya.nama })); tutup(); gambarIsi(true); },

  /* data induk, kelas, akun */
  impor: (d) => bukaTempel(d.j, d.k), simpanTempel: async (d, el) => { const T = TEMPEL; if (T.tunggu) { await tunggu(el, () => T.tunggu(T.siap)); return; } T.simpan(T.siap); tutup(); gambarIsi(true); },
  data: (d) => {
    const F = F_INDUK[d.j], D = S.D, x = D[d.j].find((r) => r[F.kunci] === d.id), isi = F.isi.map((f) => Object.assign({}, f, f.k === 'mk' ? { opsi: D.mk.map((m) => [m.kode, m.kode + ' ' + m.nama]) } : {}, x && f.k === F.kunci ? { kunci: 1 } : {}));
    formulir((x ? 'Ubah ' : d.j === 'umum' ? 'Tulis ' : 'Tambah ') + F.l, isi, x || Object.assign({ tanggal: tglKini(), aktif: true, tujuan: ['Dosen', 'Mahasiswa', 'Kaprodi'] }, F.awal), (v) => {
      const r = Object.assign({}, x, v); if (!r.id && F.kunci === 'id') r.id = uuid(); if (d.j === 'mk') r.kode = r.kode.toUpperCase().replace(/\s/g, ''); if (d.j === 'agenda' && !r.selesai) r.selesai = r.mulai; if (d.j === 'cpmk') r.bobot = angkaDari(r.bobot);
      if (d.j === 'mhs') { if (!/^\d{5,15}$/.test(r.nim)) return { k: 'nim', pesan: 'NIM harus berupa 5 sampai 15 angka.' }; if (r.angkatan && !/^\d{4}$/.test(r.angkatan)) return { k: 'angkatan', pesan: 'Tulis empat angka, misalnya 2025.' }; }
      if (d.j === 'mk' && !/^[A-Z]{1,4}\d{2,5}[A-Z]?$/.test(r.kode)) return { k: 'kode', pesan: 'Contoh kode yang benar: PL379.' }; if (d.j === 'agenda' && r.selesai < r.mulai) return { k: 'selesai', pesan: 'Tidak boleh sebelum tanggal mulai.' }; if (!x && D[d.j].some((q) => q[F.kunci] === r[F.kunci])) return { k: F.kunci, pesan: 'Sudah terdaftar.' };
      kirim('simpanData', { jenis: d.j, rec: r, baru: !x }, 'Data tersimpan.', (Q) => { x ? Object.assign(Q[d.j].find((q) => q[F.kunci] === d.id), r) : Q[d.j].push(r); if (d.j === 'umum') Q.umum.sort((a, b) => a.tanggal < b.tanggal ? 1 : -1); if (d.j === 'agenda') Q.agenda.sort((a, b) => a.mulai < b.mulai ? -1 : 1); }); gambarIsi(true);
    }, { tujuan: F.tujuan, tombol: d.j === 'umum' && !x ? 'Tampilkan' : 'Simpan' });
  },
  hapusData: (d) => { const F = F_INDUK[d.j], x = S.D[d.j].find((r) => r[F.kunci] === d.id); tanya('Hapus ' + F.l + ' ini?', x.nama || x.judul || x.kode || x.id, 'Hapus', async (v, el) => { const r = await tunggu(el, () => panggil('hapusData', { jenis: d.j, id: d.id })); if (!r) return false; S.D[d.j] = S.D[d.j].filter((q) => q[F.kunci] !== d.id); if (d.j === 'cpmk') S.D.peta = (S.D.peta || []).filter((p) => p.cpmk !== d.id); berubah(); gambarIsi(true); toast('Data dihapus.', 'sukses'); }, 1); },
  kelasForm: (d) => {
    const D = S.D, x = D.kelas.find((k) => k.id === d.id), hr = H.HARI.slice(1).concat('Minggu');
    formulir(x ? 'Ubah kelas' : 'Tambah kelas', [{ k: 'mk', l: 'Mata kuliah', t: 'pilih', wajib: 1, kosong: 'Pilih mata kuliah', opsi: D.mk.map((m) => [m.kode, m.kode + ' ' + m.nama]) }, { k: 'nama', l: 'Nama kelas', wajib: 1, contoh: 'A' }, { k: 'dosen', l: 'Dosen (bisa lebih dari satu)', t: 'banyak', lebar: 1, opsi: D.dosen.filter((s) => s.aktif || x && x.dosen.includes(s.id)).map((s) => [s.id, s.nama]), ket: D.dosen.length ? '' : 'Belum ada akun dosen. Tambahkan lewat menu Akun.' }, { k: 'hari', l: 'Hari', t: 'banyak', wajib: 1, lebar: 1, opsi: hr.map((z) => [z, z]) }, { k: 'jam', l: 'Jam', wajib: 1, contoh: '07.00' }, { k: 'ruang', l: 'Ruang' }, { k: 'n', l: 'Jumlah pertemuan', t: 'pilih', opsi: [[16, '16 pertemuan'], [32, '32 pertemuan']] }], x ? Object.assign({}, x, { hari: x.hari.split(', ') }) : { n: 16 }, (v) => {
      if (D.kelas.some((k) => k !== x && k.mk === v.mk && k.nama.toLowerCase() === v.nama.toLowerCase())) return { k: 'nama', pesan: 'Kelas ini sudah ada.' };
      const r = Object.assign({ id: uuid(), terbit: '' }, x, v, { hari: v.hari.join(', '), n: Number(v.n) }); kirim('simpanKelas', { daftar: [salin(r)] }, 'Kelas tersimpan.', (Q) => { x ? Object.assign(Q.kelas.find((k) => k.id === x.id), r) : Q.kelas.push(r); }); if (x) gambarIsi(true); else ke({ n: 'kelas', id: r.id, tab: 'peserta' });
    }, { lebar: 1 });
  },
  hapusKelas: (d) => tanya('Hapus kelas ini?', 'Kelas yang sudah memiliki presensi atau nilai tidak bisa dihapus.', 'Hapus kelas', async (v, el) => { if (tungguAntre('hapus')) return false; const r = await tunggu(el, () => panggil('hapusKelas', { id: d.id })); if (!r) return false; S.D.kelas = S.D.kelas.filter((k) => k.id !== d.id); S.D.psr = S.D.psr.filter((p) => p.k !== d.id); berubah(); ke({ n: 'kelas' }); toast('Kelas dihapus.', 'sukses'); }, 1),
  tambahPeserta: (d) => formulir('Tambah peserta', [{ k: 'nim', l: 'Mahasiswa', t: 'mhs', wajib: 1, lebar: 1, ket: 'Mahasiswa harus sudah ada di Data Induk.' }], {}, (v) => { if (S.D.psr.some((p) => p.k === d.k && p.nim === v.nim)) return { k: 'nim', pesan: 'Sudah menjadi peserta kelas ini.' }; kirim('simpanPeserta', { k: d.k, tambah: [H.mhs(S.D, v.nim)] }, 'Peserta ditambahkan.', (D) => { D.psr.push({ k: d.k, nim: v.nim, p: [], v: {}, a: null }); }); gambarIsi(true); }),
  keluarkan: (d) => tanya('Keluarkan ' + H.mhs(S.D, d.nim).nama + '?', 'Presensi dan nilainya tetap tersimpan, dan muncul lagi jika mahasiswa ini ditambahkan kembali.', 'Keluarkan', () => { kirim('simpanPeserta', { k: d.k, keluar: [d.nim] }, 'Peserta dikeluarkan.', (D) => { D.psr = D.psr.filter((p) => !(p.k === d.k && p.nim === d.nim)); }); gambarIsi(true); }, 1),
  akunForm: (d) => { const x = S.D.akun.find((a) => a.id === d.id); formulir(x ? 'Ubah akun' : 'Tambah akun', [{ k: 'nama', l: 'Nama lengkap', wajib: 1, lebar: 1 }, { k: 'peran', l: 'Peran', t: 'banyak', wajib: 1, lebar: 1, opsi: ['Admin', 'Dosen', 'Kaprodi', 'Mahasiswa'].map((p) => [p, p]) }, { k: 'email', l: 'Email', t: 'email', ket: 'Wajib untuk Admin, Dosen, dan Kaprodi.' }, { k: 'nim', l: 'NIM', ket: 'Khusus mahasiswa.' }], x, async (v, el) => { const m = v.peran.includes('Mahasiswa'); if (m && v.peran.length > 1) return { k: 'peran', pesan: 'Mahasiswa tidak bisa digabung dengan peran lain.' }; if (m && !S.D.mhs.some((q) => q.nim === v.nim)) return { k: 'nim', pesan: 'NIM belum terdaftar di Data Induk.' }; if (!m && !v.email) return { k: 'email', pesan: 'Email wajib diisi.' }; const r = await tunggu(el, () => panggil('simpanAkun', { rec: Object.assign({ id: x ? x.id : uuid() }, v) })); if (!r) return false; segar(true); if (r.sandi) { sandiSatu(r.sandi); return false; } toast('Akun tersimpan.', 'sukses'); }); },
  akunMassal: () => tanya('Buat akun mahasiswa?', 'Setiap mahasiswa aktif yang belum memiliki akun akan mendapat sandi awal acak. Daftar sandinya hanya ditampilkan sekali.', 'Buat akun', async (v, el) => { if (tungguAntre('buat akun')) return false; const r = await tunggu(el, () => panggil('akunMassal', {})); if (r) { sandiMassal(r.daftar, 'NIM'); segar(true); } return false; }),
  resetSandi: (d) => tanya('Atur ulang sandi?', S.D.akun.find((a) => a.id === d.id).nama + ' akan keluar dari semua perangkat dan harus memakai sandi baru.', 'Atur ulang', async (v, el) => { const r = await tunggu(el, () => panggil('resetSandi', { id: d.id })); if (r) { sandiSatu(r.sandi); segar(true); } return false; }),
  statusAkun: (d) => { const a = S.D.akun.find((x) => x.id === d.id), k = () => { kirim('statusAkun', { id: d.id, aktif: !a.aktif }, a.aktif ? 'Akun dinonaktifkan.' : 'Akun diaktifkan.', (D) => { const x = D.akun.find((y) => y.id === d.id); x.aktif = !x.aktif; }); gambarIsi(true); }; if (a.aktif) tanya('Nonaktifkan akun ini?', a.nama + ' tidak akan bisa masuk sampai akun diaktifkan kembali.', 'Nonaktifkan', k, 1); else k(); },

  /* pengaturan dan migrasi */
  batalAtur: () => { delete S.draf.atur; gambarIsi(true); },
  simpanAtur: () => { const d = S.draf.atur, x = { huruf: {}, hadir: {}, tmd: d.tmd, tms: d.tms, resmi: d.resmi }; if (!cekAtur()) return toast('Periksa angka yang ditandai merah.', 'galat'); ['huruf', 'hadir'].forEach((g) => Object.keys(d[g]).forEach((k) => { x[g][k] = angkaDari(d[g][k]); })); kirim('simpanPengaturan', { rec: x }, 'Pengaturan tersimpan.', (D) => { D.atur = x; }); delete S.draf.atur; gambarIsi(true); },
  semesterBaru: () => formulir('Buat semester baru', [{ k: 'jenis', l: 'Jenis', t: 'pilih', opsi: ['Ganjil', 'Genap'] }, { k: 'tahun', l: 'Tahun ajaran dimulai', t: 'angka', wajib: 1, contoh: '2026', ket: 'Isi 2026 untuk 2026/2027.' }, { k: 'mulai', l: 'Tanggal mulai kuliah', t: 'tanggal', wajib: 1, lebar: 1, ket: 'Dipakai untuk memperkirakan jadwal pertemuan.' }], {}, async (v, el) => { const r = await tunggu(el, () => panggil('buatSemester', v)); if (!r) return false; toast('Semester dibuat. Aktifkan jika sudah siap dipakai.', 'sukses'); segar(true); }),
  aktifkan: (d) => tanya('Aktifkan semester ini?', 'Semester yang sekarang menjadi arsip dan hanya bisa dilihat. Anda bisa mengaktifkannya kembali kapan saja.', 'Aktifkan', async (v, el) => { if (tungguAntre('aktifkan')) return false; const r = await tunggu(el, () => panggil('aktifkanSemester', { id: d.id })); if (!r) return false; S.semAktif = d.id; if (await gantiLihat({ semester: d.id })) gambarIsi(); toast('Semester aktif diganti.', 'sukses'); }),
  segarkan: async (d, el) => { const r = await tunggu(el, () => panggil('segarkan', {})); if (r) { await segar(true); toast('Data dibaca ulang dari spreadsheet.', 'sukses'); } },
  migPindai: async (d, el) => { const url = $('#mig-url').value.trim(); if (!url) return toast('Tempel tautan spreadsheet lebih dulu.', 'galat'); const r = await tunggu(el, () => panggil('migrasiPindai', { url })); if (!r) return; r.daftar.forEach((s) => { const kd = (s.judul.match(/[A-Z]{2}\s?\d{3}/) || [''])[0].replace(' ', ''), kl = (s.judul.match(/\((?:PKO\s*)?([A-Z])\)/) || [])[1]; const K = S.D.kelas.find((k) => k.mk === kd && k.nama === kl); s.k = K ? K.id : ''; }); S.mig = Object.assign({ url }, r); gambarIsi(true); },
  migCoba: async (d, el) => {
    const s = S.mig.daftar[d.n], dt = { url: S.mig.url, sheet: s.sheet, k: s.k }; if (!s.k) return toast('Pilih kelas tujuan lebih dulu.', 'galat'); if (tungguAntre('coba')) return;
    const r = await tunggu(el, () => panggil('migrasiJalankan', Object.assign({ coba: true }, dt))); if (!r) return; const K = H.ix(S.D).kelas[s.k];
    tanya('Impor ke ' + kelasPendek(K) + '?', h`Dari sheet <b>${s.sheet}</b> (${s.judul}).<br><br>${r.mahasiswa} mahasiswa baru di Data Induk<br>${r.peserta} peserta baru di kelas ini<br>${r.presensi} presensi akan diisi<br>${r.jurnal} tanggal pertemuan dicatat${r.beda ? h`<br><b>${r.beda} presensi berbeda dengan isi aplikasi dan dibiarkan apa adanya</b>` : ''}`, 'Impor', async (v, b) => { const q = await tunggu(b, () => panggil('migrasiJalankan', dt)); if (!q) return false; s.hasil = q; toast(q.presensi + ' presensi diimpor.', 'sukses'); segar(true); });
  }
};
function cekAtur() {
  const d = S.draf.atur; let ok = true; const uji = (g, ks, awal, pre) => { let atas = awal, baik = true; ks.forEach((k) => { const v = angkaDari(d[g][k]), b = v !== '' && v >= 0 && v < atas; $(`[data-w="${pre + k}"]`).classList.toggle('salah', !b); if (!b) baik = false; else atas = v; }); $('#salah-' + g).hidden = baik; ok = ok && baik; };
  uji('huruf', H.HURUF.slice(0, 9), 100.0001, 'h'); uji('hadir', ['lolos', 'peringatan', 'pertimbangan'], 100, 'p'); return ok;
}

/* ============================================================ MASUKAN */

const tunda = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const cariTunda = tunda((id) => gambarTabel(id), 120), tempelTunda = tunda((v) => $('#pratinjau') && pratinjau(v), 150);
const I = {
  cariTabel: (el) => { S.f[el.dataset.id].q = el.value; S.f[el.dataset.id].hal = 0; cariTunda(el.dataset.id); }, saringTabel: (el) => { const f = S.f[el.dataset.id]; f[el.dataset.k] = el.value; f.hal = 0; gambarTabel(el.dataset.id); },
  saringLap: (el) => { S.f.lap[el.dataset.k] = el.value; if (el.dataset.k !== 'kelas') S.f.lap.kelas = ''; gambarIsi(true); }, semester: (el) => A.gantiSemester({ id: el.value }),
  cariMenu: (el) => { S.panel = el.value.trim() ? 'cari' : ''; gambarPanel(el.value.trim()); }, tempel: (el) => tempelTunda(el.value),
  ketikSandi: () => { const l = $$('#syarat li'); if (!l.length) return; const a = $('#s1').value, b = $('#s2').value; [a.length >= 8, /[A-Za-z]/.test(a) && /\d/.test(a), !!a && a === b].forEach((x, i) => l[i].classList.toggle('ya', x)); },
  pertemuan: (el) => { S.hal.ke = Number(el.value); gambarIsi(true); },
  jurnal: (el, ev) => { const d = S.draf[S.hal.id + '|' + S.hal.ke]; d[el.dataset.k] = el.value; d.kotor = true; const w = el.closest('.salah'); if (w) w.classList.remove('salah'); if (el.dataset.k === 'tgl' && ev.type === 'change' && el.value) { H.peserta(S.D, S.hal.id).forEach((x) => { if (!x.p[S.hal.ke - 1] && !d.sentuh[x.nim]) d.p[x.nim] = H.dispenPada(S.D, x.nim, d.tgl) ? 'TM.D' : 'M'; }); gambarIsi(true); } },
  bobot: (el) => { const d = drafBobot(H.ix(S.D).kelas[S.hal.id]), c = d.baru[el.dataset.n], k = el.dataset.k; if (k === 'jenis' && c.nama === c.jenis) { c.nama = el.value; $$(`[data-i="bobot"][data-n="${el.dataset.n}"][data-k="nama"]`)[0].value = el.value; } c[k] = el.value; d.kotor = true; if (k === 'bobot') $('#ringkas-bobot').innerHTML = ringkasBobot(d).r; },
  atur: (el) => { const d = S.draf.atur, k = el.dataset.k; if (el.type === 'checkbox') d[k] = el.checked; else d[k][el.dataset.x] = el.value; d.kotor = true; $('#bar-atur').hidden = false; cekAtur(); },
  migKelas: (el) => { S.mig.daftar[el.dataset.n].k = el.value; },
  nilai: (el, ev) => { const v = angkaDari(el.value), ok = v === '' || (v >= 0 && v <= 100); el.classList.toggle('salah', !ok); el.classList.toggle('ks', v === ''); if (ev.type !== 'change') return; if (!ok) return toast('Nilai harus antara 0 dan 100.', 'galat'); ubahNilai(S.hal.id, [{ nim: el.dataset.nim, id: el.dataset.id, b: v }]); }
};
const HANYA_CHANGE = { pertemuan: 1, semester: 1, saringTabel: 1, saringLap: 1, migKelas: 1 };

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]');
  if (S.panel && !e.target.closest('#panel') && !(el && (el.dataset.a === 'panel')) && !e.target.closest('[data-i="cariMenu"]')) { S.panel = ''; gambarPanel(); }
  if (e.target.id === 'dlg') { if (!MODAL.simpan && !TEMPEL) tutup(); return; }
  if (!el || el.disabled || el.dataset.a[0] === '_') return;
  if (el.type === 'submit') e.preventDefault();
  if (A[el.dataset.a]) A[el.dataset.a](el.dataset, el, e);
});
['input', 'change'].forEach((t) => document.addEventListener(t, (e) => {
  const el = e.target, i = el.dataset && el.dataset.i;
  if (el.dataset && el.dataset.berkas) { const f = el.files[0]; if (f) $(`[data-nama="${el.dataset.berkas}"]`).textContent = f.name + ' (' + H.ang(f.size / 1048576, 1) + ' MB)'; return; }
  if (i && I[i] && !(t === 'input' && HANYA_CHANGE[i]) && !(t === 'change' && ['cariTabel', 'cariMenu', 'tempel'].includes(i))) I[i](el, e);
}));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && S.panel) { S.panel = ''; gambarPanel(); }
  const el = e.target; if (!el.dataset || el.dataset.i !== 'nilai') return;
  const g = { Enter: [0, 1], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]; if (!g) return;
  e.preventDefault(); const n = $(`.gn input[data-x="${Number(el.dataset.x) + g[0]}"][data-y="${Number(el.dataset.y) + g[1]}"]`); if (n) { n.focus(); n.select(); } else el.blur();
});
/* Menempel blok sel dari Excel langsung ke tabel nilai. */
document.addEventListener('paste', (e) => {
  const el = e.target; if (!el.dataset || el.dataset.i !== 'nilai') return;
  const t = (e.clipboardData || window.clipboardData).getData('text'); if (!/[\t\n]/.test(t.trim())) return; e.preventDefault();
  const sel = []; let buruk = 0; t.replace(/\r/g, '').replace(/\n$/, '').split('\n').forEach((b, y) => b.split('\t').forEach((v, x) => { const q = $(`.gn input[data-x="${Number(el.dataset.x) + x}"][data-y="${Number(el.dataset.y) + y}"]`), a = angkaDari(v); if (!q || a === '') return; if (!(a >= 0 && a <= 100)) { buruk++; return; } sel.push({ nim: q.dataset.nim, id: q.dataset.id, b: a }); q.value = H.ang(a); q.classList.remove('ks', 'salah'); }));
  if (sel.length) ubahNilai(S.hal.id, sel); toast(sel.length + ' nilai ditempel.' + (buruk ? ' ' + buruk + ' dilewati karena bukan angka 0 sampai 100.' : ''), buruk ? 'galat' : 'sukses');
});
['dragover', 'drop'].forEach((t) => document.addEventListener(t, (e) => { const z = e.target.closest && e.target.closest('[data-jatuh]'); if (!z) return; e.preventDefault(); if (t === 'drop' && e.dataTransfer.files[0]) { const i = $('input[type=file]', z); i.files = e.dataTransfer.files; i.dispatchEvent(new Event('change', { bubbles: true })); } }));
$('#dlg').addEventListener('close', () => { MODAL = {}; TEMPEL = null; });

/* ============================================================ MULAI */

/* ============================================================ KONTAK DAN NOTIFIKASI (khusus Admin) */
/* Data ini hanya ada di memori. Nomor telepon tidak pernah disimpan di perangkat. */

const MODUL = { kontak: 'kontakMuat', notif: 'notifMuat' };
const modul_ = (n) => S.mod[n] || (S.mod[n] = { v: 0 });
/** Isi yang sudah ada langsung tampil. Yang lebih tua dari 30 detik diperbarui di belakang layar. */
function muatModul(n, paksa) {
  const m = modul_(n);
  if (m.jalan) return m.jalan;
  if (m.d && !paksa && Date.now() - m.t < 30000) return Promise.resolve();
  const v = m.v; m.galat = '';
  m.jalan = panggil(MODUL[n]).then((r) => { m.jalan = null; if (S.mod[n] !== m) return; if (m.v !== v) return muatModul(n, true); m.d = r; m.t = Date.now(); gambarModul(n); },
    (e) => { m.jalan = null; if (S.mod[n] !== m) return; if (e.kode === 'SESI') return sesiHabis(); m.galat = e.pesan; if (!m.d) gambarModul(n); });
  return m.jalan;
}
function gambarModul(n) {
  if (!S.D || !(S.hal.n === n || (S.hal.n === 'notif' && n === 'kontak'))) return;
  const f = document.activeElement, ketik = f && /INPUT|TEXTAREA|SELECT/.test(f.tagName) && f.type !== 'checkbox' && f.closest('#isi');
  if ($('#rangka-modul') || !($('#dlg').open || ketik)) gambarIsi(true);
}
/** Layar berubah dulu. Jika server menolak, isi yang benar dimuat ulang. */
function simpanModul(n, aksi, data, pesan, ubah) {
  const m = modul_(n); m.v++; ubah(m.d); gambarIsi(true);
  return panggil(aksi, data).then((r) => { m.v++; if (pesan) toast(typeof pesan === 'function' ? pesan(r) : pesan, 'sukses'); return r; }, (e) => { m.v++; if (e.kode === 'SESI') return sesiHabis(); toast(e.pesan, 'galat'); muatModul(n, true); });
}
const rangkaModul = (judul, m) => [h`<div class="kepala"><div><h1>${judul}</h1></div></div>`, m.galat ? h`<div class="kartu" id="rangka-modul">${kosong('cloud-off', m.galat, tb('muatModul', 'Coba lagi', 'refresh-cw', 1))}</div>` : h`<div id="rangka-modul" role="status" aria-label="Memuat"><div class="rangka" style="height:96px"></div><div class="rangka" style="height:320px"></div></div>`];
function siapkanModul() {
  if (!S.D || S.D.peran !== 'Admin') return;
  if (S.D.atur.url === '' && location.protocol === 'https:') { S.D.atur.url = location.origin + location.pathname; panggil('simpanUrl', { url: S.D.atur.url }).catch(() => {}); }
  clearTimeout(siapkanModul.t);
  siapkanModul.t = setTimeout(() => { if (S.D && S.D.peran === 'Admin') muatModul('kontak').then(() => S.D && S.D.peran === 'Admin' && muatModul('notif')); }, 2500);
}
/* Diambil lebih dulu saat kursor atau jari mendekati menunya. */
['pointerover', 'touchstart', 'focusin'].forEach((t) => document.addEventListener(t, (e) => {
  const b = e.target.closest && e.target.closest('[data-a="ke"][data-n]'); if (!b || !S.D) return;
  if (b.dataset.n === 'kontak') muatModul('kontak'); if (b.dataset.n === 'notif') { muatModul('notif'); muatModul('kontak'); }
}, { passive: true }));
/* Selama ada kiriman yang berjalan dan halamannya terbuka, angkanya diperbarui tiap 30 detik. */
setInterval(() => { const d = S.mod.notif && S.mod.notif.d; if (!document.hidden && S.D && S.hal.n === 'notif' && d && (d.ringkas.Antri || d.ringkas.Proses)) muatModul('notif', true); }, 30000);

const hp08 = (v) => { let s = String(v || '').replace(/\D/g, ''); if (s.startsWith('62')) s = '0' + s.slice(2); else if (s[0] === '8') s = '0' + s; return s; };
const hpBenar = (v) => /^08\d{8,12}$/.test(hp08(v));
const hpRapi = (v) => v.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
const jamTgl = (w) => w ? H.tgl(w.slice(0, 10)) + ' ' + w.slice(11, 16) : '\u2014';
const lencanaWa = (c) => c.opt ? lencana('Menolak dihubungi', 'merah') : !c.wa ? lencana('Belum ada nomor', 'kuning') : c.st === 'Terdaftar' ? lencana('Terdaftar', 'hijau') : c.st ? lencana('Tidak terdaftar', 'merah') : lencana('Belum dicek');

function keadaanKontak(a) {
  const n = {}, g = {}; a.forEach((c) => { if (c.wa) n[c.wa] = (n[c.wa] || 0) + 1; });
  a.forEach((c) => { g[c.id] = [c.wa ? 'ada' : 'tanpa', c.opt ? 'tolak' : '', c.wa && !c.st ? 'belum' : '', c.st === 'Terdaftar' ? 'ya' : c.st ? 'bukan' : '', c.wa && n[c.wa] > 1 ? 'ganda' : ''].filter(Boolean); });
  return g;
}
const semuaTag = (a) => Array.from(new Set(a.flatMap((c) => c.tag))).sort();
const semuaSegmen = (a) => Array.from(new Set(a.map((c) => c.segmen))).sort();

HAL.kontak = () => {
  const m = modul_('kontak'); muatModul('kontak'); if (!m.d) return rangkaModul('Kontak', m);
  const a = m.d.kontak, G = keadaanKontak(a), n = (k) => a.filter((c) => G[c.id].includes(k)).length;
  return [h`<div class="kepala"><div><h1>Kontak</h1><p class="redup">Nama, email, dan nomor WhatsApp dosen, mahasiswa, dan pihak luar.</p></div><div class="aksi">${tb('imporKontak', 'Tempel nomor', 'clipboard-paste')}${tb('eksporKontak', 'Excel', 'download')}${tb('kontakForm', 'Tambah kontak', 'plus', 1)}</div></div>`,
    angkaKartu([['contact', 'Kontak', a.length, 'Semua sumber'], ['smartphone', 'Punya WhatsApp', n('ada'), n('tanpa') + ' belum ada nomor'], ['circle-check', 'Terdaftar', n('ya'), 'Nomor aktif di WhatsApp'], ['info', 'Belum Dicek', n('belum'), 'Perlu diperiksa'], ['ban', 'Menolak', n('tolak'), 'Tidak dikirimi blast']]),
    h`<div style="height:16px"></div>`,
    tabel('kontak', {
      cari: 'Cari nama, NIM, nomor, atau email', baris: a, per: 50, teks: (c) => [c.nama, c.info, c.wa, c.email, c.tag.join(' ')].join(' '),
      saring: [{ k: 'segmen', l: 'Semua segmen', opsi: semuaSegmen(a), dari: (c) => c.segmen }, { k: 'st', l: 'Semua keadaan', opsi: [['ada', 'Punya nomor'], ['tanpa', 'Belum ada nomor'], ['ya', 'Terdaftar di WhatsApp'], ['bukan', 'Tidak terdaftar'], ['belum', 'Belum dicek'], ['ganda', 'Nomor ganda'], ['tolak', 'Menolak dihubungi']], dari: (c) => G[c.id] }, { k: 'tag', l: 'Semua tag', opsi: semuaTag(a), dari: (c) => c.tag }],
      kosong: kosong('contact', 'Belum ada kontak. Isi Data Induk atau tempel daftar nomor.'),
      kolom: [{ l: 'Nama', v: (c) => h`<label class="pilih-baris"><input type="checkbox" data-i="pilihKontak" data-id="${c.id}" aria-label="Pilih ${c.nama}" ${S.pilih[c.id] ? mentah('checked') : ''}><span>${dua(c.nama, c.segmen + (c.info ? ' \u00B7 ' + c.info : ''))}</span></label>` },
        { l: 'WhatsApp', v: (c) => h`<div>${c.wa ? h`<div class="angka">${hpRapi(c.wa)}</div>` : ''}${lencanaWa(c)}</div>` }, { l: 'Email', v: (c) => c.email ? h`<span style="overflow-wrap:anywhere">${c.email}</span>` : h`<span class="redup">\u2014</span>` },
        { l: 'Tag', v: (c) => c.tag.length ? h`<div class="aksi">${c.tag.map((t) => lencana(t, 'marun'))}</div>` : h`<span class="redup">\u2014</span>` }, { l: 'Terakhir dihubungi', v: (c) => c.akhir ? dua(jamTgl(c.akhir), c.n + ' pesan') : h`<span class="redup">Belum pernah</span>` },
        { l: '', v: (c) => [tik('kontakRinci', 'Lihat ' + c.nama, 'eye', { id: c.id }), tik('kontakForm', 'Ubah ' + c.nama, 'pencil', { id: c.id })] }]
    }), h`<div id="bilah-pilih">${bilahPilih()}</div>`];
};
function bilahPilih() {
  const a = S.mod.kontak.d.kontak, p = a.filter((c) => S.pilih[c.id]); if (!p.length) return '';
  const luar = p.filter((c) => c.luar).length;
  return h`<div class="lekat"><div class="isi tebal">${p.length} kontak dipilih <button class="tautan" data-a="pilihSemua">Pilih semua hasil saringan</button></div><div class="aksi">${tb('blastTerpilih', 'Kirim blast', 'send', 1)}${tb('cekKontak', 'Cek nomor', 'smartphone')}${tb('tagKontak', 'Tag', 'tag')}${tb('lainKontak', 'Lainnya', 'ellipsis', 0, { luar })}${tik('batalPilih', 'Batalkan pilihan', 'x')}</div></div>`;
}
const gambarPilih = () => { const e = $('#bilah-pilih'); if (e) e.innerHTML = satu(bilahPilih()); };
const terpilih = () => S.mod.kontak.d.kontak.filter((c) => S.pilih[c.id]);

/* ------------------------------------------------------------ halaman notifikasi */

HAL.notif = () => {
  const m = modul_('notif'), K = modul_('kontak'); muatModul('notif'); muatModul('kontak');
  if (!m.d || !K.d) return rangkaModul('WhatsApp & Notifikasi', m.galat ? m : K);
  const t = S.hal.tab || 'blast', d = m.d;
  return [h`<div class="kepala"><div><h1>WhatsApp & Notifikasi</h1><p class="redup">Pesan masuk antrean lebih dulu, lalu dikirim server setiap menit.</p></div><div class="aksi">${lencana('WhatsApp ' + (d.atur.wa ? 'aktif' : 'mati'), d.atur.wa ? 'hijau' : '')}${lencana('Email ' + (d.atur.email ? 'aktif' : 'mati'), d.atur.email ? 'hijau' : '')}</div></div>`,
    h`<div class="tab" role="tablist">${[['blast', 'Blast'], ['antre', 'Antrean'], ['atur', 'Pengaturan']].map(([k, l]) => h`<button role="tab" data-a="tab" data-k="${k}" class="${t === k ? 'on' : ''}" aria-selected="${t === k ? 'true' : 'false'}">${l}</button>`)}</div>`,
    d.pemicu ? '' : h`<div class="info kuning">${ic('triangle-alert')}<div>Pengirim otomatis belum terpasang. Jalankan <b>setupAppEnvironment</b> sekali lagi di editor Apps Script.</div></div>`,
    ({ blast: tabBlast, antre: tabAntre, atur: tabAturNotif }[t])(d)];
};

const drafBlast = () => S.draf.blast || (S.draf.blast = { id: uuid(), ke: Object.keys(S.pilih).length ? 'pilih' : '', judul: '', pesan: 'Halo {nama},\n\n\n{lembaga}', batch: S.mod.notif.d.atur.batch, jeda: S.mod.notif.d.atur.jeda, hanya: false });
function sasaranBlast(d) {
  const a = S.mod.kontak.d.kontak, [j, v] = [d.ke.split(':')[0], d.ke.slice(d.ke.indexOf(':') + 1)];
  const p = !d.ke ? [] : a.filter((c) => j === 'pilih' ? S.pilih[c.id] : j === 'seg' ? c.segmen === v : j === 'tag' ? c.tag.includes(v) : c.segmen !== 'Arsip'), lihat = {}, r = { total: p.length, kirim: [], tanpa: 0, tolak: 0, ganda: 0, bukan: 0 };
  p.forEach((c) => { if (c.opt) r.tolak++; else if (!hpBenar(c.wa)) r.tanpa++; else if (lihat[c.wa]) r.ganda++; else if (d.hanya && c.st !== 'Terdaftar') r.bukan++; else { lihat[c.wa] = 1; r.kirim.push(c); } });
  return r;
}
const rataJeda = (j) => { const x = String(j).split('-').map(Number); return (x[0] + (x[1] || x[0])) / 2 || 5; };
function ringkasBlast(d) {
  const r = sasaranBlast(d), n = r.kirim.length, b = Math.ceil(n / Number(d.batch)), men = Math.max(1, Math.round(b * Math.max(60, Number(d.batch) * rataJeda(d.jeda)) / 60));
  if (!d.ke) return h`<p class="redup">Pilih penerima lebih dulu.</p>`;
  return h`<div class="aksi">${lencana(n + ' akan dikirimi', n ? 'hijau' : 'merah')}${r.tanpa ? lencana(r.tanpa + ' tanpa nomor', 'kuning') : ''}${r.tolak ? lencana(r.tolak + ' menolak') : ''}${r.ganda ? lencana(r.ganda + ' nomor ganda') : ''}${r.bukan ? lencana(r.bukan + ' belum terbukti terdaftar', 'kuning') : ''}</div>${n ? h`<p class="kecil redup" style="margin-top:8px">${b} batch, sekitar ${men} menit. Pengiriman tetap berjalan walaupun aplikasi ditutup.</p>` : ''}`;
}
function pratinjauBlast(d) {
  const c = sasaranBlast(d).kirim[0] || { nama: 'Nama Penerima', ref: 'mhs:2500001', segmen: 'Mahasiswa' }, A0 = S.mod.notif.d;
  return isiPesan(d.pesan, { nama: c.nama, nim: (c.ref || '').startsWith('mhs:') ? c.ref.slice(4) : '', segmen: c.segmen, link: A0.atur.url, lembaga: 'Prodi Pendidikan Kepelatihan Olahraga FPOK UPI' });
}
const isiPesan = (t, v) => mentah(esc(t.replace(/\{(\w+)\}/g, (m, k) => v[k] === undefined ? '' : v[k]).replace(/\n{3,}/g, '\n\n').trim()).replace(/\*([^*\n]+)\*/g, '<b>$1</b>'));
const tombolIsian = (a, ke) => h`<div class="aksi" style="margin-bottom:8px">${a.map((x) => h`<button type="button" class="t isi-kecil" data-a="sisip" data-ke="${ke}" data-x="${x}">{${x}}</button>`)}</div>`;

function tabBlast(N) {
  const d = drafBlast(), a = S.mod.kontak.d.kontak, np = terpilih().length;
  const jml = (f) => a.filter(f).length;
  const opsi = [['', 'Pilih penerima']].concat(np ? [['pilih', 'Kontak terpilih (' + np + ')']] : [], [['semua', 'Semua kontak (' + jml((c) => c.segmen !== 'Arsip') + ')']], semuaSegmen(a).filter((s) => s !== 'Arsip').map((s) => ['seg:' + s, s + ' (' + jml((c) => c.segmen === s) + ')']), semuaTag(a).map((t) => ['tag:' + t, 'Tag ' + t + ' (' + jml((c) => c.tag.includes(t)) + ')']));
  return [N.atur.wa ? '' : h`<div class="info kuning">${ic('triangle-alert')}<div>WhatsApp masih mati. Isi token Fonnte dan nyalakan saklarnya di <button class="tautan" data-a="tab" data-k="atur">tab Pengaturan</button>.</div></div>`,
    h`<div class="grid g21"><div class="kartu"><div class="kj"><h2>Tulis blast</h2></div>
      <div class="isian"><label class="l" for="b-ke">Penerima</label><select class="k" id="b-ke" data-i="blast" data-k="ke">${opsi.map(([x, l]) => h`<option value="${x}" ${d.ke === x ? mentah('selected') : ''}>${l}</option>`)}</select></div>
      <label class="centang" style="margin-bottom:8px"><span>Hanya nomor yang sudah terbukti terdaftar di WhatsApp</span><input class="sakelar" type="checkbox" role="switch" data-i="blast" data-k="hanya" ${d.hanya ? mentah('checked') : ''}></label>
      <div id="b-ringkas" style="margin-bottom:16px">${ringkasBlast(d)}</div>
      <div class="isian"><label class="l" for="b-judul">Judul (hanya terlihat oleh Admin)</label><input class="k" id="b-judul" maxlength="100" data-i="blast" data-k="judul" value="${d.judul}"></div>
      <div class="isian"><label class="l" for="b-pesan">Isi pesan</label>${tombolIsian(['nama', 'nim', 'segmen', 'link', 'lembaga'], 'b-pesan')}<textarea class="k" id="b-pesan" rows="7" maxlength="2000" data-i="blast" data-k="pesan">${d.pesan}</textarea></div>
      <div class="dua"><div class="isian"><span class="l" id="l-batch">Pesan per batch</span><div class="tiga" role="group" aria-labelledby="l-batch">${['10', '20', '50'].map((x) => h`<button type="button" data-a="batchBlast" data-x="${x}" aria-pressed="${d.batch === x ? 'true' : 'false'}">${x}</button>`)}</div></div>
      <div class="isian"><label class="l" for="b-jeda">Jeda antarpesan (detik)</label><input class="k" id="b-jeda" data-i="blast" data-k="jeda" value="${d.jeda}" placeholder="5-10"></div></div>
      ${tb('kirimBlast', 'Kirim blast', 'send', 1)}</div>
      <div class="kartu"><div class="kj"><h2>Pratinjau</h2></div><div class="gelembung" id="b-lihat">${pratinjauBlast(d)}</div><p class="kecil redup" style="margin-top:12px">Agar nomor pengirim tidak diblokir WhatsApp, mulai dari 10 pesan per batch, pakai jeda acak, dan kirim hanya ke orang yang mengenal Anda.</p></div></div>`,
    h`<div class="kartu" style="margin-top:16px"><div class="kj"><h2>Riwayat blast</h2>${tb('muatModul', 'Perbarui', 'refresh-cw')}</div>${N.blast.length ? h`<table class="tb"><thead><tr><th>Judul</th><th>Terkirim</th><th>Gagal</th><th>Status</th><th><span class="sr">Aksi</span></th></tr></thead><tbody>${N.blast.map((b) => h`<tr><td class="pokok">${dua(b.judul, jamTgl(b.tanggal) + ', ' + b.oleh)}</td><td data-l="Terkirim"><div style="min-width:120px"><b class="angka">${b.terkirim}/${b.total}</b><div class="jl"><i style="width:${b.terkirim / b.total * 100}%"></i></div></div></td><td data-l="Gagal">${b.gagal}</td><td data-l="Status">${lencana(b.status, { Selesai: 'hijau', Berjalan: 'biru', Dihentikan: 'merah' }[b.status])}</td><td class="aksi-td">${b.status === 'Berjalan' ? [tb('prosesNotif', 'Kirim batch berikutnya', '', 0, { blast: b.id }), tb('hentiBlast', 'Hentikan', '', 0, { id: b.id })] : ''}</td></tr>`)}</tbody></table>` : kosong('send', 'Belum ada blast yang dibuat.')}</div>`];
}

const W_KIRIM = { Terkirim: 'hijau', Gagal: 'merah', Antri: 'kuning', Proses: 'biru', Batal: '' };
function tabAntre(N) {
  const r = N.ringkas;
  return [angkaKartu([['clock', 'Menunggu', r.Antri + r.Proses, 'Dikirim bertahap'], ['circle-check', 'Terkirim', r.Terkirim, '90 hari terakhir'], ['circle-alert', 'Gagal', r.Gagal, 'Lihat keterangannya'], ['mail', 'Kuota email', N.kuota, 'Sisa hari ini']]),
    h`<div class="aksi" style="margin:16px 0">${tb('prosesNotif', 'Kirim sekarang', 'send', 1)}${r.Gagal ? tb('ulangiNotif', 'Ulangi ' + r.Gagal + ' yang gagal', 'refresh-cw') : ''}${tb('muatModul', 'Perbarui', 'refresh-cw')}</div>`,
    tabel('antre', { cari: 'Cari nama, tujuan, atau pesan', baris: N.antre, teks: (x) => [x.nama, x.tujuan, x.pesan, x.peristiwa].join(' '), kosong: kosong('mail', 'Antrean masih kosong.'),
      saring: [{ k: 'st', l: 'Semua status', opsi: Object.keys(W_KIRIM), dari: (x) => x.status }, { k: 'kanal', l: 'Semua kanal', opsi: [['WA', 'WhatsApp'], ['EMAIL', 'Email']], dari: (x) => x.kanal }],
      kolom: [{ l: 'Penerima', v: (x) => dua(x.nama, (x.kanal === 'WA' ? 'WhatsApp ' : 'Email ') + x.tujuan) }, { l: 'Kejadian', v: (x) => dua(x.peristiwa, jamTgl(x.waktu)) }, { l: 'Pesan', v: (x) => h`<span class="kecil potong" style="max-width:320px;overflow-wrap:anywhere">${x.pesan}</span>` }, { l: 'Status', v: (x) => h`<div>${lencana(x.status, W_KIRIM[x.status])}${x.respon && x.status !== 'Terkirim' ? h`<div class="kecil redup" style="max-width:240px;margin-top:4px">${x.respon}</div>` : ''}</div>` }] })];
}

function drafNotif() {
  const N = S.mod.notif.d;
  return S.draf.notif || (S.draf.notif = Object.assign({}, N.atur, { token: '', matriks: Object.fromEntries(N.peristiwa.map((p) => [p.k, { wa: p.wa, email: p.email, subjek: p.subjek, pesan: p.pesan }])) }));
}
function tabAturNotif(N) {
  const d = drafNotif(), sk = (k, l) => h`<label class="centang"><span>${l}</span><input class="sakelar" type="checkbox" role="switch" data-i="notif" data-k="${k}" ${d[k] ? mentah('checked') : ''}></label>`, isi = (k, l, ket, x) => h`<div class="isian"><label class="l" for="n-${k}">${l}</label><input class="k" id="n-${k}" data-i="notif" data-k="${k}" value="${d[k]}" autocomplete="off" ${mentah(x || '')}><span class="kecil redup">${ket || ''}</span></div>`;
  return [h`<div class="grid g2"><div class="kartu"><div class="kj"><h2>WhatsApp lewat Fonnte</h2>${tb('cekPerangkat', 'Cek perangkat', 'smartphone')}</div>${sk('wa', h`<b>Kirim notifikasi WhatsApp</b>`)}
      <div class="isian" style="margin-top:8px"><label class="l" for="n-token">Token Fonnte</label><input class="k" id="n-token" type="password" autocomplete="new-password" data-i="notif" data-k="token" value="${d.token === '__HAPUS__' ? '' : d.token}" placeholder="${d.token === '__HAPUS__' ? 'Akan dihapus saat disimpan' : N.atur.token || 'Belum diisi'}"><span class="kecil redup">Disimpan di Script Properties, tidak pernah ditampilkan utuh. Kosongkan jika tidak ingin mengubahnya. ${N.atur.token ? h`<button type="button" class="tautan" style="min-height:32px;padding:0" data-a="hapusToken">Hapus token</button>` : ''}</span></div>
      <div class="dua"><div class="isian"><label class="l" for="n-batch">Pesan per batch</label><select class="k" id="n-batch" data-i="notif" data-k="batch">${['10', '20', '50'].map((x) => h`<option ${d.batch === x ? mentah('selected') : ''}>${x}</option>`)}</select></div>${isi('jeda', 'Jeda (detik)', 'Contoh: 5 atau 5-10.')}</div>
      ${sk('deteksi', 'Periksa otomatis apakah nomor baru terdaftar')}${tb('tesNotif', 'Kirim pesan tes', 'send', 0, { kanal: 'WA' })}</div>
    <div class="kartu"><div class="kj"><h2>Email dan aplikasi</h2><span class="kecil redup">Sisa kuota hari ini ${N.kuota}</span></div>${sk('email', h`<b>Kirim notifikasi email</b>`)}<div style="height:8px"></div>${isi('pengirim', 'Nama pengirim', 'Terlihat di kotak masuk penerima.')}${isi('url', 'Alamat aplikasi', 'Dipakai untuk {link} dan tautan lupa kata sandi.', 'type="url"')}${tb('tesNotif', 'Kirim email tes', 'mail', 0, { kanal: 'EMAIL' })}</div></div>`,
    h`<div class="kartu" style="margin-top:16px"><div class="kj"><h2>Notifikasi otomatis</h2></div><table class="tb"><thead><tr><th>Kejadian</th><th>WhatsApp</th><th>Email</th><th><span class="sr">Aksi</span></th></tr></thead><tbody>${N.peristiwa.map((p) => { const x = d.matriks[p.k]; return h`<tr><td class="pokok">${dua(p.label, 'Dikirim ke ' + p.untuk.charAt(0).toLowerCase() + p.untuk.slice(1))}</td>${[['wa', 'WhatsApp'], ['email', 'Email']].map(([k, l]) => h`<td data-l="${l}"><input class="sakelar" type="checkbox" role="switch" aria-label="${l} untuk ${p.label}" data-i="matriks" data-p="${p.k}" data-k="${k}" ${x[k] ? mentah('checked') : ''}></td>`)}<td class="aksi-td">${tb('ubahPesan', 'Ubah pesan', 'pencil', 0, { k: p.k })}</td></tr>`; })}</tbody></table></div>`,
    h`<div class="lekat" id="bar-notif" ${d.kotor ? '' : mentah('hidden')}><div class="isi tebal">Perubahan belum disimpan</div><div class="aksi">${tb('batalNotif', 'Batal')}${tb('simpanNotif', 'Simpan pengaturan', 'check', 1)}</div></div>`];
}

/* ------------------------------------------------------------ aksi */

const kotorNotif = () => { S.draf.notif.kotor = true; $('#bar-notif').hidden = false; };
Object.assign(A, {
  lewati: () => $('#isi') && $('#isi').focus(),
  muatModul: async (d, el) => { await tunggu(el, async () => { await muatModul(S.hal.n, true); }); const m = modul_(S.hal.n); if (m.galat) toast(m.galat, 'galat'); gambarIsi(true); },
  pilihSemua: () => { TABEL.kontak.lihat.forEach((c) => { S.pilih[c.id] = 1; }); gambarTabel('kontak'); gambarPilih(); },
  batalPilih: () => { S.pilih = {}; gambarTabel('kontak'); gambarPilih(); },
  kontakForm: (d) => {
    const m = modul_('kontak'), c = m.d.kontak.find((x) => x.id === d.id), luar = !c || c.luar, akun = c && !luar && S.D.akun.some((a) => a.email && (c.ref === 'akun:' + a.id || c.ref === 'mhs:' + a.nim));
    formulir(c ? 'Ubah kontak' : 'Tambah kontak', (luar ? [{ k: 'nama', l: 'Nama', wajib: 1, lebar: 1 }] : []).concat([{ k: 'wa', l: 'Nomor WhatsApp', contoh: '081234567890' }], akun ? [] : [{ k: 'email', l: 'Email', t: 'email' }], luar ? [{ k: 'segmen', l: 'Segmen', contoh: 'Mitra, Alumni, atau lainnya' }] : [], [{ k: 'tag', l: 'Tag', ket: 'Pisahkan dengan koma.' }, { k: 'opt', l: 'Tidak mau dikirimi blast', t: 'centang', lebar: 1 }, { k: 'catatan', l: 'Catatan', t: 'area' }]),
      c ? Object.assign({}, c, { tag: c.tag.join(', ') }) : {}, (v) => {
        if (v.wa && !hpBenar(v.wa)) return { k: 'wa', pesan: 'Tulis 10 sampai 14 angka, misalnya 081234567890.' };
        if (v.email && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.email)) return { k: 'email', pesan: 'Alamat email tidak valid.' };
        if (!c && !v.wa && !v.email) return { k: 'wa', pesan: 'Isi nomor WhatsApp atau email.' };
        const wa = v.wa ? hp08(v.wa) : '', r = Object.assign({}, c || { id: uuid(), ref: '', st: '', n: 0, akhir: '', info: '', luar: true, segmen: 'Lainnya', email: '' }, v, { wa, segmen: luar ? v.segmen || 'Lainnya' : c.segmen, tag: Array.from(new Set(v.tag.split(',').map((x) => x.trim()).filter(Boolean))) });
        if (c && c.wa !== wa) r.st = '';
        simpanModul('kontak', 'kontakSimpan', { rec: { id: r.id, nama: r.nama, wa, email: r.email, segmen: r.segmen, tag: r.tag, catatan: r.catatan, opt: r.opt } }, 'Kontak tersimpan.', (D) => { c ? Object.assign(c, r) : D.kontak.push(r); });
      }, { atas: c && !luar ? h`<p class="tebal" style="margin-bottom:12px">${c.nama}</p>` : '' });
  },
  kontakRinci: async (d) => {
    const c = modul_('kontak').d.kontak.find((x) => x.id === d.id);
    modal(c.nama, h`<div class="aksi" style="margin-bottom:14px">${lencana(c.segmen, 'marun')}${lencanaWa(c)}${c.tag.map((t) => lencana(t))}</div><dl class="rinci">${[['WhatsApp', c.wa ? hpRapi(c.wa) : '\u2014'], ['Email', c.email || '\u2014'], ['Keterangan', c.info || '\u2014'], ['Pesan terkirim', c.n]].map(([l, v]) => h`<div><dt>${l}</dt><dd>${v}</dd></div>`)}</dl>${c.catatan ? h`<p style="white-space:pre-line;margin-bottom:16px">${c.catatan}</p>` : ''}
      <h3 style="margin-bottom:8px">Riwayat</h3><div id="riwayat" data-id="${c.id}"><div class="rangka" style="height:72px"></div></div>`, [{ t: 'Catat interaksi', a: 'interaksi' }].concat(c.wa ? [{ t: 'Buka WhatsApp', u: 1, a: 'bukaWa' }] : [{ t: 'Tutup', a: 'tutup' }]), { kontak: c });
    const r = await tunggu(null, () => panggil('kontakDetail', { id: c.id })), e = $('#riwayat'); if (!e || e.dataset.id !== c.id) return;
    e.innerHTML = satu(!r ? h`<p class="redup">Riwayat gagal dimuat.</p>` : r.riwayat.length ? r.riwayat.map((x) => h`<div class="umum"><div><div class="kecil redup">${jamTgl(x.waktu)}, ${x.kanal}, ${x.oleh}</div><p>${x.teks}</p></div></div>`) : h`<p class="redup">Belum ada riwayat.</p>`);
  },
  bukaWa: () => window.open(HTTPS + 'wa.me/62' + MODAL.kontak.wa.slice(1), '_blank', 'noopener'),
  interaksi: () => { const c = MODAL.kontak; formulir('Catat interaksi', [{ k: 'kanal', l: 'Cara', t: 'pilih', lebar: 1, opsi: ['Telepon', 'WhatsApp manual', 'Tatap muka', 'Catatan'] }, { k: 'ringkasan', l: 'Ringkasan', t: 'area', wajib: 1 }], {}, async (v, el) => { const r = await tunggu(el, () => panggil('kontakInteraksi', { id: uuid(), kontak: c.id, kanal: v.kanal, ringkasan: v.ringkasan })); if (!r) return false; toast('Interaksi dicatat.', 'sukses'); muatModul('kontak', true); A.kontakRinci({ id: c.id }); return false; }, { atas: h`<p class="tebal" style="margin-bottom:12px">${c.nama}</p>` }); },
  tagKontak: () => { const ids = terpilih().map((c) => c.id); formulir('Tag untuk ' + ids.length + ' kontak', [{ k: 'cara', l: 'Tindakan', t: 'pilih', opsi: [['tag', 'Tambahkan tag'], ['lepasTag', 'Lepas tag']] }, { k: 'nilai', l: 'Tag', wajib: 1, contoh: 'Atlet' }], {}, (v) => { const t = v.nilai.replace(/[,;]/g, ' ').trim(); simpanModul('kontak', 'kontakMassal', { aksi: v.cara, ids, nilai: t }, 'Tag tersimpan.', (D) => D.kontak.forEach((c) => { if (!ids.includes(c.id)) return; c.tag = c.tag.filter((x) => x !== t); if (v.cara === 'tag') c.tag.push(t); })); }); },
  lainKontak: () => {
    const p = terpilih(), luar = p.filter((c) => c.luar || c.segmen === 'Arsip').length, tolak = p.some((c) => !c.opt);
    modal(p.length + ' kontak dipilih', h`<div class="aksi" style="flex-direction:column;align-items:stretch">${tb('massal', tolak ? 'Tandai tidak mau dihubungi' : 'Izinkan dihubungi lagi', 'ban', 0, { x: tolak ? 'tolak' : 'izinkan' })}${p.length > 1 && p.some((c) => c.luar) ? tb('gabungKontak', 'Gabungkan menjadi satu', 'merge') : ''}${luar ? tb('massal', 'Hapus ' + luar + ' kontak luar', 'trash-2', 0, { x: 'hapus' }) : ''}</div>${luar < p.length ? h`<p class="kecil redup" style="margin-top:12px">Kontak dari Data Induk dan Akun tidak bisa dihapus dari sini.</p>` : ''}`, []);
  },
  massal: (d) => {
    const p = terpilih().filter((c) => d.x !== 'hapus' || c.luar || c.segmen === 'Arsip'), ids = p.map((c) => c.id); tutup();
    const j = () => { S.pilih = {}; simpanModul('kontak', 'kontakMassal', { aksi: d.x, ids }, (r) => r.n + ' kontak ' + (d.x === 'hapus' ? 'dihapus.' : 'diperbarui.'), (D) => { if (d.x === 'hapus') D.kontak = D.kontak.filter((c) => !ids.includes(c.id)); else p.forEach((c) => { c.opt = d.x === 'tolak'; }); }); };
    if (d.x === 'hapus') tanya('Hapus ' + ids.length + ' kontak?', 'Riwayat pesan yang sudah terkirim tetap tersimpan.', 'Hapus', j, 1); else j();
  },
  gabungKontak: () => { const p = terpilih(); formulir('Gabungkan kontak', [{ k: 'utama', l: 'Kontak yang dipertahankan', t: 'pilih', lebar: 1, opsi: p.map((c) => [c.id, c.nama + (c.wa ? ', ' + c.wa : '') + ' (' + c.segmen + ')']), ket: 'Tag, catatan, dan riwayat kontak luar lainnya dipindahkan ke kontak ini.' }], { utama: (p.find((c) => !c.luar) || p[0]).id }, async (v, el) => { const r = await tunggu(el, () => panggil('kontakGabung', { utama: v.utama, gabung: p.map((c) => c.id) })); if (!r) return false; S.pilih = {}; toast('Kontak digabungkan.', 'sukses'); modul_('kontak').v++; muatModul('kontak', true); }); },
  cekKontak: async (d, el) => {
    const ids = terpilih().filter((c) => c.wa).map((c) => c.id), m = modul_('kontak'); if (!ids.length) return toast('Kontak yang dipilih belum memiliki nomor.', 'galat');
    const r = await tunggu(el, async () => { let ya = 0, n = 0; for (let i = 0; i < ids.length; i += 50) { el.innerHTML = ic('loader-circle').r + ' Memeriksa ' + Math.min(ids.length, i + 50) + '/' + ids.length; const q = await panggil('cekNomor', { ids: ids.slice(i, i + 50) }); m.v++; m.d.kontak.forEach((c) => { if (q.hasil[c.id]) { c.st = q.hasil[c.id]; n++; if (c.st === 'Terdaftar') ya++; } }); } return { ya, n }; });
    if (r) toast(r.ya + ' dari ' + r.n + ' nomor terdaftar di WhatsApp.', 'sukses'); if (S.hal.n === 'kontak') gambarIsi(true);
  },
  imporKontak: () => bukaTempel('kontak'),
  eksporKontak: async (d, el) => {
    const T = TABEL.kontak.lihat; if (!T.length) return toast('Tidak ada kontak untuk diunduh.', 'galat');
    if (await tunggu(el, () => panggil('kontakEkspor', { n: T.length }))) unduhBlob(buatXlsx({ judul: 'Kontak SIMONEV-Ajar', bagian: [{ judul: 'Data pribadi. Gunakan hanya untuk keperluan prodi.', ket: T.length + ' kontak', lembar: 'Kontak', kolom: ['Nama', 'Segmen', 'Keterangan', 'WhatsApp', 'Status WhatsApp', 'Email', 'Tag', 'Menolak', 'Pesan terkirim', 'Terakhir dihubungi', 'Catatan'], baris: T.map((c) => [c.nama, c.segmen, c.info, c.wa, c.st, c.email, c.tag.join(', '), c.opt ? 'Ya' : '', c.n, c.akhir, c.catatan]) }] }), 'Kontak SIMONEV-Ajar.xlsx');
  },
  blastTerpilih: () => { drafKosongBlast(); ke({ n: 'notif', tab: 'blast' }); },

  sisip: (d) => { const e = $('#' + d.ke), p = e.selectionStart; e.setRangeText('{' + d.x + '}', p, e.selectionEnd, 'end'); e.focus(); e.dispatchEvent(new Event('input', { bubbles: true })); },
  batchBlast: (d, el) => { drafBlast().batch = d.x; $$('button', el.parentNode).forEach((b) => b.setAttribute('aria-pressed', b === el ? 'true' : 'false')); $('#b-ringkas').innerHTML = satu(ringkasBlast(drafBlast())); },
  kirimBlast: () => {
    const d = drafBlast(), r = sasaranBlast(d), n = r.kirim.length, gagal = (id, p) => { toast(p, 'galat'); const e = $('#' + id); e.classList.add('salah'); e.focus(); };
    if (!S.mod.notif.d.atur.wa) return toast('Nyalakan WhatsApp di tab Pengaturan lebih dulu.', 'galat'); if (!n) return gagal('b-ke', 'Belum ada penerima yang bisa dikirimi.'); if (n > 1000) return gagal('b-ke', 'Paling banyak 1.000 penerima dalam satu blast.');
    if (!d.judul.trim()) return gagal('b-judul', 'Judul wajib diisi.'); if (!d.pesan.trim()) return gagal('b-pesan', 'Isi pesan wajib diisi.'); if (!/^\d{1,3}(-\d{1,3})?$/.test(d.jeda.trim())) return gagal('b-jeda', 'Tulis jeda seperti 5 atau 5-10.');
    tanya('Kirim ke ' + n + ' orang?', h`Pesan <b>${d.judul}</b> akan dikirim lewat WhatsApp secara bertahap. Pesan yang sudah terkirim tidak bisa ditarik.`, 'Kirim', async (v, el) => {
      const q = await tunggu(el, () => panggil('blastBuat', { id: d.id, judul: d.judul, pesan: d.pesan, batch: d.batch, jeda: d.jeda.trim(), penerima: r.kirim.map((c) => c.id) })); if (!q) return false;
      delete S.draf.blast; S.pilih = {}; toast(q.total + ' pesan masuk antrean.', 'sukses'); const m = modul_('notif'); m.v++;
      m.d.blast.unshift({ id: d.id, judul: d.judul, total: q.total, terkirim: 0, gagal: 0, batch: d.batch, jeda: d.jeda, status: 'Berjalan', tanggal: tglKini() + ' ' + new Date().toTimeString().slice(0, 8), oleh: S.D.saya.nama }); m.d.ringkas.Antri += q.total; tutup(); gambarIsi(true);
    });
  },
  hentiBlast: (d) => tanya('Hentikan blast ini?', 'Pesan yang belum terkirim dibatalkan. Yang sudah terkirim tidak berubah.', 'Hentikan', () => { simpanModul('notif', 'blastHenti', { id: d.id }, 'Blast dihentikan.', (D) => { D.blast.find((b) => b.id === d.id).status = 'Dihentikan'; }).then(() => muatModul('notif', true)); }, 1),
  prosesNotif: async (d, el) => { const r = await tunggu(el, () => panggil('notifProses', { blast: d.blast || '' })); if (!r) return; toast(r.terkirim + r.gagal ? r.terkirim + ' terkirim' + (r.gagal ? ', ' + r.gagal + ' gagal' : '') + '.' : 'Tidak ada pesan yang menunggu.', r.gagal ? 'galat' : 'sukses'); modul_('notif').v++; muatModul('notif', true); },
  ulangiNotif: () => tanya('Ulangi pesan yang gagal?', 'Pesan dengan keterangan "mungkin sudah sampai" bisa diterima dua kali. Periksa dulu jika ragu.', 'Ulangi', async (v, el) => { const r = await tunggu(el, () => panggil('notifUlangi')); if (!r) return false; toast(r.n + ' pesan masuk antrean lagi.', 'sukses'); modul_('notif').v++; muatModul('notif', true); }),

  hapusToken: () => { S.draf.notif.token = '__HAPUS__'; S.draf.notif.wa = false; S.draf.notif.kotor = true; gambarIsi(true); },
  batalNotif: () => { delete S.draf.notif; gambarIsi(true); },
  simpanNotif: async (d, el) => {
    const x = S.draf.notif, r = await tunggu(el, () => panggil('notifSimpan', { rec: { wa: x.wa, email: x.email, token: x.token, batch: x.batch, jeda: x.jeda, deteksi: x.deteksi, pengirim: x.pengirim, url: x.url, matriks: x.matriks } })); if (!r) return;
    const m = modul_('notif'); m.v++; Object.assign(m.d.atur, x, { token: r.token, matriks: undefined }); m.d.peristiwa.forEach((p) => Object.assign(p, x.matriks[p.k])); S.D.atur.url = x.url; delete S.draf.notif; gambarIsi(true); toast('Pengaturan notifikasi tersimpan.', 'sukses');
  },
  cekPerangkat: async (d, el) => { const r = await tunggu(el, () => panggil('notifPerangkat')); if (r) modal('Perangkat Fonnte', h`<dl class="rinci">${[['Nomor', r.nomor], ['Status', r.status], ['Paket', r.paket], ['Sisa kuota', r.kuota]].map(([l, v]) => h`<div><dt>${l}</dt><dd>${v || '\u2014'}</dd></div>`)}</dl>${r.status === 'Terhubung' ? '' : h`<p>Buka fonnte.com, pilih perangkat ini, lalu pindai ulang kode QR-nya dari WhatsApp.</p>`}`, [{ t: 'Tutup', u: 1, a: 'tutup' }]); },
  tesNotif: (d) => formulir(d.kanal === 'WA' ? 'Kirim pesan tes' : 'Kirim email tes', [d.kanal === 'WA' ? { k: 'tujuan', l: 'Nomor WhatsApp', wajib: 1, lebar: 1, contoh: '081234567890' } : { k: 'tujuan', l: 'Alamat email', t: 'email', wajib: 1, lebar: 1 }], { tujuan: d.kanal === 'EMAIL' ? S.D.saya.email : '' }, async (v, el) => { if (S.draf.notif && S.draf.notif.token) return { k: 'tujuan', pesan: 'Simpan pengaturan lebih dulu agar token baru dipakai.' }; const r = await tunggu(el, () => panggil('notifTes', { kanal: d.kanal, tujuan: v.tujuan })); if (!r) return false; toast(r.pesan, 'sukses'); }, { tombol: 'Kirim' }),
  ubahPesan: (d) => {
    const p = S.mod.notif.d.peristiwa.find((x) => x.k === d.k), x = S.draf.notif.matriks[d.k];
    formulir('Pesan: ' + p.label, [{ k: 'subjek', l: 'Subjek email', wajib: 1, lebar: 1 }, { k: 'pesan', l: 'Isi pesan', t: 'area', wajib: 1, ket: 'Tulis *kata* untuk huruf tebal. Isian: ' + p.isian.map((k) => '{' + k + '}').join(' ') }], x, (v) => { Object.assign(x, v); kotorNotif(); }, { tombol: 'Pakai pesan ini', bawah: h`<button type="button" class="tautan" data-a="pesanAwal">${ic('history')} Kembalikan pesan bawaan</button>` });
    MODAL.awal = p.awal; $('#f-pesan').rows = 8;
  },
  pesanAwal: () => { $('#f-subjek').value = MODAL.awal.subjek; $('#f-pesan').value = MODAL.awal.pesan; },

  /* PWA */
  pasangApp: async () => {
    S.panel = ''; gambarPanel();
    if (S.pasang) { S.pasang.prompt(); await S.pasang.userChoice; S.pasang = null; return; }
    modal('Pasang di layar utama', h`<ol style="margin:0;padding-left:20px;display:grid;gap:8px"><li>Buka halaman ini di Safari.</li><li>Tekan tombol <b>Bagikan</b>.</li><li>Pilih <b>Tambahkan ke Layar Utama</b>, lalu <b>Tambah</b>.</li></ol>`, [{ t: 'Mengerti', u: 1, a: 'tutup' }]);
  }
});
const drafKosongBlast = () => { delete S.draf.blast; };
Object.assign(I, {
  pilihKontak: (el) => { if (el.checked) S.pilih[el.dataset.id] = 1; else delete S.pilih[el.dataset.id]; gambarPilih(); },
  blast: (el) => { const d = drafBlast(), k = el.dataset.k; d[k] = el.type === 'checkbox' ? el.checked : el.value; el.classList.remove('salah'); if (k !== 'judul') { $('#b-ringkas').innerHTML = satu(ringkasBlast(d)); $('#b-lihat').innerHTML = satu(pratinjauBlast(d)); } },
  notif: (el) => { S.draf.notif[el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value.trim(); kotorNotif(); },
  matriks: (el) => { S.draf.notif.matriks[el.dataset.p][el.dataset.k] = el.checked; kotorNotif(); }
});
Object.assign(HANYA_CHANGE, { pilihKontak: 1, matriks: 1 });

IMPOR.kontak = () => {
  const K = S.mod.kontak.d.kontak, ref = {}; K.forEach((c) => { if (c.ref.startsWith('mhs:')) ref[c.ref.slice(4)] = c; if (c.email) ref[c.email] = c; });
  const nomor = new Set(K.map((c) => c.wa).filter(Boolean));
  return { judul: 'Tempel nomor WhatsApp', ket: 'Kontak dicocokkan dari NIM atau email. Baris tanpa NIM dan email dicatat sebagai kontak luar.',
    kolom: [{ k: 'kunci', l: 'NIM atau email', alias: ['NIM', 'NIM atau email', 'NIM/Email', 'Nomor Induk Mahasiswa'] }, { k: 'nama', l: 'Nama', alias: ['Nama', 'Nama Lengkap', 'Nama Mahasiswa'] }, { k: 'wa', l: 'WhatsApp', alias: ['WhatsApp', 'WA', 'No WA', 'Nomor WA', 'No HP', 'HP', 'Telepon', 'Nomor HP', 'Nomor WhatsApp'] }, { k: 'email', l: 'Email', alias: ['Email', 'E-mail'] }, { k: 'segmen', l: 'Segmen' }],
    tebak: (x) => { const wa = x.find((v) => /^[\d\s()+.-]+$/.test(v) && hpBenar(v)) || '', email = x.find((v) => /@/.test(v)) || ''; return { wa, email, kunci: x.find((v) => v !== wa && /^\d{5,15}$/.test(v)) || '', nama: x.filter((v) => /[A-Za-z]{2}/.test(v) && v !== email).sort((a, b) => b.length - a.length)[0] || '', segmen: '' }; },
    rapi: (r) => { const e = (r.email || '').toLowerCase(), k = (r.kunci || '').toLowerCase().replace(/\s/g, ''); return { id: uuid(), kunci: k || (ref[e] ? e : ''), nama: r.nama, wa: r.wa ? hp08(r.wa) : '', email: e, segmen: r.segmen }; }, kunci: (r) => r.wa || r.email || r.kunci,
    cek: (r) => r.wa && !hpBenar(r.wa) ? 'Nomor tidak valid' : !r.wa && !r.email ? 'Nomor kosong' : r.kunci ? (ref[r.kunci] ? (r.wa && ref[r.kunci].wa === r.wa ? 'Nomor sudah tersimpan' : '') : 'NIM atau email tidak dikenal') : !r.nama ? 'Nama kosong' : nomor.has(r.wa) ? 'Nomor sudah tersimpan' : '',
    tunggu: (b) => panggil('kontakImpor', { baris: b }).then((r) => { tutup(); toast(r.ubah + ' nomor diisi, ' + r.tambah + ' kontak baru.', 'sukses'); modul_('kontak').v++; muatModul('kontak', true); }) };
};

/* ------------------------------------------------------------ PWA */

const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent), TERPASANG = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const bisaPasang = () => !TERPASANG && (S.pasang || iOS);
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.pasang = e; });
window.addEventListener('appinstalled', () => { S.pasang = null; toast('Aplikasi terpasang di perangkat ini.', 'sukses'); });
if ('serviceWorker' in navigator && location.protocol !== 'file:') window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('Mode luring tidak aktif: ' + e.message)));

/** Dijalankan setelah semua berkas js selesai dibaca. */
function mulai() {
  if (GUDANG.ambil('tema') === 'gelap') document.documentElement.dataset.tema = 'gelap';
  const g = GUDANG.ambil('data');
  if (g && g.token && g.habis > Date.now() && g.D) {
    // Data terakhir langsung tampil, versi terbaru diambil di belakang layar.
    S.token = g.token; S.habis = g.habis; S.D = g.D; S.sidik = g.sidik; S.antre = (GUDANG.ambil(kunciAntre()) || []).map((a) => Object.assign(a, { coba: 0 }));
    try { history.replaceState({ hal: S.hal }, ''); } catch (e) { /* abaikan */ }
    gambar(); if (S.antre.length) proses(); else segar();
    siapkanModul();
    return;
  }
  const k = (location.hash.match(/^#reset=(\w{20,100})$/) || [])[1];
  if (k) { S.kodeReset = k; S.masuk = 'baru'; try { history.replaceState(null, '', location.pathname); } catch (e) { /* abaikan */ } }
  gambar();
  if (!SIAP_URL) return modal('Alamat server belum diisi', h`<p>Buka berkas <b>js/config.js</b>, isi <b>GAS_URL</b> dengan alamat Web App yang berakhiran /exec, lalu kirim ulang ke GitHub.</p>`);
  // Cache server dihangatkan selagi pengguna mengetik sandi.
  panggil('hangat').then((r) => { if (!r.siap) modal('Aplikasi belum dipasang', h`<p>Buka editor Apps Script, jalankan fungsi <b>setupAppEnvironment</b>, lalu muat ulang halaman ini.</p>`); }, () => {});
}
document.addEventListener('DOMContentLoaded', mulai);
