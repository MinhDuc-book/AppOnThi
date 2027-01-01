// Core application logic for INT3303 Wireless Networks Exam Prep Web App

(function () {
  const LS = {
    THEME: "mkd_theme",
    API_KEY: "mkd_gemini_key",
    API_MODEL: "mkd_gemini_model",
    CUSTOM_MODEL: "mkd_gemini_custom_model",
    MCQ_STATS: "mkd_mcq_stats",         // { [id]: { attempts, correct, wrongActive } }
    ESSAY_SCORES: "mkd_essay_scores",   // { [id]: { score, max, answer, feedback, ts } }
    AI_ESSAYS: "mkd_ai_essays"          // generated fresh essay questions
  };

  const state = {
    view: "hub",
    mcqSelectedTopics: new Set(MKD_TOPICS.map(t => t.id)),
    mcqCurrentSet: [],
    mcqAnswers: {},
    mcqSubmitted: false,
    mcqHintsShown: new Set(),

    essayMode: "practice", // "practice" | "mock"
    essayTopicFilter: "all",
    activeEssayId: null,
    essayDrafts: {},

    mockQuestions: [],
    mockDrafts: {},
    mockResults: {},
    mockSeconds: 75 * 60,
    mockRunning: false,
    mockInterval: null,
    mockLockHints: false
  };

  // ---------- Storage Helpers ----------
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function getAllEssays() {
    const extra = loadJSON(LS.AI_ESSAYS, []);
    return [...extra, ...MKD_ESSAYS];
  }

  function getApiConfig() {
    const key = (localStorage.getItem(LS.API_KEY) || "").trim();
    const sel = localStorage.getItem(LS.API_MODEL) || "gemini-3.8-flash";
    const custom = (localStorage.getItem(LS.CUSTOM_MODEL) || "").trim();
    const model = sel === "custom" ? (custom || "gemini-3.8-flash") : sel;
    return { key, sel, custom, model };
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function nl2br(str) {
    return escapeHtml(str).replace(/\n/g, "<br/>");
  }

  function topicLabel(id) {
    const t = MKD_TOPICS.find(x => x.id === id);
    return t ? t.short : id;
  }

  // ---------- Theme & Navigation ----------
  function initTheme() {
    const saved = localStorage.getItem(LS.THEME);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(LS.THEME, next);
  }

  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById("view-" + viewName).classList.add("active");
    document.querySelectorAll(".nav-pill").forEach(p => {
      p.classList.toggle("active", p.dataset.view === viewName);
    });
    if (viewName === "hub") renderHub();
    if (viewName === "essay") {
      if (state.essayMode === "practice") renderEssayPractice();
      else renderMockExam();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Floating Panels ----------
  function togglePopup(id) {
    const el = document.getElementById(id);
    const willOpen = !el.classList.contains("open");
    // Close other left popups when opening a left popup
    if (!el.classList.contains("right")) {
      document.querySelectorAll(".pop:not(.right)").forEach(p => p.classList.remove("open"));
    }
    el.classList.toggle("open", willOpen);
    updateToolButtons();
  }

  function updateToolButtons() {
    document.getElementById("btnTheory").classList.toggle("active", document.getElementById("popTheory").classList.contains("open"));
    document.getElementById("btnFormula").classList.toggle("active", document.getElementById("popFormula").classList.contains("open"));
    document.getElementById("btnApi").classList.toggle("active", document.getElementById("popApi").classList.contains("open"));
    const { key } = getApiConfig();
    document.getElementById("apiDot").classList.toggle("ready", key.length > 10);
  }

  function renderTheoryPopup() {
    const q = (document.getElementById("theorySearch").value || "").toLowerCase().trim();
    const filter = document.getElementById("theoryFilter").value;
    const items = MKD_THEORY.filter(item => {
      if (filter !== "all" && item.topic !== filter) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.points.some(p => p.toLowerCase().includes(q));
    });
    const body = document.getElementById("theoryBody");
    if (!items.length) {
      body.innerHTML = `<p class="muted">Không tìm thấy mục lý thuyết phù hợp.</p>`;
      return;
    }
    body.innerHTML = items.map(item => `
      <div class="ref-block">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
          <h4 style="margin:0;">${escapeHtml(item.title)}</h4>
          <span class="pill-tag">${escapeHtml(item.topic)}</span>
        </div>
        <ul>${item.points.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
      </div>
    `).join("");
  }

  function renderFormulaPopup() {
    const q = (document.getElementById("formulaSearch").value || "").toLowerCase().trim();
    const items = MKD_FORMULAS.filter(item => {
      if (!q) return true;
      return (item.group + " " + item.title + " " + item.formula + " " + item.vars + " " + item.tip).toLowerCase().includes(q);
    });
    const body = document.getElementById("formulaBody");
    if (!items.length) {
      body.innerHTML = `<p class="muted">Không tìm thấy công thức phù hợp.</p>`;
      return;
    }
    body.innerHTML = items.map(item => `
      <div class="ref-block">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
          <h4 style="margin:0;">${escapeHtml(item.title)}</h4>
          <span class="pill-tag orange">${escapeHtml(item.group)}</span>
        </div>
        <div class="formula-box">${item.formula}</div>
        <div class="muted">${escapeHtml(item.vars)}</div>
        <div class="warn-note"><strong>Lưu ý:</strong> ${escapeHtml(item.tip)}</div>
      </div>
    `).join("");
  }

  // ---------- Gemini API Client (Interactions REST v1beta + generateContent fallback) ----------
  function extractTextFromInteraction(data) {
    // Handle modern Interactions API `steps` or `outputs`
    if (Array.isArray(data?.steps)) {
      const texts = [];
      for (const st of data.steps) {
        if (st?.type === "model_output" || st?.role === "model" || st?.parts || st?.content) {
          const parts = st.parts || st.content?.parts || (Array.isArray(st.content) ? st.content : []);
          for (const p of parts) {
            if (typeof p?.text === "string") texts.push(p.text);
          }
          if (typeof st?.text === "string") texts.push(st.text);
        }
      }
      if (texts.length) return texts.join("\n").trim();
    }
    if (Array.isArray(data?.outputs)) {
      const texts = data.outputs.filter(o => typeof o?.text === "string").map(o => o.text);
      if (texts.length) return texts.join("\n").trim();
    }
    if (typeof data?.output_text === "string") return data.output_text.trim();
    // Classic generateContent response
    const cand = data?.candidates?.[0]?.content?.parts;
    if (Array.isArray(cand)) {
      return cand.map(p => p.text || "").join("\n").trim();
    }
    return "";
  }

  function parseJsonLoose(rawText) {
    const cleaned = rawText.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      const start = cleaned.indexOf("{");
      const end = cleaned.lastIndexOf("}");
      if (start !== -1 && end > start) {
        return JSON.parse(cleaned.slice(start, end + 1));
      }
      throw new Error("Gemini trả về dữ liệu không đúng định dạng JSON.");
    }
  }

  async function callGemini({ systemInstruction, prompt, jsonSchema }) {
    const { key, model } = getApiConfig();
    if (!key) {
      throw new Error("Bạn chưa nhập Gemini API Key. Nhấn nút 'Gemini API' ở góc trên bên phải để cấu hình.");
    }

    // 1. Try modern Interactions API first
    const interactionsUrl = "https://generativelanguage.googleapis.com/v1beta/interactions";
    const interactionsBody = {
      model,
      input: prompt,
      system_instruction: systemInstruction,
      store: false
    };
    if (jsonSchema) {
      interactionsBody.response_format = jsonSchema;
    }

    let lastErr = null;
    try {
      const res = await fetch(interactionsUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": key
        },
        body: JSON.stringify(interactionsBody)
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const text = extractTextFromInteraction(data);
        if (text) return text;
      } else {
        lastErr = data?.error?.message || `HTTP ${res.status}`;
        // Do not fallback on invalid API key (401/403)
        if (res.status === 401 || res.status === 403) {
          throw new Error(`Lỗi xác thực API Key (${res.status}): ${lastErr}`);
        }
      }
    } catch (e) {
      if (String(e.message || "").includes("Lỗi xác thực")) throw e;
      lastErr = e.message;
    }

    // 2. Fallback to generateContent REST endpoint (in case user uses a custom model or endpoint restriction)
    const gcUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const gcBody = {
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        ...(jsonSchema ? { responseMimeType: "application/json" } : {})
      }
    };
    const res2 = await fetch(gcUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key
      },
      body: JSON.stringify(gcBody)
    });
    const data2 = await res2.json().catch(() => ({}));
    if (!res2.ok) {
      const msg2 = data2?.error?.message || `HTTP ${res2.status}`;
      throw new Error(`Không gọi được Gemini (${model}): ${msg2}${lastErr ? ` | Interactions: ${lastErr}` : ""}`);
    }
    const text2 = extractTextFromInteraction(data2);
    if (!text2) throw new Error("Gemini không trả về nội dung văn bản.");
    return text2;
  }

  async function gradeEssayWithGemini(essayObj, userAnswer) {
    const rubricText = essayObj.rubric
      .map((r, i) => `${i + 1}. (${r.pts} điểm) ${r.text}`)
      .join("\n");

    const systemInstruction = `Bạn là giảng viên Khoa Công nghệ Thông tin (Trường ĐH Công nghệ - ĐHQGHN, UET) chấm bài thi cuối kỳ môn Mạng không dây (INT3303).
Phong cách chấm:
- Chấm công bằng, bám sát bản chất CNTT (cơ chế hoạt động, lý do tại sao, ưu/nhược điểm và đánh đổi); KHÔNG trừ điểm nếu sinh viên không ghi công thức ĐTVT nặng hay con số vụn khi câu hỏi không yêu cầu.
- Chấm sát từng tiêu chí trong Rubric, cộng tổng điểm làm tròn đến 0.25 điểm, không vượt quá ${essayObj.points} điểm.
- Luôn trả về DUY NHẤT một đối tượng JSON hợp lệ theo schema yêu cầu, viết bằng tiếng Việt rõ ràng, súc tích.`;

    const prompt = `ĐỀ BÀI (${essayObj.points} điểm — Mục ${essayObj.topic}):
${essayObj.question}

THANG ĐIỂM / RUBRIC CHẤM:
${rubricText}

ĐÁP ÁN THAM KHẢO NGẮN:
${essayObj.sampleAnswer}

BÀI LÀM CỦA SINH VIÊN:
"""
${userAnswer}
"""

Hãy chấm điểm chi tiết bài làm trên và trả về JSON gồm:
- score (number, từ 0 đến ${essayObj.points}, bước 0.25)
- verdict (string: "Xuất sắc" | "Khá tốt" | "Đạt yêu cầu" | "Cần bổ sung")
- criteria (array các object: { title, earned, max, status: "Đạt"|"Một phần"|"Chưa đạt", note })
- strengths (array string: các ý sinh viên làm tốt)
- missing (array string: các ý còn thiếu hoặc diễn đạt chưa rõ)
- mistakes (array string: các lỗi sai bản chất nếu có, để mảng rỗng nếu không sai)
- suggestion (string: 2–4 câu gợi ý cách bổ sung/sửa để đạt điểm tối đa).`;

    const schema = {
      type: "object",
      properties: {
        score: { type: "number" },
        verdict: { type: "string" },
        criteria: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              earned: { type: "number" },
              max: { type: "number" },
              status: { type: "string" },
              note: { type: "string" }
            },
            required: ["title", "earned", "max", "status", "note"]
          }
        },
        strengths: { type: "array", items: { type: "string" } },
        missing: { type: "array", items: { type: "string" } },
        mistakes: { type: "array", items: { type: "string" } },
        suggestion: { type: "string" }
      },
      required: ["score", "verdict", "criteria", "strengths", "missing", "mistakes", "suggestion"]
    };

    const raw = await callGemini({ systemInstruction, prompt, jsonSchema: schema });
    const parsed = parseJsonLoose(raw);
    parsed.score = Math.max(0, Math.min(essayObj.points, Math.round((Number(parsed.score) || 0) * 4) / 4));
    return parsed;
  }

  async function generateNewEssayWithGemini(topicId) {
    const topicObj = MKD_TOPICS.find(t => t.id === topicId) || MKD_TOPICS[Math.floor(Math.random() * MKD_TOPICS.length)];
    const theoryCtx = MKD_THEORY.filter(t => t.topic === topicObj.id).map(t => `${t.title}: ${t.points.join(" ")}`).join("\n");

    const systemInstruction = `Bạn là giảng viên Khoa CNTT (UET) ra đề thi cuối kỳ môn Mạng không dây (INT3303).
Hãy tạo 1 câu hỏi tự luận MỚI LẠ theo dạng tình huống thực tế, phản biện, hoặc đảo góc hỏi (KHÔNG chép lại câu hỏi học thuộc lòng đơn thuần, KHÔNG ra bài tính công thức ĐTVT nặng).
Trả về DUY NHẤT JSON hợp lệ bằng tiếng Việt.`;

    const prompt = `Chủ đề cần ra đề: ${topicObj.title}
Tóm tắt kiến thức thuộc phạm vi môn học:
${theoryCtx}

Hãy tạo 1 câu hỏi tự luận 3 điểm gồm các trường JSON:
- question (string: đề bài tình huống/phản biện rõ ràng, 2–4 câu)
- difficulty (string: "Vận dụng" hoặc "Phân tích sâu")
- hint (string: 1–2 câu gợi ý hướng tư duy)
- rubric (array đúng 3 hoặc 4 mục có tổng điểm = 3.0, mỗi mục { pts: number, text: string })
- sampleAnswer (string: đáp án mẫu súc tích, rõ ý, xuống dòng theo từng ý).`;

    const schema = {
      type: "object",
      properties: {
        question: { type: "string" },
        difficulty: { type: "string" },
        hint: { type: "string" },
        rubric: {
          type: "array",
          items: {
            type: "object",
            properties: {
              pts: { type: "number" },
              text: { type: "string" }
            },
            required: ["pts", "text"]
          }
        },
        sampleAnswer: { type: "string" }
      },
      required: ["question", "difficulty", "hint", "rubric", "sampleAnswer"]
    };

    const raw = await callGemini({ systemInstruction, prompt, jsonSchema: schema });
    const parsed = parseJsonLoose(raw);
    return {
      id: "ai_" + Date.now(),
      topic: topicObj.id,
      group: topicObj.group,
      points: 3,
      difficulty: parsed.difficulty || "Vận dụng",
      isAiGenerated: true,
      question: parsed.question,
      hint: parsed.hint,
      rubric: (parsed.rubric || []).map((r, i) => ({ id: "r" + (i + 1), pts: Number(r.pts) || 1, text: r.text })),
      sampleAnswer: parsed.sampleAnswer
    };
  }

  // ---------- HUB VIEW ----------
  function renderHub() {
    const mcqStats = loadJSON(LS.MCQ_STATS, {});
    const essayScores = loadJSON(LS.ESSAY_SCORES, {});
    const allEssays = getAllEssays();

    let attemptedMcq = 0, correctMcq = 0, wrongActive = 0;
    for (const q of MKD_MCQ) {
      const s = mcqStats[q.id];
      if (s && s.attempts > 0) {
        attemptedMcq++;
        if (s.lastCorrect) correctMcq++;
        if (s.wrongActive) wrongActive++;
      }
    }
    const gradedEssays = allEssays.filter(e => essayScores[e.id]);
    const avgEssayPct = gradedEssays.length
      ? Math.round(gradedEssays.reduce((acc, e) => acc + (essayScores[e.id].score / e.points) * 100, 0) / gradedEssays.length)
      : 0;

    document.getElementById("hubStats").innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Trắc nghiệm đã làm</div>
        <div class="stat-value">${attemptedMcq} / ${MKD_MCQ.length}</div>
        <div class="stat-sub">Đúng gần nhất: ${correctMcq} câu</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Sổ câu sai trắc nghiệm</div>
        <div class="stat-value" style="color:${wrongActive ? "var(--bad)" : "var(--c3)"};">${wrongActive}</div>
        <div class="stat-sub">${wrongActive ? "Cần ôn lại để xóa sổ" : "Sạch lỗi!"}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Tự luận đã luyện</div>
        <div class="stat-value">${gradedEssays.length} / ${allEssays.length}</div>
        <div class="stat-sub">Điểm TB: ${gradedEssays.length ? avgEssayPct + "%" : "—"}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Trạng thái Gemini AI</div>
        <div class="stat-value" style="font-size:17px;margin-top:4px;color:${getApiConfig().key ? "var(--c3)" : "var(--c2)"};">
          ${getApiConfig().key ? "Đã kết nối" : "Chưa nhập Key"}
        </div>
        <div class="stat-sub">${escapeHtml(getApiConfig().model)}</div>
      </div>
    `;

    document.getElementById("badgeMcqCount").textContent = `${MKD_MCQ.length} câu`;
    document.getElementById("badgeWrongCount").textContent = `${wrongActive} câu sai`;
    document.getElementById("badgeEssayCount").textContent = `${allEssays.length} câu`;

    const listEl = document.getElementById("topicProgressList");
    listEl.innerHTML = MKD_TOPICS.map(t => {
      const qs = MKD_MCQ.filter(q => q.topic === t.id);
      const done = qs.filter(q => mcqStats[q.id]?.attempts > 0).length;
      const right = qs.filter(q => mcqStats[q.id]?.lastCorrect).length;
      const es = allEssays.filter(e => e.topic === t.id);
      const esDone = es.filter(e => essayScores[e.id]).length;
      const pct = qs.length ? Math.round((right / qs.length) * 100) : 0;
      const fillClass = pct >= 75 ? "good" : pct >= 40 ? "warn" : "";
      return `
        <div class="topic-row">
          <div>
            <div class="topic-name">${escapeHtml(t.title)}</div>
            <div class="topic-meta">Trắc nghiệm: ${done}/${qs.length} (đúng ${right}) · Tự luận: ${esDone}/${es.length}</div>
          </div>
          <div>
            <div class="prog-track"><div class="prog-fill ${fillClass}" style="width:${pct}%"></div></div>
            <div class="topic-meta" style="text-align:right;">${pct}% đúng</div>
          </div>
          <div class="inline-row" style="gap:5px;">
            <button class="btn btn-sm" data-drill-mcq="${t.id}">TN</button>
            <button class="btn btn-sm" data-drill-essay="${t.id}">TL</button>
          </div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll("[data-drill-mcq]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mcqSelectedTopics = new Set([btn.dataset.drillMcq]);
        renderMcqTopicChips();
        switchView("mcq");
        startMcqQuiz(false);
      });
    });

    listEl.querySelectorAll("[data-drill-essay]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.essayMode = "practice";
        state.essayTopicFilter = btn.dataset.drillEssay;
        document.getElementById("essayTopicFilter").value = state.essayTopicFilter;
        state.activeEssayId = null;
        switchView("essay");
      });
    });
  }

  // ---------- MCQ VIEW ----------
  function renderMcqTopicChips() {
    const container = document.getElementById("mcqTopicChips");
    container.innerHTML = MKD_TOPICS.map(t => {
      const checked = state.mcqSelectedTopics.has(t.id);
      const count = MKD_MCQ.filter(q => q.topic === t.id).length;
      return `
        <label class="chip ${checked ? "selected" : ""}">
          <input type="checkbox" value="${t.id}" ${checked ? "checked" : ""} />
          <span>${escapeHtml(t.short)} (${count})</span>
        </label>
      `;
    }).join("");

    container.querySelectorAll("input[type=checkbox]").forEach(cb => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.mcqSelectedTopics.add(cb.value);
        else state.mcqSelectedTopics.delete(cb.value);
        cb.closest(".chip").classList.toggle("selected", cb.checked);
      });
    });

    const mcqStats = loadJSON(LS.MCQ_STATS, {});
    const wrongCount = MKD_MCQ.filter(q => mcqStats[q.id]?.wrongActive).length;
    const wrongBtn = document.getElementById("btnStartWrongQuiz");
    if (wrongCount > 0) {
      wrongBtn.style.display = "inline-flex";
      wrongBtn.textContent = `Làm sổ câu sai (${wrongCount})`;
    } else {
      wrongBtn.style.display = "none";
    }
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startMcqQuiz(onlyWrong = false) {
    const mcqStats = loadJSON(LS.MCQ_STATS, {});
    let pool;
    if (onlyWrong) {
      pool = MKD_MCQ.filter(q => mcqStats[q.id]?.wrongActive);
      if (!pool.length) {
        alert("Bạn chưa có câu sai nào trong sổ!");
        return;
      }
    } else {
      pool = MKD_MCQ.filter(q => state.mcqSelectedTopics.has(q.topic));
      if (!pool.length) {
        alert("Vui lòng chọn ít nhất 1 mục kiến thức.");
        return;
      }
      const prioritizeWeak = document.getElementById("mcqPrioritizeWeak").checked;
      const desired = parseInt(document.getElementById("mcqCountSelect").value, 10) || 10;
      if (prioritizeWeak) {
        const wrong = shuffle(pool.filter(q => mcqStats[q.id]?.wrongActive));
        const unseen = shuffle(pool.filter(q => !mcqStats[q.id]?.attempts));
        const rest = shuffle(pool.filter(q => mcqStats[q.id]?.attempts > 0 && !mcqStats[q.id]?.wrongActive));
        pool = [...wrong, ...unseen, ...rest].slice(0, desired);
      } else {
        pool = shuffle(pool).slice(0, desired);
      }
    }

    // Shuffle options per question while tracking correct index
    state.mcqCurrentSet = pool.map(q => {
      const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
      const shuffledOpts = shuffle(indexed);
      return {
        ...q,
        shuffledOptions: shuffledOpts.map(o => o.text),
        shuffledAnswer: shuffledOpts.findIndex(o => o.isCorrect)
      };
    });
    state.mcqAnswers = {};
    state.mcqSubmitted = false;
    state.mcqHintsShown = new Set();
    document.getElementById("mcqResultSummary").innerHTML = "";
    renderMcqQuestions();
  }

  function renderMcqQuestions() {
    const area = document.getElementById("mcqQuizArea");
    const sticky = document.getElementById("mcqStickyBar");
    if (!state.mcqCurrentSet.length) {
      area.innerHTML = `<div class="card muted">Chọn mục kiến thức và nhấn <strong>Bắt đầu làm bài</strong> để tạo đề trắc nghiệm.</div>`;
      sticky.style.display = "none";
      return;
    }

    const letters = ["A", "B", "C", "D"];
    area.innerHTML = state.mcqCurrentSet.map((q, qi) => {
      const picked = state.mcqAnswers[q.id];
      const showHint = state.mcqHintsShown.has(q.id);
      return `
        <article class="q-card" data-qid="${q.id}">
          <div class="q-head">
            <div class="inline-row">
              <span class="q-num">Câu ${qi + 1} / ${state.mcqCurrentSet.length}</span>
              <span class="pill-tag">${escapeHtml(topicLabel(q.topic))}</span>
            </div>
            ${!state.mcqSubmitted ? `<button class="btn btn-sm" data-hint="${q.id}">${showHint ? "Ẩn gợi ý" : "💡 Gợi ý"}</button>` : ""}
          </div>
          <p class="q-text">${escapeHtml(q.question)}</p>
          <div class="options-list">
            ${q.shuffledOptions.map((opt, oi) => {
              let cls = "";
              if (!state.mcqSubmitted) {
                if (picked === oi) cls = "selected";
              } else {
                if (oi === q.shuffledAnswer) cls = "correct";
                else if (picked === oi && oi !== q.shuffledAnswer) cls = "wrong";
              }
              return `
                <button class="opt-btn ${cls}" data-pick="${q.id}" data-opt="${oi}" ${state.mcqSubmitted ? "disabled" : ""}>
                  <span class="opt-letter">${letters[oi]}.</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${showHint && !state.mcqSubmitted ? `<div class="callout hint"><strong>Gợi ý tư duy:</strong> ${escapeHtml(q.hint)}</div>` : ""}
          ${state.mcqSubmitted ? `
            <div class="callout ${picked === q.shuffledAnswer ? "good" : "bad"}">
              <strong>${picked === q.shuffledAnswer ? "✓ Chính xác!" : `✗ Chưa đúng — Đáp án đúng: ${letters[q.shuffledAnswer]}`}</strong><br/>
              ${escapeHtml(q.explanation)}
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    area.querySelectorAll("[data-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.mcqSubmitted) return;
        state.mcqAnswers[btn.dataset.pick] = parseInt(btn.dataset.opt, 10);
        renderMcqQuestions();
      });
    });

    area.querySelectorAll("[data-hint]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.hint;
        if (state.mcqHintsShown.has(qid)) state.mcqHintsShown.delete(qid);
        else state.mcqHintsShown.add(qid);
        renderMcqQuestions();
      });
    });

    const answered = Object.keys(state.mcqAnswers).length;
    sticky.style.display = "flex";
    document.getElementById("mcqProgressText").textContent = `Đã chọn ${answered} / ${state.mcqCurrentSet.length} câu`;
    document.getElementById("mcqStatusHint").textContent = state.mcqSubmitted ? "Đã chấm điểm" : (answered < state.mcqCurrentSet.length ? "Còn câu chưa chọn" : "Sẵn sàng nộp bài");
    document.getElementById("btnSubmitMcq").disabled = state.mcqSubmitted;
  }

  function submitMcqQuiz() {
    if (state.mcqSubmitted || !state.mcqCurrentSet.length) return;
    const answered = Object.keys(state.mcqAnswers).length;
    if (answered < state.mcqCurrentSet.length) {
      const ok = confirm(`Bạn mới làm ${answered}/${state.mcqCurrentSet.length} câu. Vẫn muốn nộp bài và chấm điểm?`);
      if (!ok) return;
    }

    const mcqStats = loadJSON(LS.MCQ_STATS, {});
    let correct = 0;
    const wrongIds = [];
    for (const q of state.mcqCurrentSet) {
      const isRight = state.mcqAnswers[q.id] === q.shuffledAnswer;
      if (isRight) correct++;
      else wrongIds.push(q.id);

      const prev = mcqStats[q.id] || { attempts: 0, correct: 0, wrongActive: false, lastCorrect: false };
      prev.attempts += 1;
      if (isRight) {
        prev.correct += 1;
        prev.wrongActive = false;
        prev.lastCorrect = true;
      } else {
        prev.wrongActive = true;
        prev.lastCorrect = false;
      }
      mcqStats[q.id] = prev;
    }
    saveJSON(LS.MCQ_STATS, mcqStats);
    state.mcqSubmitted = true;

    const total = state.mcqCurrentSet.length;
    const score10 = ((correct / total) * 10).toFixed(2);
    document.getElementById("mcqResultSummary").innerHTML = `
      <div class="card" style="margin-bottom:14px;border-color:${correct / total >= 0.7 ? "var(--c3)" : "var(--c2)"};">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div>
            <h2 style="margin:0 0 4px;">Kết quả: ${correct} / ${total} câu đúng (${score10} / 10 điểm)</h2>
            <div class="muted">${wrongIds.length ? `Đã lưu ${wrongIds.length} câu sai vào sổ câu sai để ôn lại.` : "Xuất sắc! Bạn đúng trọn bộ đề này."}</div>
          </div>
          <div class="inline-row">
            ${wrongIds.length ? `<button class="btn btn-accent" id="btnRetryWrongNow">Làm lại ${wrongIds.length} câu vừa sai</button>` : ""}
            <button class="btn btn-primary" id="btnNextMcqSet">Làm đề mới</button>
          </div>
        </div>
      </div>
    `;
    const retryBtn = document.getElementById("btnRetryWrongNow");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        const subset = state.mcqCurrentSet.filter(q => wrongIds.includes(q.id));
        state.mcqCurrentSet = subset.map(q => {
          const orig = MKD_MCQ.find(x => x.id === q.id);
          const indexed = orig.options.map((text, idx) => ({ text, isCorrect: idx === orig.answer }));
          const shuffledOpts = shuffle(indexed);
          return {
            ...orig,
            shuffledOptions: shuffledOpts.map(o => o.text),
            shuffledAnswer: shuffledOpts.findIndex(o => o.isCorrect)
          };
        });
        state.mcqAnswers = {};
        state.mcqSubmitted = false;
        state.mcqHintsShown = new Set();
        document.getElementById("mcqResultSummary").innerHTML = "";
        renderMcqQuestions();
      });
    }
    document.getElementById("btnNextMcqSet").addEventListener("click", () => startMcqQuiz(false));

    renderMcqTopicChips();
    renderMcqQuestions();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- ESSAY PRACTICE & MOCK EXAM ----------
  function populateEssayFilter() {
    const sel = document.getElementById("essayTopicFilter");
    sel.innerHTML = `<option value="all">Tất cả các mục (${getAllEssays().length} câu)</option>` +
      MKD_TOPICS.map(t => {
        const c = getAllEssays().filter(e => e.topic === t.id).length;
        return `<option value="${t.id}">${escapeHtml(t.short)} (${c} câu)</option>`;
      }).join("");
    sel.value = state.essayTopicFilter;
  }

  function renderGradeResultHtml(grade, maxPoints) {
    const pct = maxPoints ? (grade.score / maxPoints) * 100 : 0;
    const badgeClass = pct >= 80 ? "green" : pct >= 55 ? "orange" : "red";
    return `
      <div class="grade-box">
        <div class="grade-header">
          <div>
            <div class="muted" style="font-size:12.5px;">KẾT QUẢ CHẤM BẰNG GEMINI AI</div>
            <div class="grade-score">${grade.score} / ${maxPoints} điểm</div>
          </div>
          <span class="pill-tag ${badgeClass}" style="font-size:13.5px;padding:4px 12px;">${escapeHtml(grade.verdict || "")}</span>
        </div>

        ${Array.isArray(grade.criteria) && grade.criteria.length ? `
          <strong>Chi tiết từng tiêu chí chấm:</strong>
          <div class="criteria-list">
            ${grade.criteria.map(c => {
              const stClass = c.status === "Đạt" ? "green" : c.status === "Một phần" ? "orange" : "red";
              return `
                <div class="criteria-row">
                  <div class="criteria-top">
                    <span>${escapeHtml(c.title)}</span>
                    <span class="pill-tag ${stClass}">${escapeHtml(c.status)} (${c.earned}/${c.max}đ)</span>
                  </div>
                  <div class="muted">${escapeHtml(c.note)}</div>
                </div>
              `;
            }).join("")}
          </div>
        ` : ""}

        ${grade.strengths?.length ? `
          <div class="callout good">
            <strong>Điểm làm tốt:</strong>
            <ul style="margin:4px 0 0;padding-left:18px;">${grade.strengths.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
        ` : ""}

        ${grade.missing?.length ? `
          <div class="callout hint">
            <strong>Ý còn thiếu / cần nói rõ hơn:</strong>
            <ul style="margin:4px 0 0;padding-left:18px;">${grade.missing.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
        ` : ""}

        ${grade.mistakes?.length ? `
          <div class="callout bad">
            <strong>Lỗi sai bản chất cần sửa:</strong>
            <ul style="margin:4px 0 0;padding-left:18px;">${grade.mistakes.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
        ` : ""}

        ${grade.suggestion ? `
          <div class="callout">
            <strong>Gợi ý cải thiện để ăn trọn điểm:</strong><br/>
            ${nl2br(grade.suggestion)}
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderEssayPractice() {
    document.getElementById("mockTimerBar").style.display = "none";
    document.getElementById("essayFilterBar").style.display = "block";
    document.getElementById("essayPracticeLayout").style.display = "grid";
    document.getElementById("mockExamWorkspace").style.display = "none";
    document.getElementById("btnModePractice").classList.add("btn-primary");
    document.getElementById("btnModeMock").classList.remove("btn-primary");

    populateEssayFilter();
    const all = getAllEssays();
    const filtered = state.essayTopicFilter === "all" ? all : all.filter(e => e.topic === state.essayTopicFilter);
    if (!filtered.length) {
      document.getElementById("essayList").innerHTML = "";
      document.getElementById("essayWorkspace").innerHTML = `<div class="card muted">Không có câu tự luận nào trong mục này.</div>`;
      return;
    }

    if (!state.activeEssayId || !filtered.some(e => e.id === state.activeEssayId)) {
      state.activeEssayId = filtered[0].id;
    }

    const savedScores = loadJSON(LS.ESSAY_SCORES, {});
    const listEl = document.getElementById("essayList");
    listEl.innerHTML = filtered.map((e, idx) => {
      const sc = savedScores[e.id];
      return `
        <button class="essay-item ${e.id === state.activeEssayId ? "active" : ""}" data-eid="${e.id}">
          <div class="essay-item-top">
            <span>${e.isAiGenerated ? "✨ AI · " : ""}Câu ${idx + 1} · ${escapeHtml(e.topic)} (${e.points}đ)</span>
            ${sc ? `<strong style="color:var(--c3);">${sc.score}/${e.points}đ</strong>` : `<span>${escapeHtml(e.difficulty)}</span>`}
          </div>
          <div class="essay-item-title">${escapeHtml(e.question)}</div>
        </button>
      `;
    }).join("");

    listEl.querySelectorAll("[data-eid]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeEssayId = btn.dataset.eid;
        renderEssayPractice();
      });
    });

    const cur = filtered.find(e => e.id === state.activeEssayId);
    const saved = savedScores[cur.id];
    const draft = state.essayDrafts[cur.id] ?? saved?.answer ?? "";
    const ws = document.getElementById("essayWorkspace");

    ws.innerHTML = `
      <div class="card">
        <div class="q-head">
          <div class="inline-row">
            <span class="pill-tag">${escapeHtml(topicLabel(cur.topic))}</span>
            <span class="pill-tag orange">${cur.points} điểm · ${escapeHtml(cur.difficulty)}</span>
            ${cur.isAiGenerated ? `<span class="pill-tag green">✨ Câu mới sinh bởi Gemini</span>` : ""}
          </div>
          <div class="inline-row">
            <button class="btn btn-sm" id="btnShowEssayHint">💡 Gợi ý hướng làm</button>
            <button class="btn btn-sm" id="btnShowEssaySample">📄 Đáp án &amp; Rubric</button>
          </div>
        </div>

        <p class="q-text" style="font-size:16px;">${escapeHtml(cur.question)}</p>

        <div id="essayHintBox" class="callout hint" style="display:none;margin-bottom:12px;">
          <strong>Gợi ý tư duy:</strong> ${escapeHtml(cur.hint)}
        </div>

        <textarea class="essay-textarea" id="essayAnswerBox" placeholder="Viết câu trả lời của bạn tại đây (nên trình bày theo từng ý gạch đầu dòng: Cơ chế → Lý do tại sao → Ưu/Nhược điểm & Đánh đổi)...">${escapeHtml(draft)}</textarea>

        <div class="essay-footer">
          <span class="muted" id="essayWordCount">0 từ</span>
          <div class="inline-row">
            <button class="btn btn-sm" id="btnSelfGradeToggle">☑ Tự chấm theo Rubric</button>
            <button class="btn btn-primary" id="btnGradeGemini">✨ Chấm bằng Gemini AI</button>
          </div>
        </div>

        <div id="essayErrorBox" class="callout bad" style="display:none;"></div>

        <!-- Self-grading fallback -->
        <div id="selfGradeBox" class="grade-box" style="display:none;">
          <strong>Tự chấm theo các ý Rubric (tích những ý bạn đã nêu đúng):</strong>
          <div class="criteria-list" style="margin-top:8px;">
            ${cur.rubric.map(r => `
              <label class="rubric-check">
                <input type="checkbox" data-rpts="${r.pts}" />
                <span><strong>(${r.pts}đ)</strong> ${escapeHtml(r.text)}</span>
              </label>
            `).join("")}
          </div>
          <div class="inline-row" style="justify-content:space-between;">
            <strong id="selfScorePreview">Tổng điểm tự chấm: 0 / ${cur.points} điểm</strong>
            <button class="btn btn-green btn-sm" id="btnSaveSelfGrade">Lưu điểm tự chấm</button>
          </div>
        </div>

        <!-- Sample answer box -->
        <div id="essaySampleBox" class="callout" style="display:none;margin-top:14px;">
          <strong>Thang điểm (Rubric):</strong>
          <ul style="margin:4px 0 10px;padding-left:18px;">
            ${cur.rubric.map(r => `<li><strong>(${r.pts}đ)</strong> ${escapeHtml(r.text)}</li>`).join("")}
          </ul>
          <strong>Đáp án tham khảo:</strong><br/>
          ${nl2br(cur.sampleAnswer)}
        </div>

        <!-- AI Grade Result -->
        <div id="essayGradeOutput">
          ${saved?.feedback ? renderGradeResultHtml(saved.feedback, cur.points) : (saved ? `<div class="callout good">Đã lưu điểm tự chấm: <strong>${saved.score} / ${cur.points} điểm</strong>.</div>` : "")}
        </div>
      </div>
    `;

    const textarea = document.getElementById("essayAnswerBox");
    const updateWordCount = () => {
      state.essayDrafts[cur.id] = textarea.value;
      const words = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
      document.getElementById("essayWordCount").textContent = `${words} từ`;
    };
    textarea.addEventListener("input", updateWordCount);
    updateWordCount();

    document.getElementById("btnShowEssayHint").addEventListener("click", () => {
      const box = document.getElementById("essayHintBox");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });
    document.getElementById("btnShowEssaySample").addEventListener("click", () => {
      const box = document.getElementById("essaySampleBox");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });

    // Self-grade handlers
    document.getElementById("btnSelfGradeToggle").addEventListener("click", () => {
      const box = document.getElementById("selfGradeBox");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });
    const selfChecks = ws.querySelectorAll("#selfGradeBox input[type=checkbox]");
    const calcSelf = () => {
      let sum = 0;
      selfChecks.forEach(c => { if (c.checked) sum += parseFloat(c.dataset.rpts) || 0; });
      sum = Math.min(cur.points, Math.round(sum * 4) / 4);
      document.getElementById("selfScorePreview").textContent = `Tổng điểm tự chấm: ${sum} / ${cur.points} điểm`;
      return sum;
    };
    selfChecks.forEach(c => c.addEventListener("change", calcSelf));
    document.getElementById("btnSaveSelfGrade").addEventListener("click", () => {
      const sc = calcSelf();
      const scores = loadJSON(LS.ESSAY_SCORES, {});
      scores[cur.id] = { score: sc, max: cur.points, answer: textarea.value, feedback: null, ts: Date.now() };
      saveJSON(LS.ESSAY_SCORES, scores);
      renderEssayPractice();
    });

    // Gemini AI Grading
    document.getElementById("btnGradeGemini").addEventListener("click", async () => {
      const ans = textarea.value.trim();
      const errBox = document.getElementById("essayErrorBox");
      errBox.style.display = "none";
      if (ans.length < 15) {
        errBox.textContent = "Bài làm quá ngắn! Hãy viết câu trả lời đầy đủ hơn trước khi gửi Gemini chấm.";
        errBox.style.display = "block";
        return;
      }
      if (!getApiConfig().key) {
        togglePopup("popApi");
        errBox.textContent = "Vui lòng nhập Gemini API Key ở bảng bên phải (hoặc dùng nút 'Tự chấm theo Rubric').";
        errBox.style.display = "block";
        return;
      }
      const btn = document.getElementById("btnGradeGemini");
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner"></span> Đang chấm bài...`;
      try {
        const result = await gradeEssayWithGemini(cur, ans);
        const scores = loadJSON(LS.ESSAY_SCORES, {});
        scores[cur.id] = { score: result.score, max: cur.points, answer: ans, feedback: result, ts: Date.now() };
        saveJSON(LS.ESSAY_SCORES, scores);
        document.getElementById("essayGradeOutput").innerHTML = renderGradeResultHtml(result, cur.points);
        renderEssayPractice();
      } catch (err) {
        errBox.textContent = err.message || "Có lỗi khi gọi Gemini API.";
        errBox.style.display = "block";
      } finally {
        btn.disabled = false;
        btn.textContent = "✨ Chấm bằng Gemini AI";
      }
    });
  }

  // ---------- MOCK EXAM (75 MINUTES, 3 QUESTIONS: 3đ + 3đ + 4đ = 10đ) ----------
  function buildMockExam() {
    const all = getAllEssays();
    const g1 = shuffle(all.filter(e => e.group === 1))[0];
    const g3 = shuffle(all.filter(e => e.group === 3))[0];
    const g2 = shuffle(all.filter(e => e.group === 2))[0];
    // Standardize mock weights: 3 + 3 + 4 = 10 points (like UET CK 2024–2026)
    state.mockQuestions = [
      { ...g1, mockPoints: 3 },
      { ...g3, mockPoints: 3 },
      { ...g2, mockPoints: 4 }
    ];
    state.mockDrafts = {};
    state.mockResults = {};
    state.mockSeconds = 75 * 60;
    startMockTimer();
    renderMockExam();
  }

  function startMockTimer() {
    clearInterval(state.mockInterval);
    state.mockRunning = true;
    document.getElementById("btnToggleTimer").textContent = "Tạm dừng";
    updateTimerDisplay();
    state.mockInterval = setInterval(() => {
      if (!state.mockRunning) return;
      if (state.mockSeconds > 0) {
        state.mockSeconds -= 1;
        updateTimerDisplay();
      } else {
        state.mockRunning = false;
        clearInterval(state.mockInterval);
        alert("Hết giờ làm bài (75 phút)! Bạn có thể nhấn 'Chấm cả 3 câu bằng Gemini' để xem điểm.");
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const m = Math.floor(state.mockSeconds / 60);
    const s = state.mockSeconds % 60;
    const el = document.getElementById("mockTimerClock");
    el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("urgent", state.mockSeconds <= 300);
  }

  function renderMockExam() {
    document.getElementById("mockTimerBar").style.display = "flex";
    document.getElementById("essayFilterBar").style.display = "none";
    document.getElementById("essayPracticeLayout").style.display = "none";
    document.getElementById("mockExamWorkspace").style.display = "block";
    document.getElementById("btnModePractice").classList.remove("btn-primary");
    document.getElementById("btnModeMock").classList.add("btn-primary");

    if (!state.mockQuestions.length) {
      buildMockExam();
      return;
    }

    const locked = state.mockLockHints;
    const totalEarned = state.mockQuestions.reduce((acc, q) => acc + (state.mockResults[q.id]?.score || 0), 0);
    const allGraded = state.mockQuestions.every(q => state.mockResults[q.id]);

    const area = document.getElementById("mockExamWorkspace");
    area.innerHTML = `
      ${allGraded ? `
        <div class="card" style="margin-bottom:14px;border-color:var(--c3);">
          <h2 style="margin:0 0 4px;">Tổng điểm Đề thi thử: ${totalEarned.toFixed(2)} / 10.00 điểm</h2>
          <div class="muted">Xem nhận xét chi tiết của Gemini ở từng câu bên dưới.</div>
        </div>
      ` : ""}
      ${state.mockQuestions.map((q, idx) => {
        const res = state.mockResults[q.id];
        return `
          <div class="q-card">
            <div class="q-head">
              <div class="inline-row">
                <span class="q-num">Câu ${idx + 1} (${q.mockPoints} điểm)</span>
                <span class="pill-tag">${escapeHtml(topicLabel(q.topic))}</span>
              </div>
              <div class="inline-row">
                ${!locked ? `<button class="btn btn-sm" data-mhint="${idx}">💡 Gợi ý</button>` : `<span class="muted">Gợi ý đang khóa</span>`}
                ${!locked ? `<button class="btn btn-sm" data-msample="${idx}">📄 Đáp án mẫu</button>` : ""}
                <button class="btn btn-sm btn-primary" data-mgrade="${idx}">✨ Chấm câu ${idx + 1}</button>
              </div>
            </div>
            <p class="q-text">${escapeHtml(q.question)}</p>
            <div id="mhint-${idx}" class="callout hint" style="display:none;margin-bottom:10px;">${escapeHtml(q.hint)}</div>
            <textarea class="essay-textarea" data-mdraft="${q.id}" style="min-height:160px;" placeholder="Nhập bài làm Câu ${idx + 1}...">${escapeHtml(state.mockDrafts[q.id] || "")}</textarea>
            <div id="merr-${idx}" class="callout bad" style="display:none;"></div>
            <div id="msample-${idx}" class="callout" style="display:none;margin-top:10px;">
              <strong>Đáp án tham khảo:</strong><br/>${nl2br(q.sampleAnswer)}
            </div>
            <div id="mres-${idx}">${res ? renderGradeResultHtml(res, q.mockPoints) : ""}</div>
          </div>
        `;
      }).join("")}
    `;

    area.querySelectorAll("[data-mdraft]").forEach(ta => {
      ta.addEventListener("input", () => { state.mockDrafts[ta.dataset.mdraft] = ta.value; });
    });
    area.querySelectorAll("[data-mhint]").forEach(btn => {
      btn.addEventListener("click", () => {
        const el = document.getElementById("mhint-" + btn.dataset.mhint);
        el.style.display = el.style.display === "none" ? "block" : "none";
      });
    });
    area.querySelectorAll("[data-msample]").forEach(btn => {
      btn.addEventListener("click", () => {
        const el = document.getElementById("msample-" + btn.dataset.msample);
        el.style.display = el.style.display === "none" ? "block" : "none";
      });
    });
    area.querySelectorAll("[data-mgrade]").forEach(btn => {
      btn.addEventListener("click", async () => {
        await gradeSingleMockQuestion(parseInt(btn.dataset.mgrade, 10), btn);
      });
    });
  }

  async function gradeSingleMockQuestion(idx, btn) {
    const q = state.mockQuestions[idx];
    const ans = (state.mockDrafts[q.id] || "").trim();
    const errEl = document.getElementById("merr-" + idx);
    errEl.style.display = "none";
    if (ans.length < 15) {
      errEl.textContent = `Câu ${idx + 1} chưa có nội dung đủ dài để chấm.`;
      errEl.style.display = "block";
      return;
    }
    if (!getApiConfig().key) {
      togglePopup("popApi");
      errEl.textContent = "Vui lòng cấu hình Gemini API Key ở góc trên bên phải.";
      errEl.style.display = "block";
      return;
    }
    const origText = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spinner"></span> Đang chấm...`; }
    try {
      // Scale rubric proportionally to mockPoints
      const ratio = q.mockPoints / q.points;
      const scaledQ = {
        ...q,
        points: q.mockPoints,
        rubric: q.rubric.map(r => ({ ...r, pts: Math.round(r.pts * ratio * 4) / 4 }))
      };
      const result = await gradeEssayWithGemini(scaledQ, ans);
      state.mockResults[q.id] = result;
      renderMockExam();
    } catch (e) {
      errEl.textContent = e.message || "Lỗi gọi Gemini.";
      errEl.style.display = "block";
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = origText; }
    }
  }

  // ---------- Event Wiring ----------
  function init() {
    initTheme();

    // Populate theory popup filter
    const tf = document.getElementById("theoryFilter");
    tf.innerHTML = `<option value="all">Tất cả mục (1a–3c)</option>` +
      MKD_TOPICS.map(t => `<option value="${t.id}">${escapeHtml(t.short)}</option>`).join("");
    tf.addEventListener("change", renderTheoryPopup);
    document.getElementById("theorySearch").addEventListener("input", renderTheoryPopup);
    document.getElementById("formulaSearch").addEventListener("input", renderFormulaPopup);
    renderTheoryPopup();
    renderFormulaPopup();

    // Load API config into modal
    const cfg = getApiConfig();
    document.getElementById("apiKeyInput").value = cfg.key;
    document.getElementById("apiModelSelect").value = cfg.sel;
    document.getElementById("apiCustomModel").value = cfg.custom;
    document.getElementById("apiCustomModel").style.display = cfg.sel === "custom" ? "block" : "none";
    updateToolButtons();

    document.getElementById("apiModelSelect").addEventListener("change", (e) => {
      document.getElementById("apiCustomModel").style.display = e.target.value === "custom" ? "block" : "none";
    });
    document.getElementById("btnToggleKeyVis").addEventListener("click", (e) => {
      const inp = document.getElementById("apiKeyInput");
      inp.type = inp.type === "password" ? "text" : "password";
      e.target.textContent = inp.type === "password" ? "Hiện" : "Ẩn";
    });
    document.getElementById("btnSaveApi").addEventListener("click", () => {
      localStorage.setItem(LS.API_KEY, document.getElementById("apiKeyInput").value.trim());
      localStorage.setItem(LS.API_MODEL, document.getElementById("apiModelSelect").value);
      localStorage.setItem(LS.CUSTOM_MODEL, document.getElementById("apiCustomModel").value.trim());
      updateToolButtons();
      renderHub();
      document.getElementById("apiTestResult").innerHTML = `<span style="color:var(--c3);font-weight:600;">✓ Đã lưu cấu hình API Key trên trình duyệt.</span>`;
    });
    document.getElementById("btnClearApi").addEventListener("click", () => {
      localStorage.removeItem(LS.API_KEY);
      document.getElementById("apiKeyInput").value = "";
      updateToolButtons();
      renderHub();
      document.getElementById("apiTestResult").textContent = "Đã xóa API Key khỏi trình duyệt.";
    });
    document.getElementById("btnTestApi").addEventListener("click", async () => {
      // Auto-save current input before testing
      localStorage.setItem(LS.API_KEY, document.getElementById("apiKeyInput").value.trim());
      localStorage.setItem(LS.API_MODEL, document.getElementById("apiModelSelect").value);
      localStorage.setItem(LS.CUSTOM_MODEL, document.getElementById("apiCustomModel").value.trim());
      updateToolButtons();
      const out = document.getElementById("apiTestResult");
      out.textContent = "Đang kiểm tra kết nối tới Gemini...";
      try {
        const reply = await callGemini({
          systemInstruction: "Trả lời thật ngắn gọn bằng tiếng Việt.",
          prompt: "Chào bạn, hãy trả lời đúng 1 câu ngắn xác nhận kết nối thành công."
        });
        out.innerHTML = `<span style="color:var(--c3);font-weight:600;">✓ Kết nối thành công (${escapeHtml(getApiConfig().model)}):</span> ${escapeHtml(reply)}`;
      } catch (e) {
        out.innerHTML = `<span style="color:var(--bad);font-weight:600;">✗ Lỗi:</span> ${escapeHtml(e.message)}`;
      }
    });

    // Topbar buttons
    document.getElementById("goHome").addEventListener("click", () => switchView("hub"));
    document.querySelectorAll(".nav-pill").forEach(p => p.addEventListener("click", () => switchView(p.dataset.view)));
    document.getElementById("btnTheory").addEventListener("click", () => togglePopup("popTheory"));
    document.getElementById("btnFormula").addEventListener("click", () => togglePopup("popFormula"));
    document.getElementById("btnApi").addEventListener("click", () => togglePopup("popApi"));
    document.getElementById("btnTheme").addEventListener("click", toggleTheme);
    document.querySelectorAll("[data-close]").forEach(b => {
      b.addEventListener("click", () => {
        document.getElementById(b.dataset.close).classList.remove("open");
        updateToolButtons();
      });
    });

    // Hub quick actions
    document.getElementById("quickMcq").addEventListener("click", () => {
      switchView("mcq");
      if (!state.mcqCurrentSet.length) startMcqQuiz(false);
    });
    document.getElementById("quickWrongMcq").addEventListener("click", () => {
      switchView("mcq");
      startMcqQuiz(true);
    });
    document.getElementById("quickEssay").addEventListener("click", () => {
      state.essayMode = "practice";
      switchView("essay");
    });
    document.getElementById("quickMockExam").addEventListener("click", () => {
      state.essayMode = "mock";
      switchView("essay");
      buildMockExam();
    });
    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ lịch sử làm bài trắc nghiệm, sổ câu sai và điểm tự luận?")) return;
      localStorage.removeItem(LS.MCQ_STATS);
      localStorage.removeItem(LS.ESSAY_SCORES);
      renderHub();
      renderMcqTopicChips();
    });

    // MCQ controls
    renderMcqTopicChips();
    document.getElementById("mcqSelectAll").addEventListener("click", () => {
      state.mcqSelectedTopics = new Set(MKD_TOPICS.map(t => t.id));
      renderMcqTopicChips();
    });
    document.getElementById("mcqSelectNone").addEventListener("click", () => {
      state.mcqSelectedTopics = new Set();
      renderMcqTopicChips();
    });
    document.getElementById("btnStartMcq").addEventListener("click", () => startMcqQuiz(false));
    document.getElementById("btnStartWrongQuiz").addEventListener("click", () => startMcqQuiz(true));
    document.getElementById("btnSubmitMcq").addEventListener("click", submitMcqQuiz);
    document.getElementById("btnMcqNewSet").addEventListener("click", () => startMcqQuiz(false));

    // Essay controls
    document.getElementById("btnModePractice").addEventListener("click", () => {
      state.essayMode = "practice";
      renderEssayPractice();
    });
    document.getElementById("btnModeMock").addEventListener("click", () => {
      state.essayMode = "mock";
      if (!state.mockQuestions.length) buildMockExam();
      else renderMockExam();
    });
    document.getElementById("essayTopicFilter").addEventListener("change", (e) => {
      state.essayTopicFilter = e.target.value;
      state.activeEssayId = null;
      renderEssayPractice();
    });
    document.getElementById("btnRandomEssay").addEventListener("click", () => {
      const all = getAllEssays();
      const filtered = state.essayTopicFilter === "all" ? all : all.filter(e => e.topic === state.essayTopicFilter);
      if (!filtered.length) return;
      const pick = filtered[Math.floor(Math.random() * filtered.length)];
      state.activeEssayId = pick.id;
      renderEssayPractice();
    });
    document.getElementById("btnGenAiEssay").addEventListener("click", async () => {
      if (!getApiConfig().key) {
        togglePopup("popApi");
        alert("Hãy nhập Gemini API Key để sinh câu hỏi tự luận đảo góc mới.");
        return;
      }
      const btn = document.getElementById("btnGenAiEssay");
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner"></span> Đang sinh câu mới...`;
      try {
        const chosenTopic = state.essayTopicFilter === "all" ? null : state.essayTopicFilter;
        const newQ = await generateNewEssayWithGemini(chosenTopic);
        const savedAi = loadJSON(LS.AI_ESSAYS, []);
        savedAi.unshift(newQ);
        saveJSON(LS.AI_ESSAYS, savedAi);
        state.activeEssayId = newQ.id;
        renderEssayPractice();
      } catch (e) {
        alert("Không sinh được câu hỏi mới: " + (e.message || e));
      } finally {
        btn.disabled = false;
        btn.textContent = "✨ Sinh câu hỏi đảo góc mới (Gemini)";
      }
    });

    // Mock exam controls
    document.getElementById("btnNewMock").addEventListener("click", () => {
      if (confirm("Tạo đề thi thử mới (3 câu ngẫu nhiên) và đặt lại đồng hồ 75 phút?")) buildMockExam();
    });
    document.getElementById("btnToggleTimer").addEventListener("click", (e) => {
      state.mockRunning = !state.mockRunning;
      e.target.textContent = state.mockRunning ? "Tạm dừng" : "Tiếp tục";
    });
    document.getElementById("chkLockHints").addEventListener("change", (e) => {
      state.mockLockHints = e.target.checked;
      renderMockExam();
    });
    document.getElementById("btnGradeAllMock").addEventListener("click", async () => {
      if (!getApiConfig().key) {
        togglePopup("popApi");
        alert("Vui lòng nhập Gemini API Key trước khi chấm toàn bộ đề thi thử.");
        return;
      }
      const btn = document.getElementById("btnGradeAllMock");
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner"></span> Đang chấm cả 3 câu...`;
      try {
        for (let i = 0; i < state.mockQuestions.length; i++) {
          const q = state.mockQuestions[i];
          if ((state.mockDrafts[q.id] || "").trim().length >= 15) {
            await gradeSingleMockQuestion(i, null);
          }
        }
      } finally {
        btn.disabled = false;
        btn.textContent = "✨ Chấm cả 3 câu bằng Gemini";
      }
    });

    renderHub();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
