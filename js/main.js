/* Portfolio — Abdelilah Ait Ichou
 * JavaScript vanilla, sans dépendance. Dépend de : config.js (SITE), translations.js (I18N), projects.js (PROJECTS).
 */
(function () {
  "use strict";

  /* ───────── Données et état ───────── */
  const SITE = window.SITE || {};
  const I18N = window.I18N || {};
  const ORDER = ["vcf", "atlas", "galactic", "industria", "cafeflow", "restoos", "frost", "azura", "nexus", "aya", "ilyass"];
  const ACCENTS = ["#6BA6D9", "#79C5D5", "#6BA6D9", "#6BA6D9", "#79C5D5", "#79C5D5"];
  const PROJECTS = (window.PROJECTS || []).filter((p) => !p.hidden).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  const LANGS = ["fr", "en", "ar"];
  const DEFAULT_LANG = "fr";
  const STORE_KEY = "lang";
  const MAX_MAILTO_LENGTH = 2000; // au-delà, certains clients e-mail / systèmes ignorent le lien mailto:

  const state = {
    lang: DEFAULT_LANG,
    filter: "all",
    openId: null,      // identifiant du projet affiché dans la boîte de dialogue
    opener: null,      // élément qui a ouvert la boîte de dialogue (pour restituer le focus)
    shot: 0,           // capture sélectionnée dans la galerie
    status: null,      // clé du message d'état du formulaire
    message: ""        // dernier message valide (pour « Copier le message »)
  };

  /* ───────── Utilitaires ───────── */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (o, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  const fmt = (str, vars) => String(str).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m));
  const isLang = (v) => typeof v === "string" && LANGS.indexOf(v) !== -1 && Object.prototype.hasOwnProperty.call(I18N, v);
  const isHttpUrl = (u) => typeof u === "string" && /^(https?:\/\/|demos\/[\w./-]+$)/i.test(u);
  const T = () => I18N[state.lang];

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  /* Chaque puce technique reçoit dir="auto" : « Python » reste LTR dans une page arabe, un libellé arabe reste RTL. */
  function chip(text, tag) {
    const li = el(tag || "li", null, text);
    li.dir = "auto";
    return li;
  }

  const store = {
    get() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(STORE_KEY, v); } catch (e) { /* stockage indisponible : sans conséquence */ } }
  };

  /* ───────── Textes statiques, langue, direction ───────── */
  function applyStatic() {
    const t = T();
    const root = document.documentElement;
    root.lang = state.lang;
    root.dir = state.lang === "ar" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach((n) => {
      const v = get(t, n.dataset.i18n);
      if (typeof v === "string") n.textContent = v;
    });
    $$("[data-i18n-aria]").forEach((n) => {
      const v = get(t, n.dataset.i18nAria);
      if (typeof v === "string") n.setAttribute("aria-label", v);
    });
    $$(".langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));

    document.title = t.meta.title;
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", t.meta.desc);
    const og = $('meta[property="og:title"]');
    if (og) og.setAttribute("content", t.meta.title);

    const cvi = $("#cvImg");
    if (cvi && t.cv) cvi.alt = t.cv.alt;
    const portrait = $("#portraitImg");
    if (portrait && !portrait.hidden) portrait.alt = t.aria.portrait;
  }

  function renderLists() {
    const t = T();
    $("#interests").replaceChildren(...t.about.interests.map((i) => chip(i)));

    $("#skillsGrid").replaceChildren(...t.skills.groups.map((g) => {
      const d = el("div", "skill");
      const ul = el("ul", "chips");
      g.t.forEach((x) => ul.append(chip(x)));
      d.append(el("h3", null, g.n), el("p", null, g.d), ul);
      return d;
    }));

    $("#expList").replaceChildren(...t.exp.list.map((i) => el("li", null, i)));

    $("#eduGrid").replaceChildren(...t.edu.items.map((i) => {
      const d = el("div", "edu");
      d.append(el("h3", null, i.n), el("p", null, i.d));
      return d;
    }));

    $("#langList").replaceChildren(...t.lang.items.map((i) => {
      const li = el("li");
      li.append(el("b", null, i[0]), el("span", null, i[1]));
      return li;
    }));

    $("#footNav").replaceChildren(...$$("#menu a").map((a) => {
      const n = el("a", null, a.textContent);
      n.href = a.getAttribute("href");
      return n;
    }));

    renderContactInfo();
  }

  function renderContactInfo() {
    const t = T();
    const email = $("#cEmail");
    email.textContent = SITE.email;
    email.href = "mailto:" + SITE.email;
    const phone = $("#cPhone");
    phone.textContent = SITE.phone;
    phone.href = "tel:" + String(SITE.phone).replace(/[^\d+]/g, "");
    $("#cLoc").textContent = t.contact.place || SITE.location;

    // Liens sociaux : affichés uniquement s'ils sont renseignés dans config.js avec une vraie URL.
    $$("#contactSocial").forEach((n) => n.remove());
    const list = $(".contact-list");
    Object.entries(SITE.social || {}).forEach(([name, url]) => {
      if (!isHttpUrl(url)) return;
      const li = el("li");
      li.id = "contactSocial";
      const a = el("a", null, url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, ""));
      a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
      li.append(el("span", null, name.charAt(0).toUpperCase() + name.slice(1)), a);
      list.append(li);
    });
  }

  /* ───────── Projets : filtres et cartes ───────── */
  function renderFilters() {
    const t = T().projects;
    const entries = [["all", t.all]].concat(Object.entries(t.cats));
    $("#filters").replaceChildren(...entries.map(([key, label]) => {
      const b = el("button", null, label);
      b.type = "button";
      b.dataset.filter = key;
      b.setAttribute("aria-pressed", String(key === state.filter));
      b.addEventListener("click", () => {
        state.filter = key;
        $$("#filters button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.filter === key)));
        renderProjects(); // les boutons de filtre ne sont pas reconstruits : le focus clavier est conservé
      });
      return b;
    }));
  }

  function placeholder(p, extra) {
    const d = el("div", "thumb ph" + (extra ? " " + extra : ""));
    d.setAttribute("aria-hidden", "true");
    d.append(el("span", "mark", p.mark));
    return d;
  }

  function cardThumb(p) {
    const shot = (p.shots || []).find((s) => s && s.src);
    if (!shot) return placeholder(p);
    const d = el("div", "thumb");
    const img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.width = shot.w || 1600;
    img.height = shot.h || 1000;
    img.addEventListener("error", () => d.replaceWith(placeholder(p)));
    img.src = shot.src;
    d.append(img);
    return d;
  }

  function renderProjects() {
    const t = T().projects;
    const list = PROJECTS.filter((p) => state.filter === "all" || p.cat === state.filter);

    $("#projGrid").replaceChildren(...list.map((p, i) => {
      const x = p[state.lang] || p.fr;
      const card = el("article", "card");
      card.style.setProperty("--a", p.accent || ACCENTS[PROJECTS.indexOf(p) % ACCENTS.length]);
      card.style.setProperty("--i", i);
      card.dataset.id = p.id;

      const body = el("div", "body");
      const h = el("h3");
      const btn = el("button", "card-btn", x.name);
      btn.type = "button";
      btn.dataset.project = p.id;
      btn.setAttribute("aria-haspopup", "dialog");
      btn.addEventListener("click", () => openProject(p.id, btn));
      h.append(btn);

      const tags = el("ul", "tags");
      p.tags.forEach((k) => tags.append(chip(k)));
      const more = el("span", "more", t.open);
      more.setAttribute("aria-hidden", "true");

      body.append(el("span", "cat", x.kind), h, el("span", "badge", t.status[p.status] || ""), el("p", null, x.desc), tags, more);
      if (p.demo) { const d = el("a", "try", t.demo); d.href = p.demo; d.target = "_blank"; d.rel = "noopener"; body.append(d); }
      card.append(cardThumb(p), body);
      return card;
    }));

    const n = list.length;
    $("#projCount").textContent = fmt(n === 1 ? t.count.one : t.count.many, { n });
  }

  /* ───────── Boîte de dialogue projet ───────── */
  function buildGallery(p, x, t) {
    const wrap = el("div", "gallery");
    const shots = (p.shots || []).filter((s) => s && typeof s.src === "string" && s.src);

    if (!shots.length) {
      wrap.append(placeholder(p, "ph-large"), el("p", "muted small cap", t.noShots));
      return wrap;
    }

    const stage = el("div", "stage");
    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
    stage.append(img);
    wrap.append(stage);

    const thumbs = el("div", "thumbs");
    const buttons = [];

    function select(i) {
      state.shot = i;
      const s = shots[i];
      img.removeAttribute("srcset");
      img.width = s.w || 1600;
      img.height = s.h || 1000;
      img.alt = (s.alt && (s.alt[state.lang] || s.alt.fr)) || x.name + " — " + fmt(t.shotOf, { i: i + 1, n: shots.length });
      if (s.srcset) { img.srcset = s.srcset; img.sizes = "(max-width: 760px) 94vw, 720px"; }
      img.src = s.src;
      buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    }

    img.addEventListener("error", () => {
      stage.replaceChildren(placeholder(p, "ph-large"));
      thumbs.remove();
    });

    if (shots.length > 1) {
      shots.forEach((s, i) => {
        const b = el("button");
        b.type = "button";
        b.setAttribute("aria-label", fmt(t.shotOf, { i: i + 1, n: shots.length }));
        const th = document.createElement("img");
        th.alt = ""; th.loading = "lazy"; th.decoding = "async"; th.width = 160; th.height = 100; th.src = s.src;
        th.addEventListener("error", () => b.remove());
        b.append(th);
        b.addEventListener("click", () => select(i));
        buttons.push(b);
        thumbs.append(b);
      });
      wrap.append(thumbs);
    }
    select(Math.min(state.shot, shots.length - 1));
    return wrap;
  }

  function fillDialog() {
    const p = PROJECTS.find((q) => q.id === state.openId);
    if (!p) { closeDialog(); return; }
    const x = p[state.lang] || p.fr;
    const t = T().projects;

    $("#modal").style.setProperty("--a", p.accent);
    $("#modal").dataset.id = p.id;
    $("#mKind").textContent = x.kind;
    $("#mTitle").textContent = x.name; // #mTitle est le titre accessible du dialogue (aria-labelledby)

    const w = el("div");
    const section = (heading, node) => { w.append(el("h3", null, heading), node); };

    w.append(buildGallery(p, x, t));

    const meta = el("p", "statusline");
    meta.append(el("span", "muted", t.statusLabel + " : "), el("span", "badge", t.status[p.status] || ""));
    w.append(meta, el("p", null, x.desc));

    if (x.purpose) section(t.purpose, el("p", null, x.purpose));
    if (x.tech) section(t.tech, el("p", null, x.tech));
    if (x.feats && x.feats.length) {
      const ul = el("ul", "f");
      x.feats.forEach((f) => ul.append(el("li", null, f)));
      section(t.feat, ul);
    }
    if (x.contrib) section(t.contrib, el("p", null, x.contrib));
    const tg = el("ul", "tags");
    p.tags.forEach((k) => tg.append(chip(k)));
    section(t.tools, tg);

    if (p.video && typeof p.video.src === "string" && p.video.src) {
      const fig = el("figure", "video");
      const v = document.createElement("video");
      v.controls = true; v.preload = "none"; v.playsInline = true;
      if (p.video.poster) v.poster = p.video.poster;
      v.setAttribute("aria-label", t.video + " — " + x.name);
      v.src = p.video.src;
      fig.append(v);
      section(t.video, fig);
    }

    const links = [[t.demo, p.demo], [t.source, p.source]].filter(([, u]) => u && (isHttpUrl(u) || u.startsWith("demos/")));
    if (links.length) {
      const row = el("div", "actions");
      links.forEach(([label, url]) => {
        const a = el("a", "btn", label);
        a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
        row.append(a);
      });
      w.append(row);
    }
    if (x.note) w.append(el("p", "note", x.note));
    if (PROJECTS.length > 1) {
      const idx = PROJECTS.findIndex((q) => q.id === p.id);
      const pn = el("div", "pn");
      [[-1, t.prev, "pn-prev"], [1, t.next, "pn-next"]].forEach(([d, label, cls]) => {
        const q = PROJECTS[(idx + d + PROJECTS.length) % PROJECTS.length];
        const b = el("button", "btn " + cls, label + " — " + (q[state.lang] || q.fr).name.split(" — ")[0]);
        b.type = "button";
        b.addEventListener("click", () => { state.openId = q.id; state.shot = 0; fillDialog(); $("#modal").scrollTop = 0; const nb = $("." + cls); if (nb) nb.focus(); });
        pn.append(b);
      });
      w.append(pn);
    }
    $("#mBody").replaceChildren(w);
  }

  function openProject(id, opener) {
    state.openId = id;
    state.opener = opener || null;
    state.shot = 0;
    fillDialog();
    const m = $("#modal");
    if (state.openId && !m.open) {
      if (typeof m.showModal === "function") m.showModal(); else m.setAttribute("open", "");
      document.documentElement.classList.add("modal-open");
      m.scrollTop = 0;
    }
  }

  function closeDialog() {
    const m = $("#modal");
    if (m.open) {
      if (typeof m.close === "function") m.close(); else m.removeAttribute("open");
    }
    afterClose();
  }

  function afterClose() {
    if (state.openId === null && !document.documentElement.classList.contains("modal-open")) return;
    const id = state.openId;
    state.openId = null;
    document.documentElement.classList.remove("modal-open");
    // La carte a pu être reconstruite (changement de langue) : on la retrouve par son identifiant.
    let target = id ? $('[data-project="' + id + '"]') : null;
    if (!target && state.opener && state.opener.isConnected) target = state.opener;
    state.opener = null;
    if (target) target.focus();
  }

  function setupDialog() {
    const m = $("#modal");
    $("#mClose").addEventListener("click", closeDialog);
    m.addEventListener("keydown", (e) => {
      if (!m.open || (e.key !== "ArrowLeft" && e.key !== "ArrowRight") || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      const rtl = document.documentElement.dir === "rtl";
      const next = (e.key === "ArrowRight") !== rtl;
      const b = $(next ? ".pn-next" : ".pn-prev", m);
      if (b) { e.preventDefault(); b.click(); }
    });
    m.addEventListener("close", afterClose); // couvre Échap (natif) et la fermeture programmatique
    m.addEventListener("click", (e) => {
      if (e.target !== m) return;
      const r = m.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) closeDialog(); // clic sur le fond assombri
    });
    // Navigateurs sans <dialog>.showModal : Échap géré à la main.
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && typeof m.showModal !== "function" && m.hasAttribute("open")) closeDialog();
    });
  }

  /* ───────── Navigation ───────── */
  function setupNav() {
    const burger = $("#burger");
    const menu = $("#menu");
    const nav = $("#nav");
    const mq = window.matchMedia("(max-width: 900px)");

    function setMenu(open, restoreFocus) {
      menu.classList.toggle("open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
      burger.setAttribute("aria-expanded", String(open));
      if (!open && restoreFocus) burger.focus();
    }

    burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open") && !$("#modal").open) {
        setMenu(false, nav.contains(document.activeElement));
      }
    });
    document.addEventListener("click", (e) => {
      if (menu.classList.contains("open") && !nav.contains(e.target)) setMenu(false);
    });
    const onChange = () => { if (!mq.matches) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange); else mq.addListener(onChange);

    // Lien actif selon la section visible.
    if ("IntersectionObserver" in window) {
      const links = $$("#menu a");
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => {
            const on = a.getAttribute("href") === "#" + en.target.id;
            a.classList.toggle("on", on);
            if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section").forEach((s) => io.observe(s));
    }
  }

  /* ───────── CV et portrait (ressources optionnelles) ───────── */
  function showCard(file) {
    const c = $("#cvCard");
    if (c) { c.href = file; c.hidden = false; }
  }

  function setupCv() {
    const btn = $("#cvBtn");
    const cfg = SITE.cv;
    const file = typeof cfg === "string" ? cfg : cfg && cfg.file;
    const mode = cfg && typeof cfg === "object" && "enabled" in cfg ? cfg.enabled : "auto";

    btn.hidden = true;
    if (!file || mode === false) return;
    btn.href = file;
    if (mode === true) { btn.hidden = false; showCard(file); return; }

    // Mode « auto » : on ne montre le bouton que si le fichier existe réellement. Impossible à vérifier en file://.
    if (!/^https?:$/.test(location.protocol)) return;
    const looksLikeFile = (r) => r.ok && !/text\/html/i.test(r.headers.get("content-type") || "");
    fetch(file, { method: "HEAD", cache: "no-cache" })
      .then((r) => (r.status === 405 || r.status === 501 ? fetch(file, { cache: "no-cache" }) : r))
      .then((r) => { if (looksLikeFile(r)) { btn.hidden = false; showCard(file); } })
      .catch(() => { /* fichier absent : le bouton reste masqué */ });
  }

  function setupPortrait() {
    const img = $("#portraitImg");
    const initials = $("#initials");
    if (!SITE.portrait) { img.remove(); return; }
    img.addEventListener("load", () => {
      img.alt = T().aria.portrait;
      img.hidden = false;
      initials.hidden = true;
    });
    img.addEventListener("error", () => img.remove()); // photo absente : les initiales restent affichées
    img.src = SITE.portrait;
  }

  /* ───────── Formulaire de contact (mailto, sans serveur) ───────── */
  function setupForm() {
    const form = $("#form");
    const fields = { name: $("#fName"), mail: $("#fMail"), msg: $("#fMsg") };
    const errs = { name: $("#eName"), mail: $("#eMail"), msg: $("#eMsg") };
    const statusEl = $("#formStatus");
    const copyBtn = $("#copyBtn");
    const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

    function check(k) {
      const v = fields[k].value.trim();
      let code = "";
      if (!v) code = "required";
      else if (k === "mail" && !EMAIL_RE.test(v)) code = "email";
      fields[k].dataset.err = code;
      return code;
    }

    function paint() {
      const t = T().contact;
      Object.keys(fields).forEach((k) => {
        const code = fields[k].dataset.err;
        errs[k].hidden = !code;
        errs[k].textContent = code ? t.err[code] : "";
        if (code) fields[k].setAttribute("aria-invalid", "true"); else fields[k].removeAttribute("aria-invalid");
      });
      if (state.status) {
        statusEl.textContent = fmt(t.st[state.status], { email: SITE.email });
        statusEl.className = "status " + (state.status === "invalid" || state.status === "tooLong" || state.status === "copyFail" ? "warn" : "ok");
      } else {
        statusEl.textContent = "";
        statusEl.className = "status";
      }
    }
    form.paint = paint; // appelé lors d'un changement de langue

    function setStatus(key) { state.status = key; paint(); }

    Object.keys(fields).forEach((k) => {
      fields[k].addEventListener("input", () => { if (fields[k].dataset.err) { check(k); paint(); } });
    });

    function buildMessage() {
      const clean = (s) => s.replace(/[\r\n\t]+/g, " ").trim(); // jamais de saut de ligne dans l'objet (injection d'en-têtes)
      const name = clean(fields.name.value);
      const mail = clean(fields.mail.value);
      const msg = fields.msg.value.replace(/\r\n?/g, "\n").trim();
      const body = (msg + "\n\n— " + name + " (" + mail + ")").replace(/\n/g, "\r\n");
      const url = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Portfolio — " + name) + "&body=" + encodeURIComponent(body);
      const plain = fmt(T().contact.copyHeader, { name, mail }) + "\n\n" + msg;
      return { url, plain };
    }

    function launch(url) {
      const a = document.createElement("a");
      a.href = url;
      a.style.display = "none";
      document.body.append(a);
      a.click();
      a.remove();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const invalid = Object.keys(fields).filter((k) => check(k));
      if (invalid.length) {
        setStatus("invalid");
        fields[invalid[0]].focus();
        return;
      }
      const { url, plain } = buildMessage();
      state.message = plain;
      copyBtn.hidden = false;
      const send = form.querySelector("[type=submit]");
      send.disabled = true; setStatus("sending");
      fetch("https://formspree.io/f/mljnoywb", { method: "POST", headers: { Accept: "application/json" },
        body: new FormData(form) })
        .then((r) => { if (!r.ok) throw 0; form.reset(); copyBtn.hidden = true; setStatus("sent"); })
        .catch(() => setStatus("failed"))
        .finally(() => { send.disabled = false; }); // « ouvert », jamais « envoyé » : seul l'utilisateur peut envoyer l'e-mail
    });

    copyBtn.addEventListener("click", () => {
      const done = () => setStatus("copied");
      const fail = () => setStatus("copyFail");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.message).then(done, fail);
        return;
      }
      try {
        const ta = el("textarea");
        ta.value = state.message;
        ta.style.cssText = "position:fixed;opacity:0;inset-block-start:0";
        document.body.append(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        ok ? done() : fail();
      } catch (err) { fail(); }
    });
  }

  /* ───────── Rendu global et changement de langue ───────── */
  function render() {
    applyStatic();
    renderLists();
    renderFilters();
    renderProjects();
    if (state.openId) fillDialog(); // le dialogue ouvert est reconstruit dans la nouvelle langue
    const form = $("#form");
    if (form.paint) form.paint();
  }

  function setLang(lang) {
    if (!isLang(lang)) lang = DEFAULT_LANG;
    state.lang = lang;
    store.set(lang);
    render();
  }

  function init() {
    if (!Object.keys(I18N).length) return;
    const saved = store.get();
    state.lang = isLang(saved) ? saved : DEFAULT_LANG; // valeur absente, vide ou inconnue → français

    $$(".langs button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    setupDialog();
    setupNav();
    setupForm();
    render();
    setupCv();
    setupPortrait();
    $("#yr").textContent = new Date().getFullYear();
  }

  init();

  /* ───────── Progression et révélations (désactivées si mouvement réduit) ───────── */
  function setupMotion() {
    const bar = $("#progress");
    let tick = false;
    const upd = () => { tick = false; const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; bar.style.setProperty("--p", max > 0 ? (h.scrollTop / max).toFixed(4) : 0); };
    window.addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = $$("section > .wrap > h2, .skill, .timeline, .edu, .two > *, .langlist, .filters");
    if (reduce || !("IntersectionObserver" in window)) return;
    items.forEach((n) => n.classList.add("rv"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    items.forEach((n) => io.observe(n));
  }
  function setupTheme() {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) root.dataset.sec = e.target.id; }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section").forEach((s) => io.observe(s));
  }
  setupMotion();
  setupTheme();
  /* ───────── Éclairage au pointeur : cartes et grille du hero (souris uniquement) ───────── */
  function setupPointer() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, ev = null;
    const run = () => {
      raf = 0;
      const c = ev.target.closest && ev.target.closest(".card");
      if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", (ev.clientX - r.left) + "px"); c.style.setProperty("--my", (ev.clientY - r.top) + "px"); }
      const hero = $(".hero");
      if (hero && ev.clientY < hero.getBoundingClientRect().bottom) { const r = hero.getBoundingClientRect(); hero.style.setProperty("--hx", ((ev.clientX - r.left) / r.width * 100).toFixed(1) + "%"); hero.style.setProperty("--hy", ((ev.clientY - r.top) / r.height * 100).toFixed(1) + "%"); }
    };
    document.addEventListener("pointermove", (e) => { ev = e; if (!raf) raf = requestAnimationFrame(run); }, { passive: true });
  }
  setupPointer();

})();
