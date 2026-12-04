// =========================================================================
// CONFIGURACIÓN DE SUPABASE (Reemplaza con tus credenciales de proyecto)
// =========================================================================
const SUPABASE_URL = 'https://phrquhgzchpdllodjnia.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_iSyis39eXgxmRJyAIB4vog_eLyb_i-9';

// =========================================================================
// UMBRAL DE ALERTA DE STOCK BAJO
// Cambia este número (20) para ajustar cuándo se marca un insumo en rojo.
// =========================================================================
const UMBRAL_STOCK_BAJO = 10;

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
];

// Obtiene índice de mes (0-11) y año sin desfase de zona horaria
function parseFecha(fechaStr) {
  const [anio, mes, dia] = fechaStr.split('-').map(Number);
  return { anio, mesIndex: mes - 1, mesNombre: MESES[mes - 1], dia };
}

function renderNavbar(paginaActiva) {
  const links = [
    { id: 'index', label: 'Inicio', href: 'index.html', icon: '🏠' },
    { id: 'entradas', label: 'Entradas', href: 'entradas.html', icon: '📥' },
    { id: 'salidas', label: 'Salidas', href: 'salidas.html', icon: '📤' },
    { id: 'inventario', label: 'Inventario', href: 'inventario.html', icon: '📋' },
    { id: 'contrato', label: 'Contrato', href: 'contrato.html', icon: '📝' }
  ];

  const navHTML = `
    <header class="bg-[#88B864] text-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="bg-white/20 p-2.5 rounded-xl text-2xl">📦</div>
          <div>
            <h1 class="text-xl md:text-2xl font-extrabold tracking-wide uppercase">
              Control Insumos Aseo y Cafetería
            </h1>
            <p class="text-xs text-white/90">Gestión en tiempo real conectada a Supabase</p>
          </div>
        </div>
        <nav class="flex flex-wrap justify-center gap-2">
          ${links.map(l => `
            <a href="${l.href}"
               class="flex flex-col items-center px-4 py-2 rounded-xl transition font-semibold text-sm
               ${paginaActiva === l.id
                 ? 'bg-white text-[#4E7A2E] shadow'
                 : 'bg-white/15 hover:bg-white/25 text-white'}">
              <span class="text-lg">${l.icon}</span>
              <span>${l.label}</span>
            </a>
          `).join('')}
        </nav>
      </div>
    </header>
  `;
  document.getElementById('navbar-container').innerHTML = navHTML;
}
