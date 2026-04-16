const telefone = "351XXXXXXXXX";

// 1. BASE DE DADOS (Curadoria de Ativos)
const veiculos = {
  carros: [
    {
      nome: "BMW M4 Competition",
      detalhes: "43.xxx km • 2018 • Gasolina • Automática",
      preco: "64.990€",
      status: "reservado",
      imagens: [
        "Disponiveis/M4/m4-1.jpeg",
        "Disponiveis/M4/m4-2.jpeg",
        "Disponiveis/M4/m4-3.jpeg",
        "Disponiveis/M4/m4-4.jpeg",
        "Disponiveis/M4/m4-5.jpeg",
        "Disponiveis/M4/m4-6.jpeg",
        "Disponiveis/M4/m4-7.jpeg",
        "Disponiveis/M4/m4-8.jpeg",
        "Disponiveis/M4/m4-9.jpeg",
        "Disponiveis/M4/m4-10.jpeg",
        "Disponiveis/M4/m4-11.jpeg",
        "Disponiveis/M4/m4-12.jpeg",
        "Disponiveis/M4/m4-13.jpeg",
        "Disponiveis/M4/m4-14.jpeg",
        "Disponiveis/M4/m4-15.jpeg",
        "Disponiveis/M4/m4-16.jpeg",
]
    },
    {
      nome: "BMW 120D XDrive",
      detalhes: "108.xxx km • 2018 • Gasóleo • Automático",
      preco: "21.990€",
      status: "disponivel",
      imagens: ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1200"
      ]
    }
  ],
  motas: [
    {
      nome: "Yamaha MT-07",
      detalhes: "30.000 km • 2022 • 689cc",
      preco: "6.500€",
      status: "disponivel",
      imagens: ["https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=1200"]
    },
    {
      nome: "Casal K191",
      detalhes: "Relíquia • 1971 • 49cc",
      preco: "2.500€",
      status: "vendido",
      imagens: ["https://images.unsplash.com/photo-1449491026472-43219488dcb1?auto=format&fit=crop&q=80&w=1200"]
    }
  ],
  outros: [
    {
      nome: "Carrinha de Trabalho",
      detalhes: "200.000 km • Diesel • Pronta a faturar",
      preco: "4.000€",
      status: "disponivel",
      imagens: ["https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1200"]
    }
  ]
};

// 2. AMBIENTE E MODO NOTURNO
function aplicarModoNoturno() {
  const hora = new Date().getHours();
  const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (hora >= 19 || hora <= 7 || prefereEscuro) {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = "#0a0a0a";
    document.body.style.color = "#f5f5f5";
  }
}

// 3. GESTÃO DA GALERIA
function abrirGaleria(categoria, index) {
  const v = veiculos[categoria][index];
  if (v.status === 'vendido') return;

  const modal = document.getElementById('modal-galeria');
  const fotoGrande = document.getElementById('foto-grande');
  const contentorMiniaturas = document.getElementById('miniaturas');

  fotoGrande.src = v.imagens[0];
  
  contentorMiniaturas.innerHTML = v.imagens.length > 1 ? v.imagens.map(img => `
    <img src="${img}" onclick="document.getElementById('foto-grande').src='${img}'" 
         class="h-16 w-20 object-cover cursor-pointer hover:opacity-80 transition border border-gray-200 dark:border-zinc-800">
  `).join('') : '';

  modal.classList.replace('hidden', 'flex');
  document.body.style.overflow = 'hidden';
}

function fecharGaleria() {
  const modal = document.getElementById('modal-galeria');
  modal.classList.replace('flex', 'hidden');
  document.body.style.overflow = 'auto';
}

// 4. CONSTRUTOR DE CARDS (Retificado)
function criarCard(v, index, categoria) {
  const msg = encodeURIComponent(`Olá Ivo, gostaria de saber mais detalhes sobre o ${v.nome}.`);

  const statusLabels = {
    disponivel: { texto: 'Disponível', classe: 'bg-white/90 text-black' },
    reservado: { texto: 'Reservado', classe: 'bg-amber-500 text-white' },
    vendido: { texto: 'Vendido', classe: 'bg-zinc-500 text-white' }
  };
  
  const badge = statusLabels[v.status] || statusLabels.disponivel;
  const isVendido = v.status === 'vendido';

  return `
    <article class="group bg-white dark:bg-transparent border border-gray-100 dark:border-zinc-800 overflow-hidden hover:border-gray-300 dark:hover:border-zinc-600 transition-all duration-500 shadow-sm hover:shadow-lg">
      <div class="relative overflow-hidden aspect-[4/3] cursor-pointer" onclick="abrirGaleria('${categoria}', ${index})">
        <img src="${v.imagens[0]}" alt="${v.nome}" 
             class="w-full h-full object-cover ${isVendido ? 'grayscale opacity-50' : 'grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110'} transition duration-700">
        
        <div class="absolute top-4 right-4 px-3 py-1 text-[9px] uppercase tracking-widest font-bold ${badge.classe}">
          ${badge.texto}
        </div>

        ${!isVendido ? `
        <div class="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <span class="text-white text-[10px] uppercase tracking-[0.3em] border border-white px-4 py-2 bg-black/20 backdrop-blur-sm">Explorar Galeria</span>
        </div>` : ''}
      </div>

      <div class="p-8">
        <h3 class="display-font text-2xl mb-2">${v.nome}</h3>
        <p class="text-gray-400 text-[10px] uppercase tracking-widest mb-6 border-b border-gray-50 dark:border-zinc-900 pb-4">${v.detalhes}</p>

        <div class="flex items-center justify-between">
          <div>
            <span class="text-[9px] text-gray-400 uppercase block tracking-widest">Investimento</span>
            <span class="text-xl font-light tracking-tighter">${isVendido ? '---' : v.preco}</span>
          </div>

          <a href="https://wa.me/${telefone}?text=${msg}" target="_blank"
             class="border border-black dark:border-white text-black dark:text-white px-6 py-2 text-[10px] uppercase tracking-[0.2em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300">
            Contactar
          </a>
        </div>
      </div>
    </article>
  `;
}

// 5. NAVEGAÇÃO
function mostrarCategoria(cat) {
  const lista = document.getElementById("lista-veiculos");
  lista.style.opacity = "0";

  setTimeout(() => {
    lista.innerHTML = veiculos[cat].map((v, index) => criarCard(v, index, cat)).join("");
    lista.style.opacity = "1";
    
    document.querySelectorAll("nav button").forEach(btn => btn.classList.remove("btn-active"));
    const btnAtivo = document.getElementById(`btn-${cat}`);
    if(btnAtivo) btnAtivo.classList.add("btn-active");
  }, 250);
}

// 6. INICIALIZAÇÃO
window.onload = () => {
  aplicarModoNoturno();
  mostrarCategoria("carros");
};

// VARIÁVEL DE ESTADO (Para saber o que estamos a visualizar)
let categoriaAtual = 'carros';

// FUNÇÃO DE ORDENAÇÃO
function ordenarVeiculos() {
  const criterio = document.getElementById("ordem-preco").value;
  const lista = document.getElementById("lista-veiculos");
  
  // Criamos uma cópia para não alterar a base de dados original
  let itensOrdenados = [...veiculos[categoriaAtual]];

  if (criterio === "crescente") {
    itensOrdenados.sort((a, b) => {
      return parseFloat(a.preco.replace(/[^0-9,-]+/g,"")) - parseFloat(b.preco.replace(/[^0-9,-]+/g,""));
    });
  } else if (criterio === "decrescente") {
    itensOrdenados.sort((a, b) => {
      return parseFloat(b.preco.replace(/[^0-9,-]+/g,"")) - parseFloat(a.preco.replace(/[^0-9,-]+/g,""));
    });
  }

  // Renderização com transição suave
  lista.style.opacity = "0";
  setTimeout(() => {
    lista.innerHTML = itensOrdenados.map((v, index) => criarCard(v, index, categoriaAtual)).join("");
    lista.style.opacity = "1";
  }, 200);
}

// ATUALIZAÇÃO DA FUNÇÃO MOSTRAR CATEGORIA (Para suportar a ordenação)
function mostrarCategoria(cat) {
  categoriaAtual = cat; // Atualiza a categoria que o utilizador está a ver
  const seletor = document.getElementById("ordem-preco");
  if(seletor) seletor.value = "default"; // Faz reset ao filtro ao mudar de categoria

  const lista = document.getElementById("lista-veiculos");
  lista.style.opacity = "0";

  setTimeout(() => {
    lista.innerHTML = veiculos[cat].map((v, index) => criarCard(v, index, cat)).join("");
    lista.style.opacity = "1";
    
    document.querySelectorAll("nav button").forEach(btn => btn.classList.remove("btn-active"));
    const btnAtivo = document.getElementById(`btn-${cat}`);
    if(btnAtivo) btnAtivo.classList.add("btn-active");
  }, 250);
}