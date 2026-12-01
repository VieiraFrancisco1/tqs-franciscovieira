const test = require('node:test');
const assert = require('node:assert/strict');
const { precoIngresso } = require('../src/ingresso.js');

// Casos derivados somente das regras R1–R6 da especificação.
const casos = [
  ['inteira no sábado', 30, 'sab', false, 30],
  ['idade mínima: zero', 0, 'dom', false, 0],
  ['fronteira da gratuidade: 2 anos', 2, 'sab', false, 0],
  ['fim da gratuidade: 3 anos', 3, 'sab', false, 30],
  ['criança estudante na terça', 2, 'ter', true, 0],
  ['estudante paga meia', 20, 'sab', true, 15],
  ['59 anos sem meia', 59, 'sex', false, 30],
  ['60 anos com meia', 60, 'sex', false, 15],
  ['61 anos com meia', 61, 'sex', false, 15],
  ['idoso estudante não acumula meia', 65, 'sab', true, 15],
  ['inteira na terça', 30, 'ter', false, 24],
  ['estudante na terça', 20, 'ter', true, 12],
  ['idoso na terça', 60, 'ter', false, 12],
  ['idoso estudante na terça', 65, 'ter', true, 12],
  ['idade máxima: 120', 120, 'qui', false, 15],
  ['segunda-feira', 30, 'seg', false, 30],
  ['quarta-feira', 30, 'qua', false, 30],
  ['quinta-feira', 30, 'qui', false, 30],
  ['domingo', 30, 'dom', false, 30],
];
for (const [nome, idade, dia, estudante, esperado] of casos) {
  test(nome, () => assert.equal(precoIngresso(idade, dia, estudante), esperado));
}
for (const idade of [-1, 121, 2.5, '20', NaN, Infinity, null, undefined]) {
  test(`idade inválida: ${String(idade)}`, () => {
    assert.throws(() => precoIngresso(idade, 'sab', false));
  });
}
for (const dia of ['segunda', 'TER', '', null, undefined]) {
  test(`dia inválido: ${String(dia)}`, () => {
    assert.throws(() => precoIngresso(30, dia, false));
  });
}
