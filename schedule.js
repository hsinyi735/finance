const STORAGE_KEYS = {
  completedDays: "schedule.completedDays",
  completedWeeks: "schedule.completedWeeks",
  editing: "schedule.isEditing"
};

const anchorDate = new Date(2026, 5, 30);
const anchorDay = 31;

const weeks = [
  {
    week: 1,
    month: 1,
    title: "脱敏规则建立",
    content: ["数据识别", "在线调研", "财务沟通", "文件排查", "规则管理", "敏感分类", "标签同义词"],
    goal: "完成脱敏规则与分类体系。",
    deliveries: ["敏感分类", "标签同义词", "初版规则结构"],
    days: [
      { day: 1, title: "数据识别", detail: "在线调研" },
      { day: 2, title: "数据识别", detail: "在线调研 · 财务沟通" },
      { day: 3, title: "数据识别", detail: "文件排查" },
      { day: 4, title: "规则管理", detail: "敏感分类" },
      { day: 5, title: "规则管理", detail: "标签同义词" },
      { day: 6, title: "规则管理", detail: "敏感分类 · 标签同义词补充" },
      { day: 7, title: "整理", detail: "规则检查 · 分类整理" }
    ]
  },
  {
    week: 2,
    month: 1,
    title: "脱敏流程搭建",
    content: ["流程搭建", "首页", "映射页", "编辑页"],
    goal: "完成脱敏工具主体页面。",
    deliveries: ["首页", "映射页", "编辑页", "页面联调"],
    days: [
      { day: 8, title: "流程搭建", detail: "首页" },
      { day: 9, title: "流程搭建", detail: "首页" },
      { day: 10, title: "流程搭建", detail: "映射页" },
      { day: 11, title: "流程搭建", detail: "映射页" },
      { day: 12, title: "流程搭建", detail: "编辑页" },
      { day: 13, title: "流程搭建", detail: "编辑页" },
      { day: 14, title: "流程搭建", detail: "页面联调" }
    ]
  },
  {
    week: 3,
    month: 1,
    title: "知识库方案调研",
    content: ["方案调研", "知识库调研", "财务沟通", "方案整理", "风险测试文件", "知识库测试", "测试记录"],
    goal: "完成知识库调研与测试准备。",
    deliveries: ["知识库调研记录", "风险测试文件", "初版方案整理", "测试记录"],
    days: [
      { day: 15, title: "方案调研", detail: "知识库调研" },
      { day: 16, title: "方案调研", detail: "财务沟通" },
      { day: 17, title: "方案调研", detail: "方案整理" },
      { day: 18, title: "方案调研", detail: "风险测试文件" },
      { day: 19, title: "方案调研", detail: "知识库测试" },
      { day: 20, title: "方案调研", detail: "测试记录" },
      { day: 21, title: "方案调研", detail: "调研整理" }
    ]
  },
  {
    week: 4,
    month: 1,
    title: "知识库方案对比与设计",
    content: ["方案对比", "结果分析", "优缺点整理", "知识库报告", "流程设计", "工作流设计", "方案说明", "流程搭建", "能力熟悉", "工作流搭建"],
    goal: "确定最终知识库方案并完成流程设计。",
    deliveries: ["知识库报告", "工作流设计", "方案说明", "搭建准备"],
    days: [
      { day: 22, title: "方案对比", detail: "结果分析" },
      { day: 23, title: "方案对比", detail: "优缺点整理" },
      { day: 24, title: "方案对比", detail: "知识库报告" },
      { day: 25, title: "流程设计", detail: "工作流设计" },
      { day: 26, title: "流程设计", detail: "方案说明" },
      { day: 27, title: "流程搭建", detail: "能力熟悉" },
      { day: 28, title: "流程搭建", detail: "工作流搭建" }
    ]
  },
  {
    week: 5,
    month: 2,
    title: "知识库核心模块搭建",
    content: ["流程搭建", "工作流搭建", "核心模块", "政策源接入", "公司资料接入", "LLM配置", "Agent配置"],
    goal: "完成知识库核心模块接入。",
    deliveries: ["工作流搭建", "政策源接入", "公司资料接入", "LLM配置", "Agent配置"],
    days: [
      { day: 29, title: "流程搭建", detail: "工作流搭建" },
      { day: 30, title: "流程搭建", detail: "工作流联调" },
      { day: 31, title: "核心模块", detail: "政策源接入" },
      { day: 32, title: "核心模块", detail: "公司资料接入" },
      { day: 33, title: "核心模块", detail: "LLM配置" },
      { day: 34, title: "核心模块", detail: "Agent配置" },
      { day: 35, title: "核心模块", detail: "模块联调" }
    ]
  },
  {
    week: 6,
    month: 2,
    title: "知识库测试与定稿",
    content: ["流程测试", "工作流测试", "结果校验", "最终定稿", "问题修复", "知识库拆解文档"],
    goal: "完成知识库稳定化与定稿。",
    deliveries: ["工作流测试", "结果校验", "知识库拆解文档", "知识库最终版"],
    days: [
      { day: 36, title: "流程测试", detail: "工作流测试" },
      { day: 37, title: "流程测试", detail: "工作流测试" },
      { day: 38, title: "流程测试", detail: "结果校验" },
      { day: 39, title: "最终定稿", detail: "问题修复" },
      { day: 40, title: "最终定稿", detail: "知识库拆解文档" },
      { day: 41, title: "最终定稿", detail: "稳定化复测" },
      { day: 42, title: "最终定稿", detail: "知识库最终版" }
    ]
  },
  {
    week: 7,
    month: 2,
    title: "脱敏测试、优化与真实数据测试",
    content: ["测试验证", "模拟文件", "问题记录", "优化迭代", "脱敏修复", "UI优化", "可用性优化", "测试反馈", "真实测试", "PDF测试", "Word测试", "Excel测试", "数字输入测试", "文本输入测试"],
    goal: "完成脱敏工具稳定化和真实数据验证。",
    deliveries: ["模拟文件", "测试记录", "UI优化", "修复版本", "真实数据测试结果"],
    days: [
      { day: 43, title: "测试验证", detail: "模拟文件" },
      { day: 44, title: "测试验证", detail: "问题记录" },
      { day: 45, title: "优化迭代", detail: "脱敏修复" },
      { day: 46, title: "优化迭代", detail: "UI优化" },
      { day: 47, title: "优化迭代", detail: "可用性优化" },
      { day: 48, title: "优化迭代", detail: "测试反馈" },
      { day: 49, title: "真实测试", detail: "PDF测试 · Word测试" }
    ]
  },
  {
    week: 8,
    month: 2,
    title: "脱敏交付与最终验收",
    content: ["真实测试", "Excel测试", "数字输入测试", "文本输入测试", "部署交付", "部门测试", "问题修复", "脱敏拆解文档", "问题排查", "问题分析", "循环优化", "部门试用", "问题整理", "最终迭代", "循环测试", "最终定稿", "报告更新"],
    goal: "完成脱敏交付、最终验收与项目收尾。",
    deliveries: ["脱敏拆解文档", "问题分析", "最终修复", "报告更新", "项目最终版本"],
    days: [
      { day: 50, title: "真实测试", detail: "Excel测试 · 数字输入测试 · 文本输入测试" },
      { day: 51, title: "部门测试", detail: "流程讲解" },
      { day: 52, title: "部门测试", detail: "部门试用" },
      { day: 53, title: "部署交付", detail: "脱敏拆解文档" },
      { day: 54, title: "部署交付", detail: "问题修复" },
      { day: 55, title: "问题排查", detail: "问题记录 · 问题分析" },
      { day: 56, title: "最终迭代", detail: "循环优化 · 问题整理 · 循环测试 · 最终定稿 · 报告更新" }
    ]
  }
];

const totalDays = weeks.flatMap((week) => week.days).length;
const month1Container = document.getElementById("month1-overview");
const month2Container = document.getElementById("month2-overview");
const dailyContainer = document.getElementById("daily-schedule");
const editToggle = document.getElementById("schedule-edit-toggle");
const resetButton = document.getElementById("schedule-reset");
const currentReadout = document.getElementById("schedule-current-readout");

function loadSet(key) {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set();
  }
}

function saveSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set].sort((a, b) => a - b)));
}

function loadEditing() {
  return localStorage.getItem(STORAGE_KEYS.editing) === "true";
}

function saveEditing(value) {
  localStorage.setItem(STORAGE_KEYS.editing, String(value));
}

function dayDiff(from, to) {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate()).getTime();
  return Math.floor((end - start) / 86400000);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getCurrentDayNumber() {
  const today = new Date();
  const offset = dayDiff(anchorDate, today);
  return clamp(anchorDay + offset, 1, totalDays);
}

function getWeekByDay(dayNumber) {
  return weeks.find((week) => week.days.some((day) => day.day === dayNumber));
}

let completedDays = loadSet(STORAGE_KEYS.completedDays);
let completedWeeks = loadSet(STORAGE_KEYS.completedWeeks);
let isEditing = loadEditing();

function isDayCompleted(dayNumber, currentDayNumber) {
  return completedDays.has(dayNumber) || completedWeeks.has(getWeekByDay(dayNumber)?.week) || dayNumber < currentDayNumber;
}

function isWeekCompleted(week, currentDayNumber) {
  if (completedWeeks.has(week.week)) {
    return true;
  }
  return week.days.every((day) => completedDays.has(day.day) || day.day < currentDayNumber);
}

function createList(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderWeekCard(week, currentDayNumber) {
  const currentWeek = getWeekByDay(currentDayNumber)?.week;
  const statusClasses = ["week-overview-card"];
  if (isWeekCompleted(week, currentDayNumber)) statusClasses.push("is-completed");
  if (week.week === currentWeek) statusClasses.push("is-current");
  if (isEditing) statusClasses.push("is-editable");

  return `
    <article class="${statusClasses.join(" ")}" data-week-card data-week="${week.week}" tabindex="0">
      <div class="week-overview-card__top"><span>Week ${week.week}</span><strong>${week.title}</strong></div>
      <div class="week-overview-card__block"><h3>本周内容</h3>${createList(week.content)}</div>
      <div class="week-overview-card__block"><h3>本周目标</h3><p>${week.goal}</p></div>
      <div class="week-overview-card__block"><h3>本周交付</h3>${createList(week.deliveries)}</div>
    </article>
  `;
}

function renderDailyWeekCard(week, currentDayNumber) {
  const currentWeek = getWeekByDay(currentDayNumber)?.week;
  const weekClasses = ["daily-week-card"];
  if (week.week === currentWeek) weekClasses.push("is-current");
  if (isEditing) weekClasses.push("is-editable");

  const dayCards = week.days.map((day) => {
    const dayClasses = ["day-card"];
    if (isDayCompleted(day.day, currentDayNumber)) dayClasses.push("is-completed");
    if (day.day === currentDayNumber) dayClasses.push("is-current");
    if (isEditing) dayClasses.push("is-editable");

    return `
      <div class="${dayClasses.join(" ")}" data-day-card data-day="${day.day}" tabindex="0">
        <span>Day ${day.day}</span>
        <strong>${day.title}</strong>
        <p>${day.detail}</p>
      </div>
    `;
  }).join("");

  return `
    <article class="${weekClasses.join(" ")}" data-daily-week data-week="${week.week}" tabindex="0">
      <div class="daily-week-card__top"><span>Week ${week.week}</span><strong>${week.title}</strong></div>
      <div class="daily-grid">${dayCards}</div>
    </article>
  `;
}

function updateReadout(currentDayNumber) {
  const week = getWeekByDay(currentDayNumber);
  if (!week) return;
  currentReadout.textContent = `Week ${week.week} · Day ${currentDayNumber}`;
}

function renderSchedule() {
  const currentDayNumber = getCurrentDayNumber();
  updateReadout(currentDayNumber);

  month1Container.innerHTML = weeks.filter((week) => week.month === 1).map((week) => renderWeekCard(week, currentDayNumber)).join("");
  month2Container.innerHTML = weeks.filter((week) => week.month === 2).map((week) => renderWeekCard(week, currentDayNumber)).join("");
  dailyContainer.innerHTML = weeks.map((week) => renderDailyWeekCard(week, currentDayNumber)).join("");

  document.body.classList.toggle("schedule-editing", isEditing);
  editToggle.setAttribute("aria-pressed", String(isEditing));
  editToggle.textContent = isEditing ? "退出编辑" : "编辑模式";

  bindCardInteractions(currentDayNumber);
}

function toggleWeekCompletion(weekNumber) {
  if (completedWeeks.has(weekNumber)) {
    completedWeeks.delete(weekNumber);
  } else {
    completedWeeks.add(weekNumber);
  }
  saveSet(STORAGE_KEYS.completedWeeks, completedWeeks);
  renderSchedule();
}

function toggleDayCompletion(dayNumber) {
  if (completedDays.has(dayNumber)) {
    completedDays.delete(dayNumber);
  } else {
    completedDays.add(dayNumber);
  }
  saveSet(STORAGE_KEYS.completedDays, completedDays);
  renderSchedule();
}

function bindCardInteractions(currentDayNumber) {
  document.querySelectorAll('[data-week-card]').forEach((card) => {
    const weekNumber = Number(card.dataset.week);
    const handler = () => {
      if (!isEditing) return;
      toggleWeekCompletion(weekNumber);
    };
    card.onclick = handler;
    card.onkeydown = (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && isEditing) {
        event.preventDefault();
        handler();
      }
    };
  });

  document.querySelectorAll('[data-daily-week]').forEach((card) => {
    const weekNumber = Number(card.dataset.week);
    const handler = () => {
      if (!isEditing) return;
      toggleWeekCompletion(weekNumber);
    };
    card.onclick = handler;
    card.onkeydown = (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && isEditing) {
        event.preventDefault();
        handler();
      }
    };
  });

  document.querySelectorAll('[data-day-card]').forEach((card) => {
    const dayNumber = Number(card.dataset.day);
    const handler = (event) => {
      event.stopPropagation();
      if (!isEditing) return;
      toggleDayCompletion(dayNumber);
    };
    card.onclick = handler;
    card.onkeydown = (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && isEditing) {
        event.preventDefault();
        handler(event);
      }
    };
  });
}

editToggle.addEventListener('click', () => {
  isEditing = !isEditing;
  saveEditing(isEditing);
  renderSchedule();
});

resetButton.addEventListener('click', () => {
  completedDays = new Set();
  completedWeeks = new Set();
  saveSet(STORAGE_KEYS.completedDays, completedDays);
  saveSet(STORAGE_KEYS.completedWeeks, completedWeeks);
  renderSchedule();
});

renderSchedule();