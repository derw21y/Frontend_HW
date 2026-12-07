import "./style.css";
import "./word-input.js";
import { loadState, saveState } from "./storage.js";
import {
  createInitialState,
  validateCity,
  applyCity,
  registerMistake,
  findComputerCity,
  burnLast,
} from "./game.js";
import { playSound } from "./audio.js";

let state = loadState();
let lastError = "";

const letterEl = document.getElementById("letter");
const mistakesEl = document.getElementById("mistakes");
const burnsEl = document.getElementById("burns");
const scoreEl = document.getElementById("score");
const feedEl = document.getElementById("feed");
const statusEl = document.getElementById("status");
const inputUi = document.getElementById("input-ui");
const burnBtn = document.getElementById("burn-btn");
const giveUpBtn = document.getElementById("give-up-btn");
const newGameBtn = document.getElementById("new-game-btn");

function render() {
  letterEl.textContent = state.currentLetter.toUpperCase();
  mistakesEl.textContent = state.mistakes + "/" + state.maxMistakes;
  burnsEl.textContent = state.burnsLeft;
  scoreEl.textContent = state.history.length;

  feedEl.innerHTML = "";

  for (let i = 0; i < state.history.length; i++) {
    const li = document.createElement("li");
    if (i % 2 === 0) {
      li.className = "player";
      li.textContent = "Вы: " + state.history[i];
    } else {
      li.className = "computer";
      li.textContent = "Компьютер: " + state.history[i];
    }
    feedEl.appendChild(li);
  }

  if (lastError !== "") {
    const li = document.createElement("li");
    li.className = "error";
    li.textContent = "Ошибка: " + lastError;
    feedEl.appendChild(li);
  }

  feedEl.scrollTop = feedEl.scrollHeight;

  if (state.status === "playing") {
    statusEl.textContent =
      "Введите город на букву «" + state.currentLetter.toUpperCase() + "»";
    statusEl.className = "status";
    inputUi.enable();
    burnBtn.disabled = state.burnsLeft <= 0 || state.history.length === 0;
    giveUpBtn.disabled = false;
  } else if (state.status === "win") {
    statusEl.textContent = "Вы победили! Компьютер сдался.";
    statusEl.className = "status win";
    inputUi.disable();
    burnBtn.disabled = true;
    giveUpBtn.disabled = true;
  } else if (state.status === "lose") {
    statusEl.textContent = "Вы проиграли.";
    statusEl.className = "status lose";
    inputUi.disable();
    burnBtn.disabled = true;
    giveUpBtn.disabled = true;
  }
}

inputUi.addEventListener("citysubmit", (event) => {
  if (state.status !== "playing") return;

  const city = event.detail.city;
  const check = validateCity(state, city);

  if (check.ok === false) {
    lastError = check.reason;
    playSound("error");
    state = registerMistake(state);
    saveState(state);
    render();
    return;
  }

  lastError = "";
  state = applyCity(state, city);
  playSound("success"); // Звук успеха играет сразу после правильного ввода

  if (state.status === "playing") {
    const compCity = findComputerCity(state);
    if (compCity === null) {
      state.status = "win";
      playSound("win");
    } else {
      state = applyCity(state, compCity);
    }
  }

  saveState(state);
  render();
});

burnBtn.addEventListener("click", () => {
  state = burnLast(state);
  lastError = "";
  saveState(state);
  render();
});

giveUpBtn.addEventListener("click", () => {
  state.status = "lose";
  playSound("lose");
  saveState(state);
  render();
});

newGameBtn.addEventListener("click", () => {
  state = createInitialState();
  lastError = "";
  saveState(state);
  render();
});

render();
inputUi.focus();
