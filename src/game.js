import { CITIES } from "./cities.js"; // Исправлен регистр CITIES

export function createInitialState() {
  return {
    history: [],
    currentLetter: "а",
    initialLetter: "а",
    burnsLeft: 2,
    mistakes: 0,
    maxMistakes: 3,
    status: "playing",
  };
}

export function getLastLetter(city) {
  const last = city[city.length - 1].toLowerCase(); // Исправлено lenght -> length
  if (last === "ъ" || last === "ь" || last === "ы") {
    return city[city.length - 2].toLowerCase();
  }
  return last;
}

export function validateCity(state, city) {
  if (state.status !== "playing") {
    return { ok: false, reason: "Игра окончена" };
  }

  const cleanCity = city.trim();
  if (cleanCity === "") {
    return { ok: false, reason: "Пустая строка" };
  }

  let exists = false;
  for (let i = 0; i < CITIES.length; i++) {
    // Исправлено lenght
    if (CITIES[i].toLowerCase() === cleanCity.toLowerCase()) {
      exists = true;
      break;
    }
  }

  // Проверка ВЫНЕСЕНА ИЗ ЦИКЛА!
  if (exists === false) {
    return { ok: false, reason: "Такого города нет в базе" };
  }

  let used = false;
  for (let i = 0; i < state.history.length; i++) {
    if (state.history[i].toLowerCase() === cleanCity.toLowerCase()) {
      used = true;
      break;
    }
  }
  if (used === true) {
    return { ok: false, reason: "Этот город уже был" };
  }

  const firstLetter = cleanCity[0].toLowerCase();
  if (firstLetter !== state.currentLetter) {
    return {
      ok: false,
      reason:
        "Нужен город на букву «" + state.currentLetter.toUpperCase() + "»",
    };
  }

  return { ok: true };
}

// ОСТАЛЬНЫЕ ФУНКЦИИ (ты их не дописал)

export function applyCity(state, city) {
  const newHistory = [];
  for (let i = 0; i < state.history.length; i++) {
    newHistory.push(state.history[i]);
  }
  newHistory.push(city);

  return {
    history: newHistory,
    currentLetter: getLastLetter(city),
    initialLetter: state.initialLetter,
    burnsLeft: state.burnsLeft,
    mistakes: 0,
    maxMistakes: state.maxMistakes,
    status: state.status,
  };
}

export function registerMistake(state) {
  const newMistakes = state.mistakes + 1;
  let newStatus = "playing";

  if (newMistakes >= state.maxMistakes) {
    newStatus = "lose";
  }

  return {
    history: state.history,
    currentLetter: state.currentLetter,
    initialLetter: state.initialLetter,
    burnsLeft: state.burnsLeft,
    mistakes: newMistakes,
    maxMistakes: state.maxMistakes,
    status: newStatus,
  };
}

export function findComputerCity(state) {
  const available = [];

  for (let i = 0; i < CITIES.length; i++) {
    const city = CITIES[i];

    if (city[0].toLowerCase() !== state.currentLetter) {
      continue;
    }

    let used = false;
    for (let j = 0; j < state.history.length; j++) {
      if (state.history[j].toLowerCase() === city.toLowerCase()) {
        used = true;
        break;
      }
    }

    if (used === false) {
      available.push(city);
    }
  }

  if (available.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}

export function burnLast(state) {
  if (state.status !== "playing") return state;
  if (state.burnsLeft <= 0) return state;
  if (state.history.length === 0) return state;

  const newHistory = [];
  for (let i = 0; i < state.history.length - 1; i++) {
    newHistory.push(state.history[i]);
  }

  let newLetter = state.initialLetter;
  if (newHistory.length > 0) {
    newLetter = getLastLetter(newHistory[newHistory.length - 1]);
  }

  return {
    history: newHistory,
    currentLetter: newLetter,
    initialLetter: state.initialLetter,
    burnsLeft: state.burnsLeft - 1,
    mistakes: state.mistakes,
    maxMistakes: state.maxMistakes,
    status: state.status,
  };
}
