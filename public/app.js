// Frontend logic for the Haskell LeetCode clone.

const state = {
  problems: [],
  current: null,
  solved: JSON.parse(localStorage.getItem("hs-solved") || "{}"),
  code: JSON.parse(localStorage.getItem("hs-code") || "{}"),
};

// The CodeMirror instance, created in initEditor().
let cm = null;

const $ = (sel) => document.querySelector(sel);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

// Minimal, safe inline formatter: `code` spans only. Everything else is escaped.
function fmtStatement(s) {
  const esc = (t) =>
    t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc(s)
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\n\n/g, "<br><br>");
}

async function loadProblems() {
  const res = await fetch("/api/problems");
  const data = await res.json();
  state.problems = data.problems;
  renderList();
  if (state.problems.length) selectProblem(state.problems[0].id);
}

function renderList() {
  const list = $("#problem-list");
  list.innerHTML = "";
  state.problems.forEach((p) => {
    const li = el("li", "problem-item");
    li.dataset.id = p.id;
    if (state.current && state.current.id === p.id) li.classList.add("active");

    const title = el("div", "pi-title", p.title);
    const meta = el("div", "pi-meta");
    meta.appendChild(el("span", `diff ${p.difficulty}`, p.difficulty));
    if (state.solved[p.id]) meta.appendChild(el("span", "solved-dot", "✓ Solved"));

    li.appendChild(title);
    li.appendChild(meta);
    li.addEventListener("click", () => selectProblem(p.id));
    list.appendChild(li);
  });
}

function selectProblem(id) {
  const p = state.problems.find((x) => x.id === id);
  if (!p) return;
  state.current = p;
  renderList();
  renderDescription(p);

  const saved = state.code[id];
  cm.setValue(saved != null ? saved : p.starterCode);
  $("#editor-fn").textContent = `-- implement:  ${p.functionName}`;
  resetResults();
}

function renderDescription(p) {
  const d = $("#description");
  d.innerHTML = "";

  d.appendChild(el("h1", "desc-title", p.title));

  const badges = el("div", "desc-badges");
  badges.appendChild(el("span", `pill diff ${p.difficulty}`, p.difficulty));
  badges.appendChild(el("span", "pill", p.category));
  badges.appendChild(el("span", "pill", `${p.testCount} tests`));
  d.appendChild(badges);

  const stmt = el("div", "desc-statement");
  stmt.innerHTML = fmtStatement(p.statement);
  d.appendChild(stmt);

  if (p.examples && p.examples.length) {
    d.appendChild(el("div", "desc-section-title", "Examples"));
    p.examples.forEach((ex, i) => {
      const box = el("div", "example");
      const inp = el("div", "ex-row");
      inp.innerHTML = `<span class="ex-label">Input: </span>${fmtStatement(ex.input)}`;
      const out = el("div", "ex-row");
      out.innerHTML = `<span class="ex-label">Output: </span>${fmtStatement(ex.output)}`;
      box.appendChild(inp);
      box.appendChild(out);
      if (ex.explanation) {
        const exl = el("div", "ex-row");
        exl.innerHTML = `<span class="ex-label">Explanation: </span>${fmtStatement(ex.explanation)}`;
        box.appendChild(exl);
      }
      d.appendChild(box);
    });
  }

  if (p.constraints && p.constraints.length) {
    d.appendChild(el("div", "desc-section-title", "Constraints"));
    const ul = el("ul", "constraints");
    p.constraints.forEach((c) => ul.appendChild(el("li", null, c)));
    d.appendChild(ul);
  }
}

function resetResults() {
  const r = $("#results");
  r.innerHTML = "";
  r.appendChild(el("div", "results-idle", "Write your solution and hit Run & Submit."));
}

function saveCode() {
  if (!state.current) return;
  state.code[state.current.id] = cm.getValue();
  localStorage.setItem("hs-code", JSON.stringify(state.code));
}

async function runCode() {
  if (!state.current) return;
  const btn = $("#run-btn");
  btn.disabled = true;

  const r = $("#results");
  r.innerHTML = "";
  const loading = el("div", "result-summary");
  loading.innerHTML = `<span class="spinner"></span> Compiling &amp; running with GHC…`;
  r.appendChild(loading);

  try {
    const res = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: state.current.id, code: cm.getValue() }),
    });
    const data = await res.json();
    renderResults(data);
  } catch (err) {
    r.innerHTML = "";
    const box = el("div", "compile-error");
    box.appendChild(el("div", "ce-title", "Request failed"));
    const pre = el("pre", null, String(err));
    box.appendChild(pre);
    r.appendChild(box);
  } finally {
    btn.disabled = false;
  }
}

function renderResults(data) {
  const r = $("#results");
  r.innerHTML = "";

  if (!data.ok) {
    const box = el("div", "compile-error");
    box.appendChild(el("div", "ce-title", "⚠ Compile / runtime error"));
    box.appendChild(el("pre", null, data.compileError || "Unknown error"));
    r.appendChild(box);
    return;
  }

  const allPass = data.passed === data.total;

  const summary = el("div", `result-summary ${allPass ? "pass" : "fail"}`);
  summary.appendChild(
    el("span", null, allPass ? "✓ Accepted" : "✗ Wrong Answer")
  );
  summary.appendChild(
    el("span", "summary-count", `${data.passed} / ${data.total} test cases passed`)
  );
  r.appendChild(summary);

  data.results.forEach((c) => {
    const box = el("div", `case ${c.status}`);
    const icon = el("div", "case-icon", c.status === "PASS" ? "✓" : c.status === "ERROR" ? "!" : "✗");
    box.appendChild(icon);

    const body = el("div");
    body.appendChild(el("div", "case-name", c.name));

    if (c.status !== "PASS") {
      const detail = el("div", "case-detail");
      if (c.status === "ERROR") {
        detail.innerHTML = `<span class="k">error:</span> <span class="got-bad">${escapeHtml(c.got)}</span>`;
      } else {
        detail.innerHTML =
          `<span class="k">expected:</span> <span class="got-good">${escapeHtml(c.expected)}</span>\n` +
          `<span class="k">got:     </span> <span class="got-bad">${escapeHtml(c.got)}</span>`;
      }
      body.appendChild(detail);
    }
    box.appendChild(body);
    r.appendChild(box);
  });

  if (allPass) {
    state.solved[state.current.id] = true;
    localStorage.setItem("hs-solved", JSON.stringify(state.solved));
    renderList();
  }
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ---- editor: CodeMirror with Haskell highlighting + persistence ----
function initEditor() {
  cm = CodeMirror.fromTextArea(document.getElementById("editor"), {
    mode: "haskell",
    theme: "material-darker",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    matchBrackets: true,
    styleActiveLine: true,
    lineWrapping: false,
    extraKeys: {
      // Insert soft tabs (4 spaces) instead of a real tab character.
      Tab: (editor) => editor.replaceSelection("    "),
      "Cmd-Enter": runCode,
      "Ctrl-Enter": runCode,
    },
  });
  cm.on("change", saveCode);
}

$("#run-btn").addEventListener("click", runCode);
$("#reset-btn").addEventListener("click", () => {
  if (!state.current) return;
  if (confirm("Restore the starter code? Your current work will be lost.")) {
    cm.setValue(state.current.starterCode);
    saveCode();
    resetResults();
  }
});

initEditor();
loadProblems();
