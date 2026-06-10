const TYPES = ["기획형", "발표형", "정리형", "실행형"];

const PATHS = {
  home: "../main/index.html",
  about: "../about/index.html",
  quiz: "../quiz/index.html",
  result: "../result/index.html",
  balance: "../team-balance/index.html"
};

const STORAGE = {
  teamSize: "teamRoleTeamSize",
  teamResults: "teamResults",
  latestResult: "latestResult"
};

const TYPE_META = {
  "기획형": {
    icon: "📋",
    color: "#52b788",
    desc: "전체 방향과 일정을 잡는 전략가",
    strengths: [
      "목표와 우선순위를 명확하게 잡습니다.",
      "팀 일정과 역할 분배를 체계적으로 정리합니다.",
      "프로젝트의 전체 흐름을 놓치지 않습니다."
    ],
    weaknesses: [
      "계획을 세우느라 실행이 늦어질 수 있습니다.",
      "예상과 다른 상황에 당황할 수 있습니다.",
      "완벽한 계획을 원하다가 부담을 느낄 수 있습니다."
    ],
    tips: [
      "초반에 마감일과 담당자를 표로 정리해보세요.",
      "실행형 팀원과 함께하면 계획이 결과물로 빨리 이어집니다.",
      "계획 변경 가능성을 미리 열어두면 더 유연해집니다."
    ]
  },
  "발표형": {
    icon: "🎤",
    color: "#f4a261",
    desc: "의견을 전달하고 분위기를 이끄는 커뮤니케이터",
    strengths: [
      "팀 의견을 말로 잘 정리하고 전달합니다.",
      "발표, 설득, 질의응답 상황에 강합니다.",
      "회의 분위기를 부드럽게 만드는 편입니다."
    ],
    weaknesses: [
      "말로 정리한 내용을 기록으로 남기지 않을 수 있습니다.",
      "세부 자료 정리에는 집중력이 떨어질 수 있습니다.",
      "의견이 강하게 보이면 충돌이 생길 수 있습니다."
    ],
    tips: [
      "회의 후 핵심 의견을 문서로 남기는 습관을 들이세요.",
      "정리형 팀원과 함께하면 발표 자료 완성도가 올라갑니다.",
      "다른 팀원의 의견을 먼저 확인하고 말하면 설득력이 높아집니다."
    ]
  },
  "정리형": {
    icon: "📚",
    color: "#90c2e7",
    desc: "자료와 내용을 깔끔하게 정돈하는 관리자",
    strengths: [
      "자료 조사, 문서 작성, 회의록 정리에 강합니다.",
      "작은 오류나 빠진 내용을 잘 발견합니다.",
      "결과물을 보기 좋게 정리하는 능력이 좋습니다."
    ],
    weaknesses: [
      "세부 사항에 오래 머물러 속도가 느려질 수 있습니다.",
      "새로운 변화나 급한 수정에 부담을 느낄 수 있습니다.",
      "의사결정을 다른 사람에게 미룰 수 있습니다."
    ],
    tips: [
      "자료 정리 기준을 먼저 정해두면 시간이 줄어듭니다.",
      "발표형 팀원과 함께하면 정리한 내용이 잘 전달됩니다.",
      "완벽하지 않아도 중간 결과를 자주 공유해보세요."
    ]
  },
  "실행형": {
    icon: "🚀",
    color: "#e76f51",
    desc: "아이디어를 실제 결과물로 만드는 추진가",
    strengths: [
      "해야 할 일을 빠르게 시작하고 끝까지 밀고 갑니다.",
      "문제가 생기면 직접 해결책을 찾아봅니다.",
      "프로젝트가 멈추지 않도록 행동으로 이끕니다."
    ],
    weaknesses: [
      "계획이나 기록 없이 바로 진행할 수 있습니다.",
      "빠르게 결정하다가 세부 조건을 놓칠 수 있습니다.",
      "혼자 처리하려다 팀원 공유가 부족할 수 있습니다."
    ],
    tips: [
      "작업 전 최소한의 체크리스트를 만들어보세요.",
      "기획형 팀원과 함께하면 방향을 잃지 않습니다.",
      "중간 결과를 자주 공유하면 팀 전체 속도가 올라갑니다."
    ]
  }
};

const QUESTIONS = [
  {
    text: "조별과제가 시작되면 가장 먼저 하고 싶은 일은?",
    image: "../assets/images/image-12.jpg",
    choices: [
      { text: "전체 일정과 마감일을 먼저 정한다.", type: "기획형" },
      { text: "팀원들과 이야기하며 분위기를 풀고 의견을 모은다.", type: "발표형" },
      { text: "필요한 자료와 제출 형식을 먼저 확인한다.", type: "정리형" },
      { text: "일단 가능한 부분부터 바로 작업을 시작한다.", type: "실행형" }
    ]
  },
  {
    text: "회의 중 가장 자연스럽게 맡게 되는 역할은?",
    image: "../assets/images/image-01.jpg",
    choices: [
      { text: "회의 목표와 진행 순서를 잡는 역할", type: "기획형" },
      { text: "의견을 말하고 팀원들을 설득하는 역할", type: "발표형" },
      { text: "회의 내용을 기록하고 정리하는 역할", type: "정리형" },
      { text: "결정된 내용을 바로 실행하는 역할", type: "실행형" }
    ]
  },
  {
    text: "마감이 얼마 남지 않았을 때 나는 보통 어떻게 움직이나?",
    image: "../assets/images/image-06.jpg",
    choices: [
      { text: "남은 일을 우선순위대로 다시 배치한다.", type: "기획형" },
      { text: "팀원들에게 상황을 설명하고 참여를 독려한다.", type: "발표형" },
      { text: "빠진 자료나 형식 오류를 꼼꼼히 점검한다.", type: "정리형" },
      { text: "부족한 부분을 직접 맡아 빠르게 완성한다.", type: "실행형" }
    ]
  },
  {
    text: "가장 맡고 싶은 팀플 파트는?",
    image: "../assets/images/image-08.jpg",
    choices: [
      { text: "주제 방향, 일정표, 역할 분담 정하기", type: "기획형" },
      { text: "발표 대본 작성과 실제 발표하기", type: "발표형" },
      { text: "자료 조사, 문서 정리, PPT 구성 맞추기", type: "정리형" },
      { text: "코드, 제작, 실험, 결과물 구현하기", type: "실행형" }
    ]
  },
  {
    text: "팀원 의견이 서로 다를 때 내가 선호하는 해결 방식은?",
    image: "../assets/images/image-04.jpg",
    choices: [
      { text: "판단 기준을 세우고 가장 합리적인 방향을 고른다.", type: "기획형" },
      { text: "서로의 의견을 말하게 하고 합의점을 찾는다.", type: "발표형" },
      { text: "각 의견의 장단점을 표로 정리해 비교한다.", type: "정리형" },
      { text: "작게 테스트해보고 되는 방향으로 결정한다.", type: "실행형" }
    ]
  },
  {
    text: "자료가 너무 많아졌을 때 가장 먼저 하는 행동은?",
    image: "../assets/images/image-05.jpg",
    choices: [
      { text: "필요한 자료와 버릴 자료를 기준으로 나눈다.", type: "기획형" },
      { text: "핵심 메시지가 무엇인지 말로 정리해본다.", type: "발표형" },
      { text: "폴더, 문서, 목차를 만들어 깔끔하게 정돈한다.", type: "정리형" },
      { text: "결과물에 바로 쓸 수 있는 자료부터 적용한다.", type: "실행형" }
    ]
  },
  {
    text: "팀원이 맡은 일을 늦게 하고 있다면?",
    image: "../assets/images/image-03.jpg",
    choices: [
      { text: "전체 일정에 어떤 영향이 있는지 먼저 계산한다.", type: "기획형" },
      { text: "부담스럽지 않게 연락해서 상황을 물어본다.", type: "발표형" },
      { text: "해야 할 일과 참고 자료를 다시 정리해서 공유한다.", type: "정리형" },
      { text: "급한 부분은 내가 먼저 진행해서 공백을 줄인다.", type: "실행형" }
    ]
  },
  {
    text: "발표 전날 가장 신경 쓰이는 부분은?",
    image: "../assets/images/image-02.jpg",
    choices: [
      { text: "발표 순서와 시간 배분이 맞는지", type: "기획형" },
      { text: "말이 자연스럽고 설득력 있게 들리는지", type: "발표형" },
      { text: "PPT 형식, 오탈자, 자료 출처가 정확한지", type: "정리형" },
      { text: "최종 파일과 제출물이 제대로 작동하는지", type: "실행형" }
    ]
  },
  {
    text: "새로운 아이디어가 떠올랐을 때 나는?",
    image: "../assets/images/image-09.jpg",
    choices: [
      { text: "프로젝트 목표와 일정에 맞는지 먼저 본다.", type: "기획형" },
      { text: "팀원들에게 설명하고 반응을 확인한다.", type: "발표형" },
      { text: "아이디어의 장단점과 필요한 자료를 정리한다.", type: "정리형" },
      { text: "간단한 샘플이나 초안을 바로 만들어본다.", type: "실행형" }
    ]
  },
  {
    text: "팀플에서 가장 듣고 싶은 칭찬은?",
    image: "../assets/images/image-10.jpg",
    choices: [
      { text: "덕분에 방향이 명확해졌어.", type: "기획형" },
      { text: "네가 말하니까 이해가 잘 됐어.", type: "발표형" },
      { text: "자료가 정말 깔끔하게 정리됐어.", type: "정리형" },
      { text: "네가 해줘서 결과물이 완성됐어.", type: "실행형" }
    ]
  },
  {
    text: "회의가 끝난 직후 내가 가장 먼저 하는 일은?",
    image: "../assets/images/image-07.jpg",
    choices: [
      { text: "다음 회의와 마감 일정을 정한다.", type: "기획형" },
      { text: "팀원들에게 결정 내용을 다시 말해준다.", type: "발표형" },
      { text: "회의록과 할 일 목록을 정리해서 올린다.", type: "정리형" },
      { text: "내가 맡은 작업을 바로 시작한다.", type: "실행형" }
    ]
  },
  {
    text: "우리 팀에 없으면 가장 불안하다고 느끼는 사람은?",
    image: "../assets/images/image-11.jpg",
    choices: [
      { text: "전체 방향과 계획을 잡아주는 사람", type: "기획형" },
      { text: "의견을 모으고 발표를 잘하는 사람", type: "발표형" },
      { text: "자료와 문서를 깔끔하게 정리하는 사람", type: "정리형" },
      { text: "결정된 일을 실제로 완성하는 사람", type: "실행형" }
    ]
  }
];

const page = document.body.dataset.page;

document.addEventListener("DOMContentLoaded", () => {
  if (page === "home") initHome();
  if (page === "quiz") initQuiz();
  if (page === "result") initResult();
  if (page === "balance") initBalance();
});

function getResults() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.teamResults)) || [];
  } catch (error) {
    return [];
  }
}

function setResults(results) {
  localStorage.setItem(STORAGE.teamResults, JSON.stringify(results));
}

function getTeamSize() {
  const size = Number(localStorage.getItem(STORAGE.teamSize));
  return Number.isFinite(size) && size > 0 ? size : 1;
}

function initHome() {
  const input = document.getElementById("teamSize");
  const btn = document.getElementById("startBtn");

  btn.addEventListener("click", startNewTest);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") startNewTest();
  });

  function startNewTest() {
    const teamSize = Number(input.value);

    if (!teamSize) {
      alert("팀원 수를 입력해주세요.");
      input.focus();
      return;
    }

    if (teamSize < 1 || teamSize > 10) {
      alert("팀원 수는 1명 이상 10명 이하로 입력해주세요.");
      input.focus();
      return;
    }

    localStorage.setItem(STORAGE.teamSize, String(teamSize));
    localStorage.removeItem(STORAGE.latestResult);
    localStorage.removeItem(STORAGE.teamResults);
    location.href = PATHS.quiz;
  }
}

function initQuiz() {
  const memberIntro = document.getElementById("memberIntro");
  const memberNameInput = document.getElementById("memberName");
  const memberStartBtn = document.getElementById("memberStartBtn");
  const memberCountText = document.getElementById("memberCountText");
  const quizBox = document.getElementById("quizBox");
  const currentMemberLabel = document.getElementById("currentMemberLabel");
  const questionNumber = document.getElementById("questionNumber");
  const progressFill = document.getElementById("progressFill");
  const questionText = document.getElementById("questionText");
  const choiceList = document.getElementById("choiceList");
  const quizMessage = document.getElementById("quizMessage");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const quizImage = document.getElementById("quizImage");

  const results = getResults();
  const teamSize = getTeamSize();
  const memberIndex = results.length + 1;

  if (memberIndex > teamSize) {
    location.href = PATHS.balance;
    return;
  }

  let currentIndex = 0;
  let memberName = "";
  const answers = Array(QUESTIONS.length).fill(null);

  memberCountText.textContent = `${teamSize}명 중 ${memberIndex}번째 팀원 결과를 저장합니다.`;

  memberStartBtn.addEventListener("click", startMemberQuiz);
  memberNameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") startMemberQuiz();
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (answers[currentIndex] === null) {
      quizMessage.textContent = "선택지를 하나 골라주세요.";
      return;
    }

    if (currentIndex === QUESTIONS.length - 1) {
      finishQuiz();
      return;
    }

    currentIndex += 1;
    renderQuestion();
  });

  function startMemberQuiz() {
    memberName = memberNameInput.value.trim();
    if (!memberName) {
      alert("팀원 이름을 입력해주세요.");
      memberNameInput.focus();
      return;
    }

    memberIntro.classList.add("hidden");
    quizBox.classList.remove("hidden");
    currentMemberLabel.textContent = `${memberIndex}번 팀원 · ${memberName}`;
    renderQuestion();
  }

  function renderQuestion() {
    const question = QUESTIONS[currentIndex];
    quizMessage.textContent = "";
    questionNumber.textContent = `${currentIndex + 1} / ${QUESTIONS.length}`;
    progressFill.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;
    questionText.textContent = question.text;
    quizImage.src = question.image;
    choiceList.innerHTML = "";

    question.choices.forEach((choice, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-btn";
      if (answers[currentIndex] === index) button.classList.add("selected");
      button.innerHTML = `<strong>${index + 1}.</strong> ${choice.text}`;
      button.addEventListener("click", () => {
        answers[currentIndex] = index;
        renderQuestion();
      });
      choiceList.appendChild(button);
    });

    prevBtn.disabled = currentIndex === 0;
    prevBtn.style.opacity = currentIndex === 0 ? "0.45" : "1";
    nextBtn.textContent = currentIndex === QUESTIONS.length - 1 ? "결과 보기" : "다음";
  }

  function finishQuiz() {
    const scores = { "기획형": 0, "발표형": 0, "정리형": 0, "실행형": 0 };

    answers.forEach((choiceIndex, qIndex) => {
      const type = QUESTIONS[qIndex].choices[choiceIndex].type;
      scores[type] += 1;
    });

    const maxScore = Math.max(...Object.values(scores));
    const finalType = TYPES.find(type => scores[type] === maxScore);
    const percentages = {};

    TYPES.forEach(type => {
      percentages[type] = Math.round((scores[type] / QUESTIONS.length) * 100);
    });

    const result = {
      name: memberName,
      type: finalType,
      scores,
      percentages,
      totalQuestions: QUESTIONS.length,
      createdAt: new Date().toISOString()
    };

    const updatedResults = getResults();
    updatedResults.push(result);
    setResults(updatedResults);
    localStorage.setItem(STORAGE.latestResult, JSON.stringify(result));
    location.href = PATHS.result;
  }
}

function initResult() {
  const empty = document.getElementById("resultEmpty");
  const content = document.getElementById("resultContent");
  const raw = localStorage.getItem(STORAGE.latestResult);

  if (!raw) {
    empty.classList.remove("hidden");
    return;
  }

  const result = JSON.parse(raw);
  const meta = TYPE_META[result.type];
  content.classList.remove("hidden");

  document.getElementById("resultName").textContent = `${result.name}님의 팀플 유형은`;
  document.getElementById("resultType").textContent = `${meta.icon} ${result.type}`;
  document.getElementById("resultType").style.color = meta.color;
  document.getElementById("resultDesc").textContent = meta.desc;

  renderList("strengthList", meta.strengths);
  renderList("weaknessList", meta.weaknesses);
  renderList("tipList", meta.tips);
  renderScoreBars("scoreBars", result.percentages, result.scores);
  setDonut("resultDonut", result.percentages);
  renderResultActions();

  function renderResultActions() {
    const actions = document.getElementById("resultActions");
    const teamSize = getTeamSize();
    const results = getResults();
    const hasMoreMember = results.length < teamSize;

    actions.innerHTML = `
      ${hasMoreMember ? `<a class="btn btn-light" href="${PATHS.quiz}">다음 팀원 검사하기</a>` : ""}
      <a class="btn btn-primary" href="${PATHS.balance}">팀 밸런스 보기</a>
      <button id="restartAllBtn" class="btn btn-outline-dark">처음부터 다시</button>
    `;

    document.getElementById("restartAllBtn").addEventListener("click", () => {
      if (confirm("저장된 팀원 결과를 모두 지우고 처음부터 다시 시작할까요?")) {
        localStorage.removeItem(STORAGE.latestResult);
        localStorage.removeItem(STORAGE.teamResults);
        localStorage.removeItem(STORAGE.teamSize);
        location.href = PATHS.home;
      }
    });
  }
}

function initBalance() {
  const results = getResults();
  const empty = document.getElementById("balanceEmpty");
  const content = document.getElementById("balanceContent");
  const demoBtn = document.getElementById("demoBtn");

  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      localStorage.setItem(STORAGE.teamSize, "4");
      const demo = [
        { name: "김민준", type: "기획형", scores: { "기획형": 9, "발표형": 4, "정리형": 6, "실행형": 3 }, percentages: { "기획형": 75, "발표형": 33, "정리형": 50, "실행형": 25 } },
        { name: "이서연", type: "발표형", scores: { "기획형": 3, "발표형": 9, "정리형": 4, "실행형": 5 }, percentages: { "기획형": 25, "발표형": 75, "정리형": 33, "실행형": 42 } },
        { name: "박지호", type: "실행형", scores: { "기획형": 4, "발표형": 3, "정리형": 5, "실행형": 8 }, percentages: { "기획형": 33, "발표형": 25, "정리형": 42, "실행형": 67 } },
        { name: "최아린", type: "정리형", scores: { "기획형": 5, "발표형": 4, "정리형": 9, "실행형": 4 }, percentages: { "기획형": 42, "발표형": 33, "정리형": 75, "실행형": 33 } }
      ];
      setResults(demo);
      localStorage.setItem(STORAGE.latestResult, JSON.stringify(demo[demo.length - 1]));
      location.reload();
    });
  }

  if (!results.length) {
    empty.classList.remove("hidden");
    return;
  }

  content.classList.remove("hidden");

  const counts = countTypes(results);
  const percentages = typePercentages(counts, results.length);
  const teamSize = getTeamSize();

  document.getElementById("balanceSummary").textContent =
    `현재 ${teamSize}명 중 ${results.length}명의 검사 결과가 저장되었습니다.`;

  const addMemberBtn = document.getElementById("addMemberBtn");
  if (results.length >= teamSize) {
    addMemberBtn.style.display = "none";
  }

  document.getElementById("clearDataBtn").addEventListener("click", () => {
    if (confirm("저장된 팀원 결과를 모두 삭제할까요?")) {
      localStorage.removeItem(STORAGE.latestResult);
      localStorage.removeItem(STORAGE.teamResults);
      localStorage.removeItem(STORAGE.teamSize);
      location.href = PATHS.home;
    }
  });

  renderSummaryGrid(results, counts);
  renderMemberCards(results);
  renderRoleBars(counts, results.length);
  renderBalanceGuide(counts, results.length);
  setDonut("teamDonut", percentages);
}

function renderList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function renderScoreBars(containerId, percentages, scores) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  TYPES.forEach(type => {
    const meta = TYPE_META[type];
    const row = document.createElement("div");
    row.className = "score-row";
    row.innerHTML = `
      <strong>${meta.icon} ${type}</strong>
      <div class="bar-track"><div class="bar-fill" style="width:${percentages[type]}%; background:${meta.color}"></div></div>
      <span>${percentages[type]}%</span>
    `;
    row.title = `${scores[type]}점`;
    container.appendChild(row);
  });
}

function setDonut(id, percentages) {
  const donut = document.getElementById(id);
  if (!donut) return;

  const p1 = percentages["기획형"];
  const p2 = p1 + percentages["발표형"];
  const p3 = p2 + percentages["정리형"];

  donut.style.background = `conic-gradient(
    ${TYPE_META["기획형"].color} 0 ${p1}%,
    ${TYPE_META["발표형"].color} ${p1}% ${p2}%,
    ${TYPE_META["정리형"].color} ${p2}% ${p3}%,
    ${TYPE_META["실행형"].color} ${p3}% 100%
  )`;
}

function countTypes(results) {
  const counts = { "기획형": 0, "발표형": 0, "정리형": 0, "실행형": 0 };
  results.forEach(result => {
    counts[result.type] += 1;
  });
  return counts;
}

function typePercentages(counts, total) {
  const percentages = {};
  TYPES.forEach(type => {
    percentages[type] = total ? Math.round((counts[type] / total) * 100) : 0;
  });
  return percentages;
}

function renderSummaryGrid(results, counts) {
  const grid = document.getElementById("summaryGrid");
  const filledTypes = TYPES.filter(type => counts[type] > 0);
  const mostType = TYPES.reduce((a, b) => counts[a] >= counts[b] ? a : b);
  const missingTypes = TYPES.filter(type => counts[type] === 0);

  grid.innerHTML = `
    <article><span>총 팀원</span><strong>${results.length}명</strong></article>
    <article><span>유형 다양성</span><strong>${filledTypes.length}/4</strong></article>
    <article><span>최다 유형</span><strong>${mostType}</strong></article>
    <article><span>부족 역할</span><strong>${missingTypes.length ? missingTypes.join(", ") : "없음"}</strong></article>
  `;
}

function renderMemberCards(results) {
  const grid = document.getElementById("memberCards");
  grid.innerHTML = "";

  results.forEach(result => {
    const meta = TYPE_META[result.type];
    const card = document.createElement("article");
    card.className = "member-card";
    card.dataset.type = result.type;

    const miniBars = TYPES.map(type => {
      const typeMeta = TYPE_META[type];
      const maxScore = Math.max(...Object.values(result.scores));
      const width = maxScore ? Math.round((result.scores[type] / maxScore) * 100) : 0;
      return `
        <div class="mini-score">
          <span>${type}</span>
          <div class="mini-track"><div class="mini-fill" style="width:${width}%; background:${typeMeta.color}"></div></div>
          <b>${result.scores[type]}</b>
        </div>
      `;
    }).join("");

    card.innerHTML = `
      <h3>${result.name}</h3>
      <span class="type-pill" style="background:${meta.color}">${meta.icon} ${result.type}</span>
      <div class="member-mini-bars">${miniBars}</div>
    `;
    grid.appendChild(card);
  });
}

function renderRoleBars(counts, total) {
  const container = document.getElementById("roleBars");
  container.innerHTML = "";

  TYPES.forEach(type => {
    const meta = TYPE_META[type];
    const percent = total ? Math.round((counts[type] / total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "role-row";
    row.innerHTML = `
      <strong>${meta.icon} ${type}</strong>
      <div class="bar-track"><div class="bar-fill" style="width:${percent}%; background:${meta.color}"></div></div>
      <span>${counts[type]}명</span>
    `;
    container.appendChild(row);
  });
}

function renderBalanceGuide(counts, total) {
  const guide = document.getElementById("balanceGuide");
  const items = [];

  TYPES.forEach(type => {
    if (counts[type] === 0) {
      items.push({
        title: `${TYPE_META[type].icon} ${type} 부족`,
        desc: `${TYPE_META[type].desc} 역할이 비어 있습니다. 해당 역할을 누가 보완할지 정하면 좋아요.`
      });
    }
  });

  TYPES.forEach(type => {
    if (total >= 3 && counts[type] / total >= 0.5) {
      items.push({
        title: `${TYPE_META[type].icon} ${type} 편중`,
        desc: `${type} 유형이 절반 이상입니다. 다른 역할의 업무가 빠지지 않도록 체크해보세요.`
      });
    }
  });

  if (!items.length) {
    items.push({
      title: "✅ 안정적인 팀 구성",
      desc: "특정 역할이 크게 부족하거나 편중되지 않았습니다. 현재 분담을 바탕으로 세부 업무를 정하면 좋습니다."
    });
  }

  guide.innerHTML = items.map(item => `
    <div class="guide-item">
      <strong>${item.title}</strong>
      <span>${item.desc}</span>
    </div>
  `).join("");
}
