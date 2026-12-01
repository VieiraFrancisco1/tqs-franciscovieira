const test = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

// R1 - Preço da entrada inteira

test("Adulto no domingo deve pagar R$ 30", () => {
    assert.equal(precoIngresso(30, "dom", false), 30);
});

test("Adulto na segunda-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(30, "seg", false), 30);
});

test("Adulto na quarta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(30, "qua", false), 30);
});

test("Adulto na quinta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(30, "qui", false), 30);
});

test("Adulto na sexta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(30, "sex", false), 30);
});

test("Adulto no sábado deve pagar R$ 30", () => {
    assert.equal(precoIngresso(30, "sab", false), 30);
});

// R2 - Gratuidade e valores de fronteira

test("Criança de 0 anos deve pagar R$ 0", () => {
    assert.equal(precoIngresso(0, "sab", false), 0);
});

test("Criança de 1 ano deve pagar R$ 0", () => {
    assert.equal(precoIngresso(1, "sab", false), 0);
});

test("Criança de 2 anos deve pagar R$ 0", () => {
    assert.equal(precoIngresso(2, "sab", false), 0);
});

test("Criança de 3 anos não estudante deve pagar R$ 30", () => {
    assert.equal(precoIngresso(3, "sab", false), 30);
});

test("Criança estudante de 1 ano deve pagar R$ 0", () => {
    assert.equal(precoIngresso(1, "sab", true), 0);
});

test("Criança estudante de 2 anos deve pagar R$ 0", () => {
    assert.equal(precoIngresso(2, "sab", true), 0);
});

test("Criança estudante de 3 anos deve pagar R$ 15", () => {
    assert.equal(precoIngresso(3, "sab", true), 15);
});

test("Criança de 0 anos na terça-feira deve pagar R$ 0", () => {
    assert.equal(precoIngresso(0, "ter", false), 0);
});

test("Criança de 2 anos na terça-feira deve pagar R$ 0", () => {
    assert.equal(precoIngresso(2, "ter", false), 0);
});

test("Criança estudante de 2 anos na terça-feira deve pagar R$ 0", () => {
    assert.equal(precoIngresso(2, "ter", true), 0);
});

// R3 - Meia-entrada para estudantes e idosos

test("Estudante adulto deve pagar R$ 15", () => {
    assert.equal(precoIngresso(25, "sab", true), 15);
});

test("Pessoa de 59 anos não estudante deve pagar R$ 30", () => {
    assert.equal(precoIngresso(59, "sab", false), 30);
});

test("Pessoa de 60 anos não estudante deve pagar R$ 15", () => {
    assert.equal(precoIngresso(60, "sab", false), 15);
});

test("Pessoa de 61 anos não estudante deve pagar R$ 15", () => {
    assert.equal(precoIngresso(61, "sab", false), 15);
});

test("Pessoa de 119 anos deve pagar R$ 15", () => {
    assert.equal(precoIngresso(119, "sab", false), 15);
});

test("Pessoa de 120 anos deve pagar R$ 15", () => {
    assert.equal(precoIngresso(120, "sab", false), 15);
});

test("Estudante de 59 anos deve pagar R$ 15", () => {
    assert.equal(precoIngresso(59, "sab", true), 15);
});

// R4 - Meia-entrada não cumulativa

test("Estudante de 60 anos deve pagar apenas uma meia-entrada", () => {
    assert.equal(precoIngresso(60, "sab", true), 15);
});

test("Estudante de 61 anos deve pagar apenas uma meia-entrada", () => {
    assert.equal(precoIngresso(61, "sab", true), 15);
});

test("Estudante de 80 anos não deve acumular meias-entradas", () => {
    assert.equal(precoIngresso(80, "sab", true), 15);
});

test("Estudante de 120 anos deve pagar R$ 15", () => {
    assert.equal(precoIngresso(120, "sab", true), 15);
});

// R5 - Desconto de 20% na terça-feira

test("Adulto na terça-feira deve pagar R$ 24", () => {
    assert.equal(precoIngresso(30, "ter", false), 24);
});

test("Estudante na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(25, "ter", true), 12);
});

test("Criança de 3 anos na terça-feira deve pagar R$ 24", () => {
    assert.equal(precoIngresso(3, "ter", false), 24);
});

test("Criança estudante de 3 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(3, "ter", true), 12);
});

test("Pessoa de 59 anos na terça-feira deve pagar R$ 24", () => {
    assert.equal(precoIngresso(59, "ter", false), 24);
});

test("Pessoa de 60 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(60, "ter", false), 12);
});

test("Pessoa de 61 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(61, "ter", false), 12);
});

test("Estudante de 60 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(60, "ter", true), 12);
});

test("Estudante de 61 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(61, "ter", true), 12);
});

test("Estudante de 80 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(80, "ter", true), 12);
});

test("Pessoa de 120 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(120, "ter", false), 12);
});

test("Estudante de 120 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(120, "ter", true), 12);
});

// Verificação da promoção de quarta-feira não prevista
// pela especificação, incluindo todas as fronteiras.

test("Adolescente de 12 anos na quarta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(12, "qua", false), 30);
});

test("Adolescente de 13 anos na quarta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(13, "qua", false), 30);
});

test("Adolescente de 15 anos na quarta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(15, "qua", false), 30);
});

test("Adolescente de 17 anos na quarta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(17, "qua", false), 30);
});

test("Pessoa de 18 anos na quarta-feira deve pagar R$ 30", () => {
    assert.equal(precoIngresso(18, "qua", false), 30);
});

test("Estudante de 12 anos na quarta-feira deve pagar R$ 15", () => {
    assert.equal(precoIngresso(12, "qua", true), 15);
});

test("Estudante de 13 anos na quarta-feira deve pagar R$ 15", () => {
    assert.equal(precoIngresso(13, "qua", true), 15);
});

test("Estudante de 15 anos na quarta-feira deve pagar R$ 15", () => {
    assert.equal(precoIngresso(15, "qua", true), 15);
});

test("Estudante de 17 anos na quarta-feira deve pagar R$ 15", () => {
    assert.equal(precoIngresso(17, "qua", true), 15);
});

test("Estudante de 18 anos na quarta-feira deve pagar R$ 15", () => {
    assert.equal(precoIngresso(18, "qua", true), 15);
});

test("Adolescente de 15 anos no sábado deve pagar R$ 30", () => {
    assert.equal(precoIngresso(15, "sab", false), 30);
});

test("Estudante de 15 anos no sábado deve pagar R$ 15", () => {
    assert.equal(precoIngresso(15, "sab", true), 15);
});

test("Adolescente de 15 anos na terça-feira deve pagar R$ 24", () => {
    assert.equal(precoIngresso(15, "ter", false), 24);
});

test("Estudante de 15 anos na terça-feira deve pagar R$ 12", () => {
    assert.equal(precoIngresso(15, "ter", true), 12);
});

// R6 - Validação da idade

test("Deve lançar erro para idade -1", () => {
    assert.throws(() => precoIngresso(-1, "sab", false), Error);
});

test("Deve lançar erro para idade negativa distante da fronteira", () => {
    assert.throws(() => precoIngresso(-20, "sab", false), Error);
});

test("Deve lançar erro para idade 121", () => {
    assert.throws(() => precoIngresso(121, "sab", false), Error);
});

test("Deve lançar erro para idade 150", () => {
    assert.throws(() => precoIngresso(150, "sab", false), Error);
});

test("Deve lançar erro para idade fracionária abaixo de 2", () => {
    assert.throws(() => precoIngresso(1.5, "sab", false), Error);
});

test("Deve lançar erro para idade fracionária acima de 2", () => {
    assert.throws(() => precoIngresso(2.5, "sab", false), Error);
});

test("Deve lançar erro para idade fracionária de adolescente na quarta-feira", () => {
    assert.throws(() => precoIngresso(15.5, "qua", false), Error);
});

test("Deve lançar erro para idade fracionária próxima de 60", () => {
    assert.throws(() => precoIngresso(59.5, "sab", false), Error);
});

test("Deve lançar erro para idade fracionária acima de 60", () => {
    assert.throws(() => precoIngresso(60.5, "sab", false), Error);
});

test("Deve lançar erro para idade fracionária acima de 120", () => {
    assert.throws(() => precoIngresso(120.5, "sab", false), Error);
});

test("Deve lançar erro para idade informada como texto numérico", () => {
    assert.throws(() => precoIngresso("25", "sab", false), Error);
});

test("Deve lançar erro para idade informada como texto não numérico", () => {
    assert.throws(() => precoIngresso("adulto", "sab", false), Error);
});

test("Deve lançar erro para idade informada como texto vazio", () => {
    assert.throws(() => precoIngresso("", "sab", false), Error);
});

test("Deve lançar erro para idade NaN", () => {
    assert.throws(() => precoIngresso(NaN, "sab", false), Error);
});

test("Deve lançar erro para idade Infinity", () => {
    assert.throws(() => precoIngresso(Infinity, "sab", false), Error);
});

test("Deve lançar erro para idade -Infinity", () => {
    assert.throws(() => precoIngresso(-Infinity, "sab", false), Error);
});

test("Deve lançar erro para idade null", () => {
    assert.throws(() => precoIngresso(null, "sab", false), Error);
});

test("Deve lançar erro para idade undefined", () => {
    assert.throws(() => precoIngresso(undefined, "sab", false), Error);
});

test("Deve lançar erro para idade booleana true", () => {
    assert.throws(() => precoIngresso(true, "sab", false), Error);
});

test("Deve lançar erro para idade booleana false", () => {
    assert.throws(() => precoIngresso(false, "sab", false), Error);
});

test("Deve lançar erro para idade informada como objeto", () => {
    assert.throws(() => precoIngresso({}, "sab", false), Error);
});

test("Deve lançar erro para idade informada como array", () => {
    assert.throws(() => precoIngresso([25], "sab", false), Error);
});

test("Deve lançar erro para estudante com idade negativa", () => {
    assert.throws(() => precoIngresso(-1, "sab", true), Error);
});

test("Deve lançar erro para estudante com idade superior a 120", () => {
    assert.throws(() => precoIngresso(121, "sab", true), Error);
});

test("Deve lançar erro para idade inválida na terça-feira", () => {
    assert.throws(() => precoIngresso(-1, "ter", false), Error);
});

// R6 - Validação do dia da semana

test("Deve lançar erro para dia da semana inexistente", () => {
    assert.throws(() => precoIngresso(25, "xyz", false), Error);
});

test("Deve lançar erro para segunda-feira escrita por extenso", () => {
    assert.throws(() => precoIngresso(25, "segunda", false), Error);
});

test("Deve lançar erro para terca, pois apenas ter é válido", () => {
    assert.throws(() => precoIngresso(25, "terca", false), Error);
});

test("Deve lançar erro para terca mesmo quando estudante", () => {
    assert.throws(() => precoIngresso(25, "terca", true), Error);
});

test("Deve lançar erro para terca mesmo quando criança isenta", () => {
    assert.throws(() => precoIngresso(1, "terca", false), Error);
});

test("Deve lançar erro para terça escrita por extenso com cedilha", () => {
    assert.throws(() => precoIngresso(25, "terça", false), Error);
});

test("Deve lançar erro para dia da semana vazio", () => {
    assert.throws(() => precoIngresso(25, "", false), Error);
});

test("Deve lançar erro para dia em letras maiúsculas", () => {
    assert.throws(() => precoIngresso(25, "TER", false), Error);
});

test("Deve lançar erro para dia com espaços", () => {
    assert.throws(() => precoIngresso(25, " ter ", false), Error);
});

test("Deve lançar erro para dia informado como número", () => {
    assert.throws(() => precoIngresso(25, 2, false), Error);
});

test("Deve lançar erro para dia null", () => {
    assert.throws(() => precoIngresso(25, null, false), Error);
});

test("Deve lançar erro para dia undefined", () => {
    assert.throws(() => precoIngresso(25, undefined, false), Error);
});

test("Deve lançar erro para dia booleano", () => {
    assert.throws(() => precoIngresso(25, true, false), Error);
});

test("Deve lançar erro para dia informado como objeto", () => {
    assert.throws(() => precoIngresso(25, {}, false), Error);
});

test("Deve lançar erro para dia informado como array", () => {
    assert.throws(() => precoIngresso(25, ["ter"], false), Error);
});

test("Deve lançar erro para dia inválido mesmo com criança de 0 anos", () => {
    assert.throws(() => precoIngresso(0, "xyz", false), Error);
});

test("Deve lançar erro para dia inválido mesmo com criança de 2 anos", () => {
    assert.throws(() => precoIngresso(2, "xyz", false), Error);
});

test("Deve lançar erro quando idade e dia forem inválidos", () => {
    assert.throws(() => precoIngresso(-1, "xyz", false), Error);
});

// Verificação do tipo e da precisão do retorno

test("O preço retornado deve ser um número", () => {
    assert.equal(typeof precoIngresso(25, "sab", false), "number");
});

test("O preço da meia-entrada deve ser um número", () => {
    assert.equal(typeof precoIngresso(25, "sab", true), "number");
});

test("O preço da gratuidade deve ser um número", () => {
    assert.equal(typeof precoIngresso(1, "sab", false), "number");
});

test("Os preços devem ser finitos e possuir até duas casas decimais", () => {
    const casos = [
        [0, "sab", false],
        [2, "sab", false],
        [25, "sab", false],
        [25, "sab", true],
        [60, "sab", false],
        [61, "sab", true],
        [25, "ter", false],
        [25, "ter", true],
        [61, "ter", true]
    ];

    for (const [idade, dia, estudante] of casos) {
        const preco = precoIngresso(idade, dia, estudante);

        assert.equal(typeof preco, "number");
        assert.ok(Number.isFinite(preco));
        assert.equal(preco, Number(preco.toFixed(2)));
    }
});