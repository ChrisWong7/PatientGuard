const patients = [
  {
    id: 1,
    name: "周明",
    age: 68,
    diagnosis: "良性前列腺增生 / LUTS",
    tags: ["夜尿", "α受体阻滞剂", "需复诊"],
    risk: "medium",
    ipss: 21,
    psa: "4.8 ng/mL",
    nocturia: 4,
    adherence: 72,
    nextVisit: "2026-06-27",
    alert: "夜尿增加，IPSS 较上月上升 5 分",
    history: [
      "2026-06-20 患者反馈夜尿 4 次，排尿等待明显",
      "2026-05-22 调整坦索罗辛服药时间",
      "2026-04-28 尿流率 Qmax 9 mL/s"
    ],
    tasks: ["复查尿流率", "评估残余尿", "确认用药副作用"],
    education: "减少睡前大量饮水，记录 3 天游离排尿日记。"
  },
  {
    id: 2,
    name: "李建国",
    age: 73,
    diagnosis: "前列腺癌根治术后随访",
    tags: ["术后", "PSA", "盆底康复"],
    risk: "high",
    ipss: 13,
    psa: "0.36 ng/mL",
    nocturia: 2,
    adherence: 86,
    nextVisit: "2026-06-25",
    alert: "PSA 连续两次上升，需医生复核",
    history: [
      "2026-06-18 PSA 0.36 ng/mL，较 3 月上升",
      "2026-05-30 尿失禁较前改善，可完成日常步行",
      "2026-03-21 PSA 0.18 ng/mL"
    ],
    tasks: ["医生复核 PSA 趋势", "安排影像/复查建议", "继续盆底肌训练打卡"],
    education: "解释 PSA 趋势需要连续记录判断，避免患者自行解读为复发。"
  },
  {
    id: 3,
    name: "陈启航",
    age: 61,
    diagnosis: "慢性前列腺炎 / 慢性盆腔疼痛",
    tags: ["疼痛", "生活方式", "心理压力"],
    risk: "medium",
    ipss: 16,
    psa: "2.1 ng/mL",
    nocturia: 1,
    adherence: 64,
    nextVisit: "2026-06-29",
    alert: "疼痛评分波动，睡眠受影响",
    history: [
      "2026-06-22 会阴部不适 6/10，久坐后加重",
      "2026-06-10 完成 7 天游离症状记录",
      "2026-05-17 咖啡摄入减少后尿急改善"
    ],
    tasks: ["筛查焦虑睡眠问题", "复盘诱因记录", "发送热敷和运动宣教"],
    education: "识别久坐、辛辣、酒精、压力等诱因，关注疼痛和情绪的循环。"
  },
  {
    id: 4,
    name: "王书平",
    age: 70,
    diagnosis: "BPH 药物治疗稳定期",
    tags: ["稳定", "5α还原酶抑制剂"],
    risk: "stable",
    ipss: 8,
    psa: "3.2 ng/mL",
    nocturia: 1,
    adherence: 94,
    nextVisit: "2026-07-05",
    alert: "无红旗症状，维持常规随访",
    history: [
      "2026-06-12 IPSS 8 分，较前稳定",
      "2026-04-12 残余尿 32 mL",
      "2026-02-02 规律服药，无明显不良反应"
    ],
    tasks: ["7 月复查 PSA", "确认肝肾功能检查", "维持月度量表"],
    education: "提醒长期药物需要规律服用，并记录性功能和乳房不适等变化。"
  },
  {
    id: 5,
    name: "赵正海",
    age: 76,
    diagnosis: "导尿管留置后复诊",
    tags: ["尿潴留", "导尿管", "感染风险"],
    risk: "high",
    ipss: 28,
    psa: "待复查",
    nocturia: 0,
    adherence: 58,
    nextVisit: "2026-06-24",
    alert: "发热伴尿液浑浊，需尽快联系医生",
    history: [
      "2026-06-24 家属反馈体温 38.2°C，尿液浑浊",
      "2026-06-19 急性尿潴留后留置导尿",
      "2026-06-01 曾诉排尿费力和尿线细"
    ],
    tasks: ["电话确认体温和寒战", "评估急诊/门诊处理", "记录导尿管护理情况"],
    education: "出现发热寒战、下腹痛、血尿或导尿管堵塞时应立即就医。"
  }
];

const riskLabels = {
  high: "高风险",
  medium: "中风险",
  stable: "稳定"
};

let selectedId = Number(localStorage.getItem("selectedPatientId")) || patients[0].id;
let activeFilter = "all";

const patientList = document.querySelector("#patientList");
const patientDetail = document.querySelector("#patientDetail");
const searchInput = document.querySelector("#searchInput");
const followupDialog = document.querySelector("#followupDialog");
const dialogPatientName = document.querySelector("#dialogPatientName");

function getSelectedPatient() {
  return patients.find((patient) => patient.id === selectedId) || patients[0];
}

function calculateRisk(patient) {
  if (patient.redFlag || patient.risk === "high" || patient.ipss >= 25) return "high";
  if (patient.ipss >= 15 || patient.adherence < 70) return "medium";
  return "stable";
}

function daysUntil(dateText) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateText}T00:00:00`);
  return Math.ceil((target - today) / 86400000);
}

function matchesSearch(patient, term) {
  const haystack = [patient.name, patient.diagnosis, patient.tags.join(" "), patient.alert]
    .join(" ")
    .toLowerCase();
  return haystack.includes(term.toLowerCase());
}

function renderStats() {
  const highRisk = patients.filter((patient) => calculateRisk(patient) === "high").length;
  const avgIpss = patients.length ? Math.round(patients.reduce((sum, patient) => sum + patient.ipss, 0) / patients.length) : 0;
  const weekFollowups = patients.filter((patient) => daysUntil(patient.nextVisit) <= 7).length;

  document.querySelector("#urgentCount").textContent = highRisk;
  document.querySelector("#totalPatients").textContent = patients.length;
  document.querySelector("#highRiskPatients").textContent = highRisk;
  document.querySelector("#avgIpss").textContent = avgIpss;
  document.querySelector("#weekFollowups").textContent = weekFollowups;
}

function renderList() {
  const term = searchInput.value.trim();
  const visiblePatients = patients.filter((patient) => {
    const risk = calculateRisk(patient);
    const riskMatch = activeFilter === "all" || risk === activeFilter;
    return riskMatch && (!term || matchesSearch(patient, term));
  });

  patientList.innerHTML = visiblePatients
    .map((patient) => {
      const risk = calculateRisk(patient);
      const selected = patient.id === selectedId ? " selected" : "";
      const dueText = daysUntil(patient.nextVisit) <= 0 ? "今日复诊" : `${daysUntil(patient.nextVisit)} 天后复诊`;

      return `
        <button class="patient-row${selected}" type="button" data-id="${patient.id}">
          <span class="patient-main">
            <span class="patient-name">${patient.name}<span class="risk-pill risk-${risk}">${riskLabels[risk]}</span></span>
            <span class="patient-meta">${patient.age} 岁 · ${patient.diagnosis}</span>
            <span class="patient-meta">${patient.alert}</span>
            <span>${patient.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</span>
          </span>
          <span class="small-muted">${dueText}</span>
        </button>
      `;
    })
    .join("");

  if (!visiblePatients.length) {
    patientList.innerHTML = '<div class="patient-row"><span class="small-muted">没有匹配患者</span></div>';
  }
}

function renderDetail() {
  const patient = getSelectedPatient();
  if (!patient) {
    patientDetail.innerHTML = `
      <div class="empty-state">
        <h2>暂无患者</h2>
        <p class="small-muted">可以点击“添加病人”手动创建，也可以导入 CSV、TSV 或本系统导出的 Excel 表格。</p>
      </div>
    `;
    return;
  }
  const risk = calculateRisk(patient);

  patientDetail.innerHTML = `
    <div class="profile-head">
      <div class="patient-title">
        <div class="avatar">${patient.name.slice(0, 1)}</div>
        <div>
          <p class="eyebrow">${patient.diagnosis}</p>
          <h2>${patient.name} · ${patient.age} 岁</h2>
          <p class="small-muted">${patient.alert}</p>
        </div>
      </div>
      <button class="primary-btn" id="openFollowupBtn" type="button">＋ 记录随访</button>
    </div>

    <div class="detail-grid">
      <div class="metric"><span>IPSS</span><strong>${patient.ipss}</strong><small class="small-muted">${patient.ipss >= 20 ? "重度症状" : patient.ipss >= 8 ? "中度症状" : "轻度症状"}</small></div>
      <div class="metric"><span>PSA / 摘要</span><strong>${patient.psa}</strong><small class="small-muted">需结合年龄、用药和历史趋势</small></div>
      <div class="metric"><span>用药依从性</span><strong>${patient.adherence}%</strong><small class="small-muted">近 30 天自报 + 打卡</small></div>
    </div>

    <div class="content-grid">
      <article class="info-block">
        <h3>随访时间线</h3>
        <ul class="timeline">
          ${patient.history.map((item) => `<li><span class="small-muted">${item}</span></li>`).join("")}
        </ul>
      </article>
      <article class="info-block">
        <h3>待办任务</h3>
        <ul class="task-list">
          ${patient.tasks.map((task, index) => `<li><span>${task}</span><span class="small-muted">T${index + 1}</span></li>`).join("")}
        </ul>
      </article>
      <article class="info-block">
        <h3>风险解释</h3>
        <p class="small-muted">当前分层为 <strong class="risk-pill risk-${risk}">${riskLabels[risk]}</strong>。系统只做随访优先级提示，不替代医生诊断或治疗决策。</p>
      </article>
      <article class="info-block">
        <h3>患者宣教</h3>
        <p class="small-muted">${patient.education}</p>
      </article>
    </div>

    <div class="education-grid">
      <div class="education-card"><strong>量表</strong><p class="small-muted">IPSS、夜尿次数、疼痛评分、尿失禁情况。</p></div>
      <div class="education-card"><strong>检查</strong><p class="small-muted">PSA、尿流率、残余尿、影像和术后复查。</p></div>
      <div class="education-card"><strong>预警</strong><p class="small-muted">尿潴留、血尿、发热寒战、严重疼痛需快速处理。</p></div>
    </div>
  `;
}

function openDialog() {
  const patient = getSelectedPatient();
  dialogPatientName.textContent = `${patient.name} · ${patient.diagnosis}`;
  document.querySelector("#ipssInput").value = patient.ipss;
  document.querySelector("#nocturiaInput").value = patient.nocturia;
  document.querySelector("#psaInput").value = "";
  document.querySelector("#noteInput").value = "";
  document.querySelector("#redFlagInput").checked = false;
  followupDialog.showModal();
}

function saveFollowup() {
  const patient = getSelectedPatient();
  const ipss = Number(document.querySelector("#ipssInput").value);
  const nocturia = Number(document.querySelector("#nocturiaInput").value);
  const psa = document.querySelector("#psaInput").value.trim();
  const note = document.querySelector("#noteInput").value.trim();
  const redFlag = document.querySelector("#redFlagInput").checked;

  patient.ipss = Math.max(0, Math.min(35, ipss));
  patient.nocturia = Math.max(0, nocturia);
  patient.redFlag = redFlag;
  patient.risk = calculateRisk(patient);
  if (psa) patient.psa = psa;
  patient.alert = redFlag ? "出现红旗症状，需尽快联系医生" : note || "已更新随访记录";
  patient.history.unshift(`2026-06-24 ${note || "完成一次随访记录"}`);

  followupDialog.close();
  render();
}

function render() {
  renderStats();
  renderList();
  renderDetail();
}

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segment").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderList();
  });
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

patientList.addEventListener("click", (event) => {
  const row = event.target.closest(".patient-row[data-id]");
  if (!row) return;
  selectedId = Number(row.dataset.id);
  localStorage.setItem("selectedPatientId", String(selectedId));
  render();
});

patientDetail.addEventListener("click", (event) => {
  if (event.target.id === "openFollowupBtn") openDialog();
});

searchInput.addEventListener("input", renderList);
document.querySelector("#newFollowupBtn").addEventListener("click", openDialog);
document.querySelector("#saveFollowupBtn").addEventListener("click", saveFollowup);

render();

const patientStorageKey = "procarePatients";
const patientFields = [
  ["name", "姓名"],
  ["age", "年龄"],
  ["diagnosis", "诊断"],
  ["risk", "风险"],
  ["ipss", "IPSS"],
  ["psa", "PSA"],
  ["nocturia", "夜尿次数"],
  ["adherence", "用药依从性"],
  ["nextVisit", "下次复诊"],
  ["alert", "风险提示"],
  ["tags", "标签"],
  ["tasks", "待办任务"],
  ["education", "宣教建议"],
  ["history", "随访记录"]
];

const headerAliases = {
  姓名: "name",
  name: "name",
  年龄: "age",
  age: "age",
  诊断: "diagnosis",
  diagnosis: "diagnosis",
  风险: "risk",
  risk: "risk",
  IPSS: "ipss",
  ipss: "ipss",
  PSA: "psa",
  psa: "psa",
  夜尿次数: "nocturia",
  nocturia: "nocturia",
  用药依从性: "adherence",
  adherence: "adherence",
  下次复诊: "nextVisit",
  nextVisit: "nextVisit",
  风险提示: "alert",
  alert: "alert",
  标签: "tags",
  tags: "tags",
  待办任务: "tasks",
  tasks: "tasks",
  宣教建议: "education",
  education: "education",
  随访记录: "history",
  history: "history"
};

function normalizeRisk(value) {
  const text = String(value || "").trim().toLowerCase();
  if (["高", "高风险", "high"].includes(text)) return "high";
  if (["中", "中风险", "medium"].includes(text)) return "medium";
  return "stable";
}

function splitList(value) {
  if (Array.isArray(value)) return value;
  return String(value || "")
    .split(/[;；,，|]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function todayText() {
  return new Date().toISOString().slice(0, 10);
}

function nextPatientId() {
  return Math.max(0, ...patients.map((patient) => Number(patient.id) || 0)) + 1;
}

function normalizePatient(raw) {
  const name = String(raw.name || "").trim();
  const diagnosis = String(raw.diagnosis || "未填写诊断").trim();
  const ipss = Number(raw.ipss);
  const age = Number(raw.age);
  const adherence = Number(raw.adherence);

  return {
    id: Number(raw.id) || nextPatientId(),
    name,
    age: Number.isFinite(age) && age > 0 ? age : 65,
    diagnosis,
    tags: splitList(raw.tags),
    risk: normalizeRisk(raw.risk),
    ipss: Number.isFinite(ipss) ? Math.max(0, Math.min(35, ipss)) : 8,
    psa: String(raw.psa || "待复查").trim(),
    nocturia: Math.max(0, Number(raw.nocturia) || 0),
    adherence: Number.isFinite(adherence) ? Math.max(0, Math.min(100, adherence)) : 90,
    nextVisit: raw.nextVisit || todayText(),
    alert: String(raw.alert || "新建患者，等待首次随访").trim(),
    history: splitList(raw.history).length ? splitList(raw.history) : [`${todayText()} 建立患者档案`],
    tasks: splitList(raw.tasks).length ? splitList(raw.tasks) : ["完成首次随访评估"],
    education: String(raw.education || "根据症状变化记录排尿、疼痛、用药和复诊情况。").trim()
  };
}

function persistPatients() {
  localStorage.setItem(patientStorageKey, JSON.stringify(patients));
}

function loadStoredPatients() {
  const stored = localStorage.getItem(patientStorageKey);
  if (!stored) return;

  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed) || !parsed.length) return;
    patients.splice(0, patients.length, ...parsed.map(normalizePatient));
    selectedId = patients.some((patient) => patient.id === selectedId) ? selectedId : patients[0].id;
  } catch {
    showToast("本地保存的数据无法读取，已使用示例数据");
  }
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeCsvCell(value) {
  const text = Array.isArray(value) ? value.join("；") : String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

function patientToRow(patient) {
  return patientFields.map(([key]) => {
    const value = key === "risk" ? riskLabels[calculateRisk(patient)] : patient[key];
    return escapeCsvCell(value);
  });
}

function downloadFile(filename, mimeType, content) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportCsv() {
  const header = patientFields.map(([, label]) => escapeCsvCell(label)).join(",");
  const rows = patients.map((patient) => patientToRow(patient).join(","));
  downloadFile(`前列腺患者数据-${todayText()}.csv`, "text/csv;charset=utf-8", `\uFEFF${[header, ...rows].join("\r\n")}`);
  showToast("已导出 CSV，可用 Excel 打开");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function exportExcel() {
  const headers = patientFields.map(([, label]) => `<th>${escapeHtml(label)}</th>`).join("");
  const rows = patients
    .map((patient) => `<tr>${patientFields.map(([key]) => {
      const value = key === "risk" ? riskLabels[calculateRisk(patient)] : patient[key];
      return `<td>${escapeHtml(Array.isArray(value) ? value.join("；") : value)}</td>`;
    }).join("")}</tr>`)
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"></head><body><table>${headers}${rows}</table></body></html>`;
  downloadFile(`前列腺患者数据-${todayText()}.xls`, "application/vnd.ms-excel;charset=utf-8", `\uFEFF${html}`);
  showToast("已导出 Excel 表格");
}

function parseDelimited(text, delimiter) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell);
      if (row.some((item) => item.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  if (row.some((item) => item.trim())) rows.push(row);
  return rows;
}

function parseHtmlTable(text) {
  const doc = new DOMParser().parseFromString(text, "text/html");
  const tableRows = [...doc.querySelectorAll("tr")];
  return tableRows.map((row) => [...row.children].map((cell) => cell.textContent.trim()));
}

function rowsToPatients(rows) {
  if (rows.length < 2) return [];
  const headers = rows[0].map((header) => headerAliases[header.trim()] || headerAliases[header.trim().toLowerCase()]);

  return rows.slice(1).map((row) => {
    const raw = {};
    headers.forEach((key, index) => {
      if (key) raw[key] = row[index] || "";
    });
    return raw.name ? normalizePatient(raw) : null;
  }).filter(Boolean);
}

function importPatientsFromText(text, mode = "merge") {
  const cleanText = text.replace(/^\uFEFF/, "");
  const rows = cleanText.includes("<table") ? parseHtmlTable(cleanText) : parseDelimited(cleanText, cleanText.includes("\t") ? "\t" : ",");
  const imported = rowsToPatients(rows);

  if (!imported.length) {
    showToast("未识别到患者数据，请检查表头");
    return;
  }

  if (mode === "replace") {
    imported.forEach((patient, index) => {
      patient.id = index + 1;
    });
    patients.splice(0, patients.length, ...imported);
  } else {
    imported.forEach((patient) => {
      patient.id = nextPatientId();
      patients.push(patient);
    });
  }

  selectedId = patients[0].id;
  localStorage.setItem("selectedPatientId", String(selectedId));
  persistPatients();
  render();
  showToast(`已导入 ${imported.length} 位患者`);
}

function openPatientDialog() {
  document.querySelector("#patientForm").reset();
  document.querySelector("#patientAgeInput").value = "65";
  document.querySelector("#patientRiskInput").value = "stable";
  document.querySelector("#patientIpssInput").value = "8";
  document.querySelector("#patientNocturiaInput").value = "1";
  document.querySelector("#patientAdherenceInput").value = "90";
  document.querySelector("#patientNextVisitInput").value = todayText();
  document.querySelector("#patientDialog").showModal();
}

function saveNewPatient() {
  const raw = {
    name: document.querySelector("#patientNameInput").value,
    age: document.querySelector("#patientAgeInput").value,
    diagnosis: document.querySelector("#patientDiagnosisInput").value,
    risk: document.querySelector("#patientRiskInput").value,
    ipss: document.querySelector("#patientIpssInput").value,
    psa: document.querySelector("#patientPsaInput").value,
    nocturia: document.querySelector("#patientNocturiaInput").value,
    adherence: document.querySelector("#patientAdherenceInput").value,
    nextVisit: document.querySelector("#patientNextVisitInput").value,
    tags: document.querySelector("#patientTagsInput").value,
    alert: document.querySelector("#patientAlertInput").value,
    education: document.querySelector("#patientEducationInput").value
  };

  if (!raw.name.trim()) {
    showToast("请先填写患者姓名");
    return;
  }

  const patient = normalizePatient({ ...raw, id: nextPatientId() });
  patients.push(patient);
  selectedId = patient.id;
  localStorage.setItem("selectedPatientId", String(selectedId));
  persistPatients();
  document.querySelector("#patientDialog").close();
  render();
  showToast(`已添加 ${patient.name}`);
}

function deleteSelectedPatient() {
  const patient = getSelectedPatient();
  if (!patient) return;
  const confirmed = window.confirm(`确认删除患者「${patient.name}」吗？此操作会从当前浏览器本地数据中移除该患者。`);
  if (!confirmed) return;

  const index = patients.findIndex((item) => item.id === patient.id);
  if (index >= 0) patients.splice(index, 1);
  selectedId = patients[0]?.id || 0;
  localStorage.setItem("selectedPatientId", String(selectedId));
  persistPatients();
  render();
  showToast(`已删除 ${patient.name}`);
}

function enhancePatientDetailActions() {
  const head = patientDetail.querySelector(".profile-head");
  const followButton = patientDetail.querySelector("#openFollowupBtn");
  if (!head || !followButton || patientDetail.querySelector("#deletePatientBtn")) return;

  const group = document.createElement("div");
  group.className = "detail-actions";
  followButton.replaceWith(group);
  group.appendChild(followButton);

  if (patients.length) {
    const deleteButton = document.createElement("button");
    deleteButton.className = "danger-btn";
    deleteButton.id = "deletePatientBtn";
    deleteButton.type = "button";
    deleteButton.textContent = "删除病人";
    group.appendChild(deleteButton);
  }
}

const baseRender = render;
render = function renderWithPatientActions() {
  baseRender();
  enhancePatientDetailActions();
};

loadStoredPatients();
render();

document.querySelector("#exportCsvBtn")?.addEventListener("click", exportCsv);
document.querySelector("#exportExcelBtn")?.addEventListener("click", exportExcel);
document.querySelector("#addPatientBtn")?.addEventListener("click", openPatientDialog);
document.querySelector("#savePatientBtn")?.addEventListener("click", saveNewPatient);
document.querySelector("#saveFollowupBtn")?.addEventListener("click", () => window.setTimeout(persistPatients, 0));
document.querySelector("#importPatientsBtn")?.addEventListener("click", () => document.querySelector("#patientFileInput").click());
document.querySelector("#patientFileInput")?.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const replace = window.confirm("点击“确定”将用表格数据替换当前患者；点击“取消”则追加导入。");
    importPatientsFromText(String(reader.result || ""), replace ? "replace" : "merge");
    event.target.value = "";
  });
  reader.readAsText(file, "utf-8");
});

patientDetail.addEventListener("click", (event) => {
  if (event.target.id === "deletePatientBtn") deleteSelectedPatient();
});
