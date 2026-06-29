const orb = document.getElementById("timeline-orb");
const progress = document.getElementById("timeline-progress");
const rail = document.querySelector(".timeline-rail");
const flow = document.getElementById("timeline-flow");
const rows = [...document.querySelectorAll("[data-row]")];
const labels = [...document.querySelectorAll("[data-label]")];
const dots = [...document.querySelectorAll("[data-dot]")];
const stageCards = [...document.querySelectorAll("[data-flyout-key]")];

const flyoutModules = {
  "p1-data-identification": ["在线调研", "财务沟通", "文件排查"],
  "p1-rule-management": ["敏感分类", "标签同义词整理"],
  "p1-process-building": ["首页", "映射页", "编辑页"],
  "p1-testing-validation": ["模拟文件制作", "问题记录与测试"],
  "p1-optimization-iteration": [
    "脱敏修复",
    "UI优化",
    "可用性优化",
    { title: "测试反馈循环", status: "待完成" }
  ],
  "p1-deployment-handoff": [
    { title: "部门测试", status: "待完成" },
    { title: "问题修复", status: "待完成" },
    { title: "脱敏拆解文档", status: "待完成" }
  ],
  "p2-solution-research": ["知识库调研", "财务沟通", "方案整理", "风险测试文件", "知识库测试", "测试记录"],
  "p2-solution-comparison": ["结果分析", "优缺点整理", "知识库报告"],
  "p2-process-design": [
    { title: "工作流设计", status: "已完成" },
    { title: "方案说明", status: "进行中" }
  ],
  "p2-process-building": [
    { title: "能力熟悉", status: "已完成" },
    { title: "工作流搭建", status: "已完成" },
    { title: "政策源接入", status: "进行中" },
    { title: "公司资料接入", status: "进行中" },
    { title: "LLM配置", status: "已完成" },
    { title: "Agent配置", status: "已完成" }
  ],
  "p2-process-testing": ["工作流测试", "结果校验"],
  "p2-finalization": ["问题修复", "知识库拆解文档"],
  "p3-real-testing": [
    { title: "文件测试", status: "待完成" },
    { title: "输入测试", status: "待完成" }
  ],
  "p3-troubleshooting": [
    { title: "问题记录", status: "待完成" },
    { title: "问题分析", status: "待完成" },
    { title: "循环优化", status: "待完成" }
  ],
  "p4-department-testing": [
    { title: "流程讲解", status: "待完成" },
    { title: "部门试用", status: "待完成" },
    { title: "问题整理", status: "待完成" }
  ],
  "p4-final-iteration": [
    { title: "问题修复", status: "待完成" },
    { title: "循环测试", status: "待完成" },
    { title: "最终定稿", status: "待完成" },
    { title: "报告更新", status: "待完成" }
  ]
};

function getStatusClass(status) {
  if (status === "已完成") return "is-done";
  if (status === "进行中") return "is-progress";
  return "is-todo";
}

function buildFlyouts() {
  stageCards.forEach((card) => {
    const key = card.dataset.flyoutKey;
    const items = flyoutModules[key] || [];
    const existing = card.querySelector(".stage-flyout");
    const defaultStatus = card.querySelector(".stage-card__status")?.textContent?.trim() || "待完成";

    if (existing) {
      existing.remove();
    }

    if (items.length === 0) {
      card.classList.remove("has-flyout");
      return;
    }

    card.classList.add("has-flyout");
    const flyout = document.createElement("div");
    flyout.className = "stage-flyout";

    items.forEach((entry, index) => {
      const item = document.createElement("div");
      item.className = "stage-flyout__item";
      item.style.setProperty("--i", String(index + 1));

      const title = typeof entry === "string" ? entry : entry.title;
      const status = typeof entry === "object" && entry.status ? entry.status : defaultStatus;

      const titleEl = document.createElement("p");
      titleEl.className = "stage-flyout__title";
      titleEl.textContent = title;
      item.appendChild(titleEl);

      const statusEl = document.createElement("p");
      statusEl.className = `stage-flyout__status ${getStatusClass(status)}`;
      statusEl.textContent = status;
      item.appendChild(statusEl);

      flyout.appendChild(item);
    });

    card.appendChild(flyout);
  });
}

function bindFlyoutInteractions() {
  stageCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      if (card.classList.contains("has-flyout")) {
        card.classList.add("is-expanded");
      }
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-expanded");
    });

    card.addEventListener("focus", () => {
      if (card.classList.contains("has-flyout")) {
        card.classList.add("is-expanded");
      }
    });

    card.addEventListener("blur", () => {
      card.classList.remove("is-expanded");
    });
  });
}

function syncDots() {
  if (!rail || !flow || rows.length === 0 || window.innerWidth <= 1100) {
    return;
  }

  const flowTop = flow.offsetTop;

  rows.forEach((row, index) => {
    const label = labels[index];
    const dot = dots[index];
    if (!dot) {
      return;
    }

    const anchor = label || row;
    const center = anchor.offsetTop + (anchor.offsetHeight * 0.5) - flowTop;
    dot.style.top = `${center}px`;
  });
}

function updateRailProgress() {
  if (!orb || !progress || !rail || !flow || window.innerWidth <= 1100) {
    return;
  }

  const doc = document.documentElement;
  const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
  const scrollRatio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  const travel = Math.max(rail.offsetHeight - orb.offsetHeight, 0);
  const y = scrollRatio * travel;
  const fill = travel === 0 ? 0 : (y + orb.offsetHeight * 0.5) / rail.offsetHeight;

  orb.style.transform = `translate(-50%, ${y}px)`;
  progress.style.transform = `translateX(-50%) scaleY(${Math.min(Math.max(fill, 0), 1)})`;
}

function refreshTimeline() {
  syncDots();
  updateRailProgress();
}

buildFlyouts();
bindFlyoutInteractions();
window.addEventListener("load", refreshTimeline);
window.addEventListener("resize", refreshTimeline);
window.addEventListener("scroll", updateRailProgress, { passive: true });