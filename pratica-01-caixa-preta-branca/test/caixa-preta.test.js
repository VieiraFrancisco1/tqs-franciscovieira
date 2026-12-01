const test = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

// R1 - Preço da inteira
test("Adulto não estudante paga R$ 30 nos dias sem desconto", () => {
    const dias = ["dom", "seg", "qua", "qui", "sex", "sab"];

    for (const dia of dias) {
        assert.equal(precoIngresso(30, dia, false), 30);
    }
});

// R2 - Gratuidade para crianças de até 2 anos
test("Criança de 0 anos não paga", () => {
    assert.equal(precoIngresso(0, "sab", false), 0);
});

test("Criança de 1 ano não paga", () => {
    assert.equal(precoIngresso(1, "sab", false), 0);
});

test("Criança de 2 anos não paga", () => {
    assert.equal(precoIngresso(2, "sab", false), 0);
});

test("Criança de 3 anos não estudante paga inteira", () => {
    assert.equal(precoIngresso(3, "sab", false), 30);
});

test("Gratuidade prevalece em todos os dias e condições de estudante", () => {
    const dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

    for (const idade of [0, 1, 2]) {
        for (const dia of dias) {
            for (const estudante of [true, false]) {
                assert.equal(precoIngresso(idade, dia, estudante), 0);
            }
        }
    }
});

// R3 - Meia-entrada para estudantes e idosos
test("Estudante paga R$ 15", () => {
    assert.equal(precoIngresso(20, "sab", true), 15);
});

test("Estudante de 3 anos paga meia-entrada", () => {
    assert.equal(precoIngresso(3, "sab", true), 15);
});

test("Pessoa de 59 anos não estudante paga inteira", () => {
    assert.equal(precoIngresso(59, "sab", false), 30);
});

test("Pessoa de 59 anos estudante paga meia-entrada", () => {
    assert.equal(precoIngresso(59, "sab", true), 15);
});

test("Pessoa de 60 anos paga meia-entrada", () => {
    assert.equal(precoIngresso(60, "sab", false), 15);
});

test("Pessoa de 61 anos paga meia-entrada", () => {
    assert.equal(precoIngresso(61, "sab", false), 15);
});

test("Pessoa de 119 anos paga meia-entrada", () => {
    assert.equal(precoIngresso(119, "sab", false), 15);
});

test("Pessoa de 120 anos possui idade válida e paga meia-entrada", () => {
    assert.equal(precoIngresso(120, "sab", false), 15);
});

// R4 - Meia-entrada não cumulativa
test("Estudante de 60 anos recebe apenas uma meia-entrada", () => {
    assert.equal(precoIngresso(60, "sab", true), 15);
});

test("Estudante acima de 60 anos recebe apenas uma meia-entrada", () => {
    assert.equal(precoIngresso(70, "sab", true), 15);
});

test("Estudante de 120 anos recebe apenas uma meia-entrada", () => {
    assert.equal(precoIngresso(120, "sab", true), 15);
});

// R5 - Desconto de 20% às terças-feiras
test("Adulto não estudante paga R$ 24 na terça-feira", () => {
    assert.equal(precoIngresso(30, "ter", false), 24);
});

test("Estudante paga R$ 12 na terça-feira", () => {
    assert.equal(precoIngresso(20, "ter", true), 12);
});

test("Idoso paga R$ 12 na terça-feira", () => {
    assert.equal(precoIngresso(60, "ter", false), 12);
});

test("Idoso estudante paga R$ 12 na terça-feira", () => {
    assert.equal(precoIngresso(60, "ter", true), 12);
});

test("Criança de 3 anos não estudante paga R$ 24 na terça-feira", () => {
    assert.equal(precoIngresso(3, "ter", false), 24);
});

test("Pessoa de 59 anos não estudante paga R$ 24 na terça-feira", () => {
    assert.equal(precoIngresso(59, "ter", false), 24);
});

test("Pessoa de 120 anos paga R$ 12 na terça-feira", () => {
    assert.equal(precoIngresso(120, "ter", false), 12);
});

test("Desconto de 20% não é aplicado nos demais dias", () => {
    const dias = ["dom", "seg", "qua", "qui", "sex", "sab"];

    for (const dia of dias) {
        assert.equal(precoIngresso(30, dia, false), 30);
        assert.equal(precoIngresso(30, dia, true), 15);
        assert.equal(precoIngresso(60, dia, false), 15);
        assert.equal(precoIngresso(60, dia, true), 15);
    }
});

// R6 - Validação da idade
const idadesInvalidas = [
    -1,
    -10,
    121,
    150,
    0.5,
    1.5,
    2.5,
    59.5,
    60.5,
    119.5,
    120.5,
    NaN,
    Infinity,
    -Infinity,
    "30",
    "0",
    "",
    null,
    undefined,
    true,
    false,
    [],
    {},
    30n
];

for (const [indice, idade] of idadesInvalidas.entries()) {
    test(`Idade inválida ${indice + 1}: ${String(idade)}`, () => {
        assert.throws(() => precoIngresso(idade, "sab", false));
    });
}

// R6 - Validação do dia da semana
const diasInvalidos = [
    "segunda",
    "terça",
    "sábado",
    "domingo",
    "SEG",
    "TER",
    "Sab",
    " seg",
    "sab ",
    "feriado",
    "segunda-feira",
    "",
    null,
    undefined,
    0,
    1,
    7,
    true,
    false,
    [],
    {},
    ["ter"]
];

for (const [indice, dia] of diasInvalidos.entries()) {
    test(`Dia inválido ${indice + 1}: ${String(dia)}`, () => {
        assert.throws(() => precoIngresso(30, dia, false));
    });
}

// Validação deve ocorrer mesmo quando existe gratuidade
test("Dia inválido gera erro mesmo para criança com gratuidade", () => {
    assert.throws(() => precoIngresso(0, "invalido", false));
    assert.throws(() => precoIngresso(2, "invalido", true));
});

test("Idade negativa gera erro em vez de gratuidade", () => {
    assert.throws(() => precoIngresso(-1, "ter", false));
});

test("Idade acima de 120 gera erro em vez de meia-entrada", () => {
    assert.throws(() => precoIngresso(121, "ter", true));
});

test("Idade e dia inválidos simultaneamente geram erro", () => {
    assert.throws(() => precoIngresso(-1, "invalido", false));
});

test("Ausência dos argumentos obrigatórios gera erro", () => {
    assert.throws(() => precoIngresso());
    assert.throws(() => precoIngresso(30));
});

// Verificação de todas as combinações válidas da interface
test("Todas as idades, dias e condições de estudante retornam o preço correto", () => {
    const dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

    for (let idade = 0; idade <= 120; idade++) {
        for (const dia of dias) {
            for (const estudante of [true, false]) {
                let esperado;

                if (idade <= 2) {
                    esperado = 0;
                } else if (estudante || idade >= 60) {
                    esperado = dia === "ter" ? 12 : 15;
                } else {
                    esperado = dia === "ter" ? 24 : 30;
                }

                const resultado = precoIngresso(idade, dia, estudante);
                const contexto = `idade=${idade}, dia=${dia}, estudante=${estudante}`;

                assert.equal(typeof resultado, "number", contexto);
                assert.ok(Number.isFinite(resultado), contexto);
                assert.equal(resultado, esperado, contexto);
                assert.equal(Number(resultado.toFixed(2)), resultado, contexto);
            }
        }
    }
});