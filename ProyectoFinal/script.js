const STORAGE_KEY = "habit_tracker_pro_data";

const DEFAULT_DATA = {
  users: [],
  activeUserId: null
};

const ACHIEVEMENTS = [
  {
    id: "first_habit",
    name: "Primer hábito creado",
    description: "Creaste tu primer hábito."
  },
  {
    id: "ten_records",
    name: "10 registros realizados",
    description: "Has registrado progreso 10 veces."
  },
  {
    id: "streak_7",
    name: "Racha de 7 días",
    description: "Lograste una racha de 7 días consecutivos."
  }
];

let appState = loadData();
let currentStatsView = "day";

const elements = {
  userForm: document.getElementById("user-form"),
  usernameInput: document.getElementById("username-input"),
  userError: document.getElementById("user-error"),
  userSelect: document.getElementById("user-select"),
  userSummary: document.getElementById("user-summary"),

  habitForm: document.getElementById("habit-form"),
  habitId: document.getElementById("habit-id"),
  habitName: document.getElementById("habit-name"),
  habitCategory: document.getElementById("habit-category"),
  habitType: document.getElementById("habit-type"),
  habitFrequency: document.getElementById("habit-frequency"),
  habitTarget: document.getElementById("habit-target"),
  habitError: document.getElementById("habit-error"),
  habitSuccess: document.getElementById("habit-success"),
  saveHabitBtn: document.getElementById("save-habit-btn"),
  resetFormBtn: document.getElementById("reset-form-btn"),

  dayViewBtn: document.getElementById("day-view-btn"),
  weekViewBtn: document.getElementById("week-view-btn"),

  emptyState: document.getElementById("empty-state"),
  habitList: document.getElementById("habit-list"),
  activeCount: document.getElementById("active-count"),

  generalStats: document.getElementById("general-stats"),
  gamificationPanel: document.getElementById("gamification-panel"),
  achievementsPanel: document.getElementById("achievements-panel"),
  historyPanel: document.getElementById("history-panel"),

  exportBtn: document.getElementById("export-btn"),
  importFile: document.getElementById("import-file")
};

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(DEFAULT_DATA);

  try {
    const parsed = JSON.parse(raw);
    if (!isValidAppData(parsed)) {
      return structuredClone(DEFAULT_DATA);
    }
    return parsed;
  } catch (error) {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function structuredClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function isValidAppData(data) {
  return (
    data &&
    typeof data === "object" &&
    Array.isArray(data.users) &&
    ("activeUserId" in data)
  );
}

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}

function formatDate(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);
  return date.toLocaleDateString("es-CR");
}

function formatDateTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString("es-CR");
}

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

function getActiveUser() {
  return appState.users.find(user => user.id === appState.activeUserId) || null;
}

function showMessage(element, message) {
  element.textContent = message;
  element.classList.remove("hidden");
}

function hideMessage(element) {
  element.textContent = "";
  element.classList.add("hidden");
}

function addHistory(user, action) {
  user.history.unshift({
    id: generateId("history"),
    action,
    createdAt: new Date().toISOString()
  });

  if (user.history.length > 30) {
    user.history = user.history.slice(0, 30);
  }
}

function ensureUserDefaults(user) {
  if (!Array.isArray(user.habits)) user.habits = [];
  if (!Array.isArray(user.achievements)) user.achievements = [];
  if (!Array.isArray(user.history)) user.history = [];
  if (typeof user.xp !== "number") user.xp = 0;
  if (typeof user.level !== "number") user.level = 1;
}

function createUser(username) {
  const normalized = username.trim().toLowerCase();

  const exists = appState.users.some(
    user => user.username.toLowerCase() === normalized
  );

  if (exists) {
    return "Ese username ya existe.";
  }

  const newUser = {
    id: generateId("user"),
    username: username.trim(),
    habits: [],
    xp: 0,
    level: 1,
    achievements: [],
    history: []
  };

  appState.users.push(newUser);
  appState.activeUserId = newUser.id;
  addHistory(newUser, `Cuenta creada para ${newUser.username}.`);
  saveData();
  renderApp();
  return null;
}

function changeActiveUser(userId) {
  appState.activeUserId = userId;
  saveData();
  renderApp();
}

function getXpForNextLevel(level) {
  return level * 100;
}

function awardXp(user, amount, reason) {
  user.xp += amount;

  let leveledUp = false;
  while (user.xp >= getXpForNextLevel(user.level)) {
    user.level += 1;
    leveledUp = true;
  }

  addHistory(user, `Ganó ${amount} XP por ${reason}.`);

  if (leveledUp) {
    addHistory(user, `Subió al nivel ${user.level}.`);
  }
}

function unlockAchievement(user, achievementId) {
  const alreadyUnlocked = user.achievements.some(
    achievement => achievement.id === achievementId
  );

  if (alreadyUnlocked) return;

  const config = ACHIEVEMENTS.find(a => a.id === achievementId);
  if (!config) return;

  user.achievements.push({
    id: config.id,
    unlockedAt: new Date().toISOString()
  });

  addHistory(user, `Desbloqueó el logro: ${config.name}.`);
  awardXp(user, 25, `desbloquear logro "${config.name}"`);
}

function validateHabitForm() {
  const name = elements.habitName.value.trim();
  const category = elements.habitCategory.value.trim();
  const type = elements.habitType.value;
  const frequency = elements.habitFrequency.value;
  const targetValue = elements.habitTarget.value.trim();

  if (!name) return "El nombre del hábito es obligatorio.";
  if (!category) return "La categoría es obligatoria.";
  if (!["completar", "cantidad"].includes(type)) return "Tipo inválido.";
  if (!["diaria", "semanal"].includes(frequency)) return "Frecuencia inválida.";

  if (type === "cantidad") {
    const target = Number(targetValue);
    if (!targetValue || Number.isNaN(target) || target <= 0) {
      return "La meta debe ser un número mayor que 0 para hábitos tipo cantidad.";
    }
  }

  return null;
}

function resetHabitForm() {
  elements.habitId.value = "";
  elements.habitName.value = "";
  elements.habitCategory.value = "";
  elements.habitType.value = "completar";
  elements.habitFrequency.value = "diaria";
  elements.habitTarget.value = "";
  elements.saveHabitBtn.textContent = "Guardar hábito";
  hideMessage(elements.habitError);
  hideMessage(elements.habitSuccess);
  updateTargetFieldState();
}

function updateTargetFieldState() {
  const type = elements.habitType.value;
  elements.habitTarget.disabled = type !== "cantidad";
  if (type !== "cantidad") {
    elements.habitTarget.value = "";
  }
}

function saveHabitFromForm() {
  const user = getActiveUser();
  if (!user) {
    showMessage(elements.habitError, "Debes crear o seleccionar un usuario.");
    return;
  }

  const validationError = validateHabitForm();
  if (validationError) {
    showMessage(elements.habitError, validationError);
    hideMessage(elements.habitSuccess);
    return;
  }

  hideMessage(elements.habitError);

  const habitId = elements.habitId.value;
  const payload = {
    name: elements.habitName.value.trim(),
    category: elements.habitCategory.value.trim(),
    type: elements.habitType.value,
    frequency: elements.habitFrequency.value,
    target: elements.habitType.value === "cantidad"
      ? Number(elements.habitTarget.value)
      : null
  };

  if (habitId) {
    const habit = user.habits.find(h => h.id === habitId);
    if (!habit) {
      showMessage(elements.habitError, "No se encontró el hábito a editar.");
      return;
    }

    habit.name = payload.name;
    habit.category = payload.category;
    habit.type = payload.type;
    habit.frequency = payload.frequency;
    habit.target = payload.target;

    addHistory(user, `Editó el hábito "${habit.name}".`);
    showMessage(elements.habitSuccess, "Hábito actualizado correctamente.");
  } else {
    const newHabit = {
      id: generateId("habit"),
      name: payload.name,
      category: payload.category,
      type: payload.type,
      frequency: payload.frequency,
      target: payload.target,
      createdAt: new Date().toISOString(),
      records: {}
    };

    user.habits.push(newHabit);
    addHistory(user, `Creó el hábito "${newHabit.name}".`);
    awardXp(user, 15, `crear hábito "${newHabit.name}"`);
    unlockAchievement(user, "first_habit");
    showMessage(elements.habitSuccess, "Hábito creado correctamente.");
  }

  checkUserAchievements(user);
  saveData();
  renderApp();
  resetHabitForm();
}

function editHabit(habitId) {
  const user = getActiveUser();
  if (!user) return;

  const habit = user.habits.find(h => h.id === habitId);
  if (!habit) return;

  elements.habitId.value = habit.id;
  elements.habitName.value = habit.name;
  elements.habitCategory.value = habit.category;
  elements.habitType.value = habit.type;
  elements.habitFrequency.value = habit.frequency;
  elements.habitTarget.value = habit.target ?? "";
  elements.saveHabitBtn.textContent = "Actualizar hábito";
  updateTargetFieldState();
  window.scrollTo({ top: 0, behavior: "smooth" });
}



function deleteHabit(habitId) {
  const user = getActiveUser();
  if (!user) return;

  const habit = user.habits.find(h => h.id === habitId);
  if (!habit) return;

  user.habits = user.habits.filter(h => h.id !== habitId);
  addHistory(user, `Eliminó el hábito "${habit.name}".`);
  saveData();
  renderApp();
}

function getOrCreateRecord(habit, dateKey) {
  if (!habit.records[dateKey]) {
    habit.records[dateKey] = {
      completed: false,
      value: 0,
      updatedAt: new Date().toISOString()
    };
  }
  return habit.records[dateKey];
}

function toggleCompleteForDate(habitId, dateKey, checked) {
  const user = getActiveUser();
  if (!user) return;

  const habit = user.habits.find(h => h.id === habitId);
  if (!habit) return;

  const record = getOrCreateRecord(habit, dateKey);

  if (habit.type === "completar") {
    record.completed = checked;
    record.value = checked ? 1 : 0;
  } else {
    if (checked && record.value < habit.target) {
      record.value = habit.target;
    }
    record.completed = checked;
  }

  record.updatedAt = new Date().toISOString();

  addHistory(user, `Actualizó el progreso de "${habit.name}" para ${dateKey}.`);

  if (record.completed) {
    awardXp(user, 10, `completar "${habit.name}"`);
  }

  checkUserAchievements(user);
  saveData();
  renderApp();
}

function updateQuantityForDate(habitId, dateKey, rawValue) {
  const user = getActiveUser();
  if (!user) return;

  const habit = user.habits.find(h => h.id === habitId);
  if (!habit || habit.type !== "cantidad") return;

  const value = Math.max(0, Number(rawValue) || 0);
  const record = getOrCreateRecord(habit, dateKey);

  record.value = value;
  record.completed = value >= habit.target;
  record.updatedAt = new Date().toISOString();

  addHistory(user, `Registró ${value} en "${habit.name}" para ${dateKey}.`);

  if (record.completed) {
    awardXp(user, 12, `cumplir meta de "${habit.name}"`);
  }

  checkUserAchievements(user);
  saveData();
  renderApp();
}

function getLast7DateKeys() {
  const keys = [];
  const today = new Date();

  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    keys.push(date.toISOString().split("T")[0]);
  }

  return keys;
}

function calculateCurrentStreak(habit) {
  const keys = getLast7DateKeys();
  let streak = 0;

  for (let i = keys.length - 1; i >= 0; i -= 1) {
    const record = habit.records[keys[i]];
    const isDone = record ? Boolean(record.completed) : false;
    if (isDone) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
}

function calculateBestStreak(habit) {
  const keys = Object.keys(habit.records).sort();
  let best = 0;
  let current = 0;

  keys.forEach(key => {
    const record = habit.records[key];
    if (record && record.completed) {
      current += 1;
      if (current > best) best = current;
    } else {
      current = 0;
    }
  });

  return best;
}

function calculateLast7CompletionPercentage(habit) {
  const keys = getLast7DateKeys();
  let completedCount = 0;

  keys.forEach(key => {
    if (habit.records[key]?.completed) {
      completedCount += 1;
    }
  });

  return keys.length ? (completedCount / keys.length) * 100 : 0;
}

function calculateAverageQuantityLast7(habit) {
  if (habit.type !== "cantidad") return null;

  const keys = getLast7DateKeys();
  let total = 0;
  let count = 0;

  keys.forEach(key => {
    const record = habit.records[key];
    if (record) {
      total += Number(record.value || 0);
      count += 1;
    }
  });

  return count ? total / count : 0;
}

function getTotalRecords(user) {
  return user.habits.reduce((sum, habit) => {
    return sum + Object.keys(habit.records).length;
  }, 0);
}

function checkUserAchievements(user) {
  if (getTotalRecords(user) >= 10) {
    unlockAchievement(user, "ten_records");
  }

  const hasSevenDayStreak = user.habits.some(habit => calculateCurrentStreak(habit) >= 7);
  if (hasSevenDayStreak) {
    unlockAchievement(user, "streak_7");
  }
}

function calculateGeneralStats(user) {
  const todayKey = getTodayKey();
  const last7Keys = getLast7DateKeys();
  const activeHabits = user.habits;

  const totalHabits = user.habits.length;
  const totalRecords = getTotalRecords(user);

  let todayCompleted = 0;
  activeHabits.forEach(habit => {
    if (habit.records[todayKey]?.completed) {
      todayCompleted += 1;
    }
  });

  let weeklyCompleted = 0;
  let weeklyExpected = activeHabits.length * last7Keys.length;

  activeHabits.forEach(habit => {
    last7Keys.forEach(key => {
      if (habit.records[key]?.completed) {
        weeklyCompleted += 1;
      }
    });
  });

  const averageCompliance = weeklyExpected > 0
    ? (weeklyCompleted / weeklyExpected) * 100
    : 0;

  return {
    totalHabits,
    totalRecords,
    todayCompleted,
    activeHabitsCount: activeHabits.length,
    weeklyCompleted,
    averageCompliance
  };
}

function renderUsers() {
  const users = appState.users;

  if (!users.length) {
    elements.userSelect.innerHTML = `<option value="">Sin usuarios</option>`;
    elements.userSummary.innerHTML = `<p>No hay usuarios creados todavía.</p>`;
    return;
  }

  elements.userSelect.innerHTML = users.map(user => {
    return `
      <option value="${user.id}" ${user.id === appState.activeUserId ? "selected" : ""}>
        ${user.username}
      </option>
    `;
  }).join("");

  const activeUser = getActiveUser();
  if (!activeUser) return;

  elements.userSummary.innerHTML = `
    <p><strong>Usuario:</strong> ${activeUser.username}</p>
    <p><strong>Hábitos:</strong> ${activeUser.habits.length}</p>
    <p><strong>XP:</strong> ${activeUser.xp}</p>
    <p><strong>Nivel:</strong> ${activeUser.level}</p>
  `;
}

function renderGeneralStats() {
  const user = getActiveUser();
  if (!user) {
    elements.generalStats.innerHTML = `<p>No hay estadísticas disponibles.</p>`;
    return;
  }

  const stats = calculateGeneralStats(user);
  const weeklyPercent = stats.averageCompliance.toFixed(1);

  if (currentStatsView === "day") {
    elements.generalStats.innerHTML = `
      <div class="stat-card">
        <h3>Total de hábitos</h3>
        <p>${stats.totalHabits}</p>
      </div>
      <div class="stat-card">
        <h3>Registros realizados</h3>
        <p>${stats.totalRecords}</p>
      </div>
      <div class="stat-card">
        <h3>Completados hoy</h3>
        <p>${stats.todayCompleted}/${stats.activeHabitsCount}</p>
      </div>
      <div class="stat-card">
        <h3>Cumplimiento promedio</h3>
        <p>${weeklyPercent}%</p>
      </div>
    `;
  } else {
    elements.generalStats.innerHTML = `
      <div class="stat-card">
        <h3>Hábitos activos</h3>
        <p>${stats.activeHabitsCount}</p>
      </div>
      <div class="stat-card">
        <h3>Completados últimos 7 días</h3>
        <p>${stats.weeklyCompleted}</p>
      </div>
      <div class="stat-card">
        <h3>Registros realizados</h3>
        <p>${stats.totalRecords}</p>
      </div>
      <div class="stat-card">
        <h3>Cumplimiento últimos 7 días</h3>
        <p>${weeklyPercent}%</p>
      </div>
    `;
  }
}

function renderGamification() {
  const user = getActiveUser();
  if (!user) {
    elements.gamificationPanel.innerHTML = `<p>No hay datos de gamificación.</p>`;
    return;
  }

  const currentLevelGoal = getXpForNextLevel(user.level);
  const previousLevelGoal = user.level > 1 ? getXpForNextLevel(user.level - 1) : 0;
  const progressRange = currentLevelGoal - previousLevelGoal;
  const progressCurrent = user.xp - previousLevelGoal;
  const percent = progressRange > 0 ? (progressCurrent / progressRange) * 100 : 0;

  elements.gamificationPanel.innerHTML = `
    <div class="level-box">
      <p><strong>Nivel actual:</strong> ${user.level}</p>
      <p><strong>XP total:</strong> ${user.xp}</p>
      <p><strong>Meta del siguiente nivel:</strong> ${currentLevelGoal} XP</p>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${Math.min(percent, 100)}%"></div>
      </div>
    </div>
  `;
}

function renderAchievements() {
  const user = getActiveUser();
  if (!user) {
    elements.achievementsPanel.innerHTML = `<p>No hay logros disponibles.</p>`;
    return;
  }

  elements.achievementsPanel.innerHTML = ACHIEVEMENTS.map(config => {
    const unlocked = user.achievements.find(a => a.id === config.id);

    return `
      <div class="achievement ${unlocked ? "unlocked" : ""}">
        <p><strong>${config.name}</strong></p>
        <p>${config.description}</p>
        <p>${unlocked ? `Desbloqueado: ${formatDateTime(unlocked.unlockedAt)}` : "Bloqueado"}</p>
      </div>
    `;
  }).join("");
}

function renderHistory() {
  const user = getActiveUser();
  if (!user) {
    elements.historyPanel.innerHTML = `<p>No hay historial disponible.</p>`;
    return;
  }

  if (!user.history.length) {
    elements.historyPanel.innerHTML = `<p>No hay actividad reciente.</p>`;
    return;
  }

  elements.historyPanel.innerHTML = user.history.slice(0, 10).map(item => {
    return `
      <div class="timeline-item">
        <p>${item.action}</p>
        <small>${formatDateTime(item.createdAt)}</small>
      </div>
    `;
  }).join("");
}

function renderHabitCard(habit) {
  const todayKey = getTodayKey();

  const todayRecord = habit.records[todayKey] || {
    completed: false,
    value: 0
  };

  const currentStreak = calculateCurrentStreak(habit);
  const bestStreak = calculateBestStreak(habit);
  const completionPercent = calculateLast7CompletionPercentage(habit).toFixed(1);
  const averageQuantity = calculateAverageQuantityLast7(habit);

  return `
    <article class="habit-card">
      <div class="habit-top">
        <div>
          <h3 class="habit-title">${habit.name}</h3>
          <p class="habit-meta">
            Categoría: ${habit.category} · Tipo: ${habit.type} · Frecuencia: ${habit.frequency}
            ${habit.type === "cantidad" ? `· Meta: ${habit.target}` : ""}
          </p>
        </div>

        <div class="habit-actions">
          <button type="button" class="secondary" onclick="editHabit('${habit.id}')">Editar</button>
          <button type="button" class="danger" onclick="deleteHabit('${habit.id}')">Eliminar</button>
        </div>
      </div>

      <div class="habit-progress">
        <div class="progress-box">
          <h4>Progreso del día (${formatDate(todayKey)})</h4>

          ${
            habit.type === "completar"
              ? `
                <div class="progress-row">
                  <input
                    type="checkbox"
                    id="today_${habit.id}"
                    ${todayRecord.completed ? "checked" : ""}
                    onchange="toggleCompleteForDate('${habit.id}', '${todayKey}', this.checked)"
                  />
                  <label for="today_${habit.id}">Completado</label>
                </div>
              `
              : `
                <div class="progress-row">
                  <input
                    type="number"
                    min="0"
                    value="${todayRecord.value || 0}"
                    onchange="updateQuantityForDate('${habit.id}', '${todayKey}', this.value)"
                  />
                  <button
                    type="button"
                    class="secondary"
                    onclick="toggleCompleteForDate('${habit.id}', '${todayKey}', true)"
                  >
                    Marcar meta
                  </button>
                </div>
                <p>
                  Estado: ${todayRecord.completed ? "Cumplido" : "Pendiente"}
                  (${todayRecord.value || 0}/${habit.target})
                </p>
              `
          }
        </div>

        <div class="progress-box">
          <h4>Editar registro anterior</h4>

          <div class="stack-sm">
            <input type="date" id="date_${habit.id}" value="${todayKey}" />

            ${
              habit.type === "completar"
                ? `
                  <div class="progress-row">
                    <button
                      type="button"
                      class="secondary"
                      onclick="updatePastCompleteFromInput('${habit.id}')"
                    >
                      Guardar completado/pendiente
                    </button>
                  </div>

                  <div class="progress-row">
                    <input type="checkbox" id="past_check_${habit.id}" />
                    <label for="past_check_${habit.id}">Completado</label>
                  </div>
                `
                : `
                  <div class="progress-row">
                    <input
                      type="number"
                      min="0"
                      id="past_value_${habit.id}"
                      placeholder="Valor"
                    />
                    <button
                      type="button"
                      class="secondary"
                      onclick="updatePastQuantityFromInput('${habit.id}')"
                    >
                      Guardar valor
                    </button>
                  </div>
                `
            }
          </div>
        </div>
      </div>

      <div class="habit-stats">
        <div class="habit-stat">
          <strong>Racha actual:</strong>
          <div>${currentStreak}</div>
        </div>

        <div class="habit-stat">
          <strong>Mejor racha:</strong>
          <div>${bestStreak}</div>
        </div>

        <div class="habit-stat">
          <strong>Cumplimiento últimos 7 días:</strong>
          <div>${completionPercent}%</div>
        </div>

        <div class="habit-stat">
          <strong>Promedio:</strong>
          <div>${habit.type === "cantidad" ? averageQuantity.toFixed(2) : "N/A"}</div>
        </div>
      </div>
    </article>
  `;
}

function renderHabits() {
  const user = getActiveUser();

  if (!user) {
    elements.emptyState.classList.remove("hidden");
    elements.habitList.innerHTML = "";
    elements.activeCount.textContent = "0";
    return;
  }

  const activeHabits = user.habits;

  elements.activeCount.textContent = `${activeHabits.length}`;

  if (!activeHabits.length) {
    elements.emptyState.classList.remove("hidden");
  } else {
    elements.emptyState.classList.add("hidden");
  }

  elements.habitList.innerHTML = activeHabits.length
    ? activeHabits.map(renderHabitCard).join("")
    : "";
}

function renderApp() {
  appState.users.forEach(ensureUserDefaults);
  renderUsers();
  renderGeneralStats();
  renderGamification();
  renderAchievements();
  renderHistory();
  renderHabits();
}

function updatePastCompleteFromInput(habitId) {
  const dateInput = document.getElementById(`date_${habitId}`);
  const checkInput = document.getElementById(`past_check_${habitId}`);

  if (!dateInput || !checkInput || !dateInput.value) return;
  toggleCompleteForDate(habitId, dateInput.value, checkInput.checked);
}

function updatePastQuantityFromInput(habitId) {
  const dateInput = document.getElementById(`date_${habitId}`);
  const valueInput = document.getElementById(`past_value_${habitId}`);

  if (!dateInput || !valueInput || !dateInput.value) return;
  updateQuantityForDate(habitId, dateInput.value, valueInput.value);
}

function exportActiveUser() {
  const user = getActiveUser();
  if (!user) {
    alert("No hay usuario activo para exportar.");
    return;
  }

  const dataToExport = {
    type: "habit_tracker_user_export",
    version: 1,
    exportedAt: new Date().toISOString(),
    user
  };

  const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${user.username}_habit_tracker.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function isValidImportedPayload(payload) {
  return (
    payload &&
    typeof payload === "object" &&
    payload.type === "habit_tracker_user_export" &&
    payload.user &&
    typeof payload.user.username === "string" &&
    Array.isArray(payload.user.habits)
  );
}

function importUserFromFile(file) {
  if (!file) return;

  const reader = new FileReader();

  reader.onload = event => {
    try {
      const parsed = JSON.parse(event.target.result);

      if (!isValidImportedPayload(parsed)) {
        alert("El archivo JSON no tiene el formato correcto.");
        return;
      }

      const importedUser = parsed.user;
      ensureUserDefaults(importedUser);

      const existingIndex = appState.users.findIndex(
        user => user.username.toLowerCase() === importedUser.username.toLowerCase()
      );

      if (existingIndex >= 0) {
        importedUser.id = appState.users[existingIndex].id;
        appState.users[existingIndex] = importedUser;
      } else {
        importedUser.id = generateId("user");
        appState.users.push(importedUser);
      }

      appState.activeUserId = importedUser.id;
      addHistory(importedUser, "Importó datos desde archivo JSON.");
      saveData();
      renderApp();
      alert("Datos importados correctamente.");
    } catch (error) {
      alert("No se pudo leer el archivo JSON.");
    } finally {
      elements.importFile.value = "";
    }
  };

  reader.readAsText(file);
}

elements.userForm.addEventListener("submit", event => {
  event.preventDefault();
  hideMessage(elements.userError);

  const username = elements.usernameInput.value.trim();
  if (!username) {
    showMessage(elements.userError, "Debes escribir un username.");
    return;
  }

  const error = createUser(username);
  if (error) {
    showMessage(elements.userError, error);
    return;
  }

  elements.usernameInput.value = "";
});

elements.userSelect.addEventListener("change", event => {
  if (!event.target.value) return;
  changeActiveUser(event.target.value);
});

elements.habitForm.addEventListener("submit", event => {
  event.preventDefault();
  saveHabitFromForm();
});

elements.habitType.addEventListener("change", updateTargetFieldState);

elements.resetFormBtn.addEventListener("click", () => {
  resetHabitForm();
});

elements.dayViewBtn.addEventListener("click", () => {
  currentStatsView = "day";
  elements.dayViewBtn.classList.add("active");
  elements.weekViewBtn.classList.remove("active");
  renderGeneralStats();
});

elements.weekViewBtn.addEventListener("click", () => {
  currentStatsView = "week";
  elements.weekViewBtn.classList.add("active");
  elements.dayViewBtn.classList.remove("active");
  renderGeneralStats();
});

elements.exportBtn.addEventListener("click", exportActiveUser);

elements.importFile.addEventListener("change", event => {
  const file = event.target.files[0];
  importUserFromFile(file);
});

updateTargetFieldState();
renderApp();

window.editHabit = editHabit;
window.deleteHabit = deleteHabit;
window.toggleCompleteForDate = toggleCompleteForDate;
window.updateQuantityForDate = updateQuantityForDate;
window.updatePastCompleteFromInput = updatePastCompleteFromInput;
window.updatePastQuantityFromInput = updatePastQuantityFromInput;