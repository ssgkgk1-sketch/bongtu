// Bongtu · 봉투
// 봉투 내용(디자인·금액·메시지·AnomaPay 결제 링크)은 URL의 # 뒤에만 들어간다.
// 브라우저는 # 뒤를 서버로 보내지 않으므로, 이 사이트를 호스팅하는 쪽도 봉투 내용을 볼 수 없다.
// 서버·DB·분석 도구 없음. 돈은 AnomaPay 안에서만 움직인다.
(() => {
  "use strict";

  const tg = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData !== undefined ? window.Telegram.WebApp : null;
  if (tg) { try { tg.ready(); tg.expand(); } catch (_) {} }

  // ---------- 문구 ----------
  const T = {
    en: {
      tagline: "private gift money",
      eyebrow: "Private gifting · AnomaPay on BNB Chain",
      homeTitle: "Send the gift,\nnot your wallet.",
      homeLead: "Gift crypto the usual way and the recipient learns your address — and with it your whole balance and history. Bongtu seals an AnomaPay shielded payment in an envelope, so only the gift and your words arrive.",
      ctaCreate: "Make an envelope", ctaList: "My envelopes", ctaTg: "Open in Telegram",
      howTitle: "How it works",
      how1t: "Make a payment link", how1: "In AnomaPay, send USDT on BNB Chain as a payment link. Funds move into the shielded pool.",
      how2t: "Seal it in an envelope", how2: "Pick a design, write a message. Everything stays inside the link — Bongtu has no server.",
      how3t: "Send it on Telegram", how3: "They tap the envelope and receive with a passkey. No wallet, no address swap.",
      createTitle: "Make an envelope",
      s1Title: "Create an AnomaPay payment link",
      g1: "Open AnomaPay → Payments → Send.",
      g2: "Enter the amount (USDT on BNB Chain).",
      g3: "Switch on the toggle next to the recipient field — it turns into a shareable payment link. Review, confirm, copy the link.",
      openAnoma: "Open AnomaPay ↗",
      s2Title: "Paste the link",
      fLink: "AnomaPay payment link",
      hLink: "Only anomapay.app/claim/… links are accepted, so phishing links can't be sealed.",
      errLink: "Paste an AnomaPay payment link like https://anomapay.app/claim/…",
      s3Title: "Design and message",
      fAmount: "Amount on the envelope", hAmount: "The real amount lives in the AnomaPay link. Write the same “recipient receives” amount you set there.",
      fFrom: "From (optional)", phFrom: "e.g. Uncle Min",
      fMsg: "Message", phMsg: "Happy Lunar New Year! Study hard 🙂",
      makeBtn: "Seal the envelope", back: "Back", home: "Home", preview: "Live preview",
      madeEyebrow: "Sealed", madeTitle: "Your envelope is ready",
      madeWarn: "Anyone holding this link can open the envelope and receive the gift — treat it like cash and send it only to the recipient.",
      share: "Send on Telegram", copy: "Copy link", copied: "Link copied.", qr: "Show QR", qrHide: "Hide QR",
      tapOpen: "Tap the envelope to open it",
      fromLabel: "From {f}", fromAnon: "Someone sent you an envelope", eyebrowOpen: "You've got an envelope",
      claim: "Receive with AnomaPay",
      next1: "AnomaPay opens with the gift ready to accept.",
      next2: "New here? Sign up with a passkey — no wallet or seed phrase.",
      next3: "The gift lands in your shielded AnomaPay balance. Move it to a wallet whenever you like.",
      sendYourOwn: "Send your own envelope",
      listTitle: "My envelopes", listHint: "Saved in this browser only. Nothing is stored on a server.",
      listEmpty: "No envelopes yet.", listOpen: "Open", clear: "Clear list",
      badTitle: "This envelope can't be read", badBody: "The link is cut off or isn't a Bongtu envelope. Ask the sender to send it again.",
      foot: "Bongtu is an independent BNB Privacy Hackathon project (AnomaPay track). Not affiliated with AnomaPay.",
      foot2: "Payments happen in AnomaPay. Bongtu never holds funds or keys.",
      d_seollal: "Lunar New Year", d_wedding: "Wedding", d_gift: "Gift",
      lbl_seollal: "HAPPY NEW YEAR", lbl_wedding: "CONGRATULATIONS", lbl_gift: "A LITTLE GIFT",
      cmpTitle: "Who can see what?",
      cmpPublic: "Regular crypto transfer", cmpBongtu: "Bongtu (AnomaPay)",
      pub1: "The recipient learns your wallet address",
      pub2: "That address reveals your full balance and history",
      pub3: "Anyone can read who sent how much to whom",
      bt1: "Your wallet address is never shown to the recipient",
      bt2: "The sender → recipient link is not visible onchain",
      bt3: "The recipient can receive with a passkey, no wallet needed",
      cmpNote: "Honest limits: deposits into the AnomaPay shielded pool and the pool's total balance are public, and the proving operator briefly sees transfer details while building the proof (AnomaPay trust-model docs).",
      lang: "한국어",
    },
    ko: {
      tagline: "비공개 세뱃돈·축의금",
      eyebrow: "비공개 선물 · BNB 체인의 AnomaPay",
      homeTitle: "지갑은 숨기고,\n마음만 보내세요.",
      homeLead: "코인으로 세뱃돈을 보내면 받는 사람이 내 지갑 주소로 전 재산과 거래 내역을 볼 수 있어요. 봉투는 AnomaPay 숨김 송금을 봉투에 담아, 금액과 마음만 전합니다.",
      ctaCreate: "봉투 만들기", ctaList: "내 봉투", ctaTg: "텔레그램에서 열기",
      howTitle: "이렇게 보내요",
      how1t: "결제 링크 만들기", how1: "AnomaPay에서 BNB 체인 USDT를 결제 링크로 보냅니다. 돈은 숨김 풀로 들어가요.",
      how2t: "봉투에 담기", how2: "디자인을 고르고 마음을 적어요. 모든 내용은 링크 안에만 있고, 봉투에는 서버가 없어요.",
      how3t: "텔레그램으로 전하기", how3: "받는 사람은 봉투를 눌러 패스키로 받아요. 지갑도, 주소 교환도 필요 없어요.",
      createTitle: "봉투 만들기",
      s1Title: "AnomaPay 결제 링크 만들기",
      g1: "AnomaPay → 결제 → 보내기를 엽니다.",
      g2: "금액을 넣어요 (BNB 체인 USDT).",
      g3: "'받는 주소' 오른쪽 토글을 켜면 결제 링크로 바뀌어요. 검토 → 확인 후 링크를 복사하세요.",
      openAnoma: "AnomaPay 열기 ↗",
      s2Title: "링크 붙여 넣기",
      fLink: "AnomaPay 결제 링크",
      hLink: "anomapay.app/claim/… 형식만 받아요. 피싱 링크는 봉투에 담을 수 없어요.",
      errLink: "https://anomapay.app/claim/… 형식의 AnomaPay 결제 링크를 붙여 넣어 주세요.",
      s3Title: "디자인과 메시지",
      fAmount: "봉투에 적을 금액", hAmount: "실제 금액은 AnomaPay 링크에 들어 있어요. 링크를 만들 때 정한 '받는 분이 받는 금액'과 같게 적어 주세요.",
      fFrom: "보내는 사람 (선택)", phFrom: "예: 삼촌",
      fMsg: "메시지", phMsg: "새해 복 많이 받아! 공부 열심히 하고 🙂",
      makeBtn: "봉투 봉하기", back: "뒤로", home: "처음으로", preview: "미리보기",
      madeEyebrow: "완성", madeTitle: "봉투가 완성됐어요",
      madeWarn: "이 링크를 가진 사람은 누구나 봉투를 열고 돈을 받을 수 있어요. 현금 봉투처럼 받는 사람에게만 보내 주세요.",
      share: "텔레그램으로 보내기", copy: "링크 복사", copied: "링크를 복사했어요.", qr: "QR 보기", qrHide: "QR 닫기",
      tapOpen: "봉투를 눌러 열어 보세요",
      fromLabel: "{f} 님이 보낸 봉투", fromAnon: "누군가 봉투를 보냈어요", eyebrowOpen: "봉투가 도착했어요",
      claim: "AnomaPay로 받기",
      next1: "AnomaPay가 열리고 선물을 받을 준비가 돼 있어요.",
      next2: "처음이라면 패스키로 가입하세요. 지갑도 시드 문구도 필요 없어요.",
      next3: "선물은 AnomaPay 숨김 잔액에 들어가요. 원할 때 지갑으로 옮길 수 있어요.",
      sendYourOwn: "나도 봉투 보내기",
      listTitle: "내 봉투", listHint: "이 브라우저에만 저장돼요. 서버에는 아무것도 남지 않아요.",
      listEmpty: "아직 만든 봉투가 없어요.", listOpen: "열기", clear: "목록 지우기",
      badTitle: "봉투를 읽을 수 없어요", badBody: "링크가 잘렸거나 봉투 링크가 아니에요. 보낸 사람에게 다시 받아 주세요.",
      foot: "봉투는 BNB Privacy Hackathon(AnomaPay 트랙)에 출품한 독립 프로젝트로, AnomaPay와 제휴 관계가 아닙니다.",
      foot2: "송금은 AnomaPay에서 이뤄지며, 봉투는 돈이나 키를 보관하지 않습니다.",
      d_seollal: "설날", d_wedding: "축의금", d_gift: "선물",
      lbl_seollal: "새해 복 많이 받으세요", lbl_wedding: "결혼을 축하합니다", lbl_gift: "작은 선물",
      cmpTitle: "누가 무엇을 볼 수 있나요?",
      cmpPublic: "일반 코인 송금", cmpBongtu: "봉투 (AnomaPay)",
      pub1: "받는 사람이 내 지갑 주소를 알게 됨",
      pub2: "그 주소로 내 잔고·거래 내역 전체가 보임",
      pub3: "누구나 체인에서 '누가 누구에게 얼마' 확인 가능",
      bt1: "받는 사람에게 내 지갑 주소가 드러나지 않음",
      bt2: "체인에서 보낸 사람 → 받은 사람 연결이 보이지 않음",
      bt3: "받는 사람은 지갑 없이 패스키로 받기 가능",
      cmpNote: "솔직한 한계: AnomaPay 숨김 풀에 넣는 입금 자체와 풀 전체 잔액은 체인에 공개돼요. 증명을 만드는 운영자는 처리 중 송금 정보를 잠시 볼 수 있어요 (AnomaPay 신뢰 모델 문서).",
      lang: "EN",
    },
  };
  const saved = (() => { try { return localStorage.getItem("bongtu.lang"); } catch (_) { return null; } })();
  const tgLang = tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code;
  let lang = saved || ((tgLang || navigator.language || "en").startsWith("ko") ? "ko" : "en");
  const t = (k) => (T[lang] && T[lang][k]) || T.en[k] || k;

  const DESIGNS = [
    { id: "seollal", mark: "福" },
    { id: "wedding", mark: "囍" },
    { id: "gift", mark: "♥" },
  ];
  const TOKENS = ["USDT", "USDC"];

  // ---------- 도우미 ----------
  const $ = (s) => document.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v; else if (k === "text") n.textContent = v; else n.setAttribute(k, v);
    }
    kids.forEach((c) => c != null && n.append(c));
    return n;
  };
  const b64e = (obj) => {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let s = ""; bytes.forEach((b) => { s += String.fromCharCode(b); });
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const b64d = (str) => {
    const s = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(s, (c) => c.charCodeAt(0))));
  };
  // AnomaPay 결제 링크 = https://anomapay.app/claim/<base58 비밀값>  (2026-12-19 실제 링크로 확인)
  const isClaimLink = (u) => {
    try {
      const x = new URL(u);
      return x.protocol === "https:" && x.hostname === "anomapay.app"
        && /^\/claim\/[1-9A-HJ-NP-Za-km-z]{20,120}$/.test(x.pathname) && !x.search && !x.hash && !x.username;
    } catch (_) { return false; }
  };
  const fmtAmt = (a, tok) => {
    const n = Number(a);
    if (!isFinite(n) || n <= 0) return "";
    return `${n.toLocaleString(lang === "ko" ? "ko-KR" : "en-US", { maximumFractionDigits: 2 })} ${tok}`;
  };
  const baseUrl = () => location.href.split("#")[0];
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("bongtu.list") || "[]"); } catch (_) { return []; } },
    set(l) { try { localStorage.setItem("bongtu.list", JSON.stringify(l.slice(0, 50))); } catch (_) {} },
  };
  const sanitize = (d) => ({
    v: 1,
    d: DESIGNS.some((x) => x.id === d.d) ? d.d : "seollal",
    a: (() => { const n = Number(d.a); return isFinite(n) && n > 0 && n < 1e9 ? String(n) : ""; })(),
    k: TOKENS.includes(d.k) ? d.k : "USDT",
    f: String(d.f || "").slice(0, 24),
    m: String(d.m || "").slice(0, 140),
    l: String(d.l || ""),
  });

  // ---------- 봉투 ----------
  function envelope(data, { asButton = false, open = false, staticOpen = false } = {}) {
    const d = DESIGNS.find((x) => x.id === data.d) || DESIGNS[0];
    const n = el(asButton ? "button" : "div", {
      class: `env d-${d.id}${open ? " open" : ""}${staticOpen ? " opened-static" : ""}`,
      ...(asButton ? { type: "button", "aria-label": t("tapOpen") } : { "aria-hidden": "true" }),
    });
    const paper = el("div", { class: "paper" },
      el("span", { class: "pf", text: data.f ? t("fromLabel").replace("{f}", data.f) : "" }),
      el("b", { class: "pa", text: fmtAmt(data.a, data.k) }),
      el("span", { class: "pm", text: data.m || t(`lbl_${d.id}`) }),
    );
    n.append(el("div", { class: "back" }), paper, el("div", { class: "front" }), el("div", { class: "flap" }),
      el("div", { class: "rim" }), el("div", { class: "seal", text: d.mark }), el("div", { class: "label", text: t(`lbl_${d.id}`) }));
    return n;
  }

  function compare(target) {
    const item = (cls, mark, k) => el("li", {}, el("span", { class: cls, text: mark }), el("span", { text: t(k) }));
    target.replaceChildren(
      el("h3", { text: t("cmpTitle") }),
      el("div", { class: "cmp" }, el("div", { class: "t", text: t("cmpPublic") }),
        el("ul", {}, ...["pub1", "pub2", "pub3"].map((k) => item("x", "✕", k)))),
      el("div", { class: "cmp good" }, el("div", { class: "t", text: t("cmpBongtu") }),
        el("ul", {}, ...["bt1", "bt2", "bt3"].map((k) => item("o", "✓", k)))),
      el("p", { class: "note", text: t("cmpNote") }),
    );
  }

  // ---------- 화면 ----------
  let current = null;
  let made = null;
  let openedData = null;
  let design = "seollal";

  function show(name) {
    document.querySelectorAll(".view").forEach((v) => { v.hidden = v.id !== `view-${name}`; });
    current = name;
    if (name === "home") {
      compare($("#compareHome"));
      $("#heroArt").replaceChildren(envelope({ d: "seollal", a: "50", k: "USDT", f: lang === "ko" ? "삼촌" : "Uncle Min", m: t("phMsg") }, { open: true, staticOpen: true }));
    }
    if (name === "create") livePreview();
    if (name === "list") renderList();
    if (tg && tg.BackButton) { ["home", "open"].includes(name) ? tg.BackButton.hide() : tg.BackButton.show(); }
    window.scrollTo(0, 0);
  }

  function applyText() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((n) => {
      const v = t(n.dataset.i18n);
      if (v.includes("\n")) { n.replaceChildren(...v.split("\n").flatMap((s, i) => (i ? [el("br"), s] : [s]))); } else n.textContent = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((n) => { n.placeholder = t(n.dataset.i18nPh); });
    $("#langBtn").textContent = t("lang");
    renderDesigns();
    if (current === "home") show("home");
    if (current === "create") livePreview();
    if (current === "list") renderList();
    if (current === "made" && made) { $("#madePreview").replaceChildren(envelope(made.data, { open: true, staticOpen: true })); $("#qrBtn").textContent = $("#qrBox").hidden ? t("qr") : t("qrHide"); }
    if (current === "open") refreshOpen();
  }

  // ---------- 만들기 ----------
  function formData() {
    return sanitize({ d: design, a: $("#fAmount").value, k: $("#fToken").value, f: $("#fFrom").value.trim(), m: $("#fMsg").value.trim(), l: $("#fLink").value.trim() });
  }
  function livePreview() {
    $("#livePreview").replaceChildren(envelope(formData(), { open: true, staticOpen: true }));
    $("#msgCount").textContent = String($("#fMsg").value.length);
  }
  function renderDesigns() {
    const box = $("#designPick");
    box.replaceChildren(...DESIGNS.map((d) => {
      const b = el("button", { type: "button", role: "radio", "aria-checked": String(d.id === design) });
      b.append(el("div", { class: `swatch d-${d.id}` }), el("span", { text: t(`d_${d.id}`) }));
      b.addEventListener("click", () => { design = d.id; renderDesigns(); livePreview(); });
      return b;
    }));
  }
  ["#fAmount", "#fToken", "#fFrom", "#fMsg"].forEach((s) => $(s).addEventListener("input", livePreview));
  $("#fLink").addEventListener("input", () => { $("#linkErr").hidden = true; $("#fLink").removeAttribute("aria-invalid"); });

  $("#createForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = formData();
    if (!isClaimLink(data.l)) {
      const err = $("#linkErr");
      err.textContent = t("errLink"); err.hidden = false;
      $("#fLink").setAttribute("aria-invalid", "true"); $("#fLink").focus();
      return;
    }
    const url = `${baseUrl()}#e=${b64e(data)}`;
    made = { url, data };
    const l = store.get(); l.unshift({ at: Date.now(), url, d: data.d, a: data.a, k: data.k, m: data.m }); store.set(l);
    $("#madePreview").replaceChildren(envelope(data, { open: true, staticOpen: true }));
    $("#copied").hidden = true; $("#qrBox").hidden = true; $("#qrBtn").textContent = t("qr");
    $("#qrBtn").hidden = typeof window.qrcode !== "function";
    show("made");
  });

  $("#shareBtn").addEventListener("click", () => {
    if (!made) return;
    const text = `🧧 ${made.data.m || t(`lbl_${made.data.d}`)}`;
    const share = `https://t.me/share/url?url=${encodeURIComponent(made.url)}&text=${encodeURIComponent(text)}`;
    if (tg && tg.openTelegramLink) tg.openTelegramLink(share); else window.open(share, "_blank", "noopener");
  });
  $("#copyBtn").addEventListener("click", async () => {
    if (!made) return;
    try { await navigator.clipboard.writeText(made.url); $("#copied").hidden = false; }
    catch (_) { window.prompt(t("copy"), made.url); }
  });
  $("#qrBtn").addEventListener("click", () => {
    if (!made || typeof window.qrcode !== "function") return;
    const box = $("#qrBox");
    if (!box.hidden) { box.hidden = true; $("#qrBtn").textContent = t("qr"); return; }
    const q = window.qrcode(0, "L"); q.addData(made.url); q.make();
    box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); // 라이브러리가 만든 SVG (사용자 텍스트 아님)
    box.hidden = false; $("#qrBtn").textContent = t("qrHide");
  });

  // ---------- 열기 ----------
  function refreshOpen() {
    const data = openedData;
    if (!data) return;
    $("#oEyebrow").textContent = data.f ? t("fromLabel").replace("{f}", data.f) : t("eyebrowOpen");
    const env = $("#openStage .env");
    if (env) {
      env.querySelector(".label").textContent = t(`lbl_${data.d}`);
      env.querySelector(".pf").textContent = data.f ? t("fromLabel").replace("{f}", data.f) : t("fromAnon");
      env.querySelector(".pa").textContent = fmtAmt(data.a, data.k);
      env.querySelector(".pm").textContent = data.m || t(`lbl_${data.d}`);
    }
    $("#tapHint").textContent = t("tapOpen");
    compare($("#compareOpen"));
  }
  function openEnvelope(data) {
    openedData = data;
    $("#opened").hidden = true; $("#tapHint").hidden = false;
    const env = envelope({ ...data, f: data.f }, { asButton: true });
    $("#openStage").replaceChildren(env);
    $("#claimBtn").href = data.l;
    refreshOpen();
    env.addEventListener("click", () => {
      env.classList.add("open"); env.disabled = true; $("#tapHint").hidden = true;
      $("#opened").hidden = false;
      try { tg && tg.HapticFeedback && tg.HapticFeedback.notificationOccurred("success"); } catch (_) {}
    }, { once: true });
    show("open");
  }

  function renderList() {
    const items = store.get();
    const ul = $("#list");
    $("#clearList").hidden = !items.length;
    if (!items.length) { ul.replaceChildren(el("li", { class: "empty", text: t("listEmpty") })); return; }
    ul.replaceChildren(...items.map((it) => {
      const meta = el("div", { class: "meta" }, el("b", { text: it.m || t(`lbl_${it.d}`) }),
        el("span", { text: `${new Date(it.at).toLocaleString(lang === "ko" ? "ko-KR" : "en-US")} · ${fmtAmt(it.a, it.k) || "—"}` }));
      return el("li", {}, el("div", { class: `swatch sw d-${it.d}` }), meta, el("a", { class: "btn ghost", href: it.url, text: t("listOpen") }));
    }));
  }
  $("#clearList").addEventListener("click", () => { store.set([]); renderList(); });

  // ---------- 주소 → 화면 ----------
  function route() {
    const m = location.hash.match(/^#e=([A-Za-z0-9_-]{10,2000})$/);
    if (m) {
      let raw = null;
      try { raw = b64d(m[1]); } catch (_) {}
      if (raw && raw.v === 1 && isClaimLink(raw.l)) { openEnvelope(sanitize(raw)); return; }
      show("bad"); return;
    }
    show("home");
  }

  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (!go) return;
    e.preventDefault();
    if (location.hash) history.replaceState(null, "", baseUrl());
    show(go.dataset.go);
  });
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ko" ? "en" : "ko";
    try { localStorage.setItem("bongtu.lang", lang); } catch (_) {}
    applyText();
  });
  if (tg && tg.BackButton) tg.BackButton.onClick(() => show("home"));
  window.addEventListener("hashchange", route);

  if (tg) { const a = document.getElementById("tgLink"); if (a) a.hidden = true; }
  applyText();
  route();
})();
