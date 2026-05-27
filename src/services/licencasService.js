const licencas = require("../data/licencas");

function listarLicencas(filtros = {}) {
  // TODO: aplicar filtros opcionais por status e produto.
  // Exemplo: /licencas?status=ativa&produto=VMS Pro
  return licencas;
}

function buscarLicencaPorId(id) {
  // TODO: retornar a licenca com o ID informado.
  return null;
}

function listarLicencasVencendo(dias) {
  // TODO: retornar apenas licencas ativas que vencem nos proximos "dias".
  // O retorno deve incluir o campo calculado "diasParaExpirar".
  return [];
}

function gerarResumo() {
  // TODO: calcular os valores abaixo usando o array de licencas.
  return {
    totalLicencas: 0,
    porStatus: {
      ativa: 0,
      expirada: 0,
      suspensa: 0,
    },
    receitaMensalAtiva: 0,
  };
}

module.exports = {
  buscarLicencaPorId,
  gerarResumo,
  listarLicencas,
  listarLicencasVencendo,
};
