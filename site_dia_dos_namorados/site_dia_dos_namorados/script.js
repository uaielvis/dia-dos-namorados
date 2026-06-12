// Edite esta data para o início da história de vocês.
// Formato: ano, mês - 1, dia. Exemplo: 14/02/2022 = new Date(2022, 1, 14)
const dataInicio = new Date(2024, 2, 18);

function atualizarContador() {
  const hoje = new Date();
  const diferenca = hoje - dataInicio;
  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  document.getElementById('contador').innerText = `${dias} dias juntos`;
}

function abrirCarta() {
  const carta = document.getElementById('carta');
  carta.classList.remove('hidden');
  carta.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

atualizarContador();
