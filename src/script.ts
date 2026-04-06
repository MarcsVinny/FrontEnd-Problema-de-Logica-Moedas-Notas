// =========================================
// script.ts — Calculadora de Notas e Moedas
// =========================================

// --- Tipos ---

interface Item {
  quantidade: number;
  denominacao: number; // em centavos
}

interface ResultadoDistribuicao {
  itens: Item[];
  resto: number;
}

// --- Denominações disponíveis (em centavos) ---

const NOTAS: number[] = [10000, 5000, 2000, 1000, 500, 200]; // R$ 100, 50, 20, 10, 5, 2
const MOEDAS: number[] = [100, 50, 25, 10, 5, 1];            // R$ 1,00 / 0,50 / 0,25 / 0,10 / 0,05 / 0,01

// --- Função principal chamada pelo botão ---
function calcular(): void {
  const input = document.getElementById('valorInput') as HTMLInputElement;
  const valor: number = parseFloat(input.value);

  if (isNaN(valor) || valor <= 0) {
    mostrarErro(true);
    esconderResultado();
    return;
  }

  mostrarErro(false);

  // Converte para centavos (inteiro) — evita imprecisão do ponto flutuante
  // Ex: 576.73 → 57673
  let centavos: number = Math.round(valor * 100);

  // Calcula as notas
  const resultadoNotas: ResultadoDistribuicao = distribuir(centavos, NOTAS);
  centavos = resultadoNotas.resto; // sobra depois das notas

  // Calcula as moedas com o restante
  const resultadoMoedas: ResultadoDistribuicao = distribuir(centavos, MOEDAS);

  // Exibe na tela
  exibirResultado(resultadoNotas.itens, resultadoMoedas.itens);
}

// --- Algoritmo greedy de distribuição ---
// Percorre todas as denominações e registra a quantidade usada (inclusive 0)
function distribuir(centavos: number, denominacoes: number[]): ResultadoDistribuicao {
  const itens: Item[] = [];

  for (const denominacao of denominacoes) {
    const quantidade: number = Math.floor(centavos / denominacao);

    // Sempre adiciona, mesmo que quantidade seja 0
    itens.push({ quantidade, denominacao });

    // Subtrai o que foi usado
    centavos -= quantidade * denominacao;
  }

  return { itens, resto: centavos };
}

// --- Exibe o resultado nas listas da página ---
function exibirResultado(notas: Item[], moedas: Item[]): void {
  const listaNotas  = document.getElementById('listaNotas')  as HTMLUListElement;
  const listaMoedas = document.getElementById('listaMoedas') as HTMLUListElement;

  // Limpa resultados anteriores
  listaNotas.innerHTML  = '';
  listaMoedas.innerHTML = '';

  // Preenche lista de notas (todas, inclusive zeradas)
  for (const item of notas) {
    listaNotas.innerHTML += criarItemNota(item);
  }

  // Preenche lista de moedas (todas, inclusive zeradas)
  for (const item of moedas) {
    listaMoedas.innerHTML += criarItemMoeda(item);
  }

  mostrarResultado();
}

// --- Monta o HTML de um item de NOTA ---
// Formato exato: "5 nota(s) de R$ 100.00"
function criarItemNota(item: Item): string {
  const valor: string = (item.denominacao / 100).toFixed(2);
  const classe: string = item.quantidade === 0 ? ' class="zero"' : '';
  return `<li${classe}>${item.quantidade} nota(s) de R$ ${valor}</li>`;
}

// --- Monta o HTML de um item de MOEDA ---
// Formato exato: "1 moeda(s) de R$ 0.50"
function criarItemMoeda(item: Item): string {
  const valor: string = (item.denominacao / 100).toFixed(2);
  const classe: string = item.quantidade === 0 ? ' class="zero"' : '';
  return `<li${classe}>${item.quantidade} moeda(s) de R$ ${valor}</li>`;
}

// --- Controle de visibilidade ---
function mostrarResultado(): void {
  document.getElementById('resultado')!.classList.remove('escondido');
}

function esconderResultado(): void {
  document.getElementById('resultado')!.classList.add('escondido');
}

function mostrarErro(visivel: boolean): void {
  const el = document.getElementById('mensagemErro')!;
  if (visivel) {
    el.classList.remove('escondido');
  } else {
    el.classList.add('escondido');
  }
}

// --- Permite calcular pressionando Enter no input ---
document.addEventListener('DOMContentLoaded', (): void => {
  const input = document.getElementById('valorInput') as HTMLInputElement;
  input.addEventListener('keydown', (e: KeyboardEvent): void => {
    if (e.key === 'Enter') calcular();
  });
});
