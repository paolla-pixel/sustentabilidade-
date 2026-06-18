const dicas = [
  "Feche a torneira enquanto ensaboa a louça.",
  "Acumule roupas para lavar de uma só vez e economize água e energia.",
  "Desligue aparelhos eletrônicos quando não estiverem em uso.",
  "Use lâmpadas LED para gastar menos energia.",
  "Aproveite a água da chuva para regar plantas, quando possível.",
  "Dê preferência à luz natural e reduza o uso de lâmpadas durante o dia."
];

function mostrarDica() {
  const indice = Math.floor(Math.random() * dicas.length);
  document.getElementById("tipText").textContent = dicas[indice];
}

mostrarDica();