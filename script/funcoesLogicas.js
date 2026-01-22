function verificaChuvaVisivelPorData(chuva, dataAtual) {
  const anoAtual = dataAtual.getFullYear();

  let dataInicio = new Date(chuva.inicio + '/' + anoAtual);
  let dataFim = new Date(chuva.fim + '/' + anoAtual);
  dataFim.setHours(23,59,59,999);

  let chuvaDentroDaData = false;

  if (dataInicio > dataFim) {
    dataInicio.setFullYear(anoAtual - 1);

    if (dataAtual >= dataInicio && dataAtual <= dataFim) {
      chuvaDentroDaData = true;
    } else {
      dataInicio.setFullYear(anoAtual);
      dataFim.setFullYear(anoAtual + 1);
      chuvaDentroDaData = (dataAtual >= dataInicio && dataAtual <= dataFim);
    }
  } else {
    chuvaDentroDaData = (dataAtual >= dataInicio && dataAtual <= dataFim);
  }

  return chuvaDentroDaData;
}

function verificaChuvaVisivelProximos2Meses(chuva, data) {
  const dataAtual = data;
  const anoAtual = dataAtual.getFullYear();

  let dataInicio = new Date(chuva.inicio + '/' + anoAtual);
  let dataFim = new Date(chuva.fim + '/' + anoAtual);

  const dataLimite = new Date(dataAtual);
  dataLimite.setMonth(dataLimite.getMonth() + 2);

  dataFim.setHours(23,59,59,999);

  if (dataFim < dataAtual && dataInicio < dataAtual) {
    dataInicio.setFullYear(anoAtual + 1);
    dataFim.setFullYear(anoAtual + 1);
  }

  if (dataInicio > dataFim) {
    dataInicio.setFullYear(anoAtual - 1);

    if (dataAtual < dataInicio || dataAtual > dataFim) {
      dataInicio.setFullYear(anoAtual);
      dataFim.setFullYear(anoAtual + 1);
    }
  }

  return (dataFim > dataAtual && dataInicio > dataAtual && dataInicio <= dataLimite);
}

function inverteMesAno(data) {
  const d = data.split('/');
  return d[1] + '/' + d[0];
}

function retornaIntensidade(intensidade) {
  if (intensidade.includes('Forte')) return '3 (Forte)';
  if (intensidade.includes('Média')) return '2 (Média)';
  if (intensidade.includes('Irregular')) return '(Irregular)';
  return '1 (Fraca)';
}

function retornaHemisferio(declinacao) {
  return declinacao >= 0 ? 'Norte' : 'Sul';
}
