const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 8787);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash';
const PUBLIC_DIR = path.join(__dirname, 'public');

const slides = {
  matrix: {
    title: 'AI-Fit Matrix: Ambiguity x Operational Complexity',
    signal: 'Content signal: two axes appear without a concrete threshold or worked example.',
    source: 'Slide 20 / internal 14 from Day02 teacher PDF.',
    content: [
      '2x2 matrix with Ambiguity on x-axis and Operational Complexity on y-axis.',
      'Quadrants: Rule/script, Workflow, LLM Feature, Agent.',
      'Right rail lists signals such as judgement ambiguity, handoff complexity, data readiness, risk, and operation integration.'
    ]
  },
  stakeholder: {
    title: 'Stakeholder Grid: Ai Dung, Ai Duyet, Ai Chiu Hau Qua?',
    signal: 'Content signal: stakeholder roles can overlap, but the slide does not explain how to map one person across roles.',
    source: 'Slide 29 / internal 21 from Day02 teacher PDF.',
    content: [
      'Grid mapping stakeholder responsibility across Approve, Operate, Inform, Support.',
      'Roles shown: Biz owner, Reviewer-user, Legal/Sec, IT/Data.',
      'Core ambiguity: who uses the system, who approves decisions, and who bears consequences can be different people or the same stakeholder.'
    ]
  }
};

function send(res, status, body, type = 'application/json') {
  const payload = type === 'application/json' ? JSON.stringify(body) : body;
  res.writeHead(status, {
    'Content-Type': `${type}; charset=utf-8`,
    'Cache-Control': 'no-store'
  });
  res.end(payload);
}

function safeJoin(base, target) {
  const resolved = path.resolve(base, target.replace(/^\/+/, ''));
  return resolved.startsWith(base) ? resolved : null;
}

async function readJson(req) {
  let data = '';
  for await (const chunk of req) data += chunk;
  return data ? JSON.parse(data) : {};
}

function fallback(slide, mode) {
  if (slide === 'matrix') {
    return [
      'Gợi ý nhanh: hãy đọc matrix như một câu hỏi về cơ chế giải pháp, không phải mức độ “AI xịn” nhất.',
      'Nếu task rõ luật và ít bước vận hành, Rule/script hoặc Workflow thường đủ. Nếu nội dung mơ hồ nhưng ít bước, LLM Feature có thể giúp diễn giải/soạn thảo. Nếu vừa mơ hồ vừa nhiều bước phối hợp tool/người, Agent mới đáng cân nhắc.',
      mode === 'example' ? 'Ví dụ CS: auto-tag ticket theo keyword là rule; draft reply theo ngữ cảnh là LLM Feature; tự kiểm tra policy, gọi CRM, tạo refund request và escalate là Agent.' : 'Điểm cần nhớ: tăng complexity không tự động nghĩa là cần Agent; phải có nhiều bước và quyền hành động rõ.'
    ].join('\n\n');
  }
  return [
    'Gợi ý nhanh: stakeholder grid dùng để tách quyền dùng, quyền duyệt và hậu quả khi AI sai.',
    'Reviewer/User thường là người thao tác và kiểm output. Biz Owner chịu KPI và quyết định business rule. Legal/Sec đặt guardrail rủi ro. IT/Data giữ data access, logging và integration.',
    mode === 'example' ? 'Ví dụ CS: agent dùng draft answer; team lead duyệt escalation policy; Head of CS chịu SLA/cost; Legal/Sec duyệt privacy; IT/Data kiểm logging và CRM integration.' : 'Một stakeholder có thể nằm ở nhiều vai, nhưng prototype nên buộc learner nói rõ vai nào đang được xét.'
  ].join('\n\n');
}


function evidenceFor(payload) {
  const slide = slides[payload.slideId] || slides.matrix;
  if (payload.signalType === 'behavior') {
    return 'Behavior signal: learner returned to or paused on this slide. This is disclosed as a suggestion signal, not a conclusion that the learner is confused.';
  }
  return slide.signal;
}

function buildPrompt(payload) {
  const slide = slides[payload.slideId] || slides.matrix;
  const mode = payload.mode || 'review';
  const learnerQuestion = (payload.question || '').slice(0, 800);
  const signalType = payload.signalType || 'content';
  return `You are an AI learning assistant inside a course slide viewer.\n\nImportant interaction rule: this is Option C. You may suggest help, but you must not claim the learner is confused or certainly does not understand. Use possibility wording. Keep learner agency explicit.\n\nCurrent slide: ${slide.title}\nSource: ${slide.source}\nSignal type: ${signalType}\nSignal shown to learner: ${slide.signal}\nSlide context:\n- ${slide.content.join('\n- ')}\n\nLearner request/mode: ${mode}\nLearner note: ${learnerQuestion || '(none)'}\n\nRespond in Vietnamese only. Plain text only, no Markdown tables, no nested bullets. Keep it under 120 words. Write exactly 4 short lines: Line 1 says why this may be useful using possibility wording. Lines 2-3 explain the concept with the current slide context. Line 4 gives one gentle next action. Do not mention probability scores. Do not say "bạn đang không hiểu".`;
}

async function callGemini(prompt) {
  if (!GEMINI_API_KEY) return { text: null, usedGemini: false, reason: 'missing_key' };
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      signal: controller.signal,
      headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': GEMINI_API_KEY
    },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.35, maxOutputTokens: 420 }
      })
    });
  } finally {
    clearTimeout(timeout);
  }
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = json.error?.message || `Gemini request failed with ${response.status}`;
    throw new Error(message);
  }
  const text = json.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('\\n').trim();
  if (text && text.length < 90) {
    return { text: null, usedGemini: false, reason: 'too_short_gemini_output' };
  }
  return { text: text || null, usedGemini: true };
}

async function handleHelp(req, res) {
  let payload = {};
  try {
    payload = await readJson(req);
    const prompt = buildPrompt(payload);
    const result = await callGemini(prompt);
    const text = result.text || fallback(payload.slideId, payload.mode);
    send(res, 200, {
      text,
      usedGemini: result.usedGemini,
      evidence: evidenceFor(payload),
      model: result.usedGemini ? GEMINI_MODEL : 'local-fallback',
      fallbackReason: result.reason || null
    });
  } catch (error) {
    send(res, 200, {
      text: fallback(payload.slideId || 'matrix', payload.mode || 'review'),
      usedGemini: false,
      error: error.message,
      model: 'local-fallback',
      evidence: evidenceFor(payload)
    });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === 'POST' && url.pathname === '/api/help') return handleHelp(req, res);
  if (req.method === 'GET' && url.pathname === '/api/status') {
    return send(res, 200, { geminiConfigured: Boolean(GEMINI_API_KEY), model: GEMINI_MODEL });
  }
  const requested = url.pathname === '/' ? '/index.html' : url.pathname;
  const filePath = safeJoin(PUBLIC_DIR, requested);
  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    return send(res, 404, 'Not found', 'text/plain');
  }
  const ext = path.extname(filePath).toLowerCase();
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.jpg': 'image/jpeg', '.png': 'image/png' };
  send(res, 200, fs.readFileSync(filePath), types[ext] || 'application/octet-stream');
});

server.listen(PORT, () => {
  console.log(`Option C AI prototype running at http://localhost:${PORT}`);
  console.log(`Gemini configured: ${GEMINI_API_KEY ? 'yes' : 'no'}; model: ${GEMINI_MODEL}`);
});







