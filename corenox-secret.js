(function () {
  const GOAL = 8000000000;
  const SOLVED_KEY = "corenox_world_riddle_solved";
  const LANG_KEY = "corenox_lang";

  const PACK = {
    de: {
      riddleTitle: "🔒 Geheime Sicherheitsabfrage",
      riddleText: "Was machen wir morgen Abend? – Genau dasselbe wie jeden Abend: Wir versuchen, die ________ an uns zu reißen!",
      placeholder: "Fehlendes Wort…",
      submit: "Antwort prüfen",
      wrong: "Narf! Falscher Plan – versuch es noch einmal.",
      answers: ["weltherrschaft", "weltherschafft"],
      title: "🌍 Weltherrschafts-Uhr™",
      usersLabel: "Aktive CoreNox-Nutzer:",
      popLabel: "Weltbevölkerung:",
      progLabel: "Fortschritt:",
      statusLabel: "Status:",
      statuses: [
        "Noch etwas Luft nach oben.",
        "Die Nachbarschaft wird langsam nervös.",
        "Erste Zeitzone unter Beobachtung.",
        "Plan B wird gar nicht mehr gebraucht."
      ]
    },
    en: {
      riddleTitle: "🔒 Secret Security Check",
      riddleText: "What are we going to do tomorrow night? – The same thing we do every night: try to take over the ________!",
      placeholder: "Missing word…",
      submit: "Check answer",
      wrong: "Narf! Wrong plan – try again.",
      answers: ["world", "world domination", "take over the world"],
      title: "🌍 World Domination Clock™",
      usersLabel: "Active CoreNox users:",
      popLabel: "World population:",
      progLabel: "Progress:",
      statusLabel: "Status:",
      statuses: [
        "Still a bit of room to grow.",
        "The neighborhood is getting nervous.",
        "First time zone under observation.",
        "Plan B is officially retired."
      ]
    },
    fr: {
      riddleTitle: "🔒 Contrôle de sécurité secret",
      riddleText: "Que fait-on demain soir ? – La même chose que chaque soir : tenter de conquérir le ________ !",
      placeholder: "Mot manquant…",
      submit: "Vérifier",
      wrong: "Narf ! Mauvais plan – réessaie.",
      answers: ["monde"],
      title: "🌍 Horloge de Domination Mondiale™",
      usersLabel: "Utilisateurs CoreNox actifs :",
      popLabel: "Population mondiale :",
      progLabel: "Progression :",
      statusLabel: "Statut :",
      statuses: [
        "Encore un peu de marge de progression.",
        "Le quartier commence à s'inquiéter.",
        "Premier fuseau horaire sous surveillance.",
        "Le plan B n'est plus nécessaire."
      ]
    },
    it: {
      riddleTitle: "🔒 Controllo di sicurezza segreto",
      riddleText: "Cosa facciamo domani sera? – La stessa cosa di ogni sera: cercare di conquistare il ________!",
      placeholder: "Parola mancante…",
      submit: "Verifica",
      wrong: "Narf! Piano sbagliato – riprova.",
      answers: ["mondo"],
      title: "🌍 Orologio del Dominio Mondiale™",
      usersLabel: "Utenti CoreNox attivi:",
      popLabel: "Popolazione mondiale:",
      progLabel: "Progresso:",
      statusLabel: "Stato:",
      statuses: [
        "C'è ancora un po' di margine.",
        "Il quartiere inizia a innervosirsi.",
        "Primo fuso orario sotto osservazione.",
        "Il piano B non serve più."
      ]
    },
    es: {
      riddleTitle: "🔒 Control de seguridad secreto",
      riddleText: "¿Qué haremos mañana por la noche? – Lo mismo que todas las noches: ¡tratar de conquistar el ________!",
      placeholder: "Palabra que falta…",
      submit: "Comprobar",
      wrong: "¡Narf! Plan equivocado – inténtalo de nuevo.",
      answers: ["mundo"],
      title: "🌍 Reloj de Dominación Mundial™",
      usersLabel: "Usuarios activos de CoreNox:",
      popLabel: "Población mundial:",
      progLabel: "Progreso:",
      statusLabel: "Estado:",
      statuses: [
        "Todavía queda margen de mejora.",
        "El vecindario se está poniendo nervioso.",
        "Primera zona horaria bajo vigilancia.",
        "El plan B ya no hace falta."
      ]
    },
    pt: {
      riddleTitle: "🔒 Verificação secreta de segurança",
      riddleText: "O que vamos fazer amanhã à noite? – A mesma coisa de todas as noites: tentar dominar o ________!",
      placeholder: "Palavra em falta…",
      submit: "Verificar",
      wrong: "Narf! Plano errado – tenta outra vez.",
      answers: ["mundo"],
      title: "🌍 Relógio da Dominação Mundial™",
      usersLabel: "Utilizadores CoreNox ativos:",
      popLabel: "População mundial:",
      progLabel: "Progresso:",
      statusLabel: "Estado:",
      statuses: [
        "Ainda há espaço para crescer.",
        "A vizinhança está a ficar nervosa.",
        "Primeiro fuso horário sob observação.",
        "O plano B já não é preciso."
      ]
    },
    pl: {
      riddleTitle: "🔒 Tajna kontrola bezpieczeństwa",
      riddleText: "Co robimy jutro wieczorem? – To samo co każdego wieczoru: próbujemy przejąć władzę nad ________!",
      placeholder: "Brakujące słowo…",
      submit: "Sprawdź",
      wrong: "Narf! Zły plan – spróbuj ponownie.",
      answers: ["swiatem", "światem", "swiat", "świat"],
      title: "🌍 Zegar Dominacji nad Światem™",
      usersLabel: "Aktywni użytkownicy CoreNox:",
      popLabel: "Populacja świata:",
      progLabel: "Postęp:",
      statusLabel: "Status:",
      statuses: [
        "Jeszcze trochę miejsca do poprawy.",
        "Okolica zaczyna się denerwować.",
        "Pierwsza strefa czasowa pod obserwacją.",
        "Plan B nie jest już potrzebny."
      ]
    },
    tr: {
      riddleTitle: "🔒 Gizli Güvenlik Kontrolü",
      riddleText: "Yarın gece ne yapıyoruz? – Her gece yaptığımız şeyi: ________ ele geçirmeye çalışıyoruz!",
      placeholder: "Eksik kelime…",
      submit: "Kontrol et",
      wrong: "Narf! Yanlış plan – tekrar dene.",
      answers: ["dunyayi", "dünyayı", "dunya", "dünya"],
      title: "🌍 Dünya Hakimiyeti Saati™",
      usersLabel: "Aktif CoreNox kullanıcısı:",
      popLabel: "Dünya nüfusu:",
      progLabel: "İlerleme:",
      statusLabel: "Durum:",
      statuses: [
        "Gelişmek için hâlâ biraz yer var.",
        "Mahalle yavaş yavaş geriliyor.",
        "İlk saat dilimi gözlem altında.",
        "B planına artık gerek kalmadı."
      ]
    },
    nl: {
      riddleTitle: "🔒 Geheime beveiligingscheck",
      riddleText: "Wat doen we morgenavond? – Hetzelfde als elke avond: proberen de ________ over te nemen!",
      placeholder: "Ontbrekend woord…",
      submit: "Controleer",
      wrong: "Narf! Verkeerd plan – probeer het opnieuw.",
      answers: ["wereld"],
      title: "🌍 Wereldheerschappij-klok™",
      usersLabel: "Actieve CoreNox-gebruikers:",
      popLabel: "Wereldbevolking:",
      progLabel: "Voortgang:",
      statusLabel: "Status:",
      statuses: [
        "Nog een beetje ruimte om te groeien.",
        "De buurt begint nerveus te worden.",
        "Eerste tijdzone onder observatie.",
        "Plan B is niet meer nodig."
      ]
    }
  };
  function getLang() {
    const saved = (localStorage.getItem(LANG_KEY) || "").toLowerCase();
    if (PACK[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return PACK[nav] ? nav : "en";
  }

  function norm(str) {
    return (str || "").trim().toLowerCase().replace(/ß/g, "ss").replace(/\s+/g, " ");
  }

  function isAccepted(input, t) {
    const val = norm(input);
    if (!val) return false;
    const pool = t.answers.concat(PACK.de.answers, PACK.en.answers);
    return pool.some(function (a) { return norm(a) === val; });
  }

  function pickStatus(count, t) {
    if (count >= 10000) return t.statuses[3];
    if (count >= 1000) return t.statuses[2];
    if (count >= 250) return t.statuses[1];
    return t.statuses[0];
  }

  function formatPct(count, lang) {
    const pct = (count / GOAL) * 100;
    const dec = pct >= 0.001 ? 5 : 7;
    const num = Number(pct.toFixed(dec));
    return num.toLocaleString(lang, { minimumFractionDigits: 0, maximumFractionDigits: dec }) + " %";
  }

  function ensureModal() {
    let modal = document.getElementById("cx-secret-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "cx-secret-modal";
    modal.style.cssText =
      "position:fixed;inset:0;background:rgba(15,23,42,0.86);backdrop-filter:blur(6px);" +
      "display:none;align-items:center;justify-content:center;z-index:9999;padding:20px;";
    const card = document.createElement("div");
    card.id = "cx-secret-card";
    card.style.cssText =
      "background:#1E293B;border:1px solid rgba(56,189,248,0.35);border-radius:22px;" +
      "max-width:460px;width:100%;padding:28px;color:#F8FAFC;" +
      "box-shadow:0 24px 60px rgba(0,0,0,0.6);position:relative;font-family:inherit;";
    modal.appendChild(card);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.style.display = "none";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") modal.style.display = "none";
    });
    document.body.appendChild(modal);
    return modal;
  }

  function makeEl(tag, css, text) {
    const el = document.createElement(tag);
    if (css) el.style.cssText = css;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function addCloseBtn(card, modal) {
    const btn = makeEl(
      "button",
      "position:absolute;top:14px;right:18px;background:none;border:none;color:#94A3B8;font-size:1.5rem;cursor:pointer;",
      "×"
    );
    btn.type = "button";
    btn.onclick = function () { modal.style.display = "none"; };
    card.appendChild(btn);
  }

  function openEntry() {
    if (localStorage.getItem(SOLVED_KEY) === "1") showClock();
    else showRiddle();
  }

  function showRiddle() {
    const t = PACK[getLang()];
    const modal = ensureModal();
    const card = document.getElementById("cx-secret-card");
    card.innerHTML = "";
    addCloseBtn(card, modal);
    card.appendChild(makeEl("div", "font-size:1.25rem;font-weight:800;color:#38BDF8;margin-bottom:10px;", t.riddleTitle));
    card.appendChild(makeEl("p", "color:#E2E8F0;font-size:0.96rem;line-height:1.55;margin-bottom:16px;", t.riddleText));

    const form = document.createElement("form");
    const input = makeEl(
      "input",
      "width:100%;background:#0F172A;border:1px solid rgba(148,163,184,0.28);border-radius:12px;" +
      "padding:12px 14px;color:#F8FAFC;font-size:0.98rem;margin-bottom:12px;"
    );
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = t.placeholder;

    const submit = makeEl(
      "button",
      "width:100%;background:linear-gradient(135deg,#10B981,#059669);color:#06281e;" +
      "font-weight:700;padding:12px 18px;border:none;border-radius:12px;font-size:0.98rem;cursor:pointer;",
      t.submit
    );
    submit.type = "submit";

    const msg = makeEl("div", "color:#F59E0B;font-size:0.9rem;margin-top:10px;min-height:20px;", "");
    form.appendChild(input);
    form.appendChild(submit);
    form.appendChild(msg);
    card.appendChild(form);

    modal.style.display = "flex";
    input.focus();
    form.onsubmit = function (e) {
      e.preventDefault();
      if (isAccepted(input.value, t)) {
        localStorage.setItem(SOLVED_KEY, "1");
        showClock();
      } else {
        msg.textContent = t.wrong;
      }
    };
  }
  function addStatBox(parent, label, value, valueCss) {
    const box = makeEl(
      "div",
      "background:#0F172A;border:1px solid rgba(148,163,184,0.16);border-radius:14px;padding:14px 16px;margin-bottom:10px;"
    );
    box.appendChild(makeEl("div", "color:#94A3B8;font-size:0.84rem;", label));
    const val = makeEl("div", valueCss, value);
    box.appendChild(val);
    parent.appendChild(box);
    return val;
  }

  function showClock() {
    const lang = getLang();
    const t = PACK[lang];
    const modal = ensureModal();
    const card = document.getElementById("cx-secret-card");
    card.innerHTML = "";
    addCloseBtn(card, modal);
    card.appendChild(makeEl("div", "font-size:1.35rem;font-weight:800;color:#38BDF8;margin-bottom:16px;", t.title));

    const usersVal = addStatBox(card, t.usersLabel, "127", "font-size:1.7rem;font-weight:800;color:#10B981;");
    addStatBox(card, t.popLabel, GOAL.toLocaleString(lang), "font-size:1.3rem;font-weight:700;color:#F8FAFC;");
    const pctVal = addStatBox(card, t.progLabel, formatPct(127, lang), "font-size:1.25rem;font-weight:700;color:#38BDF8;");

    const track = makeEl("div", "width:100%;height:8px;background:#0F172A;border-radius:999px;overflow:hidden;margin:6px 0 12px;");
    const bar = makeEl("div", "height:100%;min-width:3px;width:0%;background:linear-gradient(90deg,#38BDF8,#10B981);transition:width 0.4s;");
    track.appendChild(bar);
    card.appendChild(track);

    const statusVal = addStatBox(card, t.statusLabel, pickStatus(127, t), "font-size:0.98rem;font-weight:600;color:#E2E8F0;");
    modal.style.display = "flex";

    const apiUrl = "https://api" + "." + "git" + "hub" + "." + "com/repos/CoreNox-Industries/corenox-industries.github.io/releases";
    fetch(apiUrl)
      .then(function (r) { return r.json(); })
      .then(function (releases) {
        let total = 0;
        if (Array.isArray(releases)) {
          releases.forEach(function (rel) {
            (rel.assets || []).forEach(function (a) {
              total += (a.download_count || 0);
            });
          });
        }
        const count = total > 0 ? total : 127;
        usersVal.textContent = count.toLocaleString(lang);
        pctVal.textContent = formatPct(count, lang);
        bar.style.width = Math.min((count / GOAL) * 100, 100) + "%";
        statusVal.textContent = pickStatus(count, t);
      })
      .catch(function () {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    const footerEls = document.querySelectorAll("footer div, footer p, footer span");
    let copyTarget = null;
    footerEls.forEach(function (el) {
      if (el.children.length === 0 && el.textContent.indexOf("©") !== -1) {
        copyTarget = el;
      }
    });

    if (copyTarget) {
      const parts = copyTarget.textContent.split("©");
      copyTarget.textContent = "";
      copyTarget.appendChild(document.createTextNode(parts[0]));
      const trig = makeEl("span", "cursor:default;user-select:none;", "©");
      copyTarget.appendChild(trig);
      copyTarget.appendChild(document.createTextNode(parts.slice(1).join("©")));

      let adminClicks = 0;
      let adminTimer = null;
      trig.addEventListener("click", function () {
        adminClicks++;
        clearTimeout(adminTimer);
        adminTimer = setTimeout(function () { adminClicks = 0; }, 3000);
        if (adminClicks >= 7) {
          adminClicks = 0;
          window.location.href = "admin.html";
        }
      });
    }

    const brandLink = document.querySelector("header .brand");
    if (brandLink) {
      let eggClicks = 0;
      let navTimer = null;
      let resetTimer = null;
      brandLink.addEventListener("click", function (e) {
        e.preventDefault();
        eggClicks++;
        clearTimeout(navTimer);
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () { eggClicks = 0; }, 900);
        if (eggClicks >= 3) {
          eggClicks = 0;
          openEntry();
          return;
        }
        const targetHref = brandLink.getAttribute("href");
        navTimer = setTimeout(function () {
          if (eggClicks === 1 && targetHref) window.location.href = targetHref;
        }, 420);
      });
    }
  });
})();
