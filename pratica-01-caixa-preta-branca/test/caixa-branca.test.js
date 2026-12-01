const test = require('node:test');
const assert = require('node:assert/strict');
const { precoIngresso } = require('../src/ingresso.js');

// Testes de caracterização: os resultados esperados seguem a implementação.
const casos = [
  ['idade abaixo de 2', 1, 'sab', false, 0],
  ['idade igual a 2', 2, 'sab', false, 30],
  ['quarta: abaixo da promoção', 12, 'qua', false, 30],
  ['quarta: início da promoção', 13, 'qua', false, 10],
  ['quarta: fim da promoção', 17, 'qua', false, 10],
  ['quarta: acima da promoção', 18, 'qua', false, 30],
  ['quarta: promoção precede desconto de estudante', 15, 'qua', true, 10],
  ['adolescente em outro dia', 15, 'sab', false, 30],
  ['estudante', 25, 'sab', true, 15],
  ['idade igual a 60', 60, 'sab', false, 30],
  ['idade acima de 60', 61, 'sab', false, 15],
  ['estudante acima de 60', 61, 'sab', true, 7.5],
  ['terca: inteira', 25, 'terca', false, 24],
  ['terca: estudante', 25, 'terca', true, 12],
  ['terca: estudante acima de 60', 61, 'terca', true, 6],
  ['ter: sem desconto', 25, 'ter', false, 30],
  ['idade negativa retorna zero', -1, 'sab', false, 0],
  ['idade acima de 120', 121, 'sab', false, 15],
  ['idade fracionária', 25.5, 'sab', false, 30],
];
for (const [nome, idade, dia, estudante, esperado] of casos) {
  test(nome, () => assert.equal(precoIngresso(idade, dia, estudante), esperado));
}
test('dia não reconhecido lança erro', () => {
  assert.throws(() => precoIngresso(25, 'segunda', false), /Dia da semana inválido/);
});
