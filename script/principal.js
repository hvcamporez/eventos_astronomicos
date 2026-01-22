const dataAtual = new Date();

const chuvasHoje = colecaoChuvasDeMeteoros.filter(chuva =>
  verificaChuvaVisivelPorData(chuva, dataAtual)
);

const chuvasProximos2Meses = colecaoChuvasDeMeteoros.filter(chuva =>
  verificaChuvaVisivelProximos2Meses(chuva, dataAtual)
);

document.getElementById("qtdHoje").textContent = chuvasHoje.length;
document.getElementById("qtdProximos").textContent = chuvasProximos2Meses.length;

imprimirTabela(chuvasHoje, "tabelaHoje");
imprimirTabela(chuvasProximos2Meses, "tabelaProximos");
