const test = require('node:test');
const assert = require('node:assert/strict');
const { precoIngresso } = require('../src/ingresso.js');

// Caminhos escolhidos com base no código; oráculo baseado nas regras R1–R6.
const casos = [
  ['R1: inteira', 30, 'sab', false, 30],
  ['R2: idade zero', 0, 'sab', false, 0],
  ['R2: idade 1', 1, 'sab', false, 0],
  ['R2: idade 2', 2, 'sab', false, 0],
  ['R2: idade 3', 3, 'sab', false, 30],
  ['R2: criança estudante na terça', 2, 'ter', true, 0],
  ['R1: quarta aos 12', 12, 'qua', false, 30],
  ['R1: quarta aos 13', 13, 'qua', false, 30],
  ['R1: quarta aos 17', 17, 'qua', false, 30],
  ['R1: quarta aos 18', 18, 'qua', false, 30],
  ['R3: estudante adolescente na quarta', 15, 'qua', true, 15],
  ['R1: adolescente no sábado', 15, 'sab', false, 30],
  ['R3: estudante adulto', 20, 'sab', true, 15],
  ['R3: idade 59', 59, 'sab', false, 30],
  ['R3: idade 60', 60, 'sab', false, 15],
  ['R3: idade 61', 61, 'sab', false, 15],
  ['R4: idoso estudante', 61, 'sab', true, 15],
  ['R5: inteira na terça', 30, 'ter', false, 24],
  ['R5: estudante na terça', 20, 'ter', true, 12],
  ['R5: idoso na terça', 61, 'ter', false, 12],
  ['R4/R5: idoso estudante na terça', 61, 'ter', true, 12],
  ['R5: criança na terça', 1, 'ter', false, 0],
  ['R6: idade máxima', 120, 'sab', false, 15],
  ['R1: domingo', 30, 'dom', false, 30],
  ['R1: segunda', 30, 'seg', false, 30],
  ['R1: quinta', 30, 'qui', false, 30],
  ['R1: sexta', 30, 'sex', false, 30],
];
for (const [nome, idade, dia, estudante, esperado] of casos) {
  test(nome, () => assert.equal(precoIngresso(idade, dia, estudante), esperado));
}
for (const idade of [-1, 121, 25.5, '25', NaN, Infinity, null, undefined]) {
  test(`R6: rejeita idade ${String(idade)}`, () => {
    assert.throws(() => precoIngresso(idade, 'sab', false));
  });
}
for (const dia of ['terca', 'segunda', 'TER', '', null, undefined]) {
  test(`R6: rejeita dia ${String(dia)}`, () => {
    assert.throws(() => precoIngresso(30, dia, false));
  });
}
