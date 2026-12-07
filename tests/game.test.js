import { test } from 'node:test';
import assert from 'node:assert/strict';
import { 
  createInitialState, 
  getLastLetter, 
  validateCity, 
  burnLast, 
  registerMistake 
} from '../src/game.js';

// Тест 1: Мягкий знак
test('getLastLetter корректно обрабатывает ь, ъ, ы', () => {
  assert.equal(getLastLetter('Тверь'), 'р');
  assert.equal(getLastLetter('Москва'), 'а');
});

// Тест 2: Неверная буква
test('validateCity отклоняет город не на ту букву', () => {
  const state = createInitialState();
  state.currentLetter = 'м';
  const result = validateCity(state, 'Абакан');
  assert.equal(result.ok, false);
});

// Тест 3: Повтор города
test('validateCity отклоняет повторный город', () => {
  const state = createInitialState();
  state.currentLetter = 'м';
  state.history = ['Москва'];
  const result = validateCity(state, 'Москва');
  assert.equal(result.ok, false);
});

// Тест 4: Сжигание хода
test('burnLast удаляет последний город', () => {
  const state = createInitialState();
  state.history = ['Москва', 'Абакан'];
  state.currentLetter = 'н';
  const newState = burnLast(state);
  assert.deepEqual(newState.history, ['Москва']);
  assert.equal(newState.currentLetter, 'а');
});

// Тест 5: Поражение
test('3 ошибки переводят игру в статус lose', () => {
  let state = createInitialState();
  state = registerMistake(state);
  state = registerMistake(state);
  state = registerMistake(state);
  assert.equal(state.status, 'lose');
});