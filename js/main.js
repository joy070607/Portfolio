(() => {
  "use strict";

  /* ---------------- helpers ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^\s*javascript:/i.test(u || "") ? "#" : esc(u));

  const ICONS = {
    github: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3z"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l1.5-5h15L21 9M3 9h18v11H3zM9 13h6"/></svg>',
    docs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>',
    blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4z"/></svg>',
    resume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/></svg>',
  };
  const LINK_LABELS = {
    github: "GitHub", play: "플레이하기", video: "플레이 영상", store: "스토어",
    docs: "기술 문서", email: "Email", blog: "Blog", linkedin: "LinkedIn", resume: "이력서",
    notion: "작업 노션", qa: "QA 노션", demo: "데모 보기",
  };

  /* ---------------- media parsing ---------------- */
  function youtubeId(u) {
    const m = String(u).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  function normalizeMedia(item) {
    const obj = typeof item === "string" ? { src: item } : { ...item };
    if (!obj.type) {
      if (youtubeId(obj.src)) obj.type = "youtube";
      else if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(obj.src)) obj.type = "video";
      else obj.type = "image";
    }
    if (obj.type === "youtube") obj.ytid = youtubeId(obj.src) || obj.src;
    return obj;
  }
  function mediaThumb(m) {
    if (m.type === "youtube") return `https://img.youtube.com/vi/${m.ytid}/hqdefault.jpg`;
    if (m.type === "image") return m.src;
    return m.poster || "";
  }

  // data.js 에 없을 수도 있는 목록들
  const ACTS = typeof ACTIVITIES !== "undefined" ? ACTIVITIES : [];
  const CLUB_LIST = typeof CLUBS !== "undefined" ? CLUBS : [];
  const CERT_LIST = typeof CERTIFICATES !== "undefined" ? CERTIFICATES : [];

  /* ---------------- project prep ---------------- */
  const projects = (window.PROJECTS || PROJECTS).map((p, i) => {
    const media = (p.media || []).map(normalizeMedia);
    const thumb = p.thumbnail || media.map(mediaThumb).find(Boolean) || "";
    const cat = p.category === "dev" ? "dev" : "game";
    const search = [p.title, p.subtitle, p.summary, p.description, p.role, p.genre, p.engine, p.kind, p.type, p.era, p.award, p.event, ...(p.tags || []), ...(p.platform || [])]
      .join(" ").toLowerCase();
    // 카드 상단 라벨: 게임은 엔진, 게임 외는 종류(kind)
    const label = cat === "dev" ? p.kind || "Project" : p.engine || "";
    // type 은 문자열 또는 배열 (예: ["Club", "Team"])
    const types = [].concat(p.type || []);
    return { ...p, _i: i, media, _thumb: thumb, _search: search, _cat: cat, _label: label, _types: types };
  });

  function hueFrom(str) {
    let h = 0;
    for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) % 360;
    return h;
  }
  function placeholder(p) {
    const initials = String(p.title).split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    if (p._cat === "dev") {
      // 게임 외: 코드 에디터 느낌의 차분한 블루 계열
      return `<div class="placeholder dev-ph"><span class="dev-ph-code">&lt;/&gt;</span><span>${esc(initials)}</span></div>`;
    }
    const h = hueFrom(p.title);
    return `<div class="placeholder" style="background:linear-gradient(135deg,hsl(${h} 70% 35%),hsl(${(h + 60) % 360} 70% 22%))">${esc(initials)}</div>`;
  }
  function periodStart(p) {
    const m = String(p.period || "").match(/(\d{4})[.\-/]?(\d{1,2})?/);
    return m ? +m[1] * 100 + (+m[2] || 0) : 0;
  }

  /* ---------------- profile ---------------- */
  function renderProfile() {
    const P = PROFILE;
    document.title = `${P.name} — ${P.role} Portfolio`;
    $("#brand-name").textContent = P.name;
    $("#hero-role").textContent = `// ${P.role}`;
    $("#hero-name").textContent = P.name;
    $("#hero-tagline").textContent = P.tagline;
    $("#about-text").textContent = P.about;
    $("#about-location").textContent = P.location ? `📍 ${P.location}` : "";
    $("#footer-text").textContent = `© ${new Date().getFullYear()} ${P.name}. Built with HTML/CSS/JS.`;

    const av = $("#avatar");
    av.innerHTML = P.avatar
      ? `<img src="${safeUrl(P.avatar)}" alt="${esc(P.name)}">`
      : esc(P.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase());

    const order = ["github", "email", "blog", "linkedin", "resume"];
    $("#hero-links").innerHTML = order
      .filter((k) => P.links?.[k])
      .map((k, i) => {
        const href = k === "email" ? `mailto:${P.links[k]}` : P.links[k];
        return `<a class="btn ${i === 0 ? "primary" : ""}" href="${safeUrl(href)}" target="_blank" rel="noopener">${ICONS[k]}${LINK_LABELS[k]}</a>`;
      }).join("");

    const games = projects.filter((p) => p._cat === "game").length;
    const devs = projects.length - games;
    const awards = ACTS.filter((a) => a.kind === "award").length;
    const stats = [
      [games, "Game Projects", "#games", ""],
      [devs, "Non-Game Projects", "#dev", "dev"],
      [awards, awards > 1 ? "Awards" : "Award", "#activities", "award"],
    ];
    $("#hero-stats").innerHTML = stats
      .filter(([n, , href]) => n > 0 || !href) // 비어 있는 섹션 통계는 숨김
      .map(([n, l, href, cls]) => href
        ? `<a class="stat ${cls}" href="${href}"><b>${n}</b><span>${l}</span></a>`
        : `<div class="stat"><b>${n}</b><span>${l}</span></div>`)
      .join("");

    $("#skills-list").innerHTML = (P.skills || [])
      .map((g) => `<div class="skill-box"><h4>${esc(g.group)}</h4><div class="chips">${g.items.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`)
      .join("");
  }

  /* ---------------- project sections (게임 / 게임 외) ---------------- */
  // 섹션마다 필터 그룹이 다릅니다: 게임은 엔진, 게임 외는 종류(kind)
  const SECTION_FILTERS = {
    // 엔진 필터는 버전을 떼고 묶음 (Unity 6, Unity 2022.3 → Unity)
    game: [["era", "시기", (p) => [p.era]], ["type", "TYPE", (p) => p._types], ["engine", "ENGINE", (p) => [p.engine && p.engine.replace(/\s+[\d.]+.*$/, "")]], ["tag", "TECH", (p) => p.tags || []]],
    dev: [["era", "시기", (p) => [p.era]], ["kind", "KIND", (p) => [p.kind]], ["type", "TYPE", (p) => p._types], ["tag", "TECH", (p) => p.tags || []]],
  };

  function cardLinks(p) {
    return ["github", "play", "demo", "video", "store"]
      .filter((k) => p.links?.[k])
      .map((k) => `<a href="${safeUrl(p.links[k])}" target="_blank" rel="noopener" title="${LINK_LABELS[k]}" aria-label="${LINK_LABELS[k]}">${ICONS[k] || ICONS.link}</a>`)
      .join("");
  }

  function cardHtml(p) {
    const vCount = p.media.filter((m) => m.type !== "image").length;
    const iCount = p.media.filter((m) => m.type === "image").length;
    const catBadge = p._cat === "dev" ? `<span class="cat-tag dev">🛠 ${esc(p._label)}</span>` : `<span class="cat-tag">🎮 GAME</span>`;
    return `
      <div class="card ${p._cat}" tabindex="0" role="button" data-id="${esc(p.id)}" aria-label="${esc(p.title)} 상세 보기">
        <div class="thumb ${p.thumbFit === "contain" ? "fit-contain" : ""}">
          <div class="badges">
            ${p.award ? `<span class="badge award">🏆 ${esc(p.award)}</span>` : ""}
            ${p.featured && !p.award ? '<span class="badge">★ FEATURED</span>' : ""}
            ${p.status ? `<span class="badge status">${esc(p.status)}</span>` : ""}
          </div>
          ${p._thumb ? `<img src="${safeUrl(p._thumb)}" alt="" loading="lazy">` : placeholder(p)}
          ${p.previewVideo ? `<video muted loop playsinline preload="none" src="${safeUrl(p.previewVideo)}"></video>` : ""}
          <div class="media-icons">
            ${vCount ? `<span>▶ ${vCount}</span>` : ""}
            ${iCount ? `<span>▣ ${iCount}</span>` : ""}
          </div>
        </div>
        <div class="card-body">
          <div class="card-top">${catBadge}<span>${p.era ? `<span class="era ${p.era === "고등학교" ? "hs" : ""}">${esc(p.era)}</span> ` : ""}${esc(p.period || "")}</span></div>
          ${p.event ? `<p class="event">${esc(p.event)}</p>` : ""}
          <h3>${esc(p.title)}</h3>
          ${p.subtitle ? `<p class="sub">${esc(p.subtitle)}</p>` : ""}
          <p class="summary">${esc(p.summary || "")}</p>
          <div class="card-foot">
            <div class="chips">${(p._cat === "game" && p.engine ? [p.engine] : []).concat((p.tags || []).slice(0, 4)).map((t, i) => `<span class="chip ${i === 0 && p._cat === "game" && p.engine ? "engine" : ""}">${esc(t)}</span>`).join("")}</div>
            <div class="card-links">${cardLinks(p)}</div>
          </div>
        </div>
      </div>`;
  }

  function setupSection(sec) {
    const cat = sec.dataset.category;
    const items = projects.filter((p) => p._cat === cat);
    const groups = SECTION_FILTERS[cat];
    const state = { q: "", sort: "featured" };
    groups.forEach(([key]) => (state[key] = "All"));
    const el = (role) => sec.querySelector(`[data-role="${role}"]`);

    // 프로젝트가 없는 섹션은 숨김 (네비게이션 링크도 함께)
    sec.hidden = items.length === 0;
    const navLink = document.querySelector(`[data-nav="${cat}"]`);
    if (navLink) navLink.hidden = items.length === 0;
    if (!items.length) return;

    const uniq = (arr) => ["All", ...[...new Set(arr.filter(Boolean))].sort()];
    function renderFilters() {
      el("filters").innerHTML = groups
        .map(([key, label, get]) => {
          let vals = items.flatMap(get);
          // TECH 칩은 2개 이상 프로젝트에 쓰인 기술만 (한 번만 나온 태그는 검색으로 찾기)
          if (key === "tag" && items.length > 4) vals = vals.filter((v) => vals.indexOf(v) !== vals.lastIndexOf(v));
          return [key, label, uniq(vals)];
        })
        .filter(([, , vals]) => vals.length > 2)
        .map(([key, label, vals]) =>
          `<span class="filter-label">${label}</span>` +
          vals.map((v) => `<button class="chip ${state[key] === v ? "active" : ""}" data-key="${key}" data-val="${esc(v)}">${esc(v)}</button>`).join("")
        ).join("");
    }
    function renderGrid() {
      const list = items.filter((p) =>
        groups.every(([key, , get]) => state[key] === "All" || get(p).includes(state[key])) &&
        (!state.q || p._search.includes(state.q))
      );
      const byRecent = (a, b) => periodStart(b) - periodStart(a);
      if (state.sort === "recent") list.sort(byRecent);
      else if (state.sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
      else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || byRecent(a, b));
      el("empty").hidden = list.length > 0;
      el("grid").innerHTML = list.map(cardHtml).join("");
    }

    el("filters").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-key]");
      if (!b) return;
      state[b.dataset.key] = b.dataset.val;
      renderFilters();
      renderGrid();
    });
    el("search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
    el("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });

    const grid = el("grid");
    grid.addEventListener("click", (e) => {
      if (e.target.closest(".card-links a")) return; // 외부 링크는 그대로
      const card = e.target.closest(".card");
      if (card) location.hash = `project/${card.dataset.id}`;
    });
    grid.addEventListener("keydown", (e) => {
      const card = e.target.closest(".card");
      if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = `project/${card.dataset.id}`; }
    });
    // 호버 시 미리보기 영상 재생
    grid.addEventListener("mouseover", (e) => {
      const v = e.target.closest(".card")?.querySelector("video");
      if (v && v.paused) v.play().then(() => v.classList.add("ready")).catch(() => {});
    });
    grid.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".card");
      if (!card || card.contains(e.relatedTarget)) return;
      const v = card.querySelector("video");
      if (v) { v.pause(); v.currentTime = 0; v.classList.remove("ready"); }
    });

    renderFilters();
    renderGrid();
  }

  /* ---------------- 수상 · 대회 · 동아리 ---------------- */
  const ACT_KIND = {
    award: ["🏆", "수상"],
    contest: ["🏁", "대회 출품"],
    festival: ["🎪", "페스티벌"],
    hackathon: ["⚡", "해커톤"],
    other: ["•", "활동"],
  };
  function projectLink(id) {
    const p = projects.find((x) => x.id === id);
    return p ? `<a class="act-link" href="#project/${esc(id)}">→ ${esc(p.title)}</a>` : "";
  }
  function renderActivities() {
    const sec = $("#activities");
    sec.hidden = !ACTS.length && !CLUB_LIST.length;
    if (sec.hidden) return;
    $("#timeline").innerHTML = ACTS.map((a) => {
      const [icon, label] = ACT_KIND[a.kind] || ACT_KIND.other;
      return `<li class="tl-item ${esc(a.kind)}">
        <span class="tl-date mono">${esc(a.date)}</span>
        <span class="tl-dot">${icon}</span>
        <div class="tl-body">
          <div class="tl-head"><span class="tl-kind">${label}</span><b>${esc(a.title)}</b></div>
          ${a.org ? `<div class="muted small">${esc(a.org)}</div>` : ""}
          ${a.desc ? `<p>${esc(a.desc)}</p>` : ""}
          ${a.project ? projectLink(a.project) : ""}
        </div>
      </li>`;
    }).join("");
    $("#clubs").innerHTML = CLUB_LIST.map((c) => `
      <div class="club">
        <div class="club-head"><b>${esc(c.name)}</b><span class="era ${c.era === "고등학교" ? "hs" : ""}">${esc(c.era || "")}</span></div>
        <div class="muted small mono">${esc(c.period || "")}${c.field ? " · " + esc(c.field) : ""}</div>
        <ul>${(c.items || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        ${(c.projects || []).map(projectLink).join(" ")}
      </div>`).join("");
  }

  /* ---------------- 자격증 · 수료증 ---------------- */
  function renderCerts() {
    const sec = $("#certs");
    sec.hidden = !CERT_LIST.length;
    if (sec.hidden) return;
    $("#cert-list").innerHTML = CERT_LIST.map((c) => `
      <div class="cert">
        <span class="cert-kind">${c.kind === "license" ? "자격증" : "수료증"}</span>
        <b>${esc(c.title)}</b>
        ${c.detail ? `<span class="muted">${esc(c.detail)}</span>` : ""}
        <span class="muted small mono">${esc(c.issuer)} · ${esc(c.date)}</span>
        ${c.link ? `<a class="act-link" href="${safeUrl(c.link)}" target="_blank" rel="noopener">확인 링크 ↗</a>` : ""}
        ${c.project ? projectLink(c.project) : ""}
      </div>`).join("");
  }

  function renderSections() {
    renderActivities();
    renderCerts();
    document.querySelectorAll(".project-section").forEach(setupSection);
    // 보이는 섹션 기준으로 01. 02. … 번호 매기기
    let n = 0;
    document.querySelectorAll("main > .section").forEach((s) => {
      const num = s.querySelector(".num");
      if (num && !s.hidden) num.textContent = String(++n).padStart(2, "0") + ".";
    });
  }

  /* ---------------- modal ---------------- */
  const modal = $("#modal");
  let current = null, mIndex = 0, lastFocus = null;

  function stageHtml(p, m) {
    if (!m) return p._thumb ? `<img src="${safeUrl(p._thumb)}" alt="">` : placeholder(p);
    let inner;
    if (m.type === "youtube") {
      inner = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(m.ytid)}?rel=0" title="${esc(m.caption || p.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else if (m.type === "video") {
      inner = `<video src="${safeUrl(m.src)}" controls playsinline ${m.poster ? `poster="${safeUrl(m.poster)}"` : ""}></video>`;
    } else {
      inner = `<img src="${safeUrl(m.src)}" alt="${esc(m.caption || p.title)}">`;
    }
    const cap = m.caption && m.type === "image" ? `<div class="stage-caption">${esc(m.caption)}</div>` : "";
    const nav = p.media.length > 1
      ? `<button class="stage-nav prev" data-step="-1" aria-label="이전">‹</button><button class="stage-nav next" data-step="1" aria-label="다음">›</button>`
      : "";
    return inner + cap + nav;
  }

  function showMedia(i) {
    const p = current;
    const n = p.media.length;
    mIndex = n ? (i + n) % n : 0;
    $("#m-stage").innerHTML = stageHtml(p, p.media[mIndex]);
    [...$("#m-strip").children].forEach((b, j) => b.classList.toggle("active", j === mIndex));
    $("#m-strip").children[mIndex]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function openProject(id) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    current = p;
    lastFocus = document.activeElement;

    $(".modal-panel").classList.toggle("dev", p._cat === "dev");
    $("#m-sub").textContent = [p._cat === "dev" ? "🛠 NON-GAME" : "🎮 GAME", p.subtitle, p.genre].filter(Boolean).join(" · ");
    $("#m-title").textContent = p.title;
    $("#m-desc").textContent = p.description || p.summary || "";
    const contrib = p.contributions || [];
    $("#m-contrib-h").hidden = !contrib.length;
    $("#m-contrib").innerHTML = contrib.map((c) => `<li>${esc(c)}</li>`).join("");

    const meta = [
      ["수상", p.award && `🏆 ${p.award}`],
      ["대회·행사", p.event],
      ["상태", p.status],
      ["시기", p.era],
      ["기간", p.period],
      ["역할", p.role],
      ["형태", p._types.length && (p.teamSize > 1 ? `${p._types.join(" · ")} · ${p.teamSize}명` : p._types.join(" · "))],
      [p._cat === "dev" ? "종류" : "엔진", p._cat === "dev" ? p.kind : p.engine],
      ...(p._cat === "dev" && p.engine ? [["사용 기술", p.engine]] : []),
      ["플랫폼", (p.platform || []).join(", ")],
      ["장르", p.genre],
    ].filter(([, v]) => v);
    $("#m-meta").innerHTML = meta.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
    $("#m-tags").innerHTML = (p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("");
    $("#m-links").innerHTML = Object.entries(p.links || {})
      .filter(([, v]) => v)
      .map(([k, v]) => `<a class="btn ${k === "github" ? "primary" : ""}" href="${safeUrl(v)}" target="_blank" rel="noopener">${ICONS[k] || ICONS.link}${esc(LINK_LABELS[k] || k)}</a>`)
      .join("");

    $("#m-strip").innerHTML = p.media.length > 1
      ? p.media.map((m, j) => {
          const t = mediaThumb(m);
          const kind = m.type === "image" ? "" : `<span class="kind">▶</span>`;
          return `<button data-i="${j}" aria-label="미디어 ${j + 1}">${t ? `<img src="${safeUrl(t)}" alt="" loading="lazy">` : ""}${kind}</button>`;
        }).join("")
      : "";

    showMedia(0);
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    $(".modal-panel").scrollTop = 0;
    $(".modal-close").focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    $("#m-stage").innerHTML = ""; // 영상 정지
    document.body.classList.remove("no-scroll");
    current = null;
    lastFocus?.focus?.();
  }

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) { history.pushState("", "", location.pathname + location.search); closeModal(); return; }
    const step = e.target.closest("[data-step]");
    if (step) return showMedia(mIndex + +step.dataset.step);
    const thumb = e.target.closest("#m-strip button");
    if (thumb) showMedia(+thumb.dataset.i);
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") { history.pushState("", "", location.pathname + location.search); closeModal(); }
    if (e.target.tagName === "IFRAME" || e.target.tagName === "VIDEO") return;
    if (e.key === "ArrowRight") showMedia(mIndex + 1);
    if (e.key === "ArrowLeft") showMedia(mIndex - 1);
  });

  /* ---------------- routing (#project/id 공유 링크) ---------------- */
  function route() {
    const m = location.hash.match(/^#project\/(.+)$/);
    if (m) openProject(decodeURIComponent(m[1]));
    else closeModal();
  }
  window.addEventListener("hashchange", route);

  /* ---------------- theme ---------------- */
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch {}
  $("#theme-toggle").addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  });

  /* ---------------- init ---------------- */
  renderProfile();
  renderSections();
  route();
})();
