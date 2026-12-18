const $ = (id) => document.getElementById(id);

let pool = [];       // questions for this round
let index = 0;
let score = 0;
let missed = [];
let answered = false;
let lastSettings = { category: "all", count: "10" };

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(id) {
  ["setup", "quiz", "result"].forEach((s) => $(s).classList.toggle("hidden", s !== id));
}

function setup() {
  const cats = [...new Set(QUESTIONS.map((q) => q.category))];
  cats.forEach((c) => {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    $("category").appendChild(o);
  });
}

function startRound(questions) {
  pool = shuffle(questions).map((q) => ({
    ...q,
    options: shuffle(q.choices.map((text, i) => ({ text, correct: i === q.answer })))
  }));
  index = 0;
  score = 0;
  missed = [];
  show("quiz");
  showQuestion();
}

function startFromSetup() {
  const category = $("category").value;
  const count = $("count").value;
  lastSettings = { category, count };
  let list = QUESTIONS.filter((q) => category === "all" || q.category === category);
  list = shuffle(list);
  if (count !== "all") list = list.slice(0, Number(count));
  startRound(list);
}

function showQuestion() {
  answered = false;
  const q = pool[index];
  $("progress").textContent = `Question ${index + 1} of ${pool.length}`;
  $("topic").textContent = q.category;
  $("barfill").style.width = `${(index / pool.length) * 100}%`;
  $("question").textContent = q.question;
  $("feedback").innerHTML = "";
  $("next").classList.add("hidden");

  const box = $("choices");
  box.innerHTML = "";
  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "choice";
    b.textContent = `${i + 1}. ${opt.text}`;
    b.addEventListener("click", () => choose(i));
    box.appendChild(b);
  });
}

function choose(i) {
  if (answered) return;
  answered = true;
  const q = pool[index];
  const picked = q.options[i];
  const buttons = [...document.querySelectorAll(".choice")];

  buttons.forEach((b, n) => {
    b.disabled = true;
    if (q.options[n].correct) b.classList.add("correct");
  });

  const fb = $("feedback");
  if (picked.correct) {
    score++;
    fb.innerHTML = `<div class="verdict good">Correct.</div><p></p>`;
  } else {
    buttons[i].classList.add("wrong");
    missed.push({ q, yours: picked.text });
    fb.innerHTML = `<div class="verdict bad">Not quite.</div><p></p>`;
  }
  fb.querySelector("p").textContent = q.explanation || "";

  const last = index === pool.length - 1;
  $("next").textContent = last ? "See results" : "Next question";
  $("next").classList.remove("hidden");
  $("next").focus();
}

function next() {
  if (index < pool.length - 1) {
    index++;
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  show("result");
  const total = pool.length;
  const pct = Math.round((score / total) * 100);
  $("score").textContent = `${score} / ${total} (${pct}%)`;
  $("scoremsg").textContent =
    pct >= 80 ? "Strong result. Keep it up." :
    pct >= 60 ? "Good progress. Review the items you missed below." :
                "Keep practicing. Study the explanations below and try again.";

  $("retry-missed").classList.toggle("hidden", missed.length === 0);

  const box = $("missed");
  box.innerHTML = "";
  if (missed.length) {
    const h = document.createElement("h3");
    h.textContent = "Items to review";
    box.appendChild(h);
    missed.forEach(({ q, yours }) => {
      const right = q.options.find((o) => o.correct).text;
      const d = document.createElement("div");
      d.className = "miss";
      const s = document.createElement("strong");
      s.textContent = q.question;
      const a = document.createElement("div");
      a.className = "yours";
      a.textContent = `Your answer: ${yours}`;
      const b = document.createElement("div");
      b.className = "right";
      b.textContent = `Correct answer: ${right}`;
      const p = document.createElement("p");
      p.textContent = q.explanation || "";
      d.append(s, a, b, p);
      box.appendChild(d);
    });
  }
}

$("start").addEventListener("click", startFromSetup);
$("next").addEventListener("click", next);
$("again").addEventListener("click", () => {
  let list = QUESTIONS.filter((q) => lastSettings.category === "all" || q.category === lastSettings.category);
  list = shuffle(list);
  if (lastSettings.count !== "all") list = list.slice(0, Number(lastSettings.count));
  startRound(list);
});
$("retry-missed").addEventListener("click", () => startRound(missed.map((m) => m.q)));
$("home").addEventListener("click", () => show("setup"));

// Keyboard: press 1-4 to answer, Enter for next
document.addEventListener("keydown", (e) => {
  if ($("quiz").classList.contains("hidden")) return;
  if (!answered && /^[1-9]$/.test(e.key)) {
    const n = Number(e.key) - 1;
    if (n < pool[index].options.length) choose(n);
  }
});

setup();
