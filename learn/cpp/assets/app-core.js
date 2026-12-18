/* ==========================================================================
   KTÜ C++ İnteraktif Öğrenme Laboratuvarı — Ortak Çekirdek Motor
   - Modül/Alt Konu Kataloğu
   - C++ Sözdizimi Renklendirme
   - Sanal Konsol Motoru
   - localStorage İlerleme & Puanlama
   - 4 Soruluk Etkileşimli Quiz Motoru
   ========================================================================== */

(function (global) {
  "use strict";

  const STORAGE_KEY = "ktu_cpp_interactive_scores_v1";

  const MODULES = [
    {
      id: "100_cpp_basics",
      code: "100",
      title: "Modül 1: C++ Temelleri (100_cpp_basics)",
      subtitle: "Derleme süreci, veri tipleri, kontrol yapıları, döngüler, I/O, fonksiyonlar, diziler ve struct/enum.",
      topics: [
        {
          id: "100_0_intro",
          path: "100_cpp_basics/0_introduction/index.html",
          title: "0. C++'a Giriş ve Derleme Süreci",
          desc: "Derleme aşamaları (-E, -S, -c, Link), cout, \\n vs endl ve temel dizi algoritmaları.",
          tags: ["g++", "cout", "endl", "algoritma"]
        },
        {
          id: "100_1_vars",
          path: "100_cpp_basics/1_variables_and_operators/index.html",
          title: "1. Değişkenler, Operatörler ve Tip Dönüşümü",
          desc: "sizeof, tamsayı taşması, ++a vs a++, static_cast ve const değiştirme hataları.",
          tags: ["int", "sizeof", "static_cast", "const"]
        },
        {
          id: "100_2_1_ifelse",
          path: "100_cpp_basics/2.1_if-else/index.html",
          title: "2.1. Karar Yapıları (if-else, switch, Ternary)",
          desc: "Koşul dallanması, switch-case break açık/kapalı (fall-through) ve ?: operatörü.",
          tags: ["if-else", "switch", "fall-through", "?:"]
        },
        {
          id: "100_2_2_loops",
          path: "100_cpp_basics/2.2_loops/index.html",
          title: "2.2. Döngüler (for, while, do-while)",
          desc: "Koşul, artış, break/continue, sonsuz döngü koruması ve adım adım izleme tablosu.",
          tags: ["for", "while", "do-while", "break/continue"]
        },
        {
          id: "100_3_io",
          path: "100_cpp_basics/3_input-output/index.html",
          title: "3. Giriş-Çıkış Akışları ve Dosya I/O",
          desc: "iomanip (setw, setfill, setprecision), cin tamponu ve fstream dosya modları.",
          tags: ["cin", "cout", "iomanip", "fstream"]
        },
        {
          id: "100_4_funcs",
          path: "100_cpp_basics/4_functions/index.html",
          title: "4. Fonksiyonlar, Referanslar ve Çağrı Yığını",
          desc: "Pass-by-Value vs Reference (&) vs Pointer (*), static yerel değişken ve rekürsif Call Stack.",
          tags: ["value", "reference", "pointer", "recursion"]
        },
        {
          id: "100_5_arrays",
          path: "100_cpp_basics/5_arrays/index.html",
          title: "5. 1B Diziler, Bellek Modeli ve Stringler",
          desc: "Ardışık bellek kutuları, sınır aşımı (UB) uyarısı, derin kopya, C-string vs std::string.",
          tags: ["array", "UB", "char[]", "std::string"]
        },
        {
          id: "100_6_2d_struct",
          path: "100_cpp_basics/6_2Darray_struct_enum/index.html",
          title: "6. 2B Diziler (Matris), struct ve enum class",
          desc: "Satır-öncelikli (row-major) bellek haritası, struct kompozisyonu ve enum class tip güvenliği.",
          tags: ["matrix", "struct", "enum class"]
        }
      ]
    },
    {
      id: "200_cpp_classes",
      code: "200",
      title: "Modül 2: Nesne Yönelimli Programlama (200_cpp_classes)",
      subtitle: "Sınıflar, kapsülleme, aşırı yükleme, kalıtım, dinamik bellek/pointerlar, polimorfizm ve şablonlar.",
      topics: [
        {
          id: "200_07_classes",
          path: "200_cpp_classes/07_classes-objects/index.html",
          title: "7. Sınıflar, Kapsülleme ve Ctor/Dtor Sırası",
          desc: "public/private erişim denetimi, global, blok içi/dışı, static ve dinamik yaşam döngüsü.",
          tags: ["class", "private", "ctor", "dtor"]
        },
        {
          id: "200_08_overload",
          path: "200_cpp_classes/08_overloading/index.html",
          title: "8. Aşırı Yükleme ve this Göstericisi",
          desc: "Overload resolution, this ile metot zincirleme (T& vs T), operatörler (+, ++, friend).",
          tags: ["overload", "this", "operator+", "friend"]
        },
        {
          id: "200_10_inherit",
          path: "200_cpp_classes/10_inheritance-composition/index.html",
          title: "10. Kalıtım (IS-A), Kompozisyon ve Elmas Problemi",
          desc: "public/protected/private kalıtım matrisi, ctor/dtor sırası ve virtual inheritance.",
          tags: ["inheritance", "composition", "diamond"]
        },
        {
          id: "200_11_ptrs",
          path: "200_cpp_classes/11_pointers-to-classes/index.html",
          title: "11. Dinamik Bellek, Pointerlar ve Copy Constructor",
          desc: "Stack/Heap kutuları, ptr + 1, nullptr, bellek sızıntısı (new/delete) ve Shallow vs Deep Copy.",
          tags: ["new/delete", "nullptr", "deep copy", "Rule of 3"]
        },
        {
          id: "200_12_virtual",
          path: "200_cpp_classes/12_virtual-functions/index.html",
          title: "12. Sanal Fonksiyonlar, Polimorfizm ve VTable",
          desc: "virtual açık/kapalı farkı, VTable/VPtr görselleştirmesi, saf sanal (= 0) ve sanal yıkıcı.",
          tags: ["virtual", "override", "VTable", "abstract"]
        },
        {
          id: "200_13_templates",
          path: "200_cpp_classes/13_templates/index.html",
          title: "13. Şablonlar (Templates) ve Komut Satırı Argümanları",
          desc: "Derleme zamanı tip örneklemesi (int, double, string) ve argc/argv simülatörü.",
          tags: ["template", "typename", "argc/argv"]
        }
      ]
    },
    {
      id: "300_cpp_STL",
      code: "300",
      title: "Modül 3: Standart Şablon Kütüphanesi (300_cpp_STL)",
      subtitle: "Modern C++ kapsayıcıları (vector, list, map, set, pair), iteratörler ve STL algoritmaları.",
      topics: [
        {
          id: "300_1_veclist",
          path: "300_cpp_STL/1_vector_list/index.html",
          title: "1. Sıralı Kapsayıcılar (std::vector ve std::list)",
          desc: "vector size vs capacity büyümesi, push_back/insert/erase ve list düğüm bağlantıları.",
          tags: ["std::vector", "std::list", "capacity"]
        },
        {
          id: "300_2_mapset",
          path: "300_cpp_STL/2_map_set_pair/index.html",
          title: "2. İlişkisel Kapsayıcılar (std::map, std::set, std::pair)",
          desc: "Otomatik sıralı anahtar-değer (map), tekil elemanlı küme (set) ve pair<first, second>.",
          tags: ["std::map", "std::set", "std::pair"]
        },
        {
          id: "300_3_iterators",
          path: "300_cpp_STL/3_iterators/index.html",
          title: "3. STL İteratörleri (begin, end, rbegin, rend)",
          desc: "[begin, end) yarı açık aralığı, ++it/--it hareketi, *it erişimi ve ters iteratörler.",
          tags: ["iterator", "begin/end", "rbegin"]
        },
        {
          id: "300_4_algos",
          path: "300_cpp_STL/4_algorithms/index.html",
          title: "4. STL Algoritmaları (sort, reverse, find, count)",
          desc: "<algorithm> kütüphanesi ile sıralama, ters çevirme, arama (std::distance) ve sayma.",
          tags: ["std::sort", "std::find", "std::count"]
        }
      ]
    }
  ];

  const ALL_TOPICS = [];
  MODULES.forEach((m) => {
    m.topics.forEach((t) => {
      ALL_TOPICS.push({ ...t, moduleId: m.id, moduleTitle: m.title });
    });
  });

  /* ---------- Storage Helpers ---------- */
  function loadScores() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveScore(topicId, score) {
    try {
      const scores = loadScores();
      const prev = typeof scores[topicId] === "number" ? scores[topicId] : -1;
      scores[topicId] = Math.max(prev, score);
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
      return scores[topicId];
    } catch (e) {
      return score;
    }
  }

  function getScore(topicId) {
    const scores = loadScores();
    return typeof scores[topicId] === "number" ? scores[topicId] : null;
  }

  function resetAllScores() {
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  /* ---------- HTML Escaping & C++ Syntax Highlighting ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const CPP_KEYWORDS = new Set([
    "alignas","alignof","and","asm","auto","bool","break","case","catch","char",
    "class","const","constexpr","const_cast","continue","default","delete","do",
    "double","dynamic_cast","else","enum","explicit","extern","false","float","for",
    "friend","goto","if","inline","int","long","mutable","namespace","new","noexcept",
    "nullptr","operator","override","private","protected","public","register",
    "reinterpret_cast","return","short","signed","sizeof","static","static_cast",
    "struct","switch","template","this","throw","true","try","typedef","typeid",
    "typename","union","unsigned","using","virtual","void","volatile","while","final"
  ]);

  const CPP_STD_IDS = new Set([
    "std","cout","cin","cerr","endl","string","vector","list","map","set","pair",
    "ostream","istream","ifstream","ofstream","fstream","ios","setw","setfill",
    "setprecision","fixed","left","right","showpoint","sort","reverse","find",
    "count","distance","size_t","make_pair","begin","end","rbegin","rend"
  ]);

  function highlightCpp(code) {
    // Tokenize safely so HTML tags are never re-matched
    const regex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[ \t]*[a-zA-Z_]+|\b\d+(?:\.\d+)?[uUlLfF]*\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = regex.exec(code)) !== null) {
      if (m.index > last) {
        out += escapeHtml(code.slice(last, m.index));
      }
      const tok = m[0];
      const esc = escapeHtml(tok);
      if (tok.startsWith("//") || tok.startsWith("/*")) {
        out += '<span class="tok-com">' + esc + "</span>";
      } else if (tok.startsWith('"') || tok.startsWith("'")) {
        out += '<span class="tok-str">' + esc + "</span>";
      } else if (tok.startsWith("#")) {
        out += '<span class="tok-pre">' + esc + "</span>";
      } else if (/^\d/.test(tok)) {
        out += '<span class="tok-num">' + esc + "</span>";
      } else if (CPP_KEYWORDS.has(tok)) {
        out += '<span class="tok-kw">' + esc + "</span>";
      } else if (CPP_STD_IDS.has(tok)) {
        out += '<span class="tok-std">' + esc + "</span>";
      } else {
        out += esc;
      }
      last = regex.lastIndex;
    }
    if (last < code.length) {
      out += escapeHtml(code.slice(last));
    }
    return out;
  }

  /* ---------- Virtual Console Renderer ---------- */
  function renderConsole(targetEl, entries) {
    const el = typeof targetEl === "string" ? document.getElementById(targetEl) : targetEl;
    if (!el) return;
    if (!entries || entries.length === 0) {
      el.innerHTML = '<div class="con-line con-info">(Çıktı yok)</div>';
      return;
    }
    el.innerHTML = entries
      .map((item) => {
        const type = item.type || "out";
        const cls =
          type === "err" ? "con-err" :
          type === "warn" ? "con-warn" :
          type === "info" ? "con-info" : "con-out";
        return '<div class="con-line ' + cls + '">' + escapeHtml(item.text) + "</div>";
      })
      .join("");
  }

  function renderCode(targetEl, code) {
    const el = typeof targetEl === "string" ? document.getElementById(targetEl) : targetEl;
    if (!el) return;
    el.innerHTML = highlightCpp(code);
  }

  /* ---------- Subtopic Page Shell & Navigation ---------- */
  function updateScoreBadge(topicId) {
    const badge = document.getElementById("cpp-score-badge");
    if (!badge) return;
    const score = getScore(topicId);
    badge.className = "score-pill";
    if (score === null) {
      badge.textContent = "Puan: — / 100";
    } else {
      badge.textContent = "En Yüksek Puan: " + score + " / 100";
      if (score >= 75) badge.classList.add("good");
      else if (score >= 50) badge.classList.add("mid");
    }
  }

  function initPage(config) {
    const idx = ALL_TOPICS.findIndex((t) => t.id === config.topicId);
    const current = idx >= 0 ? ALL_TOPICS[idx] : null;
    const prev = idx > 0 ? ALL_TOPICS[idx - 1] : null;
    const next = idx >= 0 && idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : null;
    const rootRel = config.rootRel || "../../";

    const navHost = document.getElementById("cpp-topbar");
    if (navHost) {
      navHost.className = "topbar";
      navHost.innerHTML =
        '<div class="topbar-inner">' +
          '<div class="nav-left">' +
            '<a class="brand-link" href="' + rootRel + 'index.html">⬅ Ana Portal</a>' +
            '<a class="nav-btn ' + (prev ? "" : "disabled") + '" href="' + (prev ? rootRel + prev.path : "#") + '">◀ Önceki</a>' +
            '<a class="nav-btn ' + (next ? "" : "disabled") + '" href="' + (next ? rootRel + next.path : "#") + '">Sonraki ▶</a>' +
          "</div>" +
          '<div class="nav-right">' +
            '<span id="cpp-score-badge" class="score-pill">Puan: — / 100</span>' +
          "</div>" +
        "</div>";
    }

    const heroHost = document.getElementById("cpp-hero");
    if (heroHost && current) {
      heroHost.className = "topic-hero";
      const bullets = (config.summary || [])
        .map((s) => "<li>" + s + "</li>")
        .join("");
      heroHost.innerHTML =
        '<span class="module-tag">' + escapeHtml(current.moduleTitle) + "</span>" +
        "<h1>" + escapeHtml(config.title || current.title) + "</h1>" +
        '<ul class="summary-list">' + bullets + "</ul>";
    }

    updateScoreBadge(config.topicId);

    if (config.quiz && document.getElementById("cpp-quiz")) {
      renderQuiz("cpp-quiz", config.topicId, config.quiz);
    }
  }

  /* ---------- Interactive Quiz Engine ---------- */
  function normalizeAnswer(val) {
    return String(val || "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function renderQuiz(containerId, topicId, questions) {
    const host = document.getElementById(containerId);
    if (!host) return;

    let html = "";
    questions.forEach((q, qi) => {
      html += '<div class="quiz-item" data-qi="' + qi + '">';
      html += '<p class="quiz-q">Soru ' + (qi + 1) + ": " + escapeHtml(q.prompt) + "</p>";
      if (q.code) {
        html += '<pre class="quiz-code">' + highlightCpp(q.code) + "</pre>";
      }
      if (q.type === "text") {
        html +=
          '<input type="text" class="quiz-text-input" id="quiz-in-' + qi +
          '" placeholder="' + escapeHtml(q.placeholder || "Beklenen çıktıyı yazın...") + '" autocomplete="off">';
      } else {
        html += '<div class="quiz-options">';
        q.options.forEach((opt, oi) => {
          html +=
            '<label class="quiz-opt">' +
              '<input type="radio" name="quiz-q-' + qi + '" value="' + oi + '">' +
              "<span>" + escapeHtml(opt) + "</span>" +
            "</label>";
        });
        html += "</div>";
      }
      html += '<div class="quiz-feedback" id="quiz-fb-' + qi + '"></div>';
      html += "</div>";
    });

    html +=
      '<div class="quiz-summary-bar">' +
        '<div id="quiz-result-text"><strong>4 soruyu yanıtlayın</strong> ve "Kontrol Et" butonuna basın.</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="btn btn-secondary" id="quiz-reset-btn">Temizle</button>' +
          '<button type="button" class="btn btn-primary" id="quiz-check-btn">✔ Kontrol Et ve Puanla</button>' +
        "</div>" +
      "</div>";

    host.innerHTML = html;

    document.getElementById("quiz-check-btn").addEventListener("click", function () {
      let correctCount = 0;
      questions.forEach((q, qi) => {
        const fb = document.getElementById("quiz-fb-" + qi);
        let isCorrect = false;
        let answered = false;

        if (q.type === "text") {
          const inp = document.getElementById("quiz-in-" + qi);
          const userVal = normalizeAnswer(inp ? inp.value : "");
          answered = userVal.length > 0;
          const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
          isCorrect = accepted.some((a) => normalizeAnswer(a) === userVal);
        } else {
          const checked = host.querySelector('input[name="quiz-q-' + qi + '"]:checked');
          if (checked) {
            answered = true;
            isCorrect = parseInt(checked.value, 10) === q.answer;
          }
        }

        if (isCorrect) correctCount++;

        fb.className = "quiz-feedback show " + (isCorrect ? "correct" : "wrong");
        if (!answered) {
          fb.innerHTML = "<strong>Yanıt verilmedi.</strong> " + escapeHtml(q.explanation);
        } else if (isCorrect) {
          fb.innerHTML = "<strong>Doğru! (+25 puan)</strong> " + escapeHtml(q.explanation);
        } else {
          const correctText =
            q.type === "text"
              ? (Array.isArray(q.answer) ? q.answer[0] : q.answer)
              : q.options[q.answer];
          fb.innerHTML =
            "<strong>Yanlış.</strong> Doğru cevap: <code>" +
            escapeHtml(correctText) +
            "</code>. " +
            escapeHtml(q.explanation);
        }
      });

      const score = Math.round((correctCount / questions.length) * 100);
      const best = saveScore(topicId, score);
      updateScoreBadge(topicId);

      const resEl = document.getElementById("quiz-result-text");
      resEl.innerHTML =
        "<strong>Sonuç:</strong> " +
        correctCount + " / " + questions.length +
        " doğru — Bu deneme: <strong>" + score + " puan</strong> (Kaydedilen en yüksek: <strong>" + best + "</strong>)";
    });

    document.getElementById("quiz-reset-btn").addEventListener("click", function () {
      questions.forEach((q, qi) => {
        if (q.type === "text") {
          const inp = document.getElementById("quiz-in-" + qi);
          if (inp) inp.value = "";
        } else {
          host.querySelectorAll('input[name="quiz-q-' + qi + '"]').forEach((r) => (r.checked = false));
        }
        const fb = document.getElementById("quiz-fb-" + qi);
        if (fb) fb.className = "quiz-feedback";
      });
      document.getElementById("quiz-result-text").innerHTML =
        '<strong>4 soruyu yanıtlayın</strong> ve "Kontrol Et" butonuna basın.';
    });
  }

  /* ---------- Main Portal Renderer ---------- */
  function renderPortal() {
    const modulesHost = document.getElementById("portal-modules");
    const searchInput = document.getElementById("portal-search");
    const filterHost = document.getElementById("portal-filters");
    if (!modulesHost) return;

    let activeModule = "ALL";

    function updateHeroStats() {
      const scores = loadScores();
      const total = ALL_TOPICS.length;
      let completed = 0;
      let sum = 0;
      ALL_TOPICS.forEach((t) => {
        if (typeof scores[t.id] === "number") {
          sum += scores[t.id];
          if (scores[t.id] >= 50) completed++;
        }
      });
      const avg = total > 0 ? Math.round(sum / total) : 0;
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

      const fill = document.getElementById("portal-progress-fill");
      if (fill) fill.style.width = pct + "%";
      const lbl = document.getElementById("portal-progress-label");
      if (lbl) lbl.textContent = "Genel İlerleme: %" + pct + " (" + completed + " / " + total + " alt konu tamamlandı)";
      const statComp = document.getElementById("stat-completed");
      if (statComp) statComp.textContent = "Tamamlanan: " + completed + " / " + total;
      const statAvg = document.getElementById("stat-avg");
      if (statAvg) statAvg.textContent = "Genel Puan Ortalaması: " + avg + " / 100";
    }

    function drawList() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const scores = loadScores();
      let html = "";
      let totalShown = 0;

      MODULES.forEach((mod) => {
        if (activeModule !== "ALL" && mod.id !== activeModule) return;
        const matched = mod.topics.filter((t) => {
          if (!q) return true;
          const hay = (t.title + " " + t.desc + " " + t.tags.join(" ") + " " + mod.title).toLowerCase();
          return hay.includes(q);
        });
        if (matched.length === 0) return;

        totalShown += matched.length;
        html += '<section class="module-section">';
        html +=
          '<div class="module-header">' +
            "<div><h2>" + escapeHtml(mod.title) + "</h2><p style='margin:2px 0 0;color:var(--text-muted);font-size:0.9rem;'>" + escapeHtml(mod.subtitle) + "</p></div>" +
            '<span class="section-badge">' + matched.length + " Alt Konu</span>" +
          "</div>";
        html += '<div class="topic-grid">';
        matched.forEach((t) => {
          const sc = typeof scores[t.id] === "number" ? scores[t.id] : null;
          let badgeCls = "score-pill";
          let badgeTxt = "Henüz çözülmedi";
          if (sc !== null) {
            badgeTxt = "Puan: " + sc + "/100";
            if (sc >= 75) badgeCls += " good";
            else if (sc >= 50) badgeCls += " mid";
          }
          html +=
            '<a class="topic-card" href="' + t.path + '">' +
              "<div>" +
                "<h3>" + escapeHtml(t.title) + "</h3>" +
                "<p>" + escapeHtml(t.desc) + "</p>" +
                '<div class="tag-row">' +
                  t.tags.map((tg) => '<span class="mini-tag">' + escapeHtml(tg) + "</span>").join("") +
                "</div>" +
              "</div>" +
              '<div class="topic-card-footer">' +
                '<span class="' + badgeCls + '">' + badgeTxt + "</span>" +
                '<span style="color:var(--primary);">Deney & Quiz →</span>' +
              "</div>" +
            "</a>";
        });
        html += "</div></section>";
      });

      if (totalShown === 0) {
        html = '<div class="card"><p style="margin:0;color:var(--text-muted);">Aramanızla eşleşen konu bulunamadı.</p></div>';
      }
      modulesHost.innerHTML = html;
      updateHeroStats();
    }

    if (filterHost) {
      const filters = [
        { id: "ALL", label: "Tümü (18)" },
        { id: "100_cpp_basics", label: "100 Temeller (8)" },
        { id: "200_cpp_classes", label: "200 OOP (6)" },
        { id: "300_cpp_STL", label: "300 STL (4)" }
      ];
      filterHost.innerHTML = filters
        .map((f) => '<button type="button" class="pill ' + (f.id === "ALL" ? "active" : "") + '" data-mod="' + f.id + '">' + f.label + "</button>")
        .join("");
      filterHost.querySelectorAll(".pill").forEach((btn) => {
        btn.addEventListener("click", function () {
          activeModule = this.getAttribute("data-mod");
          filterHost.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
          this.classList.add("active");
          drawList();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", drawList);
    }

    const resetBtn = document.getElementById("portal-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (confirm("Tüm modüllerdeki kayıtlı puanlarınız sıfırlansın mı?")) {
          resetAllScores();
          drawList();
        }
      });
    }

    drawList();
  }

  global.CppApp = {
    MODULES: MODULES,
    ALL_TOPICS: ALL_TOPICS,
    highlightCpp: highlightCpp,
    escapeHtml: escapeHtml,
    renderCode: renderCode,
    renderConsole: renderConsole,
    initPage: initPage,
    renderQuiz: renderQuiz,
    renderPortal: renderPortal,
    getScore: getScore,
    saveScore: saveScore
  };
})(window);
