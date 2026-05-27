const licencas = require("../data/licencas");

function listarLicencas(filtros = {}) {
  const { status, produto, cliente, recurso, esgotandoCanais } = filtros;

  return licencas.filter(licenca => {
    if(status && licenca.status.toLowerCase() !== status.toLowerCase()) return false;
    if(produto && licenca.produto.toLowerCase() !== produto.toLowerCase()) return false;
    if(cliente && !licenca.cliente.toLowerCase().includes(cliente.toLowerCase())) return false;
    if(recurso && !licenca.recursos().includes(licenca.toLowerCase())) return false;
    if(esgotandoCanais === true || esgotandoCanais === "true"){
      const taxaUso = licenca.canaisEmUso / licenca.quantidadeCanais;
      if (taxaUso < 0.9) return false;
    }
    return true;
  });
}

function buscarLicencaPorId(id) {
  const idLicenca = licencas.find(licenca => licenca.id === Number(id))

  return idLicenca || null;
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
