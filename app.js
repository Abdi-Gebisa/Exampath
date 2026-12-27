// ExamPath keeps its first version deliberately small: no account, no server and no framework.
const STORE = "exampath-final-v1";
const starterQuestions = [
  {subject:"Physics", question:"Which quantity describes the rate of change of displacement with time?", options:["Speed","Velocity","Acceleration","Force"], answer:1, explanation:"Velocity is displacement divided by the time taken. It includes direction."},
  {subject:"Physics", question:"What is the SI unit of force?", options:["Joule","Watt","Newton","Pascal"], answer:2, explanation:"The SI unit of force is the newton (N)."},
  {subject:"Mathematics", question:"Solve: 3x + 5 = 20.", options:["3","5","7","15"], answer:1, explanation:"Subtract 5 from both sides: 3x = 15, so x = 5."},
  {subject:"Chemistry", question:"Which particle has a negative electric charge?", options:["Proton","Neutron","Electron","Nucleus"], answer:2, explanation:"An electron carries a negative electric charge."},
  {subject:"Biology", question:"Which cell structure contains most of the genetic material in a typical plant cell?", options:["Nucleus","Cell wall","Vacuole","Cytoplasm"], answer:0, explanation:"The nucleus contains most of the cell's genetic material."},
  {subject:"Physics", question:"A car travels 100 metres in 5 seconds at constant speed. What is its speed?", options:["5 m/s","20 m/s","50 m/s","500 m/s"], answer:1, explanation:"Speed = distance ÷ time = 100 ÷ 5 = 20 m/s."},
  {subject:"Mathematics", question:"What is the gradient of the line y = 4x - 2?", options:["-2","2","4","-4"], answer:2, explanation:"In y = mx + c, m is the gradient. Here m = 4."},
  {subject:"English", question:"Choose the grammatically correct sentence.", options:["She go to school.","She goes to school.","She going to school.","She gone to school."], answer:1, explanation:"With 'she' in the simple present, the verb takes -s: 'goes'."}
];

function emptyData(){ return {tasks:[], topics:[], attempts:[]}; }
function readData(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (!saved || typeof saved !== "object") return emptyData();
    return {tasks:Array.isArray(saved.tasks)?saved.tasks:[], topics:Array.isArray(saved.topics)?saved.topics:[], attempts:Array.isArray(saved.attempts)?saved.attempts:[]};
  } catch (error) { return emptyData(); }
}
let data = readData();
let qIndex = 0;
let chosen = null;
let answered = false;

function save(){ localStorage.setItem(STORE, JSON.stringify(data)); render(); }
function safeText(value){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function dateLabel(dateString){
  if (!dateString) return "No date";
  const date = new Date(dateString + "T12:00:00");
  return Number.isNaN(date.getTime()) ? dateString : date.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
}
function openPage(page){
  document.querySelectorAll(".page").forEach(section => section.classList.toggle("active", section.id === page));
  document.querySelectorAll(".nav-button").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".nav-button").forEach(button => button.addEventListener("click", () => openPage(button.dataset.page)));
document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => openPage(button.dataset.open)));

const now = new Date();
document.getElementById("todayText").textContent = now.toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"});
document.getElementById("dateField").value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;

document.getElementById("taskForm").addEventListener("submit", event => {
  event.preventDefault();
  const task = {
    id: makeId(),
    subject: document.getElementById("subjectField").value,
    title: document.getElementById("taskField").value.trim(),
    date: document.getElementById("dateField").value,
    minutes: Number(document.getElementById("minutesField").value),
    done: false
  };
  if (!task.subject || !task.title || !task.date || !Number.isFinite(task.minutes)) return;
  data.tasks.push(task);
  event.target.reset();
  document.getElementById("dateField").value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  document.getElementById("minutesField").value = 45;
  save();
});
document.getElementById("topicForm").addEventListener("submit", event => {
  event.preventDefault();
  const field = document.getElementById("topicField");
  const name = field.value.trim();
  if (!name) return;
  data.topics.push({id:makeId(),name,subject:document.getElementById("topicSubject").value,done:false});
  field.value = "";
  save();
});

document.getElementById("taskList").addEventListener("click", event => {
  const doneButton = event.target.closest("[data-task-done]");
  const removeButton = event.target.closest("[data-task-remove]");
  if (doneButton) {
    const task = data.tasks.find(item => item.id === doneButton.dataset.taskDone);
    if (task) task.done = !task.done;
    save();
  } else if (removeButton) {
    data.tasks = data.tasks.filter(item => item.id !== removeButton.dataset.taskRemove);
    save();
  }
});
document.getElementById("topicList").addEventListener("change", event => {
  if (!event.target.matches("[data-topic-check]")) return;
  const topic = data.topics.find(item => item.id === event.target.dataset.topicCheck);
  if (topic) topic.done = event.target.checked;
  save();
});
document.getElementById("topicList").addEventListener("click", event => {
  const button = event.target.closest("[data-topic-remove]");
  if (!button) return;
  data.topics = data.topics.filter(item => item.id !== button.dataset.topicRemove);
  save();
});

function makeId(){
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
}
function taskMarkup(task){
  return `<div class="task-item">
    <div class="task-main"><strong>${safeText(task.subject)} · ${safeText(task.title)}</strong><small>${dateLabel(task.date)} · ${task.minutes} minutes ${task.done?"· Completed":""}</small></div>
    <div class="task-actions"><button class="task-done ${task.done?"done":""}" data-task-done="${task.id}">${task.done?"Completed":"Mark done"}</button><button class="remove" data-task-remove="${task.id}" aria-label="Remove task">Remove</button></div>
  </div>`;
}
function render(){
  const sorted = [...data.tasks].sort((a,b)=>a.date.localeCompare(b.date));
  const pending = sorted.filter(task=>!task.done);
  document.getElementById("taskList").innerHTML = sorted.length ? sorted.map(taskMarkup).join("") : '<p class="empty">Your tasks will appear here.</p>';
  document.getElementById("overviewTasks").innerHTML = pending.length ? `<div class="item-list">${pending.slice(0,3).map(taskMarkup).join("")}</div>` : '<p class="empty">Nothing waiting in your plan. Add a task when you are ready.</p>';
  document.getElementById("taskBadge").textContent = `${sorted.length} task${sorted.length===1?"":"s"}`;

  const finished = data.topics.filter(topic=>topic.done).length;
  const percent = data.topics.length ? Math.round(finished/data.topics.length*100) : 0;
  document.getElementById("topicList").innerHTML = data.topics.length ? data.topics.map(topic=>`
    <div class="topic-row ${topic.done?"completed":""}">
      <input type="checkbox" data-topic-check="${topic.id}" ${topic.done?"checked":""} aria-label="Mark ${safeText(topic.name)} complete">
      <span class="topic-name">${safeText(topic.name)}</span><span class="topic-subject">${safeText(topic.subject)}</span>
      <button class="remove" data-topic-remove="${topic.id}" aria-label="Remove topic">×</button>
    </div>`).join("") : '<p class="empty">Your topic checklist is empty for now.</p>';
  document.getElementById("topicSummary").textContent = `${data.topics.length} topic${data.topics.length===1?"":"s"} added`;
  document.getElementById("topicPercent").textContent = `${percent}% complete`;
  document.getElementById("topicBar").style.width = `${percent}%`;

  const total = data.attempts.length;
  const correct = data.attempts.filter(item=>item.correct).length;
  const accuracy = total ? Math.round(correct/total*100) : null;
  document.getElementById("metricTasks").textContent = data.tasks.length;
  document.getElementById("metricTopics").textContent = `${finished} / ${data.topics.length}`;
  document.getElementById("metricAccuracy").textContent = accuracy === null ? "—" : `${accuracy}%`;
  document.getElementById("progressTasks").textContent = data.tasks.length;
  document.getElementById("progressTopics").textContent = finished;
  document.getElementById("progressQuestions").textContent = total;
  document.getElementById("practiceRecord").textContent = total ? `${correct} correct from ${total} checked` : "No answers checked yet";
  document.getElementById("accuracyBar").style.width = `${accuracy || 0}%`;
  document.getElementById("accuracyDescription").textContent = accuracy === null ? "Your accuracy will appear here after you check an answer." : `Your current accuracy is ${accuracy}%. Review explanations as well as your score.`;
}

function showQuestion(){
  const q = starterQuestions[qIndex];
  document.getElementById("questionCounter").textContent = `Question ${qIndex+1} of ${starterQuestions.length}`;
  document.getElementById("questionSubject").textContent = q.subject;
  document.getElementById("questionPrompt").textContent = q.question;
  document.getElementById("choices").innerHTML = q.options.map((option,index)=>`
    <button class="choice ${chosen===index?"selected":""}" data-choice="${index}" ${answered?"disabled":""}>${String.fromCharCode(65+index)}. ${safeText(option)}</button>`).join("");
  document.getElementById("explanation").textContent = "";
  document.getElementById("explanation").className = "explanation";
  document.getElementById("checkButton").disabled = true;
  document.getElementById("nextButton").disabled = true;
}
document.getElementById("choices").addEventListener("click", event => {
  const button = event.target.closest("[data-choice]");
  if (!button || answered) return;
  chosen = Number(button.dataset.choice);
  document.querySelectorAll(".choice").forEach(item=>item.classList.toggle("selected",Number(item.dataset.choice)===chosen));
  document.getElementById("checkButton").disabled = false;
});
document.getElementById("checkButton").addEventListener("click", () => {
  if (chosen === null || answered) return;
  const q = starterQuestions[qIndex];
  const correct = chosen === q.answer;
  answered = true;
  data.attempts.push({question:q.question,subject:q.subject,correct,checkedAt:new Date().toISOString()});
  document.getElementById("explanation").textContent = `${correct?"That's right. ":"Not quite. "}${q.explanation}`;
  document.getElementById("explanation").className = `explanation ${correct?"good":"review"}`;
  document.querySelectorAll(".choice").forEach((button,index)=>{
    button.disabled = true;
    if (index === q.answer) button.classList.add("selected");
  });
  document.getElementById("checkButton").disabled = true;
  document.getElementById("nextButton").disabled = false;
  save();
});
document.getElementById("nextButton").addEventListener("click", () => {
  qIndex = (qIndex + 1) % starterQuestions.length;
  chosen = null;
  answered = false;
  showQuestion();
});

document.getElementById("exportButton").addEventListener("click", () => {
  const backup = new Blob([JSON.stringify({format:"ExamPath backup",version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:"application/json"});
  const url = URL.createObjectURL(backup);
  const link = document.createElement("a");
  link.href = url; link.download = "exampath-backup.json"; link.click();
  URL.revokeObjectURL(url);
});
document.getElementById("clearButton").addEventListener("click", () => {
  if (!window.confirm("Clear all study tasks, topics and practice records saved in this browser?")) return;
  data = emptyData();
  localStorage.removeItem(STORE);
  qIndex = 0; chosen = null; answered = false;
  render(); showQuestion();
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {
    document.getElementById("connectionLabel").textContent = "Offline setup unavailable";
  }));
}
render();
showQuestion();
