function imprimirTabela(lista, tbodyId) {
  const tbody = document.getElementById(tbodyId);
  tbody.innerHTML = "";

  lista.forEach(chuva => {
    const intensidade = retornaIntensidade(chuva.intensidade);
    const hemisferio = retornaHemisferio(chuva.declinacao);
    const periodo = `${inverteMesAno(chuva.inicio)} à ${inverteMesAno(chuva.fim)}`;

    tbody.innerHTML += `
      <tr>
        <td>${chuva.nome}</td>
        <td>${intensidade}</td>
        <td>${hemisferio}</td>
        <td>${periodo}</td>
      </tr>
    `;
  });
}
