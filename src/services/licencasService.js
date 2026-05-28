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
  const hoje = new Date();

  hoje.setHours(0, 0, 0, 0);

  return licencas.filter(licenca => {
    if(licenca.status.toLowerCase() !== "ativa") return false;

    const partes = licenca.expiracao.split("-");
    const ano = partes[0];
    const mes = partes[1];
    const dia = partes[2];

    const dataExpiracao = new Date (ano, mes - 1, dia);
    const diffTempo = dataExpiracao - hoje;

    const diasParaExpirar = Math.floor(diffTempo / (1000 * 60 * 60 * 24));

    return diasParaExpirar >= 0 && diasParaExpirar <= dias; 
  }).map(licenca => {
    const partes = licenca.expiracao.split("-");
    const ano = partes[0];
    const mes = partes[1];
    const dia = partes[2];

    const dataExpiracao = new Date (ano, mes - 1, dia);
    const diffTempo =  dataExpiracao - hoje;
    const diasParaExpirar = Math.floor(diffTempo / (1000 * 60 * 60 * 24));
    
    licenca.diasParaExpirar = diasParaExpirar;
    return licenca
  }).sort((x, y) => x.expiracao.localeCompare(y.expiracao))
}

function gerarResumo() {
  const resumo = {
    totalLicencas: licencas.length,
    porStatus: {
      ativa: 0,
      expirada: 0,
      suspensa: 0,
    },
    receitaMensalAtiva: 0,
  };

  licencas.forEach(licenca => {
    const status = licenca.status.toLowerCase();

    if(resumo.porStatus.hasOwnProperty(status)){
      resumo.porStatus[status]++;
    }

    if(status === "ativa"){
      resumo.receitaMensalAtiva += licenca.valorMensal;
    }
  });
  resumo.receitaMensalAtiva = Math.round(resumo.receitaMensalAtiva * 100) / 100;

  return resumo;
}

module.exports = {
  buscarLicencaPorId,
  gerarResumo,
  listarLicencas,
  listarLicencasVencendo,
};
