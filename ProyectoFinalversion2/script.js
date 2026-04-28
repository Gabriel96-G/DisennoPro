const KEY = "habit_tracker_pro_data";
const BASE = { users: [], activeUserId: null };
const LOGROS = [
  { id: "first_habit", name: "Primer hábito creado", description: "Creaste tu primer hábito." },
  { id: "ten_records", name: "10 registros realizados", description: "Has registrado progreso 10 veces." },
  { id: "streak_7", name: "Racha de 7 días", description: "Lograste una racha de 7 días consecutivos." }
];

let state = load();
let view = "day";

const $ = id => document.getElementById(id);
const el = {
  userForm: $("userForm"), username: $("username"), userMsg: $("userMsg"), userSelect: $("userSelect"), userInfo: $("userInfo"),
  habitForm: $("habitForm"), habitId: $("habitId"), habitName: $("habitName"), habitCategory: $("habitCategory"),
  habitType: $("habitType"), habitFrequency: $("habitFrequency"), habitTarget: $("habitTarget"),
  habitError: $("habitError"), habitOk: $("habitOk"), saveHabit: $("saveHabit"), clearHabit: $("clearHabit"),
  dayBtn: $("dayBtn"), weekBtn: $("weekBtn"), stats: $("stats"),
  empty: $("empty"), habitList: $("habitList"), archivedList: $("archivedList"),
  activeCount: $("activeCount"), archivedCount: $("archivedCount"),
  gameBox: $("gameBox"), achievements: $("achievements"), history: $("history"),
  exportBtn: $("exportBtn"), importFile: $("importFile")
};

function clone(v) { return JSON.parse(JSON.stringify(v)); }
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return data && Array.isArray(data.users) ? data : clone(BASE);
  } catch {
    return clone(BASE);
  }
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
function todayKey(d = new Date()) { return d.toISOString().split("T")[0]; }
function fmtDate(k) { return new Date(`${k}T00:00:00`).toLocaleDateString("es-CR"); }
function fmtDateTime(v) { return new Date(v).toLocaleString("es-CR"); }
function id(p) { return `${p}_${Date.now()}_${Math.floor(Math.random() * 10000)}`; }
function activeUser() { return state.users.find(u => u.id === state.activeUserId) || null; }
function show(node, msg) { node.textContent = msg; node.classList.remove("hidden"); }
function hide(node) { node.textContent = ""; node.classList.add("hidden"); }

function ensureUser(u) {
  u.habits ??= [];
  u.achievements ??= [];
  u.history ??= [];
  u.xp ??= 0;
  u.level ??= 1;
}
function historyAdd(user, action) {
  user.history.unshift({ id: id("h"), action, createdAt: new Date().toISOString() });
  user.history = user.history.slice(0, 30);
}
function xpGoal(level) { return level * 100; }
function addXp(user, amount, reason) {
  user.xp += amount;
  let up = false;
  while (user.xp >= xpGoal(user.level)) { user.level++; up = true; }
  historyAdd(user, `Ganó ${amount} XP por ${reason}.`);
  if (up) historyAdd(user, `Subió al nivel ${user.level}.`);
}
function unlock(user, achievementId) {
  if (user.achievements.some(a => a.id === achievementId)) return;
  const cfg = LOGROS.find(a => a.id === achievementId);
  if (!cfg) return;
  user.achievements.push({ id: cfg.id, unlockedAt: new Date().toISOString() });
  historyAdd(user, `Desbloqueó el logro: ${cfg.name}.`);
  addXp(user, 25, `desbloquear logro "${cfg.name}"`);
}

function createUser(username) {
  const clean = username.trim();
  if (!clean) return "Debes escribir un username.";
  if (state.users.some(u => u.username.toLowerCase() === clean.toLowerCase())) return "Ese username ya existe.";
  const user = { id: id("user"), username: clean, habits: [], xp: 0, level: 1, achievements: [], history: [] };
  state.users.push(user);
  state.activeUserId = user.id;
  historyAdd(user, `Cuenta creada para ${user.username}.`);
  save(); render();
  return null;
}
function changeUser(userId) { state.activeUserId = userId; save(); render(); }

function resetHabitForm() {
  el.habitId.value = "";
  el.habitName.value = "";
  el.habitCategory.value = "";
  el.habitType.value = "completar";
  el.habitFrequency.value = "diaria";
  el.habitTarget.value = "";
  el.saveHabit.textContent = "Guardar hábito";
  hide(el.habitError); hide(el.habitOk);
  toggleTarget();
}
function toggleTarget() {
  const qty = el.habitType.value === "cantidad";
  el.habitTarget.disabled = !qty;
  if (!qty) el.habitTarget.value = "";
}
function validateHabit() {
  const n = el.habitName.value.trim(), c = el.habitCategory.value.trim(), t = el.habitType.value, f = el.habitFrequency.value, m = el.habitTarget.value.trim();
  if (!n) return "El nombre del hábito es obligatorio.";
  if (!c) return "La categoría es obligatoria.";
  if (!["completar", "cantidad"].includes(t)) return "Tipo inválido.";
  if (!["diaria", "semanal"].includes(f)) return "Frecuencia inválida.";
  if (t === "cantidad" && (!m || Number(m) <= 0)) return "La meta debe ser mayor que 0.";
  return null;
}
function saveHabit() {
  const user = activeUser();
  if (!user) return show(el.habitError, "Debes crear o seleccionar un usuario.");
  const err = validateHabit();
  if (err) { show(el.habitError, err); hide(el.habitOk); return; }

  hide(el.habitError);
  const data = {
    name: el.habitName.value.trim(),
    category: el.habitCategory.value.trim(),
    type: el.habitType.value,
    frequency: el.habitFrequency.value,
    target: el.habitType.value === "cantidad" ? Number(el.habitTarget.value) : null
  };

  if (el.habitId.value) {
    const h = user.habits.find(x => x.id === el.habitId.value);
    if (!h) return show(el.habitError, "No se encontró el hábito.");
    Object.assign(h, data);
    historyAdd(user, `Editó el hábito "${h.name}".`);
    show(el.habitOk, "Hábito actualizado correctamente.");
  } else {
    const h = { id: id("habit"), ...data, archived: false, createdAt: new Date().toISOString(), records: {} };
    user.habits.push(h);
    historyAdd(user, `Creó el hábito "${h.name}".`);
    addXp(user, 15, `crear hábito "${h.name}"`);
    unlock(user, "first_habit");
    show(el.habitOk, "Hábito creado correctamente.");
  }

  checkAchievements(user);
  save(); render(); resetHabitForm();
}
function editHabit(habitId) {
  const h = activeUser()?.habits.find(x => x.id === habitId);
  if (!h) return;
  el.habitId.value = h.id;
  el.habitName.value = h.name;
  el.habitCategory.value = h.category;
  el.habitType.value = h.type;
  el.habitFrequency.value = h.frequency;
  el.habitTarget.value = h.target ?? "";
  el.saveHabit.textContent = "Actualizar hábito";
  toggleTarget();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function archiveHabit(habitId, archived = true) {
  const user = activeUser(), h = user?.habits.find(x => x.id === habitId);
  if (!h) return;
  h.archived = archived;
  historyAdd(user, `${archived ? "Archivó" : "Restauró"} el hábito "${h.name}".`);
  save(); render();
}
function deleteHabit(habitId) {
  const user = activeUser(), h = user?.habits.find(x => x.id === habitId);
  if (!h) return;
  user.habits = user.habits.filter(x => x.id !== habitId);
  historyAdd(user, `Eliminó el hábito "${h.name}".`);
  save(); render();
}

function recordOf(habit, dateKey) {
  habit.records[dateKey] ??= { completed: false, value: 0, updatedAt: new Date().toISOString() };
  return habit.records[dateKey];
}
function toggleComplete(habitId, dateKey, checked) {
  const user = activeUser(), h = user?.habits.find(x => x.id === habitId);
  if (!h) return;
  const r = recordOf(h, dateKey), before = r.completed;
  if (h.type === "completar") { r.completed = checked; r.value = checked ? 1 : 0; }
  else { if (checked && r.value < h.target) r.value = h.target; r.completed = checked; }
  r.updatedAt = new Date().toISOString();
  historyAdd(user, `Actualizó el progreso de "${h.name}" para ${dateKey}.`);
  if (!before && r.completed) addXp(user, 10, `completar "${h.name}"`);
  checkAchievements(user);
  save(); render();
}
function updateQuantity(habitId, dateKey, rawValue) {
  const user = activeUser(), h = user?.habits.find(x => x.id === habitId);
  if (!h || h.type !== "cantidad") return;
  const r = recordOf(h, dateKey), before = r.completed;
  r.value = Math.max(0, Number(rawValue) || 0);
  r.completed = r.value >= h.target;
  r.updatedAt = new Date().toISOString();
  historyAdd(user, `Registró ${r.value} en "${h.name}" para ${dateKey}.`);
  if (!before && r.completed) addXp(user, 12, `cumplir meta de "${h.name}"`);
  checkAchievements(user);
  save(); render();
}
function last7Keys() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return todayKey(d);
  });
}
function currentStreak(habit) {
  let n = 0, d = new Date();
  while (habit.records[todayKey(d)]?.completed) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function bestStreak(habit) {
  const keys = Object.keys(habit.records).filter(k => habit.records[k]?.completed).sort();
  if (!keys.length) return 0;
  let best = 1, cur = 1;
  for (let i = 1; i < keys.length; i++) {
    const diff = (new Date(keys[i]) - new Date(keys[i - 1])) / 86400000;
    cur = diff === 1 ? cur + 1 : 1;
    if (cur > best) best = cur;
  }
  return best;
}
function completion7(habit) {
  const keys = last7Keys();
  return keys.filter(k => habit.records[k]?.completed).length / keys.length * 100;
}
function avgQty7(habit) {
  if (habit.type !== "cantidad") return null;
  const vals = last7Keys().map(k => Number(habit.records[k]?.value || 0));
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}
function totalRecords(user) {
  return user.habits.reduce((a, h) => a + Object.keys(h.records).length, 0);
}
function checkAchievements(user) {
  if (totalRecords(user) >= 10) unlock(user, "ten_records");
  if (user.habits.some(h => currentStreak(h) >= 7)) unlock(user, "streak_7");
}

function generalStats(user) {
  const today = todayKey(), keys = last7Keys(), active = user.habits.filter(h => !h.archived);
  const weeklyCompleted = active.reduce((sum, h) => sum + keys.filter(k => h.records[k]?.completed).length, 0);
  const weeklyExpected = active.length * keys.length;
  return {
    totalHabits: user.habits.length,
    totalRecords: totalRecords(user),
    todayCompleted: active.filter(h => h.records[today]?.completed).length,
    activeCount: active.length,
    weeklyCompleted,
    avgCompliance: weeklyExpected ? weeklyCompleted / weeklyExpected * 100 : 0
  };
}

function renderUsers() {
  if (!state.users.length) {
    el.userSelect.innerHTML = `<option value="">Sin usuarios</option>`;
    el.userInfo.innerHTML = `<p>No hay usuarios creados todavía.</p>`;
    return;
  }
  el.userSelect.innerHTML = state.users.map(u => `<option value="${u.id}" ${u.id === state.activeUserId ? "selected" : ""}>${u.username}</option>`).join("");
  const u = activeUser();
  if (!u) return;
  el.userInfo.innerHTML = `
    <p><strong>Usuario:</strong> ${u.username}</p>
    <p><strong>Hábitos:</strong> ${u.habits.length}</p>
    <p><strong>XP:</strong> ${u.xp}</p>
    <p><strong>Nivel:</strong> ${u.level}</p>`;
}
function renderStats() {
  const u = activeUser();
  if (!u) return el.stats.innerHTML = `<p>No hay estadísticas disponibles.</p>`;
  const s = generalStats(u), avg = s.avgCompliance.toFixed(1);
  el.stats.innerHTML = view === "day" ? `
    <div class="stat"><h3>Total de hábitos</h3><p>${s.totalHabits}</p></div>
    <div class="stat"><h3>Registros realizados</h3><p>${s.totalRecords}</p></div>
    <div class="stat"><h3>Completados hoy</h3><p>${s.todayCompleted}/${s.activeCount}</p></div>
    <div class="stat"><h3>Cumplimiento promedio</h3><p>${avg}%</p></div>`
    : `
    <div class="stat"><h3>Hábitos activos</h3><p>${s.activeCount}</p></div>
    <div class="stat"><h3>Completados últimos 7 días</h3><p>${s.weeklyCompleted}</p></div>
    <div class="stat"><h3>Registros realizados</h3><p>${s.totalRecords}</p></div>
    <div class="stat"><h3>Cumplimiento últimos 7 días</h3><p>${avg}%</p></div>`;
}
function renderGame() {
  const u = activeUser();
  if (!u) return el.gameBox.innerHTML = `<p>No hay datos de gamificación.</p>`;
  const cur = xpGoal(u.level), prev = u.level > 1 ? xpGoal(u.level - 1) : 0;
  const percent = ((u.xp - prev) / (cur - prev)) * 100 || 0;
  el.gameBox.innerHTML = `
    <div class="box">
      <p><strong>Nivel actual:</strong> ${u.level}</p>
      <p><strong>XP total:</strong> ${u.xp}</p>
      <p><strong>Meta del siguiente nivel:</strong> ${cur} XP</p>
      <div class="bar"><div class="fill" style="width:${Math.min(percent,100)}%"></div></div>
    </div>`;
}
function renderAchievements() {
  const u = activeUser();
  if (!u) return el.achievements.innerHTML = `<p>No hay logros disponibles.</p>`;
  el.achievements.innerHTML = LOGROS.map(a => {
    const got = u.achievements.find(x => x.id === a.id);
    return `<div class="achievement ${got ? "unlocked" : ""}">
      <p><strong>${a.name}</strong></p>
      <p>${a.description}</p>
      <p>${got ? `Desbloqueado: ${fmtDateTime(got.unlockedAt)}` : "Bloqueado"}</p>
    </div>`;
  }).join("");
}
function renderHistory() {
  const u = activeUser();
  if (!u) return el.history.innerHTML = `<p>No hay historial disponible.</p>`;
  if (!u.history.length) return el.history.innerHTML = `<p>No hay actividad reciente.</p>`;
  el.history.innerHTML = u.history.slice(0, 10).map(i => `
    <div class="timelineItem">
      <p>${i.action}</p>
      <small>${fmtDateTime(i.createdAt)}</small>
    </div>`).join("");
}
function habitCard(h) {
  const today = todayKey(), r = h.records[today] || { completed: false, value: 0 };
  const avg = avgQty7(h);
  return `
    <article class="habit">
      <div class="habitTop">
        <div>
          <h3>${h.name}</h3>
          <p class="habitMeta">
            Categoría: ${h.category} · Tipo: ${h.type} · Frecuencia: ${h.frequency}
            ${h.type === "cantidad" ? ` · Meta: ${h.target}` : ""}
          </p>
        </div>
        <div class="habitActions">
          ${h.archived
            ? `<button class="secondary" onclick="restoreHabit('${h.id}')">Restaurar</button>`
            : `<button class="secondary" onclick="editHabit('${h.id}')">Editar</button>
               <button class="secondary" onclick="archiveHabit('${h.id}')">Archivar</button>`}
          <button class="danger" onclick="deleteHabit('${h.id}')">Eliminar</button>
        </div>
      </div>

      ${!h.archived ? `
      <div class="progressArea">
        <div class="box">
          <h4>Progreso del día (${fmtDate(today)})</h4>
          ${h.type === "completar"
            ? `<div class="progressRow">
                <input type="checkbox" id="today_${h.id}" ${r.completed ? "checked" : ""} onchange="toggleComplete('${h.id}','${today}',this.checked)">
                <label for="today_${h.id}">Completado</label>
              </div>`
            : `<div class="progressRow">
                <input type="number" min="0" value="${r.value || 0}" onchange="updateQuantity('${h.id}','${today}',this.value)">
                <button type="button" class="secondary" onclick="toggleComplete('${h.id}','${today}',true)">Marcar meta</button>
              </div>
              <p>Estado: ${r.completed ? "Cumplido" : "Pendiente"} (${r.value || 0}/${h.target})</p>`}
        </div>

        <div class="box">
          <h4>Editar registro anterior</h4>
          <input type="date" id="date_${h.id}" value="${today}">
          ${h.type === "completar"
            ? `<div class="progressRow">
                <input type="checkbox" id="past_check_${h.id}">
                <label for="past_check_${h.id}">Completado</label>
                <button type="button" class="secondary" onclick="updatePastComplete('${h.id}')">Guardar</button>
              </div>`
            : `<div class="progressRow">
                <input type="number" min="0" id="past_value_${h.id}" placeholder="Valor">
                <button type="button" class="secondary" onclick="updatePastQuantity('${h.id}')">Guardar</button>
              </div>`}
        </div>
      </div>` : ""}

      <div class="miniGrid">
        <div class="mini"><strong>Racha actual:</strong><div>${currentStreak(h)}</div></div>
        <div class="mini"><strong>Mejor racha:</strong><div>${bestStreak(h)}</div></div>
        <div class="mini"><strong>Cumplimiento últimos 7 días:</strong><div>${completion7(h).toFixed(1)}%</div></div>
        <div class="mini"><strong>Promedio:</strong><div>${h.type === "cantidad" ? avg.toFixed(2) : "N/A"}</div></div>
      </div>
    </article>`;
}
function renderHabits() {
  const u = activeUser();
  if (!u) {
    el.empty.classList.remove("hidden");
    el.habitList.innerHTML = "";
    el.archivedList.innerHTML = "";
    el.activeCount.textContent = "0";
    el.archivedCount.textContent = "0";
    return;
  }
  const active = u.habits.filter(h => !h.archived), archived = u.habits.filter(h => h.archived);
  el.activeCount.textContent = active.length;
  el.archivedCount.textContent = archived.length;
  el.empty.classList.toggle("hidden", !!active.length);
  el.habitList.innerHTML = active.map(habitCard).join("");
  el.archivedList.innerHTML = archived.length ? archived.map(habitCard).join("") : "<p>No hay hábitos archivados.</p>";
}
function render() {
  state.users.forEach(ensureUser);
  renderUsers();
  renderStats();
  renderGame();
  renderAchievements();
  renderHistory();
  renderHabits();
}

function updatePastComplete(habitId) {
  const d = $(`date_${habitId}`)?.value, c = $(`past_check_${habitId}`)?.checked;
  if (d) toggleComplete(habitId, d, c);
}
function updatePastQuantity(habitId) {
  const d = $(`date_${habitId}`)?.value, v = $(`past_value_${habitId}`)?.value;
  if (d) updateQuantity(habitId, d, v);
}

function exportUser() {
  const user = activeUser();
  if (!user) return alert("No hay usuario activo para exportar.");
  const data = { type: "habit_tracker_user_export", version: 1, exportedAt: new Date().toISOString(), user };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url; a.download = `${user.username}_habit_tracker.json`; a.click();
  URL.revokeObjectURL(url);
}
function validImport(payload) {
  return payload && payload.type === "habit_tracker_user_export" && payload.user &&
    typeof payload.user.username === "string" && Array.isArray(payload.user.habits) &&
    typeof payload.user.xp === "number" && typeof payload.user.level === "number";
}
function importUser(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!validImport(parsed)) return alert("El archivo JSON no tiene el formato correcto.");
      const user = parsed.user;
      ensureUser(user);
      const i = state.users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());
      if (i >= 0) {
        if (!confirm("Este usuario ya existe. ¿Deseas sobrescribirlo?")) { el.importFile.value = ""; return; }
        user.id = state.users[i].id;
        state.users[i] = user;
      } else {
        user.id = id("user");
        state.users.push(user);
      }
      state.activeUserId = user.id;
      historyAdd(user, "Importó datos desde archivo JSON.");
      save(); render(); alert("Datos importados correctamente.");
    } catch {
      alert("No se pudo leer el archivo JSON.");
    } finally {
      el.importFile.value = "";
    }
  };
  reader.readAsText(file);
}

el.userForm.addEventListener("submit", e => {
  e.preventDefault();
  hide(el.userMsg);
  const err = createUser(el.username.value);
  if (err) return show(el.userMsg, err);
  el.username.value = "";
});
el.userSelect.addEventListener("change", e => e.target.value && changeUser(e.target.value));
el.habitForm.addEventListener("submit", e => { e.preventDefault(); saveHabit(); });
el.habitType.addEventListener("change", toggleTarget);
el.clearHabit.addEventListener("click", resetHabitForm);
el.dayBtn.addEventListener("click", () => { view = "day"; el.dayBtn.classList.add("active"); el.weekBtn.classList.remove("active"); renderStats(); });
el.weekBtn.addEventListener("click", () => { view = "week"; el.weekBtn.classList.add("active"); el.dayBtn.classList.remove("active"); renderStats(); });
el.exportBtn.addEventListener("click", exportUser);
el.importFile.addEventListener("change", e => importUser(e.target.files[0]));

toggleTarget();
render();

window.editHabit = editHabit;
window.archiveHabit = id => archiveHabit(id, true);
window.restoreHabit = id => archiveHabit(id, false);
window.deleteHabit = deleteHabit;
window.toggleComplete = toggleComplete;
window.updateQuantity = updateQuantity;
window.updatePastComplete = updatePastComplete;
window.updatePastQuantity = updatePastQuantity;