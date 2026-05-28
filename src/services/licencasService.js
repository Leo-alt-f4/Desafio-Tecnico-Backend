const licencas = require("../data/licencas");

function listarLicencas(filtros = {}) {
  const { status, produto, plano, cliente, recurso, renovacaoAuto, esgotandoCanais } = filtros;

  const licencasFiltradas = licencas.filter(licenca => {
  if(status && licenca.status.toLowerCase() !== status.toLowerCase()) return false;
  if(produto && licenca.produto.toLowerCase() !== produto.toLowerCase()) return false;
  if(plano && licenca.plano.toLowerCase() !== plano.toLowerCase()) return false;
  if(cliente && !licenca.cliente.toLowerCase().includes(cliente.toLowerCase())) return false;
  if(recurso && !licenca.recursos.some(r => r.toLowerCase() === recurso.toLowerCase())) return false;
  
  if(renovacaoAuto !== undefined) {
    const filtroVF = renovacaoAuto === true || renovacaoAuto === "true";
    if(licenca.renovacaoAuto !== filtroVF) return false;
  }
  if(esgotandoCanais === true || esgotandoCanais === "true"){
    const taxaUso = licenca.canaisEmUso / licenca.quantidadeCanais;
    if (taxaUso < 0.9) return false;
  }
  return true;
  });

  return licencasFiltradas.map(licenca => {
    const calcPercent = ((licenca.canaisEmUso / licenca.quantidadeCanais) * 100).toFixed(2);
    const licencaComPercentual = Object.assign({}, licenca);

    licencaComPercentual.percentualUso = Number(calcPercent);
    return licencaComPercentual;
  });
}

function buscarLicencaPorId(id) {
  const idLicenca = licencas.find(licenca => licenca.id === Number(id))

  if (!idLicenca) return null;
  const calcPercent = ((idLicenca.canaisEmUso / idLicenca.quantidadeCanais) * 100).toFixed(2);
  
  return Object.assign({}, idLicenca, { percentualUso: Number(calcPercent) });
}

function listarLicencasVencendo(dias) {
  const hoje = new Date();

  hoje.setHours(0, 0, 0, 0);

  return licencas.filter(licenca => {
    if(licenca.status.toLowerCase() !== "ativa") return false;

    const [ano, mes, dia] = licenca.expiracao.split("-");
    const dataExpiracao = new Date (ano, mes - 1, dia);
    const diffTempo = dataExpiracao - hoje;

    const diasParaExpirar = Math.floor(diffTempo / (1000 * 60 * 60 * 24));

    return diasParaExpirar >= 0 && diasParaExpirar <= dias; 
  }).map(licenca => {
    const [ano, mes, dia] = licenca.expiracao.split("-");

    const dataExpiracao = new Date (ano, mes - 1, dia);
    const diffTempo =  dataExpiracao - hoje;
    const diasParaExpirar = Math.floor(diffTempo / (1000 * 60 * 60 * 24));
    
    licenca.diasParaExpirar = diasParaExpirar;

    const calcPercent = ((licenca.canaisEmUso / licenca.quantidadeCanais) * 100).toFixed(2);
    return licenca, Object.assign({}, licenca, { percentualUso: Number(calcPercent) })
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
    percentualPorStatus: {},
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

  if (resumo.totalLicencas > 0) {
    for (const status in resumo.porStatus) {
      const quantidade = resumo.porStatus[status];
      const calcPercent = ((quantidade / resumo.totalLicencas) * 100).toFixed(2);
      resumo.percentualPorStatus[status] = Number(calcPercent);
    }
  }

  resumo.receitaMensalAtiva = Number(resumo.receitaMensalAtiva.toFixed(2));

  return resumo;
}

function listarLicencasAltas(){
  return licencas.filter(licenca => {
    const taxaUso = licenca.canaisEmUso / licenca.quantidadeCanais;
    return taxaUso > 0.9;
  }).map(licenca => {
    const calcPercent = ((licenca.canaisEmUso / licenca.quantidadeCanais) * 100).toFixed(2);
    return Object.assign({}, licenca, { percentualUso: Number(calcPercent) });
  })
}

module.exports = {
  buscarLicencaPorId,
  gerarResumo,
  listarLicencas,
  listarLicencasVencendo,
  listarLicencasAltas
};
