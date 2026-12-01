const test = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

// Validação do dia da semana
test("Deve lançar erro para dia da semana inválido", () => {
    assert.throws(() => precoIngresso(25, "segunda", false), Error);
});

test("Deve lançar erro para dia vazio", () => {
    assert.throws(() => precoIngresso(25, "", false), Error);
});

test("Deve lançar erro para dia indefinido", () => {
    assert.throws(() => precoIngresso(25, undefined, false), Error);
});

test("Deve validar o dia antes de aplicar a gratuidade", () => {
    assert.throws(() => precoIngresso(1, "invalido", false), Error);
});

test("Deve aceitar ter sem aplicar desconto", () => {
    assert.equal(precoIngresso(25, "ter", false), 30);
});

test("Deve aceitar todos os dias presentes no código", () => {
    const dias = ["dom", "seg", "terca", "qua", "qui", "sex", "sab"];

    for (const dia of dias) {
        const esperado = dia === "terca" ? 24 : 30;
        assert.equal(precoIngresso(25, dia, false), esperado);
    }
});

// Gratuidade para idade menor que 2
test("Criança de 0 anos não paga", () => {
    assert.equal(precoIngresso(0, "sab", false), 0);
});

test("Criança de 1 ano não paga", () => {
    assert.equal(precoIngresso(1, "sab", false), 0);
});

test("Criança de 2 anos paga inteira", () => {
    assert.equal(precoIngresso(2, "sab", false), 30);
});

test("Criança de 3 anos paga inteira", () => {
    assert.equal(precoIngresso(3, "sab", false), 30);
});

test("Idade negativa retorna zero conforme o código", () => {
    assert.equal(precoIngresso(-1, "sab", false), 0);
});

test("Gratuidade tem prioridade sobre desconto de estudante", () => {
    assert.equal(precoIngresso(1, "sab", true), 0);
});

test("Gratuidade tem prioridade sobre desconto de terça-feira", () => {
    assert.equal(precoIngresso(1, "terca", false), 0);
});

// Promoção adolescente de quarta-feira
test("Pessoa de 12 anos não recebe promoção de quarta-feira", () => {
    assert.equal(precoIngresso(12, "qua", false), 30);
});

test("Pessoa de 13 anos recebe promoção de quarta-feira", () => {
    assert.equal(precoIngresso(13, "qua", false), 10);
});

test("Pessoa de 14 anos recebe promoção de quarta-feira", () => {
    assert.equal(precoIngresso(14, "qua", false), 10);
});

test("Pessoa de 15 anos recebe promoção de quarta-feira", () => {
    assert.equal(precoIngresso(15, "qua", false), 10);
});

test("Pessoa de 16 anos recebe promoção de quarta-feira", () => {
    assert.equal(precoIngresso(16, "qua", false), 10);
});

test("Pessoa de 17 anos recebe promoção de quarta-feira", () => {
    assert.equal(precoIngresso(17, "qua", false), 10);
});

test("Pessoa de 18 anos não recebe promoção de quarta-feira", () => {
    assert.equal(precoIngresso(18, "qua", false), 30);
});

test("Adolescente fora da quarta-feira paga inteira", () => {
    assert.equal(precoIngresso(15, "seg", false), 30);
});

test("Adolescente estudante na quarta-feira paga R$ 10", () => {
    assert.equal(precoIngresso(15, "qua", true), 10);
});

test("Adolescente estudante fora da quarta-feira paga meia", () => {
    assert.equal(precoIngresso(15, "seg", true), 15);
});

// Preço integral e desconto de estudante
test("Adulto não estudante paga inteira", () => {
    assert.equal(precoIngresso(30, "sex", false), 30);
});

test("Adulto estudante paga meia", () => {
    assert.equal(precoIngresso(30, "sex", true), 15);
});

test("Criança de 2 anos estudante paga meia", () => {
    assert.equal(precoIngresso(2, "sab", true), 15);
});

test("Estudante de 12 anos na quarta-feira paga meia", () => {
    assert.equal(precoIngresso(12, "qua", true), 15);
});

test("Estudante de 18 anos na quarta-feira paga meia", () => {
    assert.equal(precoIngresso(18, "qua", true), 15);
});

// Desconto para idade superior a 60 anos
test("Pessoa de 59 anos paga inteira", () => {
    assert.equal(precoIngresso(59, "sab", false), 30);
});

test("Pessoa de 60 anos paga inteira", () => {
    assert.equal(precoIngresso(60, "sab", false), 30);
});

test("Pessoa de 61 anos paga meia", () => {
    assert.equal(precoIngresso(61, "sab", false), 15);
});

test("Pessoa de 62 anos paga meia", () => {
    assert.equal(precoIngresso(62, "sab", false), 15);
});

test("Estudante de 59 anos paga R$ 15", () => {
    assert.equal(precoIngresso(59, "sab", true), 15);
});

test("Estudante de 60 anos paga R$ 15", () => {
    assert.equal(precoIngresso(60, "sab", true), 15);
});

test("Estudante de 61 anos acumula os dois descontos", () => {
    assert.equal(precoIngresso(61, "sab", true), 7.5);
});

test("Pessoa acima de 60 anos na quarta-feira paga meia", () => {
    assert.equal(precoIngresso(70, "qua", false), 15);
});

// Desconto de terça-feira
test("Adulto na terca paga R$ 24", () => {
    assert.equal(precoIngresso(30, "terca", false), 24);
});

test("Estudante na terca paga R$ 12", () => {
    assert.equal(precoIngresso(30, "terca", true), 12);
});

test("Pessoa de 60 anos na terca paga R$ 24", () => {
    assert.equal(precoIngresso(60, "terca", false), 24);
});

test("Pessoa de 61 anos na terca paga R$ 12", () => {
    assert.equal(precoIngresso(61, "terca", false), 12);
});

test("Estudante de 60 anos na terca paga R$ 12", () => {
    assert.equal(precoIngresso(60, "terca", true), 12);
});

test("Estudante de 61 anos na terca paga R$ 6", () => {
    assert.equal(precoIngresso(61, "terca", true), 6);
});

test("Adolescente na terca paga R$ 24", () => {
    assert.equal(precoIngresso(15, "terca", false), 24);
});

test("Adolescente estudante na terca paga R$ 12", () => {
    assert.equal(precoIngresso(15, "terca", true), 12);
});

test("Estudante no dia ter não recebe desconto de terça", () => {
    assert.equal(precoIngresso(30, "ter", true), 15);
});

test("Idoso estudante no dia ter paga R$ 7,50", () => {
    assert.equal(precoIngresso(70, "ter", true), 7.5);
});

// Todas as combinações dos três descontos
test("Sem desconto de estudante, idade ou terça-feira", () => {
    assert.equal(precoIngresso(30, "seg", false), 30);
});

test("Somente desconto de estudante", () => {
    assert.equal(precoIngresso(30, "seg", true), 15);
});

test("Somente desconto de idade", () => {
    assert.equal(precoIngresso(70, "seg", false), 15);
});

test("Somente desconto de terça-feira", () => {
    assert.equal(precoIngresso(30, "terca", false), 24);
});

test("Descontos de estudante e idade", () => {
    assert.equal(precoIngresso(70, "seg", true), 7.5);
});

test("Descontos de estudante e terça-feira", () => {
    assert.equal(precoIngresso(30, "terca", true), 12);
});

test("Descontos de idade e terça-feira", () => {
    assert.equal(precoIngresso(70, "terca", false), 12);
});

test("Descontos de estudante, idade e terça-feira", () => {
    assert.equal(precoIngresso(70, "terca", true), 6);
});

// Retorno e arredondamento
test("Deve retornar um número", () => {
    assert.equal(typeof precoIngresso(30, "sab", false), "number");
});

test("Deve retornar corretamente um preço decimal", () => {
    assert.equal(precoIngresso(70, "sab", true), 7.5);
});

test("Deve retornar corretamente o preço após descontos acumulados", () => {
    assert.equal(precoIngresso(70, "terca", true), 6);
});