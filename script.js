
// LIFE TRACK - JAVASCRIPT

// Display today's date
function showDate() {
  const today = new Date();
  document.getElementById("date").textContent =
    today.toDateString();
}
showDate();

// Save and load data
function saveData() {
  localStorage.setItem("lifeTrackGoals", JSON.stringify(goals));
  localStorage.setItem("lifeTrackStudy", JSON.stringify(studyTasks));
  localStorage.setItem("lifeTrackWater", waterCount);
  localStorage.setItem("lifeTrackReminders", JSON.stringify(reminders));
}

let goals = JSON.parse(localStorage.getItem("lifeTrackGoals")) || [];
let studyTasks = JSON.parse(localStorage.getItem("lifeTrackStudy")) || [];
let waterCount = Number(localStorage.getItem("lifeTrackWater")) || 0;
let reminders = JSON.parse(localStorage.getItem("lifeTrackReminders")) || [];

// GOALS
function addGoal() {
  const input = document.getElementById("goalInput");
  const value = input.value.trim();

  if (!value) {
    alert("Please enter a goal!");
    return;
  }

  goals.push(value);
  input.value = "";
  saveData();
  displayGoals();
}

function displayGoals() {
  const list = document.getElementById("goalList");
  list.innerHTML = "";

  goals.forEach((goal, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = "🎯 " + goal;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = () => {
      goals.splice(index, 1);
      saveData();
      displayGoals();
    };

    li.append(span, btn);
    list.appendChild(li);
  });
}

// STUDY PLANNER
function addStudy() {
  const task = document.getElementById("studyInput");
  const time = document.getElementById("studyTime");

  if (!task.value.trim() || !time.value) {
    alert("Enter study task and time!");
    return;
  }

  studyTasks.push({
    task: task.value.trim(),
    time: time.value
  });

  task.value = "";
  time.value = "";

  saveData();
  displayStudy();
}

function displayStudy() {
  const list = document.getElementById("studyList");
  list.innerHTML = "";

  studyTasks.forEach((item, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = "📚 " + item.time + " - " + item.task;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = () => {
      studyTasks.splice(index, 1);
      saveData();
      displayStudy();
    };

    li.append(span, btn);
    list.appendChild(li);
  });
}

// WATER TRACKER
function updateWater() {
  document.getElementById("waterCount").textContent = waterCount;
}

function addWater() {
  waterCount++;
  saveData();
  updateWater();
}

function resetWater() {
  waterCount = 0;
  saveData();
  updateWater();
}

// HABIT TRACKER
document.querySelectorAll("#habits input").forEach((checkbox, index) => {
  checkbox.checked =
    localStorage.getItem("habit" + index) === "true";

  checkbox.addEventListener("change", () => {
    localStorage.setItem("habit" + index, checkbox.checked);
  });
});

// REMINDERS
function addReminder() {
  const message = document.getElementById("reminderText");
  const time = document.getElementById("reminderTime");

  if (!message.value.trim() || !time.value) {
    alert("Enter reminder message and time!");
    return;
  }

  const date = new Date(time.value);

  if (date <= new Date()) {
    alert("Choose a future time!");
    return;
  }

  reminders.push({
    message: message.value.trim(),
    time: date.getTime(),
    notified: false
  });

  message.value = "";
  time.value = "";

  saveData();
  displayReminders();

  if ("Notification" in window &&
      Notification.permission === "default") {
    Notification.requestPermission();
  }

  alert("Reminder saved!");
}

function displayReminders() {
  const list = document.getElementById("reminderList");
  list.innerHTML = "";

  reminders.forEach((item, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");

    span.textContent =
      "⏰ " + item.message + " - " +
      new Date(item.time).toLocaleString();

    const btn = document.createElement("button");
    btn.textContent = "Delete";

    btn.onclick = () => {
      reminders.splice(index, 1);
      saveData();
      displayReminders();
    };

    li.append(span, btn);
    list.appendChild(li);
  });
}

// Check reminders while app is open
function checkReminders() {
  const now = Date.now();
  let changed = false;

  reminders.forEach(item => {
    if (!item.notified && now >= item.time) {
      item.notified = true;
      changed = true;

      if ("Notification" in window &&
          Notification.permission === "granted") {
        new Notification("LifeTrack Reminder", {
          body: item.message
        });
      } else {
        alert("Reminder: " + item.message);
      }
    }
  });

  if (changed) saveData();
}

setInterval(checkReminders, 10000);

// MOTIVATION
const quotes = [
  "Believe in yourself. You can do it!",
  "Small steps create big changes.",
  "Your future depends on what you do today.",
  "Dream big. Work hard. Stay focused.",
  "Discipline creates freedom.",
  "Never stop learning and growing."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent = quotes[random];
}

// LANGUAGE SWITCH
let telugu = false;

function toggleLanguage() {
  telugu = !telugu;

  document.getElementById("langBtn").textContent =
    telugu ? "English" : "తెలుగు";

  document.getElementById("welcome").textContent =
    telugu ? "మీ కొత్త రోజుకు స్వాగతం!" :
    "Welcome to your new day!";

  document.getElementById("goalTitle").textContent =
    telugu ? "🎯 నేటి లక్ష్యాలు" : "🎯 Today's Goals";

  document.getElementById("goalInput").placeholder =
    telugu ? "మీ లక్ష్యాన్ని నమోదు చేయండి" :
    "Enter your goal";
}

// INITIAL DISPLAY
displayGoals();
displayStudy();
displayReminders();
updateWater();
// REGISTER SERVICE WORKER
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("LifeTrack is ready!"))
      .catch(error => console.error("Service Worker error:", error));
  });
}
