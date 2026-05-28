/**
 * Testes automatizados para licencasService.js
 * Usa apenas o módulo nativo `assert` do Node.js — sem dependências externas.
 *
 * Execute com:
 *   node src/tests/licencasService.test.js
 */

const assert = require("assert");
const {listarLicencas, buscarLicencaPorId, listarLicencasVencendo, gerarResumo} = require("../src/services/licencasService");

let passed = 0;
let failed = 0;

function test(descricao, fn) {
  try {
    fn();
    console.log(`${descricao}`);
    passed++;
  } catch (err) {
    console.error(`${descricao}`);
    console.error(`${err.message}`);
    failed++;
  }
}

function describe(nome, fn) {
  console.log(`\n${nome}`);
  fn();
}

describe("listarLicencas()", () => {
  test("retorna todas as licenças sem filtros", () => {
    const resultado = listarLicencas();
    assert.strictEqual(resultado.length, 5);
  });

  test("filtra por status=ativa", () => {
    const resultado = listarLicencas({ status: "ativa" });
    assert.ok(resultado.length > 0);
    resultado.forEach((l) => assert.strictEqual(l.status, "ativa"));
  });

  test("filtra por status=expirada", () => {
    const resultado = listarLicencas({ status: "expirada" });
    assert.strictEqual(resultado.length, 1);
    assert.strictEqual(resultado[0].id, 2);
  });

  test("filtra por status=suspensa", () => {
    const resultado = listarLicencas({ status: "suspensa" });
    assert.strictEqual(resultado.length, 1);
    assert.strictEqual(resultado[0].id, 4);
  });

  test("filtra por produto=VMS Pro", () => {
    const resultado = listarLicencas({ produto: "VMS Pro" });
    assert.ok(resultado.length > 0);
    resultado.forEach((l) =>
      assert.strictEqual(l.produto.toLowerCase(), "vms pro")
    );
  });

  test("filtra por status e produto combinados", () => {
    const resultado = listarLicencas({ status: "ativa", produto: "VMS Pro" });
    resultado.forEach((l) => {
      assert.strictEqual(l.status, "ativa");
      assert.strictEqual(l.produto.toLowerCase(), "vms pro");
    });
  });

  test("retorna array vazio quando nenhuma licença bate o filtro", () => {
    const resultado = listarLicencas({ status: "ativa", produto: "ProdutoX" });
    assert.strictEqual(resultado.length, 0);
  });

  test("diferencial | filtra por plano=starter", () => {
    const resultado = listarLicencas({ plano: "starter" });
    assert.ok(resultado.length > 0);
    resultado.forEach((l) => assert.strictEqual(l.plano, "starter"));
  });

  test("diferencial | filtra por renovacaoAuto=true", () => {
    const resultado = listarLicencas({ renovacaoAuto: "true" });
    assert.ok(resultado.length > 0);
    resultado.forEach((l) => assert.strictEqual(l.renovacaoAuto, true));
  });

  test("diferencial | filtra por renovacaoAuto=false", () => {
    const resultado = listarLicencas({ renovacaoAuto: "false" });
    assert.ok(resultado.length > 0);
    resultado.forEach((l) => assert.strictEqual(l.renovacaoAuto, false));
  });

  test("diferencial | inclui percentualUso em cada licença", () => {
    const resultado = listarLicencas();
    resultado.forEach((l) => {
      assert.ok(
        "percentualUso" in l,
        `Licença ${l.id} não tem percentualUso`
      );
    });
  });
});

describe("buscarLicencaPorId()", () => {
  test("retorna a licença correta para id=1", () => {
    const licenca = buscarLicencaPorId(1);
    assert.ok(licenca !== null);
    assert.strictEqual(licenca.id, 1);
    assert.strictEqual(licenca.cliente, "Empresa A");
  });

  test("retorna null para id inexistente", () => {
    const licenca = buscarLicencaPorId(999);
    assert.strictEqual(licenca, null);
  });

  test("diferencial | inclui percentualUso", () => {
    const licenca = buscarLicencaPorId(1);
    assert.ok("percentualUso" in licenca);
    assert.strictEqual(licenca.percentualUso, 90.63);
  });
});

describe("listarLicencasVencendo()", () => {
  test("retorna array (pode ser vazio) sem lançar erro", () => {
    const resultado = listarLicencasVencendo(30);
    assert.ok(Array.isArray(resultado));
  });

  test("todos os itens retornados são ativas", () => {
    const resultado = listarLicencasVencendo(365);
    resultado.forEach((l) => assert.strictEqual(l.status, "ativa"));
  });

  test("todos os itens têm diasParaExpirar >= 0", () => {
    const resultado = listarLicencasVencendo(365);
    resultado.forEach((l) =>
      assert.ok(
        l.diasParaExpirar >= 0,
        `diasParaExpirar=${l.diasParaExpirar} é negativo`
      )
    );
  });

  test("todos os itens respeitam o limite de dias informado", () => {
    const dias = 60;
    const resultado = listarLicencasVencendo(dias);
    resultado.forEach((l) =>
      assert.ok(
        l.diasParaExpirar <= dias,
        `diasParaExpirar=${l.diasParaExpirar} > ${dias}`
      )
    );
  });

  test("retorna array vazio quando dias=0 e nada expira hoje", () => {
    const resultado = listarLicencasVencendo(0);
    assert.ok(Array.isArray(resultado));
  });

  test("diferencial | resultado está ordenado por diasParaExpirar crescente", () => {
    const resultado = listarLicencasVencendo(365);
    for (let i = 1; i < resultado.length; i++) {
      assert.ok(
        resultado[i].diasParaExpirar >= resultado[i - 1].diasParaExpirar,
        "Resultado não está ordenado por diasParaExpirar"
      );
    }
  });

  test("diferencial | inclui percentualUso", () => {
    const resultado = listarLicencasVencendo(365);
    resultado.forEach((l) =>
      assert.ok("percentualUso" in l, `Licença ${l.id} não tem percentualUso`)
    );
  });
});


describe("gerarResumo()", () => {
  const resumo = gerarResumo();

  test("totalLicencas é 5", () => {
    assert.strictEqual(resumo.totalLicencas, 5);
  });

  test("porStatus.ativa é 3", () => {
    assert.strictEqual(resumo.porStatus.ativa, 3);
  });

  test("porStatus.expirada é 1", () => {
    assert.strictEqual(resumo.porStatus.expirada, 1);
  });

  test("porStatus.suspensa é 1", () => {
    assert.strictEqual(resumo.porStatus.suspensa, 1);
  });

  test("receitaMensalAtiva corresponde à soma das ativas (1299.9 + 2399.9 + 399.9)", () => {
    assert.strictEqual(resumo.receitaMensalAtiva, 4099.7);
  });

  test("porStatus soma o total de licenças", () => {
    const total = resumo.porStatus.ativa + resumo.porStatus.expirada + resumo.porStatus.suspensa;
    assert.strictEqual(total, resumo.totalLicencas);
  });
});

console.log(`\n${"─".repeat(50)}\nResultado: ${passed} passou, ${failed} falhou\n`);

if (failed > 0) process.exit(1);