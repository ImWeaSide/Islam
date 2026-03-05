// app.js
(() => {
  "use strict";

  // -------------------------
  // Data (simple + useful)
  // -------------------------
  const IMAN = [
    { title: "Croire en Allah", text: "L’unicité (Tawhid) : Allah seul mérite l’adoration, parfait dans Ses Noms et Attributs." },
    { title: "Croire aux Anges", text: "Des créatures honorées, obéissantes, responsables de missions (révélation, écriture des actes, etc.)." },
    { title: "Croire aux Livres", text: "Révélations divines : Torah, Évangile, Psaumes, et le Coran comme révélation finale préservée." },
    { title: "Croire aux Messagers", text: "Envoyés pour guider, rappeler l’adoration d’Allah et la droiture." },
    { title: "Croire au Jour Dernier", text: "Résurrection, jugement, récompense, châtiment — responsabilité morale ultime." },
    { title: "Croire au Destin (Qadar)", text: "Allah sait et décrète avec sagesse ; l’humain agit et est responsable dans le cadre du décret." }
  ];

  const ISLAM = [
    { title: "Shahada", text: "Attestation : La ilaha illa Allah, Muhammad rasul Allah." },
    { title: "Salat", text: "Les 5 prières quotidiennes — lien vivant, discipline, rappel constant." },
    { title: "Zakat", text: "Purification des biens ; solidarité sociale et justice." },
    { title: "Sawm", text: "Jeûne de Ramadan — piété, patience, maîtrise et compassion." },
    { title: "Hajj", text: "Pèlerinage à La Mecque (si capable) — unité, humilité, renouvellement." }
  ];

  const PROPHETS = [
    {
      key: "adam",
      name: "Adam (عليه السلام)",
      tag: "Début",
      group: "others",
      desc: "Premier humain, première épreuve, repentance et guidance.",
      story: [
        "Adam est le premier humain. L’épisode de l’épreuve rappelle la réalité de la responsabilité et du retour vers Allah.",
        "Point utile : la faute n’est pas une “hérédité” inévitable — la repentance et la guidance existent.",
        "Leçon : humilité, tawbah (retour), et vigilance face aux suggestions trompeuses."
      ]
    },
    {
      key: "nuh",
      name: "Nuh / Noé (عليه السلام)",
      tag: "Ulûl-ʿAzm",
      group: "ululazm",
      desc: "Persévérance face au rejet, appel patient, délivrance des croyants.",
      story: [
        "Nuh appelle longtemps à l’unicité malgré la moquerie.",
        "L’arche symbolise la délivrance après la patience et la constance.",
        "Leçon : persévérer sans se corrompre ; la vérité n’est pas mesurée au nombre."
      ]
    },
    {
      key: "ibrahim",
      name: "Ibrahim / Abraham (عليه السلام)",
      tag: "Ulûl-ʿAzm",
      group: "ululazm",
      desc: "Foi lucide, rupture avec l’idolâtrie, confiance totale.",
      story: [
        "Ibrahim rompt avec l’idolâtrie et affronte la pression sociale.",
        "Il incarne la confiance (tawakkul) et la clarté du tawhid.",
        "Leçon : préférer la vérité à l’habitude ; s’appuyer sur Allah sans naïveté."
      ]
    },
    {
      key: "musa",
      name: "Moussa / Moïse (عليه السلام)",
      tag: "Ulûl-ʿAzm",
      group: "ululazm",
      desc: "Libération, épreuves, confrontation à l’injustice.",
      story: [
        "Moussa affronte l’oppression et appelle à l’adoration d’Allah.",
        "Les épreuves forment une communauté : patience, discipline, et engagement.",
        "Leçon : lutter contre l’injustice, mais rester attaché à la guidance."
      ]
    },
    {
      key: "isa",
      name: "‘Issa / Jésus (عليه السلام)",
      tag: "Ulûl-ʿAzm",
      group: "ululazm",
      desc: "Signe, miséricorde, rappel de la piété et de la sincérité.",
      story: [
        "‘Issa est un messager honoré, porteur de signes, appelant au monothéisme.",
        "Son message insiste sur la piété, la miséricorde et la réforme intérieure.",
        "Leçon : spiritualité vraie = sincérité + justice + adoration d’Allah."
      ]
    },
    {
      key: "muhammad",
      name: "Muhammad ﷺ",
      tag: "Ulûl-ʿAzm",
      group: "ululazm",
      desc: "Message final, modèle de caractère, miséricorde et justice.",
      story: [
        "Le Prophète ﷺ transmet le message final et incarne un modèle de caractère.",
        "Il établit une communauté basée sur l’adoration d’Allah, la justice et la compassion.",
        "Leçon : excellence du comportement (akhlaq) + clarté de croyance + actes cohérents."
      ]
    },
    {
      key: "yusuf",
      name: "Yusuf / Joseph (عليه السلام)",
      tag: "Épreuve",
      group: "others",
      desc: "Patience, chasteté, pardon, et élévation après l’épreuve.",
      story: [
        "Yusuf traverse la jalousie, la solitude, et la tentation, sans lâcher la droiture.",
        "Le pardon et la noblesse d’âme le distinguent lorsqu’il a le pouvoir.",
        "Leçon : la patience élégante (sabr) + la chasteté mènent à l’élévation."
      ]
    },
    {
      key: "yunus",
      name: "Yunus / Jonas (عليه السلام)",
      tag: "Tawbah",
      group: "others",
      desc: "Retour vers Allah, du regret à la délivrance.",
      story: [
        "Yunus apprend l’importance de la patience et du bon timing dans la mission.",
        "Son invocation dans l’épreuve rappelle la puissance du dhikr et du retour sincère.",
        "Leçon : reconnaître son tort vite, revenir vers Allah, et recommencer mieux."
      ]
    }
  ];

  // -------------------------
  // Elements
  // -------------------------
  const $ = (q, root=document) => root.querySelector(q);
  const $$ = (q, root=document) => Array.from(root.querySelectorAll(q));

  const root = document.documentElement;

  const imanGrid = $("#imanGrid");
  const islamGrid = $("#islamGrid");
  const prophetGrid = $("#prophetGrid");
  const prophetSearch = $("#prophetSearch");
  const prophetFilter = $("#prophetFilter");

  const surahList = $("#surahList");
  const surahSearch = $("#surahSearch");
  const refreshSurahs = $("#refreshSurahs");
  const surahSkeleton = $("#surahSkeleton");

  const nowSurahName = $("#nowSurahName");
  const nowMeta = $("#nowMeta");
  const openReaderBtn = $("#openReaderBtn");
  const openPlayerBtn = $("#openPlayerBtn");

  const audio = $("#audio");
  const playBtn = $("#playBtn");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const muteBtn = $("#muteBtn");
  const vol = $("#vol");
  const seek = $("#seek");
  const curTime = $("#curTime");
  const durTime = $("#durTime");

  const miniPlayer = $("#miniPlayer");
  const miniTitle = $("#miniTitle");
  const miniSub = $("#miniSub");
  const miniPlay = $("#miniPlay");
  const miniPrev = $("#miniPrev");
  const miniNext = $("#miniNext");
  const miniExpand = $("#miniExpand");

  const playerModal = $("#playerModal");
  const playerTitle = $("#playerTitle");
  const playBtn2 = $("#playBtn2");
  const prevBtn2 = $("#prevBtn2");
  const nextBtn2 = $("#nextBtn2");
  const muteBtn2 = $("#muteBtn2");
  const vol2 = $("#vol2");
  const seek2 = $("#seek2");
  const curTime2 = $("#curTime2");
  const durTime2 = $("#durTime2");
  const openReaderBtn2 = $("#openReaderBtn2");

  const readerModal = $("#readerModal");
  const readerTitle = $("#readerTitle");
  const readerBody = $("#readerBody");
  const readerFontMinus = $("#readerFontMinus");
  const readerFontPlus = $("#readerFontPlus");
  const toggleFr = $("#toggleFr");
  const toggleAr = $("#toggleAr");

  const prophetModal = $("#prophetModal");
  const prophetTitle = $("#prophetTitle");
  const prophetTag = $("#prophetTag");
  const prophetStory = $("#prophetStory");

  const themeBtn = $("#themeBtn");
  const openQuranBtn = $("#openQuranBtn");
  const ctaQuran = $("#ctaQuran");

  const openPlayerBtnEl = $("#openPlayerBtn");

  // -------------------------
  // State
  // -------------------------
  let surahs = [];
  let currentIndex = -1;
  let isSeeking = false;
  let readerFontScale = 1.0;

  const AUDIO_BASE = "https://server12.mp3quran.net/maher/";
  const pad3 = (n) => String(n).padStart(3, "0");
  const fmtTime = (s) => {
    if (!Number.isFinite(s) || s < 0) return "0:00";
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${String(r).padStart(2, "0")}`;
    };

  // -------------------------
  // Renderers
  // -------------------------
  function renderTiles(list, mount){
    mount.innerHTML = list.map(x => `
      <div class="tile glass">
        <h3>${escapeHtml(x.title)}</h3>
        <p>${escapeHtml(x.text)}</p>
      </div>
    `).join("");
  }

  function renderProphets(){
    const q = (prophetSearch.value || "").trim().toLowerCase();
    const f = prophetFilter.value;

    const filtered = PROPHETS.filter(p => {
      const okGroup = (f === "all") || (p.group === f);
      const okQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return okGroup && okQ;
    });

    prophetGrid.innerHTML = filtered.map(p => `
      <div class="pCard glass" data-prophet="${p.key}">
        <div class="pTop">
          <div class="pName">${escapeHtml(p.name)}</div>
          <div class="pTag">${escapeHtml(p.tag)}</div>
        </div>
        <div class="pDesc">${escapeHtml(p.desc)}</div>
      </div>
    `).join("");

    $$(".pCard", prophetGrid).forEach(card => {
      card.addEventListener("click", () => openProphet(card.dataset.prophet));
    });
  }

  function renderSurahList(items){
    surahSkeleton?.remove();

    surahList.innerHTML = items.map(s => {
      const isActive = (currentIndex >= 0 && surahs[currentIndex]?.number === s.number);
      const name = s.englishName || `Sourate ${s.number}`;
      const sub = `${s.number}. ${s.name || ""}`.trim();
      return `
        <div class="surahItem ${isActive ? "active" : ""}" data-number="${s.number}">
          <div class="surahLeft">
            <div class="badge">${s.number}</div>
            <div class="surahNames">
              <div class="sName">${escapeHtml(name)}</div>
              <div class="sSub">${escapeHtml(sub)}</div>
            </div>
          </div>
          <div class="surahRight">
            <span>${s.numberOfAyahs} āyāt</span>
            <span>›</span>
          </div>
        </div>
      `;
    }).join("");

    $$(".surahItem", surahList).forEach(el => {
      el.addEventListener("click", () => {
        const num = Number(el.dataset.number);
        const idx = surahs.findIndex(x => x.number === num);
        if (idx >= 0) selectSurah(idx, { autoplay: true });
      });
    });
  }

  // -------------------------
  // Quran fetching
  // -------------------------
  async function fetchSurahs(){
    try{
      surahList.innerHTML = "";
      surahList.appendChild(surahSkeleton);
    } catch {}

    const res = await fetch("https://api.alquran.cloud/v1/surah");
    if (!res.ok) throw new Error("Impossible de charger la liste des sourates.");
    const data = await res.json();
    surahs = data?.data || [];
    applySurahSearch();
  }

  function applySurahSearch(){
    const q = (surahSearch.value || "").trim().toLowerCase();
    const items = !q ? surahs : surahs.filter(s => {
      const n = String(s.number);
      const en = (s.englishName || "").toLowerCase();
      const ar = (s.name || "").toLowerCase();
      return en.includes(q) || ar.includes(q) || n === q || n.includes(q);
    });
    renderSurahList(items);
  }

  function audioUrlForSurahNumber(n){
    return `${AUDIO_BASE}${pad3(n)}.mp3`;
  }

  function setNowPlayingUI(){
    if (currentIndex < 0){
      nowSurahName.textContent = "—";
      nowMeta.textContent = "Choisis une sourate.";
      openReaderBtn.disabled = true;
      openPlayerBtn.disabled = true;
      playBtn.disabled = true;
      miniPlayer.classList.add("hidden");
      return;
    }
    const s = surahs[currentIndex];
    nowSurahName.textContent = s.englishName || `Sourate ${s.number}`;
    nowMeta.textContent = `${s.number}. ${s.name} • ${s.numberOfAyahs} āyāt`;
    openReaderBtn.disabled = false;
    openPlayerBtn.disabled = false;
    playBtn.disabled = false;

    miniTitle.textContent = nowSurahName.textContent;
    miniSub.textContent = "Maher Al-Muaiqly";
    miniPlayer.classList.remove("hidden");

    playerTitle.textContent = nowSurahName.textContent;
  }

  async function selectSurah(idx, { autoplay } = { autoplay: false }){
    currentIndex = idx;
    const s = surahs[currentIndex];
    audio.src = audioUrlForSurahNumber(s.number);
    audio.load();
    setNowPlayingUI();

    // Media Session (simple)
    if ("mediaSession" in navigator){
      try{
        navigator.mediaSession.metadata = new MediaMetadata({
          title: s.englishName || `Sourate ${s.number}`,
          artist: "Maher Al-Muaiqly",
          album: "Al-Qur’an",
        });
        navigator.mediaSession.setActionHandler("previoustrack", () => prev());
        navigator.mediaSession.setActionHandler("nexttrack", () => next());
        navigator.mediaSession.setActionHandler("play", () => play());
        navigator.mediaSession.setActionHandler("pause", () => pause());
      } catch {}
    }

    if (autoplay) play();
  }

  // -------------------------
  // Player controls
  // -------------------------
  function syncPlayButtons(){
    const playing = !audio.paused;
    const label = playing ? "⏸" : "▶︎";
    playBtn.textContent = label;
    miniPlay.textContent = label;
    playBtn2.textContent = label;
  }
  async function play(){
    try{
      await audio.play();
      syncPlayButtons();
    } catch {
      // Autoplay blocked, user must click again
      syncPlayButtons();
    }
  }
  function pause(){
    audio.pause();
    syncPlayButtons();
  }
  function togglePlay(){
    if (audio.paused) play();
    else pause();
  }

  function prev(){
    if (surahs.length === 0) return;
    if (currentIndex <= 0) return selectSurah(0, { autoplay: true });
    selectSurah(currentIndex - 1, { autoplay: true });
  }
  function next(){
    if (surahs.length === 0) return;
    if (currentIndex < 0) return;
    if (currentIndex >= surahs.length - 1) return selectSurah(surahs.length - 1, { autoplay: true });
    selectSurah(currentIndex + 1, { autoplay: true });
  }

  function setMute(m){
    audio.muted = m;
    const ico = audio.muted ? "🔇" : "🔊";
    muteBtn.textContent = ico;
    muteBtn2.textContent = ico;
  }

  function setVolume(v){
    audio.volume = clamp(v, 0, 1);
    vol.value = String(audio.volume);
    vol2.value = String(audio.volume);
  }

  function syncProgress(){
    if (isSeeking) return;
    const d = audio.duration || 0;
    const t = audio.currentTime || 0;

    curTime.textContent = fmtTime(t);
    durTime.textContent = fmtTime(d);
    curTime2.textContent = fmtTime(t);
    durTime2.textContent = fmtTime(d);

    const pct = d > 0 ? (t / d) * 100 : 0;
    seek.value = String(pct);
    seek2.value = String(pct);
  }

  function seekToPct(pct){
    const d = audio.duration || 0;
    if (d <= 0) return;
    audio.currentTime = (clamp(pct, 0, 100) / 100) * d;
  }

  // -------------------------
  // Reader (Arabic + FR)
  // -------------------------
  async function openReader(){
    if (currentIndex < 0) return;
    const s = surahs[currentIndex];

    readerTitle.textContent = `${s.number}. ${s.englishName || "Sourate"}`;
    readerBody.innerHTML = `
      <div class="readerSkeleton">
        <div class="skLine"></div><div class="skLine"></div><div class="skLine"></div><div class="skLine"></div>
      </div>
    `;

    showModal(readerModal);

    // Fetch Arabic + FR in parallel (alquran.cloud)
    // Arabic: quran-uthmani (surah)
    // FR: fr.hamidullah (surah)
    const [arRes, frRes] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/surah/${s.number}/quran-uthmani`),
      fetch(`https://api.alquran.cloud/v1/surah/${s.number}/fr.hamidullah`)
    ]);

    if (!arRes.ok || !frRes.ok){
      readerBody.innerHTML = `<div class="muted">Impossible de charger le texte pour le moment.</div>`;
      return;
    }

    const arJson = await arRes.json();
    const frJson = await frRes.json();

    const arAyahs = arJson?.data?.ayahs || [];
    const frAyahs = frJson?.data?.ayahs || [];

    const rows = arAyahs.map((a, i) => {
      const fr = frAyahs[i]?.text || "";
      return {
        num: a.numberInSurah,
        ar: a.text,
        fr
      };
    });

    const showAr = toggleAr.checked;
    const showFr = toggleFr.checked;

    readerBody.style.fontSize = `${16 * readerFontScale}px`;
    readerBody.innerHTML = rows.map(r => `
      <div class="ayah">
        ${showAr ? `<p class="ar">${escapeHtml(r.ar)}</p>` : ``}
        ${showFr ? `<p class="fr">${escapeHtml(r.fr)}</p>` : ``}
        <div class="ayahMeta">
          <span>Āyah ${r.num}</span>
          <span class="muted">Sourate ${s.number}</span>
        </div>
      </div>
    `).join("");
  }

  function rerenderReaderToggles(){
    if (readerModal.classList.contains("hidden")) return;
    openReader().catch(() => {});
  }

  // -------------------------
  // Prophet modal
  // -------------------------
  function openProphet(key){
    const p = PROPHETS.find(x => x.key === key);
    if (!p) return;

    prophetTitle.textContent = p.name;
    prophetTag.textContent = p.tag;

    const html = `
      <p><b>Résumé :</b> ${escapeHtml(p.desc)}</p>
      <ul>
        ${p.story.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
      </ul>
      <p class="muted" style="margin-top:12px">
        Note : résumé pédagogique. Pour une étude détaillée, se référer aux sources savantes et tafsirs.
      </p>
    `;
    prophetStory.innerHTML = html;
    showModal(prophetModal);
  }

  // -------------------------
  // Modals
  // -------------------------
  function showModal(el){
    el.classList.remove("hidden");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function hideModal(el){
    el.classList.add("hidden");
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function closeAllModals(){
    [playerModal, readerModal, prophetModal].forEach(hideModal);
  }

  // -------------------------
  // Theme
  // -------------------------
  function loadTheme(){
    const saved = localStorage.getItem("noor_theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
    else root.dataset.theme = "dark";
  }
  function toggleTheme(){
    const t = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = t;
    localStorage.setItem("noor_theme", t);
    $("#themeBtn .icon").textContent = t === "light" ? "☀" : "☾";
  }

  // -------------------------
  // Navigation scroll
  // -------------------------
  function scrollToHash(sel){
    const el = document.querySelector(sel);
    if (!el) return;
    const topbarH = $(".topbar")?.getBoundingClientRect().height || 0;
    const y = el.getBoundingClientRect().top + window.scrollY - topbarH - 18;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  // -------------------------
  // Utils
  // -------------------------
  function clamp(v, a, b){ return Math.min(b, Math.max(a, v)); }
  function escapeHtml(str){
    return String(str)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  // -------------------------
  // Wiring
  // -------------------------
  function init(){
    loadTheme();
    $("#themeBtn .icon").textContent = (root.dataset.theme === "light") ? "☀" : "☾";

    renderTiles(IMAN, imanGrid);
    renderTiles(ISLAM, islamGrid);
    renderProphets();

    prophetSearch.addEventListener("input", renderProphets);
    prophetFilter.addEventListener("change", renderProphets);

    // navbar buttons
    $$("[data-scroll]").forEach(btn => {
      btn.addEventListener("click", () => scrollToHash(btn.getAttribute("data-scroll")));
    });

    openQuranBtn.addEventListener("click", () => scrollToHash("#quran"));
    ctaQuran.addEventListener("click", () => scrollToHash("#quran"));

    themeBtn.addEventListener("click", toggleTheme);

    // Quran list
    surahSearch.addEventListener("input", applySurahSearch);
    refreshSurahs.addEventListener("click", () => fetchSurahs().catch(err => {
      surahList.innerHTML = `<div class="muted">Erreur: ${escapeHtml(err.message)}</div>`;
    }));

    fetchSurahs().catch(err => {
      surahList.innerHTML = `<div class="muted">Erreur: ${escapeHtml(err.message)}</div>`;
    });

    // Player controls
    playBtn.addEventListener("click", togglePlay);
    prevBtn.addEventListener("click", prev);
    nextBtn.addEventListener("click", next);
    muteBtn.addEventListener("click", () => setMute(!audio.muted));
    vol.addEventListener("input", () => setVolume(Number(vol.value)));

    seek.addEventListener("input", () => {
      isSeeking = true;
      seekToPct(Number(seek.value));
    });
    seek.addEventListener("change", () => { isSeeking = false; });

    audio.addEventListener("timeupdate", syncProgress);
    audio.addEventListener("loadedmetadata", syncProgress);
    audio.addEventListener("play", syncPlayButtons);
    audio.addEventListener("pause", syncPlayButtons);
    audio.addEventListener("ended", next);

    // Mini player
    miniPlay.addEventListener("click", togglePlay);
    miniPrev.addEventListener("click", prev);
    miniNext.addEventListener("click", next);
    miniExpand.addEventListener("click", () => {
      if (currentIndex < 0) return;
      showModal(playerModal);
    });

    // Full player modal controls (mirror)
    openPlayerBtnEl.addEventListener("click", () => {
      if (currentIndex < 0) return;
      showModal(playerModal);
    });

    playBtn2.addEventListener("click", togglePlay);
    prevBtn2.addEventListener("click", prev);
    nextBtn2.addEventListener("click", next);
    muteBtn2.addEventListener("click", () => setMute(!audio.muted));
    vol2.addEventListener("input", () => setVolume(Number(vol2.value)));

    seek2.addEventListener("input", () => {
      isSeeking = true;
      seekToPct(Number(seek2.value));
    });
    seek2.addEventListener("change", () => { isSeeking = false; });

    openReaderBtn.addEventListener("click", () => openReader().catch(() => {}));
    openReaderBtn2.addEventListener("click", () => openReader().catch(() => {}));

    // Reader tools
    readerFontMinus.addEventListener("click", () => {
      readerFontScale = clamp(readerFontScale - 0.1, 0.85, 1.35);
      readerBody.style.fontSize = `${16 * readerFontScale}px`;
    });
    readerFontPlus.addEventListener("click", () => {
      readerFontScale = clamp(readerFontScale + 0.1, 0.85, 1.35);
      readerBody.style.fontSize = `${16 * readerFontScale}px`;
    });
    toggleFr.addEventListener("change", rerenderReaderToggles);
    toggleAr.addEventListener("change", rerenderReaderToggles);

    // Modals close
    $$("[data-close]").forEach(btn => {
      btn.addEventListener("click", () => {
        const which = btn.getAttribute("data-close");
        if (which === "player") hideModal(playerModal);
        if (which === "reader") hideModal(readerModal);
        if (which === "prophet") hideModal(prophetModal);

        // if no modal visible, restore scroll
        if ([playerModal, readerModal, prophetModal].every(m => m.classList.contains("hidden"))){
          document.body.style.overflow = "";
        }
      });
    });

    // Escape closes modals
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });

    // Default volume
    setVolume(0.9);
    setMute(false);
    syncProgress();
    setNowPlayingUI();
  }

  init();
})();