const quizQuestions = [
  {
    title: "Functions Sprint",
    topic: "Functions",
    question:
      "Let f(x)=x<sup>3</sup> - 3x + a. If the three distinct real roots of f(x)=0 form an arithmetic progression, find the value of a.",
    options: ["-2", "0", "2", "No real value"],
    answer: 1,
    explanation: "For a monic cubic with roots in AP, the middle root equals the average and sum is 0, so roots are -d, 0, d. Product is 0, hence a=0."
  },
  {
    title: "Calculus Trap",
    topic: "Calculus",
    question:
      "For positive x, the minimum value of x + 9/x + 4 is:",
    options: ["10", "12", "13", "16"],
    answer: 0,
    explanation: "By AM-GM, x + 9/x >= 6, so the expression is at least 10, achieved at x=3."
  },
  {
    title: "Coordinate Geometry",
    topic: "Geometry",
    question:
      "The locus of the midpoint of chords of x<sup>2</sup> + y<sup>2</sup> = 25 that pass through (3,4) is:",
    options: [
      "3x+4y=25",
      "x<sup>2</sup> + y<sup>2</sup> = 25",
      "3x + 4y = x<sup>2</sup> + y<sup>2</sup>",
      "4x-3y=0"
    ],
    answer: 2,
    explanation: "Using T=S1 for midpoint locus of chords through (3,4): 3x + 4y = x<sup>2</sup> + y<sup>2</sup>."
  },
  {
    title: "Sequence Logic",
    topic: "Algebra",
    question:
      "If a_n is an arithmetic progression and a_2+a_5+a_8=30, then a_5 equals:",
    options: ["6", "8", "10", "Cannot be determined"],
    answer: 2,
    explanation: "Terms a2, a5, a8 are equally spaced in an AP, so their average is a5. Thus 3a5=30."
  },
  {
    title: "Vector Precision",
    topic: "Vectors",
    question:
      "If vectors a and b are unit vectors and |a + b| = √3, then the angle between them is:",
    options: ["30 degrees", "45 degrees", "60 degrees", "90 degrees"],
    answer: 2,
    explanation: "|a+b|^2=2+2cos theta=3, so cos theta=1/2 and theta=60 degrees."
  },
  {
    title: "Complex Numbers",
    topic: "Complex",
    question:
      "If z satisfies |z-1|=|z+1|, then the locus of z in the complex plane is:",
    options: ["Real axis", "Imaginary axis", "Circle centered at origin", "Line y=1"],
    answer: 1,
    explanation: "Points equidistant from 1 and -1 lie on the perpendicular bisector of the segment, the imaginary axis."
  },
  {
    title: "Trigonometry Check",
    topic: "Trigonometry",
    question:
      "If sin x + cos x = √2, then the general value of x is:",
    options: ["n*pi + pi/4", "2n*pi + pi/4", "n*pi/2", "2n*pi - pi/4"],
    answer: 1,
    explanation: "sin x + cos x = √2 sin(x+45 degrees). Equality requires sin(x+45 degrees)=1."
  },
  {
    title: "Matrix Speed",
    topic: "Matrices",
    question:
      "If A is a 2 x 2 matrix with det(A)=3, then det(2A) equals:",
    options: ["6", "9", "12", "16"],
    answer: 2,
    explanation: "For a 2 x 2 matrix, det(kA)=k<sup>2</sup> det(A), so det(2A)=4 x 3=12."
  },
  {
    title: "Probability Precision",
    topic: "Probability",
    question:
      "Two dice are thrown. The probability that the sum is at least 10 is:",
    options: ["1/6", "1/12", "5/36", "1/4"],
    answer: 0,
    explanation: "Favorable sums are 10, 11, 12 with counts 3+2+1=6 out of 36."
  },
  {
    title: "3D Geometry",
    topic: "Vectors",
    question:
      "The distance of point (1,2,3) from the plane x+2y+2z=9 is:",
    options: ["1", "2/3", "4/3", "2"],
    answer: 1,
    explanation: "Distance = |1+4+6-9| / √(1+4+4) = 2/3."
  }
];

const papers = [
  {
    title: "Sayan Kundu Curated Sheet 01",
    tag: "calculus",
    level: "JEE Maths",
    questions: "18 questions",
    price: "Rs. 149",
    desc: "Limits, continuity, differentiability, and hidden AM-GM style traps.",
    rating: "4.9",
    pages: "14 pages"
  },
  {
    title: "Sayan Algebra Combat",
    tag: "algebra",
    level: "Olympiad Edge",
    questions: "22 questions",
    price: "Rs. 199",
    desc: "Sequences, cubic equations, inequalities, and complex number drills.",
    rating: "4.8",
    pages: "18 pages"
  },
  {
    title: "Coordinate Geometry Vault",
    tag: "geometry",
    level: "Score Builder",
    questions: "20 questions",
    price: "Rs. 179",
    desc: "Conics, circles, tangent systems, and locus questions with clean hints.",
    rating: "4.9",
    pages: "16 pages"
  },
  {
    title: "Mixed Full Mock A",
    tag: "all",
    level: "Full Mock",
    questions: "36 questions",
    price: "Rs. 249",
    desc: "A balanced JEE Maths-style mock built from Sayan Kundu's handwritten set.",
    rating: "5.0",
    pages: "28 pages"
  },
  {
    title: "Calculus Killer Pack",
    tag: "calculus",
    level: "Hard",
    questions: "30 questions",
    price: "Rs. 299",
    desc: "Definite integration, monotonicity, maxima-minima, and parameter logic.",
    rating: "4.9",
    pages: "24 pages"
  },
  {
    title: "Geometry Final Revision",
    tag: "geometry",
    level: "Revision",
    questions: "25 questions",
    price: "Rs. 229",
    desc: "Fast revision sheet for circles, parabola, ellipse, hyperbola, and vectors.",
    rating: "4.7",
    pages: "20 pages"
  },
  {
    title: "Trigonometry Angle Chase",
    tag: "trigonometry",
    level: "Formula Control",
    questions: "24 questions",
    price: "Rs. 189",
    desc: "Equation solving, transformations, inverse trig, and value-range traps.",
    rating: "4.8",
    pages: "19 pages"
  },
  {
    title: "Vectors and 3D Precision",
    tag: "vectors",
    level: "Spatial Drill",
    questions: "21 questions",
    price: "Rs. 219",
    desc: "Vector products, planes, lines, shortest distance, projection, and angle logic.",
    rating: "4.9",
    pages: "17 pages"
  },
  {
    title: "Probability and PNC Set",
    tag: "algebra",
    level: "Counting Logic",
    questions: "26 questions",
    price: "Rs. 239",
    desc: "Selections, arrangements, binomial thinking, conditional probability, and dice/card models.",
    rating: "4.8",
    pages: "22 pages"
  },
  {
    title: "Matrices Determinants Drill",
    tag: "algebra",
    level: "Speed Builder",
    questions: "20 questions",
    price: "Rs. 159",
    desc: "Determinant properties, inverse, systems of equations, and transformation shortcuts.",
    rating: "4.7",
    pages: "15 pages"
  },
  {
    title: "Integration Marathon",
    tag: "calculus",
    level: "Deep Practice",
    questions: "32 questions",
    price: "Rs. 329",
    desc: "Substitution, parts, definite integral symmetry, area, and parameter-based integrals.",
    rating: "5.0",
    pages: "27 pages"
  },
  {
    title: "Final Mixed Set B",
    tag: "all",
    level: "Full Paper",
    questions: "40 questions",
    price: "Rs. 349",
    desc: "A complete mixed JEE Maths paper with calculus, algebra, geometry, vectors, and probability.",
    rating: "4.9",
    pages: "32 pages"
  }
];

const ranks = [
  ["Sayan Kundu Demo", "6/6 solved", "Top score"],
  ["Aarav", "5/6 solved", "92% accuracy"],
  ["Meera", "5/6 solved", "88% accuracy"],
  ["Dev", "4/6 solved", "77% accuracy"],
  ["Nisha", "4/6 solved", "74% accuracy"]
];

const roadmapItems = [
  ["01", "Concept Filter", "Pick calculus, algebra, coordinate geometry, vectors, or mixed mock."],
  ["02", "Attempt Timed Sheet", "Solve the quiz first, then download the handwritten paper for deeper work."],
  ["03", "Error Notebook", "Mark weak topics and convert mistakes into a revision checklist."],
  ["04", "Focused Re-attempt", "Retake the same sheet after 48 hours and compare speed plus accuracy."]
];

const faqItems = [
  ["Can I add my own PDFs?", "Yes. The Paper Vault has an upload control for local PDF previews, and the sample download generator can be replaced with your real PDF links."],
  ["Is payment connected?", "The current version is a premium storefront demo. A payment gateway like Razorpay or Stripe can be connected next."],
  ["Are the questions original?", "The visible quiz questions are original JEE Maths-style questions written for this website demo."],
  ["Can buyers download after purchase?", "Yes. The UI already has download buttons and locked-looking premium cards. A real checkout can unlock exact files."],
  ["What should each PDF include?", "Add questions, answer key, hints, handwritten solutions, common mistakes, and a short re-attempt plan."],
  ["Can this become a full web app?", "Yes. The current site is static, but the design is ready for login, payments, database-backed PDFs, and real attempt history."]
];

const plannerRoutes = {
  calculus: {
    title: "Calculus pressure drill",
    copy: "Attempt 12 mixed questions in 35 minutes, then mark every step where a theorem was used without checking conditions.",
    steps: ["Limits warm-up", "AOD timed block", "Error notebook"]
  },
  algebra: {
    title: "Algebra rank booster",
    copy: "Solve sequences, inequalities, and complex numbers in one sitting so pattern recognition becomes faster under pressure.",
    steps: ["Sequence scan", "Inequality traps", "Complex plane review"]
  },
  geometry: {
    title: "Geometry locus clinic",
    copy: "Use one focused coordinate geometry set to train diagram discipline, chord logic, and conic condition checking.",
    steps: ["Circle chords", "Conic tangent drill", "Locus summary"]
  },
  vectors: {
    title: "Vectors and 3D precision block",
    copy: "Practice dot product, plane distance, and shortest-distance questions with a strict habit of writing the target formula first.",
    steps: ["Vector identities", "Plane distance", "Projection mistakes"]
  }
};

const plans = {
  monthly: [
    {
      name: "Starter",
      price: "Rs. 99",
      suffix: "/mo",
      desc: "For students testing Sayan Kundu's style.",
      features: ["2 downloadable sheets", "Quiz arena access", "Topic filters"]
    },
    {
      name: "Core",
      price: "Rs. 299",
      suffix: "/mo",
      desc: "Best for regular JEE Maths practice.",
      featured: true,
      features: ["All monthly sheets", "Solutions + hints", "Leaderboard access", "Priority paper drops"]
    },
    {
      name: "Mentor",
      price: "Rs. 699",
      suffix: "/mo",
      desc: "For students who want personal direction.",
      features: ["All Core features", "Doubt form priority", "Custom weak-topic sheets"]
    }
  ],
  bundle: [
    {
      name: "Mini Pack",
      price: "Rs. 199",
      suffix: "",
      desc: "One focused downloadable pack.",
      features: ["1 full paper", "Answer key", "Lifetime access"]
    },
    {
      name: "Mega Vault",
      price: "Rs. 999",
      suffix: "",
      desc: "The complete launch bundle.",
      featured: true,
      features: ["10 handwritten papers", "Quiz access", "Solution notes", "Future update discount"]
    },
    {
      name: "Custom Drop",
      price: "Rs. 1499",
      suffix: "",
      desc: "Topic pack designed around buyer demand.",
      features: ["Custom topic focus", "Timed mock format", "Detailed answer key"]
    }
  ]
};

let currentQuestion = 0;
let selectedAnswers = Array(quizQuestions.length).fill(null);
let secondsLeft = 600;
let activePlanMode = "monthly";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function renderQuiz() {
  const item = quizQuestions[currentQuestion];
  $("#questionNumber").textContent = currentQuestion + 1;
  $("#questionTotal").textContent = quizQuestions.length;
  $("#questionTitle").textContent = item.title;
  $("#quizQuestion").innerHTML = item.question;
  $("#quizProgress").style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

  $("#optionGrid").innerHTML = item.options
    .map((option, index) => {
      const selected = selectedAnswers[currentQuestion] === index;
      const known = selectedAnswers[currentQuestion] !== null;
      const state = known && index === item.answer ? "correct" : selected ? "wrong" : "";
      return `<button class="option ${state}" data-option="${index}">${option}</button>`;
    })
    .join("");

  $$(".option").forEach((button) => {
    button.addEventListener("click", () => {
      selectedAnswers[currentQuestion] = Number(button.dataset.option);
      renderQuiz();
      updateScore();
    });
  });

  $("#prevQuestion").disabled = currentQuestion === 0;
  $("#nextQuestion").innerHTML =
    currentQuestion === quizQuestions.length - 1
      ? 'Finish <i data-lucide="flag"></i>'
      : 'Next <i data-lucide="arrow-right"></i>';
  refreshIcons();
}

function updateScore() {
  const answered = selectedAnswers.filter((answer) => answer !== null).length;
  const correct = selectedAnswers.reduce((sum, answer, index) => {
    return sum + (answer === quizQuestions[index].answer ? 1 : 0);
  }, 0);
  const percent = answered ? Math.round((correct / answered) * 100) : 0;
  const angle = Math.round((percent / 100) * 360);
  $(".score-ring").style.setProperty("--score", `${angle}deg`);
  $("#scorePercent").textContent = `${percent}%`;
  $("#scoreText").innerHTML = answered
    ? `${correct}/${answered} correct. ${quizQuestions[currentQuestion].explanation}`
    : "Answer a question to activate your score.";

  const topics = [...new Set(quizQuestions.slice(0, answered || 1).map((q) => q.topic))];
  $("#topicTags").innerHTML = topics.map((topic) => `<span>${topic}</span>`).join("");
}

function renderPapers(filter = "all") {
  const filtered = papers.filter((paper) => filter === "all" || paper.tag === filter || paper.tag === "all");
  $("#paperGrid").innerHTML = filtered.map(renderPaperCard).join("");
  bindDownloadButtons();
}

function renderPaperCard(paper, index = 0) {
  const fileAttr = paper.file ? `data-file="${paper.file}"` : "";
  const buttonLabel = paper.file ? "Download PDF" : "Download Sample";
  return `
    <article class="paper-card" data-paper-tag="${paper.tag}">
      <div>
        <div class="paper-card-top">
          <strong>${paper.title}</strong>
          <span class="paper-badge">${paper.price}</span>
        </div>
        <p>${paper.desc}</p>
        <div class="paper-meta">
          <span>${paper.level}</span>
          <span>${paper.questions}</span>
          <span>${paper.pages}</span>
          <span>Rating ${paper.rating}</span>
        </div>
      </div>
      <button class="btn primary download-paper" data-title="${paper.title}" data-index="${index}" ${fileAttr}>
        <i data-lucide="download"></i>
        ${buttonLabel}
      </button>
    </article>
  `;
}

function renderUploadedDefaults() {
  const samples = papers.slice(0, 3);
  $("#uploadedPapers").innerHTML = samples.map(renderPaperCard).join("");
  bindDownloadButtons();
}

function renderRanks() {
  $("#rankTable").innerHTML = ranks
    .map(
      ([name, solved, score], index) => `
        <div class="rank-row">
          <div>
            <strong>#${index + 1} ${name}</strong>
            <span>${solved}</span>
          </div>
          <div class="rank-score">${score}</div>
        </div>
      `
    )
    .join("");
}

function renderRoadmap() {
  $("#roadmap").innerHTML = roadmapItems
    .map(
      ([step, title, copy]) => `
        <div class="roadmap-item">
          <span class="roadmap-index">${step}</span>
          <div class="roadmap-copy">
            <strong>${title}</strong>
            <p>${copy}</p>
          </div>
          <i data-lucide="chevron-right"></i>
        </div>
      `
    )
    .join("");
}

function renderFAQ() {
  $("#faqList").innerHTML = faqItems
    .map(
      ([question, answer], index) => `
        <div class="faq-item ${index === 0 ? "open" : ""}">
          <button class="faq-question" type="button">
            ${question}
            <i data-lucide="${index === 0 ? "minus" : "plus"}"></i>
          </button>
          <p class="faq-answer">${answer}</p>
        </div>
      `
    )
    .join("");

  $$(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      item.classList.toggle("open");
      refreshIcons();
    });
  });
}

function renderPricing(mode = activePlanMode) {
  const selectedPlans = plans[mode] || plans.monthly;
  $("#pricingGrid").innerHTML = selectedPlans
    .map(
      (plan) => `
        <article class="price-card ${plan.featured ? "featured" : ""}">
          <h3>${plan.name}</h3>
          <p>${plan.desc}</p>
          <div class="price">${plan.price}<small>${plan.suffix}</small></div>
          <ul>${plan.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
          <a class="btn ${plan.featured ? "primary" : "secondary"} full" href="#contact">
            <i data-lucide="shopping-bag"></i>
            Choose Pack
          </a>
        </article>
      `
    )
    .join("");
  refreshIcons();
}

function renderPlanner(topic = "calculus") {
  const route = plannerRoutes[topic] || plannerRoutes.calculus;
  $("#plannerResult").innerHTML = `
    <span>Recommended route</span>
    <h3>${route.title}</h3>
    <p>${route.copy}</p>
    <div class="planner-steps">
      ${route.steps.map((step, index) => `<strong>${index + 1}. ${step}</strong>`).join("")}
    </div>
  `;
}

function makePdf(title) {
  const safeTitle = title.replace(/[()\\]/g, "");
  const lines = [
    "Sayan Kundu's JEE Maths Arena",
    safeTitle,
    "",
    "Sample questions:",
    "1. Let f(x)=x³-3x+a have roots in AP. Find a.",
    "2. Minimize x + 9/x + 4 for x > 0.",
    "3. Find the locus of midpoint of chords of x²+y²=25 through (3,4).",
    "4. If |a+b|=√3 for unit vectors a,b, find their angle.",
    "",
    "Replace this generated sample with Sayan Kundu's real handmade PDF."
  ];
  const content = [
    "BT",
    "/F1 18 Tf",
    "72 760 Td",
    `(${safeTitle}) Tj`,
    "/F1 11 Tf",
    ...lines.map((line, index) => {
      const escaped = line.replace(/[()\\]/g, "");
      return `${index === 0 ? "0 -30 Td" : "0 -20 Td"} (${escaped}) Tj`;
    }),
    "ET"
  ].join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj"
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object) => {
    offsets.push(pdf.length);
    pdf += `${object}\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function downloadBlob(blob, filename) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function bindDownloadButtons() {
  $$(".download-paper").forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title;
      if (button.dataset.file) {
        const link = document.createElement("a");
        link.href = button.dataset.file;
        link.download = button.dataset.file.split("/").pop();
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
      const filename = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`;
      downloadBlob(makePdf(title), filename);
    });
  });
  refreshIcons();
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function bindEvents() {
  $("#menuToggle").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  $$(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });

  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
    $("#themeToggle").innerHTML = document.body.classList.contains("light")
      ? '<i data-lucide="sun"></i>'
      : '<i data-lucide="moon"></i>';
    refreshIcons();
  });

  $$("[data-hero-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-hero-answer]").forEach((item) => item.classList.remove("correct", "wrong"));
      const right = button.dataset.heroAnswer === "right";
      button.classList.add(right ? "correct" : "wrong");
      $("#heroFeedback").textContent = right
        ? "Correct. AP roots force the middle root to be 0, so a=0."
        : "Close, but check the root-sum and product conditions.";
    });
  });

  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      $$(".panel").forEach((panel) => panel.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      $(`#${tab.dataset.tab}`).classList.add("active");
    });
  });

  $("#nextQuestion").addEventListener("click", () => {
    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion += 1;
      renderQuiz();
    } else {
      updateScore();
      $("#scoreText").textContent = "Quiz finished. Use the paper vault to download a deeper practice sheet.";
    }
  });

  $("#prevQuestion").addEventListener("click", () => {
    if (currentQuestion > 0) {
      currentQuestion -= 1;
      renderQuiz();
    }
  });

  $("#resetQuiz").addEventListener("click", () => {
    currentQuestion = 0;
    selectedAnswers = Array(quizQuestions.length).fill(null);
    secondsLeft = 600;
    renderQuiz();
    updateScore();
  });

  $$(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".filter").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderPapers(button.dataset.filter);
    });
  });

  $("#pricing .billing-toggle").addEventListener("click", (event) => {
    const button = event.target.closest("[data-plan-mode]");
    if (!button) return;
    activePlanMode = button.dataset.planMode || "monthly";
    $$("#pricing .billing-toggle button").forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    renderPricing(activePlanMode);
  });

  $$(".planner-chip").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".planner-chip").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderPlanner(button.dataset.planTopic);
    });
  });

  $("#paperUpload").addEventListener("change", (event) => {
    const files = [...event.target.files].filter((file) => file.type === "application/pdf");
    if (!files.length) return;
    const cards = files
      .map((file) => {
        const url = URL.createObjectURL(file);
        return `
          <article class="paper-card">
            <div>
              <div class="paper-card-top">
                <strong>${file.name.replace(/\.pdf$/i, "")}</strong>
                <span class="paper-badge">Uploaded</span>
              </div>
              <p>Your local PDF is ready for buyer-style downloading in this preview.</p>
              <div class="paper-meta">
                <span>${Math.max(1, Math.round(file.size / 1024))} KB</span>
                <span>Handmade PDF</span>
                <span>Sayan Kundu Vault</span>
              </div>
            </div>
            <a class="btn primary" href="${url}" download="${file.name}">
              <i data-lucide="download"></i>
              Download PDF
            </a>
          </article>
        `;
      })
      .join("");
    $("#uploadedPapers").innerHTML = cards;
    refreshIcons();
  });

  $("#contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    $("#formStatus").textContent = `Thanks, ${data.get("name")}. Your interest request is ready for Sayan Kundu to review.`;
    event.currentTarget.reset();
  });
}

function startTimers() {
  setInterval(() => {
    secondsLeft = Math.max(0, secondsLeft - 1);
    $("#quizTimer").textContent = formatTime(secondsLeft);
  }, 1000);

  let heroSeconds = 1500;
  setInterval(() => {
    heroSeconds = heroSeconds <= 0 ? 1500 : heroSeconds - 1;
    $("#heroTimer").textContent = formatTime(heroSeconds);
  }, 1000);
}

function init() {
  bindEvents();
  renderPlanner();
  renderQuiz();
  updateScore();
  renderPapers();
  renderUploadedDefaults();
  renderRanks();
  renderRoadmap();
  renderFAQ();
  renderPricing();
  startTimers();
  refreshIcons();
}

document.addEventListener("DOMContentLoaded", init);
