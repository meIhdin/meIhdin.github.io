const sectionOrder = ["about", "skills", "experience", "projects", "achievements", "resume", "connect"];

const diaryData = {
  about: {
    label: "About Me",
    chapter: "Chapter I",
    quote: "“Shipping production AI that passes real evals, not just vibe checks.”",
    pages: [
      {
        title: "Hey, I’m Nidhi (Nidz) ✿",
        meta: "Applied AI Engineer · Bengaluru, India · Open to Opportunities",
        html: `
          <p class="page-text">I build <strong>multi-agent LLM systems</strong>, <strong>RAG pipelines</strong>, and <strong>automated AI evaluation harnesses</strong> that hold up in production—zero toy demos, all measurable receipts.</p>
          <p class="page-text">I’ve gated AI agent releases at <strong>Zebra Technologies</strong> across 1,000+ test cases and shipped credit-underwriting agents, document-intelligence pipelines, and workflow backends at <strong>Ninjacart</strong>.</p>
          <p class="page-text"><strong>Focus Areas:</strong> Applied AI Engineering · Agentic LLMs &amp; RAG · Automated AI Evaluations · Forward-Deployed AI · Backend APIs</p>
          <p class="page-text"><strong>Education:</strong><br />B.E. in Computer Science &amp; Engineering<br />Chandigarh University (Oct 2021 – Jul 2025) · <strong>CGPA: 8.51</strong></p>
        `
      }
    ]
  },
  skills: {
    label: "Skills",
    chapter: "Chapter II",
    quote: "“Applied AI engineering backed by real backend &amp; observability depth.”",
    pages: [
      {
        title: "AI, Agents, RAG &amp; Evals",
        meta: "LLMs · Retrieval · Evaluation &amp; ML",
        html: `
          <p class="page-text"><strong>Generative &amp; Agentic AI</strong></p>
          <div class="tag-row">
            <span class="tag">OpenAI</span><span class="tag">Claude</span><span class="tag">Gemini</span>
            <span class="tag">Llama 3.1</span><span class="tag">LangGraph</span><span class="tag">LangChain</span>
            <span class="tag">Multi-Agent</span><span class="tag">Tool Calling</span><span class="tag">MCP</span>
            <span class="tag">Pydantic v2</span><span class="tag">Prompt &amp; Context Eng.</span>
          </div>
          <p class="page-text"><strong>RAG &amp; Retrieval</strong></p>
          <div class="tag-row">
            <span class="tag">RAG</span><span class="tag">Semantic Chunking</span><span class="tag">Hybrid Search &amp; Reranking</span>
            <span class="tag">Embeddings</span><span class="tag">FAISS</span><span class="tag">ChromaDB</span><span class="tag">pgvector</span>
          </div>
          <p class="page-text"><strong>AI Evals, Observability &amp; ML</strong></p>
          <div class="tag-row">
            <span class="tag">DeepEval</span><span class="tag">G-Eval</span><span class="tag">RAGAS</span>
            <span class="tag">LLM-as-a-Judge</span><span class="tag">Promptfoo</span><span class="tag">Langfuse</span>
            <span class="tag">LangSmith</span><span class="tag">OpenTelemetry</span><span class="tag">Ollama</span>
            <span class="tag">vLLM</span><span class="tag">XGBoost</span><span class="tag">SHAP</span>
            <span class="tag">PyTorch</span><span class="tag">Scikit-Learn</span>
          </div>
        `
      },
      {
        title: "Backend, Data &amp; Cloud",
        meta: "APIs · Databases · Infrastructure &amp; CS Core",
        html: `
          <p class="page-text"><strong>Languages &amp; Backend</strong></p>
          <div class="tag-row">
            <span class="tag">Python</span><span class="tag">Java</span><span class="tag">SQL</span>
            <span class="tag">FastAPI</span><span class="tag">Spring Boot</span><span class="tag">RESTful APIs</span>
            <span class="tag">Microservices</span><span class="tag">Kafka</span><span class="tag">JWT / RBAC Auth</span>
            <span class="tag">Async I/O</span>
          </div>
          <p class="page-text"><strong>Databases &amp; Caching</strong></p>
          <div class="tag-row">
            <span class="tag">PostgreSQL</span><span class="tag">MySQL</span><span class="tag">MongoDB</span>
            <span class="tag">Redis</span><span class="tag">Schema Design</span><span class="tag">Query Optimization</span>
          </div>
          <p class="page-text"><strong>Cloud, DevOps &amp; CS Core</strong></p>
          <div class="tag-row">
            <span class="tag">AWS (Bedrock, EC2, S3)</span><span class="tag">Docker</span><span class="tag">Kubernetes</span>
            <span class="tag">CI/CD</span><span class="tag">Grafana</span><span class="tag">Git</span>
            <span class="tag">DSA</span><span class="tag">OOP</span><span class="tag">DBMS</span>
            <span class="tag">OS</span><span class="tag">System Design</span>
          </div>
        `
      }
    ]
  },
  experience: {
    label: "Experience",
    chapter: "Chapter III",
    quote: "“Production receipts—real systems shipped, measured, and gated.”",
    pages: [
      {
        title: "Zebra Technologies",
        meta: "Software Engineer I · Mar 2026 – Jul 2026 · Bengaluru",
        html: `
          <p class="page-text">• Architected an automated LLM/AI eval harness across <strong>1,000+ synthetic test cases</strong> (Python, <strong>DeepEval</strong>, <strong>RAGAS</strong>, <strong>Llama 3.1 LLM-as-a-Judge</strong>) catching hallucination, faithfulness, context recall, and tool-calling failures pre-launch.</p>
          <p class="page-text">• Designed custom rubric-based <strong>G-Eval</strong> (chain-of-thought) evaluators scoring human-facing quality—<strong>bias, politeness, empathy, and tone</strong>—across multi-turn dialogues.</p>
          <p class="page-text">• Led release-over-release regressions on <strong>TOD-BERT</strong> &amp; <strong>Android AI agents</strong> with <strong>Grafana</strong> drift dashboards, spec-driven guardrails, and release sign-offs in Confluence &amp; Jira.</p>
          <div class="tag-row">
            <span class="tag">DeepEval</span><span class="tag">G-Eval</span><span class="tag">RAGAS</span>
            <span class="tag">Llama 3.1</span><span class="tag">Grafana</span>
          </div>
        `
      },
      {
        title: "Ninjacart — SDE",
        meta: "Software Development Engineer · Jun 2025 – Mar 2026 · Bengaluru",
        html: `
          <p class="page-text">• <strong>Intelli-Agent (Multi-Agent Underwriting):</strong> Deployed a bank-policy <strong>RAG</strong> pipeline (<code>text-embedding-3-small</code>, <strong>FAISS</strong>) combining <strong>XGBoost/SHAP</strong> risk scoring and <strong>FinGPT</strong> summaries inside a <strong>LangGraph</strong> orchestrator.</p>
          <p class="page-text">• <strong>KYC/SOP Document Intelligence:</strong> Engineered an automated PDF/image extraction pipeline converting KYC &amp; SOP docs into validated <strong>JSON schemas</strong> for downstream fraud-detection agents.</p>
          <p class="page-text">• <strong>In-House Workflow Automation (n8n-like):</strong> Shipped REST APIs for OTP/<strong>RBAC</strong> access control, reusable multi-step workflows, and a custom <strong>Google Sheets</strong> automation node.</p>
          <div class="tag-row">
            <span class="tag">LangGraph</span><span class="tag">FAISS RAG</span><span class="tag">JSON Schemas</span>
            <span class="tag">REST APIs</span><span class="tag">RBAC</span>
          </div>
        `
      },
      {
        title: "Ninjacart — SDE Intern",
        meta: "Software Development Engineer Intern · Apr 2025 – May 2025 · Bengaluru",
        html: `
          <p class="page-text">• Built an end-to-end <strong>XGBoost</strong> loan-eligibility ML pipeline on <strong>4,000+ merchant records (60+ features)</strong>, tuning precision-recall thresholds against profit vs. default-risk targets to beat Logistic Regression.</p>
          <p class="page-text">• Paired <strong>SHAP</strong> feature attribution with <strong>FinGPT</strong> to translate deterministic risk scores into auditable, plain-English underwriting summaries for business teams.</p>
          <div class="tag-row">
            <span class="tag">XGBoost</span><span class="tag">SHAP</span><span class="tag">FinGPT</span><span class="tag">Precision-Recall</span>
          </div>
        `
      }
    ]
  },
  projects: {
    label: "Projects",
    chapter: "Chapter IV",
    quote: "“Deterministic state machines over praying a prompt behaves.”",
    pages: [
      {
        title: "Agentic Serial Story System",
        meta: "Architecture · Python · LangGraph · Pydantic v2",
        html: `
          <p class="page-text">Built a deterministic <strong>4-agent StateGraph</strong> generating <strong>200 serialized episodes</strong> without long-horizon plot drift.</p>
          <p class="page-text">• Designed a <strong>5-tier O(1) context compression</strong> architecture capping prompt size at <strong>~3,500 tokens</strong> regardless of story length.</p>
          <p class="page-text"><em>Flip next for reliability guardrails &amp; unit-cost breakdown →</em></p>
          <div class="tag-row">
            <span class="tag">LangGraph</span><span class="tag">StateGraph</span><span class="tag">O(1) Context</span><span class="tag">200 Episodes</span>
          </div>
          <a class="link-btn" href="https://github.com/meIhdin/agentic-serial-story-writer" target="_blank" rel="noopener">View GitHub Repo ↗</a>
        `
      },
      {
        title: "Guardrails, Evals &amp; Cost",
        meta: "Reliability Deep Dive · $0.0043/episode",
        html: `
          <p class="page-text">• Enforced strict <strong>Pydantic v2</strong> schema validation on every node output so malformed LLM responses never crash downstream steps.</p>
          <p class="page-text">• Added exponential backoff retries, closed-loop <strong>LLM-as-a-Judge</strong> checks, and <strong>Human-in-the-Loop</strong> checkpoints while keeping unit cost at <strong>$0.0043/episode</strong>.</p>
          <div class="tag-row">
            <span class="tag">Pydantic v2</span><span class="tag">Retries</span><span class="tag">HITL</span><span class="tag">$0.0043/ep</span>
          </div>
          <a class="link-btn" href="https://github.com/meIhdin/agentic-serial-story-writer" target="_blank" rel="noopener">Inspect Code on GitHub ↗</a>
        `
      }
    ]
  },
  achievements: {
    label: "Achievements",
    chapter: "Chapter V",
    quote: "“Side quests completed, receipts published.”",
    pages: [
      {
        title: "Published Research ✦",
        meta: "IEEE Xplore · 2024",
        html: `
          <p class="page-text">Published peer-reviewed IEEE conference paper:</p>
          <p class="page-text"><strong>“Recognition System: Detection of License Plate”</strong> — indexed on IEEE Xplore (2024).</p>
          <a class="link-btn" href="https://ieeexplore.ieee.org/document/10673076" target="_blank" rel="noopener">Read on IEEE Xplore ↗</a>
          <p class="page-text" style="margin-top:16px;"><em>Flip next for academic &amp; national honors →</em></p>
        `
      },
      {
        title: "Honors &amp; Milestones ✦",
        meta: "NPTEL Top 1% · National Sports",
        html: `
          <p class="page-text">• <strong>Top 1% All-India Rank (AIR)</strong> — NPTEL Quantum Mechanics</p>
          <p class="page-text">• <strong>Top 5% All-India Rank (AIR)</strong> — NPTEL Probability &amp; Statistics</p>
          <p class="page-text">• <strong>National-level Wushu Player</strong> — discipline on the mat, precision in code.</p>
        `
      }
    ]
  },
  resume: {
    label: "Resume",
    chapter: "Chapter VI",
    quote: "“Everything in one neat, printable page.”",
    pages: [
      {
        title: "Resume PDF",
        meta: "Direct phone contact included inside the PDF",
        html: `
          <p class="page-text">View in-browser or download a copy below:</p>
          <p class="page-text"><strong>Applied AI Engineer</strong></p>
          <a class="link-btn" href="Applied_AI_Engineer_Nidhi_Sharma.pdf" target="_blank" rel="noopener">View PDF ↗</a>
          <a class="link-btn" href="Applied_AI_Engineer_Nidhi_Sharma.pdf" download>Download</a>
          <p class="page-text" style="margin-top:14px;"><strong>AI Evaluation &amp; Forward-Deployed AI</strong></p>
          <a class="link-btn" href="AI_Eval_and_FDE_Nidhi_Sharma.pdf" target="_blank" rel="noopener">View PDF ↗</a>
          <a class="link-btn" href="AI_Eval_and_FDE_Nidhi_Sharma.pdf" download>Download</a>
        `
      }
    ]
  },
  connect: {
    label: "Connect",
    chapter: "Chapter VII",
    quote: "“Good things start with a quick hello.”",
    pages: [
      {
        title: "Let’s Connect ♡",
        meta: "Bengaluru, India · Open to Applied AI, Eval &amp; Backend roles",
        html: `
          <p class="page-text">Building something ambitious with LLMs, agents, or production backend systems? I’m currently available to join immediately—drop a note anytime.</p>
          <a class="link-btn" href="mailto:nidhi393sharma@gmail.com">Email Me ↗</a>
          <a class="link-btn" href="https://linkedin.com/in/nidhi393sharma" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="link-btn" href="https://github.com/meIhdin" target="_blank" rel="noopener">GitHub ↗</a>
          <p class="page-text" style="margin-top:14px; font-size:0.86rem; color:#765860;">Email: <code>nidhi393sharma@gmail.com</code></p>
        `
      }
    ]
  }
};

const bookStage = document.getElementById("bookStage");
const bookTilt = document.getElementById("bookTilt");
const frontCover = document.getElementById("frontCover");
const coverSheen = document.getElementById("coverSheen");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const sectionPill = document.getElementById("sectionPill");
const leftChapterTitle = document.getElementById("leftChapterTitle");
const leftQuote = document.getElementById("leftQuote");
const mobileQuote = document.getElementById("mobileQuote");
const leftPageNum = document.getElementById("leftPageNum");
const pageContent = document.getElementById("pageContent");
const pageIndicator = document.getElementById("pageIndicator");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageCurl = document.getElementById("pageCurl");
const flipLayer = document.getElementById("flipLayer");
const sparkleLayer = document.getElementById("sparkleLayer");
const bookmarks = document.querySelectorAll(".bookmark");

let isOpen = false;
let currentSection = "about";
let currentPage = 0;

const ambient = document.getElementById("ambient");
for (let i = 0; i < 12; i++) {
  const p = document.createElement("span");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = 10 + Math.random() * 10 + "s";
  p.style.animationDelay = Math.random() * 10 + "s";
  p.style.transform = `scale(${0.6 + Math.random() * 0.65})`;
  ambient.appendChild(p);
}
for (let i = 0; i < 9; i++) {
  const b = document.createElement("span");
  const size = 28 + Math.random() * 60;
  b.className = "bokeh";
  b.style.width = size + "px";
  b.style.height = size + "px";
  b.style.left = Math.random() * 100 + "vw";
  b.style.top = Math.random() * 100 + "vh";
  b.style.animationDuration = 4.5 + Math.random() * 5 + "s";
  b.style.animationDelay = Math.random() * 4 + "s";
  ambient.appendChild(b);
}

window.addEventListener("mousemove", (e) => {
  const nx = e.clientX / window.innerWidth - 0.5;
  const ny = e.clientY / window.innerHeight - 0.5;
  if (!isOpen) {
    bookTilt.style.transform = `rotateY(${nx * 14}deg) rotateX(${-ny * 10}deg)`;
    coverSheen.style.setProperty("--mx", `${(nx + 0.5) * 100}%`);
    coverSheen.style.setProperty("--my", `${(ny + 0.5) * 100}%`);
  } else {
    bookTilt.style.transform = "rotateY(0deg) rotateX(0deg)";
  }
});

function burstSparkles() {
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    s.style.left = 20 + Math.random() * 60 + "%";
    s.style.top = 20 + Math.random() * 60 + "%";
    s.style.setProperty("--dx", `${(Math.random() - 0.5) * 140}px`);
    s.style.setProperty("--dy", `${(Math.random() - 0.5) * 120}px`);
    sparkleLayer.appendChild(s);
    setTimeout(() => s.remove(), 760);
  }
}

function renderContent() {
  const sec = diaryData[currentSection];
  const page = sec.pages[currentPage];
  const total = sec.pages.length;

  bookmarks.forEach((b) => {
    b.classList.toggle("active", isOpen && b.dataset.section === currentSection);
  });

  leftChapterTitle.textContent = sec.label;
  leftQuote.textContent = sec.quote;
  mobileQuote.textContent = sec.quote;
  leftPageNum.textContent = sec.chapter;

  sectionPill.textContent = sec.label;
  pageContent.innerHTML = `
    <h2 class="page-title">${page.title}</h2>
    <p class="page-meta">${page.meta}</p>
    ${page.html}
  `;

  pageIndicator.textContent = `Page ${currentPage + 1} / ${total}`;
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === total - 1;
  pageCurl.classList.toggle("hidden", currentPage === total - 1);
}

function animateRiffle(sheetCount = 1, direction = "forward", onSwap) {
  const count = Math.min(Math.max(sheetCount, 1), 6);
  const gap = 90;
  burstSparkles();

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const sheet = document.createElement("div");
      sheet.className = `flying-sheet ${direction}`;
      sheet.style.zIndex = 20 + (direction === "forward" ? count - i : i);
      flipLayer.appendChild(sheet);

      if (i === Math.floor(count / 2) && onSwap) onSwap();
      setTimeout(() => sheet.remove(), 650);
    }, i * gap);
  }
}

function goToSection(targetSection) {
  const prevIdx = sectionOrder.indexOf(currentSection);
  const nextIdx = sectionOrder.indexOf(targetSection);
  const distance = Math.abs(nextIdx - prevIdx);
  const direction = nextIdx >= prevIdx ? "forward" : "backward";

  if (!isOpen) {
    isOpen = true;
    currentSection = targetSection;
    currentPage = 0;
    bookTilt.style.transform = "rotateY(0deg) rotateX(0deg)";
    bookStage.classList.add("is-open");
    renderContent();

    const riffles = nextIdx === 0 ? 1 : Math.min(nextIdx + 1, 5);
    setTimeout(() => animateRiffle(riffles, "forward"), 420);
    return;
  }

  if (targetSection === currentSection) return;

  currentSection = targetSection;
  currentPage = 0;
  animateRiffle(Math.max(distance, 2), direction, renderContent);
}

function closeDiary() {
  isOpen = false;
  bookStage.classList.remove("is-open");
  bookmarks.forEach((b) => b.classList.remove("active"));
}

frontCover.addEventListener("click", () => {
  if (!isOpen) goToSection("about");
});
openBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  goToSection("about");
});
frontCover.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && !isOpen) {
    e.preventDefault();
    goToSection("about");
  }
});

closeBtn.addEventListener("click", closeDiary);
bookmarks.forEach((btn) => {
  btn.addEventListener("click", () => goToSection(btn.dataset.section));
});

function goPrev() {
  if (currentPage > 0) {
    currentPage--;
    animateRiffle(1, "backward", renderContent);
  }
}
function goNext() {
  const total = diaryData[currentSection].pages.length;
  if (currentPage < total - 1) {
    currentPage++;
    animateRiffle(1, "forward", renderContent);
  }
}

prevBtn.addEventListener("click", goPrev);
nextBtn.addEventListener("click", goNext);
pageCurl.addEventListener("click", goNext);

window.addEventListener("keydown", (e) => {
  if (!isOpen) return;
  if (e.key === "ArrowRight") goNext();
  if (e.key === "ArrowLeft") goPrev();
  if (e.key === "Escape") closeDiary();
});

let touchStartX = 0;
document.getElementById("pageRight").addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.getElementById("pageRight").addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (dx < -50) goNext();
  if (dx > 50) goPrev();
}, { passive: true });

renderContent();