(() => {
  "use strict";

  const els = {
    grid: document.getElementById("learningGrid"),
    slideStage: document.getElementById("slideStage"),
    hotspot: document.getElementById("planningHotspot"),
    toolbar: document.getElementById("hotspotToolbar"),
    openTutor: document.getElementById("openTutorButton"),
    closeTutor: document.getElementById("closeTutorButton"),
    tutorPanel: document.getElementById("tutorPanel"),
    tutorContent: document.getElementById("tutorContent"),
    progressBars: document.querySelectorAll(".step-bar"),
    progressLabel: document.getElementById("tutorProgressLabel"),
    reset: document.getElementById("resetButton"),
    help: document.getElementById("helpButton"),
    toast: document.getElementById("toast"),
    liveRegion: document.getElementById("liveRegion"),
    testingPanel: document.getElementById("testingPanel")
  };

  const state = {
    panelOpen: false,
    contextSelected: false,
    screen: "intro",
    learnerQuestion: "",
    choice: "",
    evidenceOpen: false,
    explanationVariant: "looping",
    explanationTone: "",
    toastTimer: null,
    returnFlashTimer: null
  };

  const diagnosticChoices = {
    A: "Planning dùng để làm gì?",
    B: "Vì sao Planning có thể gây looping?",
    C: "Mình chưa chắc mình chưa hiểu phần nào."
  };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));

  function announce(message) {
    els.liveRegion.textContent = "";
    window.setTimeout(() => { els.liveRegion.textContent = message; }, 25);
  }

  function showToast(message) {
    window.clearTimeout(state.toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("visible");
    state.toastTimer = window.setTimeout(() => els.toast.classList.remove("visible"), 2400);
  }

  function syncShell() {
    els.grid.classList.toggle("panel-open", state.panelOpen);
    els.tutorPanel.setAttribute("aria-hidden", String(!state.panelOpen));
    els.slideStage.classList.toggle("has-selection", state.contextSelected);
    els.hotspot.setAttribute("aria-pressed", String(state.contextSelected));
  }

  function setProgress(step) {
    els.progressBars.forEach((bar, index) => bar.classList.toggle("active", index < step));
    els.progressLabel.textContent = `${Math.min(step, 3)} / 3`;
  }

  function optionCard(letter, label, action, value = letter, selected = false) {
    return `<button class="option-card" type="button" data-action="${action}" data-value="${escapeHtml(value)}" aria-pressed="${selected}"><span class="option-letter">${letter}</span><span>${label}</span></button>`;
  }

  function evidenceMarkup() {
    return `
      <div class="evidence-row">
        <span class="evidence-label">AI đang dựa trên:</span>
        <span class="evidence-check">✓ Nội dung bạn chọn</span>
        <span class="evidence-check">✓ Câu trả lời của bạn</span>
        <button class="evidence-link" type="button" data-action="toggle-evidence" aria-expanded="${state.evidenceOpen}">Chi tiết</button>
      </div>
      <div class="evidence-popover ${state.evidenceOpen ? "visible" : ""}" role="note">
        <strong>AI sử dụng:</strong>
        <ul>
          <li>nội dung bạn chọn;</li>
          <li>câu trả lời của bạn.</li>
        </ul>
        AI có thể hiểu sai điểm bạn đang vướng.
        <br /><button class="quiet-button" type="button" data-action="toggle-evidence">Đã hiểu</button>
      </div>`;
  }

  function renderIntro() {
    setProgress(1);
    return `
      <section>
        <div class="step-label">Trước khi giải thích</div>
        <h3>Bạn đang chưa rõ điều gì?</h3>
        <p class="intro-copy">Để giải thích đúng phần bạn cần, AI có thể hỏi thêm 1–2 câu ngắn trước khi giải thích.</p>
        <div class="context-card">
          <span class="context-card-icon" aria-hidden="true">⌖</span>
          <div>
            <small>Đang hỏi về</small>
            <strong>Planning — steps / policies</strong>
            <div class="context-meta">Slide: AI System = Model + Context + Planning + Tools</div>
          </div>
        </div>
        <label class="sr-only" for="learnerQuestion">Mô tả điều bạn chưa rõ</label>
        <textarea id="learnerQuestion" placeholder="Mình chưa hiểu tại sao Planning lại có thể gây looping.">${escapeHtml(state.learnerQuestion)}</textarea>
        <button class="sample-button" type="button" data-action="suggestion">Dùng câu hỏi mẫu</button>
        <div class="tutor-actions">
          <button class="primary-button" type="button" data-action="submit-question">Giúp tôi làm rõ</button>
          <button class="secondary-button" type="button" data-action="close">Đóng</button>
        </div>
        <p class="tutor-note">AI chỉ đang suy luận và có thể hiểu sai điểm bạn đang vướng.</p>
      </section>`;
  }

  function renderLoading() {
    setProgress(1);
    return `
      <div class="loading-state" role="status">
        <div>
          <div class="thinking-mark" aria-hidden="true">✦</div>
          <p>Đang xem phần bạn chọn và câu hỏi<span class="thinking-dots" aria-hidden="true"><i></i><i></i><i></i></span></p>
        </div>
      </div>`;
  }

  function renderDiagnosis() {
    setProgress(2);
    return `
      <section>
        <div class="step-label">AI Diagnostic · Câu hỏi 1 / 1</div>
        <h4>Để giải thích đúng phần bạn cần, mình muốn hiểu rõ hơn điểm đang vướng.</h4>
        <p class="question-copy">Bạn đang chưa rõ điều nào nhất?</p>
        <div class="option-list" role="radiogroup" aria-label="Điểm đang chưa rõ">
          ${optionCard("A", diagnosticChoices.A, "diagnostic-choice", "A", state.choice === "A")}
          ${optionCard("B", diagnosticChoices.B, "diagnostic-choice", "B", state.choice === "B")}
          ${optionCard("C", diagnosticChoices.C, "diagnostic-choice", "C", state.choice === "C")}
        </div>
        <p class="tutor-note">AI sẽ dùng câu trả lời này để điều chỉnh explanation. Bạn có thể sửa AI ở bước tiếp theo.</p>
      </section>`;
  }

  function renderConfirm() {
    setProgress(2);
    const inference = state.choice === "B"
      ? "Based on phần Planning bạn chọn và câu trả lời của bạn, có vẻ bạn đã hiểu vai trò của Planning nhưng đang chưa rõ vì sao nó có thể gây looping. Có đúng không?"
      : state.choice === "A"
        ? "Based on phần Planning bạn chọn và câu trả lời của bạn, có vẻ bạn đang cần hiểu Planning dùng để làm gì trước khi đi vào failure mode. Có đúng không?"
        : "Based on phần Planning bạn chọn và câu trả lời của bạn, có vẻ bạn vẫn đang xác định xem điểm vướng nằm ở vai trò của Planning hay failure mode. Có đúng không?";
    return `
      <section>
        <div class="step-label">AI Inference · Bạn quyết định</div>
        <h4>Đây là suy luận của mình — bạn kiểm tra giúp nhé.</h4>
        <div class="inference-block"><p>${inference}</p></div>
        <span class="hypothesis-tag">Một suy luận để bạn xác nhận</span>
        ${evidenceMarkup()}
        <div class="confirm-actions">
          <button class="primary-button" type="button" data-action="confirm">Đúng, giải thích phần này</button>
          <button class="secondary-button" type="button" data-action="correct">Không phải, tôi đang vướng chỗ khác</button>
          <button class="quiet-button" type="button" data-action="explain-direct">Giải thích luôn</button>
        </div>
      </section>`;
  }

  function resultBody() {
    const isLooping = state.explanationVariant === "looping";
    const adjustedNote = state.explanationTone === "simple"
      ? "Mình sẽ nói ngắn hơn: Planning cần biết bước tiếp theo và điều kiện dừng. Nếu thiếu điều kiện dừng, hệ thống có thể lặp."
      : state.explanationTone === "everyday"
        ? "Hãy hình dung Planning như người đang tìm một món đồ: cần có cách biết khi nào đủ và khi nào nên dừng."
        : state.explanationTone === "steps"
          ? "Mình tách thành 3 bước: chọn bước tiếp theo → kiểm tra trạng thái → tiếp tục hoặc dừng."
          : "";

    let title = "Vì sao Planning có thể bị looping?";
    let body = `
      <p class="explanation">Trong AI system, Planning là bước hệ thống quyết định nên làm gì tiếp theo dựa trên mục tiêu và trạng thái hiện tại.</p>
      <div class="flow-card" aria-label="Flow của một task"><div class="flow-step"><strong>Goal</strong><span>Mục tiêu</span></div><div class="flow-arrow">↓</div><div class="flow-step"><strong>Choose next step</strong><span>Chọn bước tiếp theo</span></div><div></div><div class="flow-arrow">↓</div><div class="flow-step"><strong>Check state</strong><span>Kiểm tra trạng thái</span></div><div></div><div class="flow-arrow">↓</div><div class="flow-step"><strong>Continue / Stop</strong><span>Tiếp tục hoặc dừng</span></div></div>
      <p class="explanation">Ví dụ một task có thể đi theo flow:</p>
      <div class="flow-card"><div class="flow-step"><strong>Tìm dữ liệu</strong></div><div class="flow-arrow">→</div><div class="flow-step"><strong>Kiểm tra dữ liệu</strong></div><div class="flow-arrow">→</div><div class="flow-step"><strong>Nếu thiếu thì tìm thêm</strong></div></div>
      <p class="explanation">Nếu hệ thống không có điều kiện dừng rõ ràng, nó có thể liên tục nghĩ:</p>
      <div class="loop-card"><span>‘Dữ liệu chưa đủ’ → tìm thêm → vẫn chưa chắc → tìm thêm → ...</span><span class="loop-symbol">↺</span></div>
      <p class="explanation">Khi đó hệ thống rơi vào looping. Vì vậy Planning thường cần các control như:</p>
      <ul class="control-list"><li>Step limit</li><li>Policy rõ</li><li>Approval ở một số bước</li></ul>`;

    if (state.explanationVariant === "role") {
      title = "Planning trong AI system làm gì?";
      body = `<p class="explanation">Planning giúp hệ thống chuyển mục tiêu thành một chuỗi bước có thứ tự: cần làm gì trước, kiểm tra kết quả ra sao và khi nào dừng lại.</p><div class="flow-card"><div class="flow-step"><strong>Hiểu yêu cầu</strong></div><div class="flow-arrow">→</div><div class="flow-step"><strong>Chia nhỏ task</strong></div><div class="flow-arrow">→</div><div class="flow-step"><strong>Thực hiện &amp; kiểm tra</strong></div></div><p class="explanation">Planning không phải Model tự sinh câu trả lời; nó giúp hệ thống tổ chức hành động và áp dụng policy.</p>`;
    } else if (state.explanationVariant === "system") {
      title = "Planning liên quan gì tới hệ thống?";
      body = `<p class="explanation">Planning nằm giữa mục tiêu của hệ thống và các hành động cụ thể. Orchestrator dùng logic hệ thống để thực thi các bước đã chọn, kết hợp Context để biết trạng thái và Tools để hành động.</p><div class="flow-card"><div class="flow-step"><strong>Planning</strong><span>chọn bước</span></div><div class="flow-arrow">→</div><div class="flow-step"><strong>Orchestrator</strong><span>điều phối</span></div><div class="flow-arrow">→</div><div class="flow-step"><strong>Tools / Context</strong><span>hành động &amp; thông tin</span></div></div><p class="explanation">Nếu policy không rõ, các thành phần này có thể phối hợp sai hướng hoặc tiếp tục khi không còn cần thiết.</p>`;
    }

    return { title, body, adjustedNote };
  }

  function renderResult() {
    setProgress(3);
    const result = resultBody();
    return `
      <section>
        <div class="step-label">Giải thích phù hợp với điểm vướng</div>
        <div class="result-heading"><h4>${result.title}</h4><span class="result-source">⌖ Planning — steps / policies</span></div>
        ${result.adjustedNote ? `<p class="adjusted-note">${result.adjustedNote}</p>` : ""}
        ${result.body}
        <div class="linkage-card" aria-label="Liên hệ với slide">
          <div class="linkage-row"><span>Planning</span><strong>→ steps / policies</strong></div>
          <div class="linkage-row"><span>Failure mode</span><strong>→ loops / bad policy</strong></div>
          <div class="linkage-row"><span>Control</span><strong>→ step limit / policy / approvals</strong></div>
        </div>
        <div class="result-actions">
          <button class="primary-button" type="button" data-action="understood">Đã hiểu</button>
          <button class="secondary-button" type="button" data-action="still-not">Vẫn chưa hiểu</button>
          <button class="secondary-button" type="button" data-action="other-example">Cho ví dụ khác</button>
          <button class="secondary-button" type="button" data-action="wrong-place">Không phải chỗ mình vướng</button>
          <button class="quiet-button" type="button" data-action="close">Đóng và quay lại bài</button>
        </div>
      </section>`;
  }

  function renderDeeper() {
    setProgress(3);
    return `<section><div class="step-label">Điều chỉnh cách giải thích</div><h4>Thử một cách khác nhé.</h4><p class="question-copy">Bạn muốn mình thử theo cách nào?</p><div class="sub-options option-list">${optionCard("1", "Giải thích đơn giản hơn", "deeper-choice", "simple")}${optionCard("2", "Dùng ví dụ đời thường", "deeper-choice", "everyday")}${optionCard("3", "Giải thích từng bước", "deeper-choice", "steps")}</div><button class="skip-link" type="button" data-action="back-result">Quay lại phần giải thích</button></section>`;
  }

  function renderExample() {
    setProgress(3);
    return `<section><div class="step-label">Ví dụ khác</div><h4>Looping giống như bạn nhờ một người tìm chiếc bút.</h4><div class="alternative-example">Người đó tìm, không chắc đã đủ, lại tìm tiếp, quay lại kiểm tra, rồi tiếp tục tìm... Nếu không có quy tắc dừng, quá trình cứ lặp lại.<br /><br /><strong>Step limit</strong> và <strong>approval</strong> đóng vai trò như quy tắc dừng hoặc yêu cầu người thật quyết định.</div><p class="explanation">Trong AI system, các control này giúp Planning biết khi nào nên dừng hoặc cần con người can thiệp.</p><button class="primary-button" type="button" data-action="back-result">Quay lại phần giải thích</button></section>`;
  }

  function renderDone() {
    setProgress(3);
    return `<section><div class="step-label">Đã ghi nhận</div><h4>✓ Đã hiểu phần này</h4><div class="success-state"><span class="success-check">✓</span><span>Bạn có thể tiếp tục bài học.</span></div><button class="primary-button" type="button" data-action="return-slide">Quay lại slide</button></section>`;
  }

  function renderTutor() {
    syncShell();
    if (!state.panelOpen) return;
    const templates = { intro: renderIntro, loading: renderLoading, diagnosis: renderDiagnosis, confirm: renderConfirm, result: renderResult, deeper: renderDeeper, example: renderExample, done: renderDone };
    els.tutorContent.innerHTML = templates[state.screen]();
    bindDynamicActions();
  }

  function openPanel() {
    state.panelOpen = true;
    state.contextSelected = true;
    state.screen = "intro";
    state.evidenceOpen = false;
    renderTutor();
    announce("AI Tutor đã mở. Hãy mô tả điều bạn chưa rõ.");
    window.setTimeout(() => document.getElementById("learnerQuestion")?.focus(), 80);
  }

  function closePanel(withHighlight = false) {
    state.panelOpen = false;
    state.contextSelected = false;
    renderTutor();
    if (withHighlight) {
      window.clearTimeout(state.returnFlashTimer);
      els.hotspot.classList.add("return-flash");
      state.returnFlashTimer = window.setTimeout(() => els.hotspot.classList.remove("return-flash"), 820);
    }
    announce("AI Tutor đã đóng. Bạn đang quay lại đúng slide đang học.");
  }

  function submitQuestion() {
    const input = document.getElementById("learnerQuestion");
    state.learnerQuestion = input ? input.value.trim() : state.learnerQuestion;
    if (!state.learnerQuestion) {
      showToast("Hãy mô tả ngắn điều bạn chưa rõ hoặc dùng câu hỏi mẫu.");
      input?.focus();
      return;
    }
    state.screen = "loading";
    renderTutor();
    window.setTimeout(() => {
      if (!state.panelOpen || state.screen !== "loading") return;
      state.screen = "diagnosis";
      renderTutor();
      announce("AI đang hỏi để hiểu đúng điểm vướng trước khi giải thích.");
    }, 680);
  }

  function chooseDiagnostic(value) {
    state.choice = value;
    state.evidenceOpen = false;
    state.screen = "confirm";
    renderTutor();
    announce("AI đưa ra một suy luận để bạn xác nhận hoặc sửa lại.");
  }

  function directExplanation() {
    state.explanationVariant = state.choice === "A" ? "role" : "looping";
    state.explanationTone = "";
    state.screen = "result";
    renderTutor();
    announce("Bạn đã chọn giải thích trực tiếp.");
  }

  function handleAction(action, value) {
    switch (action) {
      case "suggestion":
        state.learnerQuestion = "Mình chưa hiểu tại sao Planning lại có thể gây looping.";
        renderTutor();
        document.getElementById("learnerQuestion")?.focus();
        break;
      case "submit-question": submitQuestion(); break;
      case "close": closePanel(state.screen === "result" || state.screen === "done"); break;
      case "diagnostic-choice": chooseDiagnostic(value); break;
      case "toggle-evidence": state.evidenceOpen = !state.evidenceOpen; renderTutor(); break;
      case "confirm":
        state.explanationVariant = state.choice === "B" ? "looping" : "role";
        state.explanationTone = "";
        state.screen = "result";
        renderTutor();
        break;
      case "correct": state.screen = "diagnosis"; state.choice = ""; state.evidenceOpen = false; renderTutor(); announce("Bạn có thể chọn lại điểm đang vướng."); break;
      case "explain-direct": directExplanation(); break;
      case "understood": state.screen = "done"; renderTutor(); break;
      case "return-slide": closePanel(true); break;
      case "still-not": state.screen = "deeper"; renderTutor(); break;
      case "deeper-choice": state.explanationTone = value; state.screen = "result"; renderTutor(); break;
      case "other-example": state.screen = "example"; renderTutor(); break;
      case "back-result": state.screen = "result"; renderTutor(); break;
      case "wrong-place": state.screen = "diagnosis"; state.choice = ""; state.evidenceOpen = false; renderTutor(); announce("Bạn có thể chọn lại điểm đang vướng."); break;
      default: break;
    }
  }

  function bindDynamicActions() {
    els.tutorContent.querySelectorAll("[data-action]").forEach((button) => {
      button.addEventListener("click", () => handleAction(button.dataset.action, button.dataset.value));
    });
    document.getElementById("learnerQuestion")?.addEventListener("input", (event) => { state.learnerQuestion = event.target.value; });
  }

  function resetPrototype() {
    window.clearTimeout(state.returnFlashTimer);
    Object.assign(state, { panelOpen: false, contextSelected: false, screen: "intro", learnerQuestion: "", choice: "", evidenceOpen: false, explanationVariant: "looping", explanationTone: "" });
    els.hotspot.classList.remove("return-flash");
    renderTutor();
    announce("Prototype đã reset về slide 15.");
    showToast("Đã reset prototype");
  }

  els.hotspot.addEventListener("click", () => {
    state.contextSelected = !state.contextSelected;
    syncShell();
    if (state.contextSelected) announce("Đã chọn vùng Planning. Bạn có thể yêu cầu AI Tutor làm rõ phần này.");
  });
  els.openTutor.addEventListener("click", openPanel);
  els.closeTutor.addEventListener("click", () => closePanel(false));
  els.reset.addEventListener("click", resetPrototype);
  els.help.addEventListener("click", () => showToast("Chọn vùng Planning trên slide để bắt đầu hỗ trợ."));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.panelOpen) closePanel(false);
  });

  if (new URLSearchParams(window.location.search).get("test") === "1") {
    els.testingPanel.hidden = false;
  }

  syncShell();
})();
