// Hábitos, fechas, datos, XP y racha. Lo usan habitos.html y widgets.html. Va después de dibujos.js.
// Cambia aquí los hábitos. meta: cuánto cuenta como día cumplido.
// xp: lo que da cada unidad. dias: días con la meta cumplida que pide la semana.
const H = {
  apuntes:      { nombre: 'Apuntes', uno: 'apunte',  unidad: 'apuntes',  meta: 2, xp: 10, dias: 4 },
  cuarentaydos: { nombre: '42',      uno: 'hora',    unidad: 'horas',    meta: 4, xp: 2,  dias: 3 },
  gym:          { nombre: 'Gym',     uno: 'entreno', unidad: 'entrenos', meta: 1, xp: 10, dias: 4 },
};
const CLAVE = 'habitos-v1', TOPE = 12, SEMANAS = 10, EXTRA = 5, EXTRA_MAX = 20;
const ids = Object.keys(H), $ = id => document.getElementById(id), color = h => `var(--${h})`;
const url = new URLSearchParams(window.WIDGET ?? location.search), demo = url.get('demo') === '1';

// ---------- Fechas ----------
const sumar = (f, n) => new Date(f.getFullYear(), f.getMonth(), f.getDate() + n);
const hoy = () => sumar(new Date(), 0);
const clave = f => `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;
const desde = k => { const [a, m, d] = k.split('-').map(Number); return new Date(a, m - 1, d); };
const texto = f => f.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
const num = n => n.toLocaleString('es-ES');
const cuanto = (h, v) => `${num(v)} ${v === 1 ? H[h].uno : H[h].unidad}`;

// ---------- Datos ----------
function ejemplo() {
  let s = 11;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647, d = { apuntes: {}, cuarentaydos: {}, gym: {} };
  for (let i = 0; i < 90; i++) {
    const f = sumar(hoy(), -i), k = clave(f);
    const a = azar() > .28 ? 1 + Math.floor(azar() * 3) : 0, c = [1, 5, 6].includes(f.getDay()) && azar() > .1 ? 3 + Math.floor(azar() * 4) : 0, g = azar() > .4 ? 1 : 0;
    if (!i) { d.apuntes[k] = 1; continue; }
    if (a) d.apuntes[k] = a;
    if (c) d.cuarentaydos[k] = c;
    if (g) d.gym[k] = g;
  }
  return d;
}
let suelto = null; // si el navegador no deja guardar, los datos de esta visita
function leer() {
  try { const d = JSON.parse(localStorage.getItem(CLAVE)); return d && typeof d === 'object' ? d : {}; }
  catch { return suelto ?? {}; }
}
let datos = demo ? ejemplo() : leer();
const valor = (h, k) => { const v = datos[h]?.[k]; return Number.isFinite(v) && v > 0 ? Math.min(v, TOPE) : 0; };

// ---------- XP, fases y racha ----------
const faseDe = xp => FASES.findLastIndex(([, desde]) => xp >= desde);
const lunesDe = f => sumar(f, -((f.getDay() + 6) % 7));
const extra = racha => Math.min(EXTRA_MAX, racha * EXTRA);
// Descanso de un hábito: semanas sueltas (clave de su lunes) y, si sigue abierto, 'desde' qué lunes
const abierto = h => datos.descanso?.[h]?.desde;
const descansa = (h, lunes) => !!datos.descanso?.[h]?.[clave(lunes)] || (!!abierto(h) && clave(lunes) >= abierto(h));
// Se calcula siempre desde el primer día, así que corregir un día pasado lo recoloca todo.
function progreso(h) {
  const { xp: vale, dias: pide } = H[h], actual = lunesDe(hoy());
  const primero = Object.keys(datos[h] ?? {}).filter(k => /^\d{4}-\d\d-\d\d$/.test(k) && valor(h, k)).sort()[0];
  let xp = 0, racha = 0, hechos = 0, fallo = null;
  if (primero) for (let l = lunesDe(desde(primero)), estreno = true; l <= actual; l = sumar(l, 7), estreno = false) {
    hechos = 0;
    for (let i = 0; i < 7; i++) { const v = valor(h, clave(sumar(l, i))); xp += v * vale; if (v >= H[h].meta) hechos++; }
    const cerrada = l < actual;
    if (hechos >= pide) { xp += extra(++racha); if (cerrada) fallo = null; }
    else if (descansa(h, l)) { if (cerrada) fallo = null; } // la racha se congela
    else if (cerrada) {
      racha = 0;
      // Semana fallada: al principio de la fase anterior. La de estreno, que puede empezar a medias, no castiga.
      const f = faseDe(xp);
      if (!estreno) { fallo = { faltaron: pide - hechos, baja: f > 0 || !!fallo?.baja, semanas: [...(fallo?.semanas ?? []), clave(l)] }; if (f) xp = FASES[f - 1][1]; }
    }
  }
  return { xp, fase: faseDe(xp), racha, hechos, pide, fallo, descanso: !!abierto(h), vuelta: !abierto(h) && descansa(h, actual) };
}

// ---------- Ayudas para dibujar ----------
const S = (tag, a = {}, t) => {
  const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in a) n.setAttribute(k, a[k]);
  if (t != null) n.textContent = t;
  return n;
};
const E = (tag, a = {}, ...hijos) => {
  const n = document.createElement(tag);
  for (const k in a) k === 'style' ? n.style.cssText = a[k] : k.startsWith('on') ? n[k] = a[k] : n.setAttribute(k, a[k]);
  n.append(...hijos); return n;
};
