// Los widgets pequeños. Cada uno recibe su caja y devuelve, si hace falta, la función que lo refresca.
const lee = (clave, vacio) => { try { return JSON.parse(localStorage.getItem(clave)) ?? vacio; } catch { return vacio; } };
const guarda = (clave, v) => { try { localStorage.setItem(clave, JSON.stringify(v)); } catch { /* el navegador no deja guardar aquí */ } };
const dos = n => String(n).padStart(2, '0');
const bloques = (n, clase) => Array.from({ length: n }, (_, i) => E('i', { class: clase(i) }));

function reloj(caja) {
  const h = E('p', { class: 'cifra h fundida' }), m = E('p', { class: 'cifra' }), f = E('p');
  caja.append(E('div', { class: 'reloj' }, h, m, f));
  return () => {
    const a = new Date();
    h.textContent = dos(a.getHours()); m.textContent = dos(a.getMinutes()); f.textContent = texto(a);
  };
}

function pomodoro(caja) {
  const MODOS = { estudio: ['Estudio', 25], corto: ['Descanso', 5], largo: ['Descanso largo', 15] }, K = 'pomodoro-v1';
  const nuevo = modo => ({ modo, fin: null, queda: MODOS[modo][1] * 60000 });
  let e = lee(K, null), sonido = null;
  if (!MODOS[e?.modo] || !(e.queda >= 0)) e = nuevo('estudio');
  const pon = x => { e = { ...e, ...x }; guarda(K, e); refresca(); };
  const hechos = () => (e.dia === clave(hoy()) ? e.hechos ?? 0 : 0);
  const pitar = () => { if (sonido) [0, .25, .5].forEach(t => {
    const o = sonido.createOscillator(), g = sonido.createGain();
    o.type = 'square'; o.frequency.value = 660; g.gain.value = .05; o.connect(g).connect(sonido.destination);
    o.start(sonido.currentTime + t); o.stop(sonido.currentTime + t + .12);
  }); };
  const modos = E('div', { class: 'modos', role: 'group', 'aria-label': 'Tipo de sesión' });
  const cifra = E('p', { class: 'cifra', role: 'timer' }), rej = E('div', { class: 'rejilla', 'aria-hidden': true }), cuenta = E('p', { class: 'gris' }), aviso = E('p', { role: 'status' });
  const ir = E('button', { class: 'tecla', type: 'button', onclick: () => {
    if (e.fin) return pon({ fin: null, queda: Math.max(0, e.fin - Date.now()) });
    try { sonido ??= new AudioContext(); sonido.resume(); } catch { /* sin sonido */ }
    aviso.textContent = ''; pon({ fin: Date.now() + e.queda });
  } });
  const zona = E('div', { class: 'panel pomo' }, modos, E('div', {}, aviso, cifra, E('div', { class: 'botones' }, ir, boton('Reiniciar', () => pon(nuevo(e.modo)))), cuenta), rej);
  for (const k in MODOS) modos.append(E('button', { type: 'button', 'data-k': k, onclick: () => { aviso.textContent = ''; pon(nuevo(k)); } }, MODOS[k][0]));
  cuenta.style.marginTop = '12px';
  caja.append(zona);
  function refresca() {
    if (e.fin && Date.now() >= e.fin) {
      const estudio = e.modo === 'estudio', dia = clave(new Date(e.fin)), n = (e.dia === dia ? e.hechos ?? 0 : 0) + (estudio ? 1 : 0);
      e = { ...nuevo(estudio ? (n % 4 ? 'corto' : 'largo') : 'estudio'), dia, hechos: n };
      guarda(K, e); pitar();
      aviso.textContent = estudio ? 'Sesión terminada. Toca descansar.' : 'Descanso terminado.';
    }
    const q = e.fin ? e.fin - Date.now() : e.queda, s = Math.ceil(q / 1000), t = `${dos(Math.floor(s / 60))}:${dos(s % 60)}`;
    if (cifra.textContent !== t) cifra.textContent = t;
    const total = MODOS[e.modo][1], llenos = Math.ceil(s / 60);
    if (rej.dataset.v !== `${total}-${llenos}`) { rej.dataset.v = `${total}-${llenos}`; rej.replaceChildren(...bloques(total, i => (i < llenos ? 'on' : ''))); }
    zona.classList.toggle('pausa', e.modo !== 'estudio');
    ir.textContent = e.fin ? 'Pausar' : e.queda < total * 60000 ? 'Seguir' : 'Empezar';
    cuenta.textContent = `Hoy: ${hechos()} ${hechos() === 1 ? 'sesión' : 'sesiones'}`;
    for (const b of modos.children) b.setAttribute('aria-pressed', b.dataset.k === e.modo);
  }
  return refresca;
}

function cuenta(caja) {
  const K = 'fechas-v1', zona = E('div', { class: 'panel' });
  let lista = demo ? [['Examen de ejemplo', 22], ['Entrega de ejemplo', 9], ['Defensa de ejemplo', 35]].map(([que, n]) => ({ que, dia: clave(sumar(hoy(), n)) })) : lee(K, []), abierto = false, pintado = '';
  caja.append(zona);
  const pon = l => { lista = l; if (!demo) guarda(K, l); abierto = false; pinta(); };
  const faltan = f => Math.round((desde(f.dia) - hoy()) / 864e5);
  const quitar = f => E('button', { type: 'button', class: 'mini', 'aria-label': `Quitar ${f.que}`, onclick: () => pon(lista.filter(x => x !== f)) }, 'Quitar');
  function formulario() {
    const que = E('input', { required: '', maxlength: 60 }), dia = E('input', { type: 'date', required: '', min: clave(hoy()) });
    const f = E('form', { onsubmit: ev => { ev.preventDefault(); if (que.value.trim()) pon([...lista, { que: que.value.trim(), dia: dia.value }]); } },
      E('label', {}, 'Qué es', que), E('label', {}, 'Qué día', dia), E('button', { class: 'tecla' }, 'Guardar'), boton('Cancelar', () => { abierto = false; pinta(); }));
    setTimeout(() => que.focus());
    return f;
  }
  function pinta() {
    pintado = clave(hoy());
    const v = lista.filter(f => faltan(f) >= 0).sort((a, b) => a.dia.localeCompare(b.dia)), [una, ...resto] = v, n = una && faltan(una);
    zona.replaceChildren(...(una ? [
      E('div', { class: 'primera' }, E('p', { class: 'cifra' }, String(n)), E('div', {}, E('p', { class: 'que' }, una.que), E('p', { class: 'gris' }, n ? `${n === 1 ? 'día' : 'días'} para el ${texto(desde(una.dia))}` : 'Es hoy')), quitar(una)),
      E('div', { class: 'bloques', 'aria-hidden': true, style: 'margin: 16px 0' }, ...bloques(Math.min(n, 60), i => (i < 7 ? 'on' : 'medio'))),
      E('ul', { class: 'filas' }, ...resto.map(f => E('li', {}, E('span', {}, f.que), E('p', {}, `${faltan(f)} ${faltan(f) === 1 ? 'día' : 'días'}`), quitar(f)))),
    ] : [E('p', {}, 'No tienes ninguna fecha apuntada.')]),
    abierto ? formulario() : boton('Añadir fecha', () => { abierto = true; pinta(); }, { style: 'margin-top: 12px' }));
  }
  pinta();
  return () => { if (pintado !== clave(hoy())) pinta(); };
}

function estanteria(caja) {
  const zona = E('div', { class: 'panel balda' });
  caja.append(zona);
  const pinta = () => {
    const pr = Object.fromEntries(ids.map(h => [h, progreso(h)]));
    const hueco = (zona.clientWidth - 32) / 3 - 8, lado = Math.min(6, hueco / Math.max(...ids.map(h => medidas(h, pr[h].fase).an)));
    zona.replaceChildren(...ids.map(h => {
      const { xp, fase, racha, descanso } = pr[h], base = FASES[fase][1], sig = FASES[fase + 1], ll = sig ? Math.floor(10 * (xp - base) / (sig[1] - base)) : 10;
      return E('div', { class: 'negro', style: `--c:${color(h)}` }, figura(h, fase, lado), E('section', { class: 'tira' }, E('p', { class: 'fase' }, FASES[fase][0]), E('p', { class: 'gris' }, H[h].nombre),
        E('div', { class: 'vida', 'aria-hidden': true }, ...bloques(10, i => (i < ll ? 'on' : ''))),
        E('p', {}, `${num(xp)} XP`), E('p', { class: 'gris' }, descanso ? 'Descansa' : `Racha: ${racha}`)));
    }));
  };
  addEventListener('storage', ev => { if (ev.key === CLAVE && !demo) { datos = leer(); pinta(); } });
  addEventListener('resize', pinta);
  pinta();
  let dia = clave(hoy());
  return () => { if (dia !== clave(hoy())) { dia = clave(hoy()); pinta(); } };
}

// Horario de ejemplo, de domingo a sábado: nombre, empieza y termina.
const HORARIO = [
  [],
  [['Matemáticas', '10:00', '12:00'], ['Inglés', '12:00', '13:00']],
  [['Historia', '9:00', '11:00'], ['Física', '11:30', '13:30']],
  [['Laboratorio', '10:00', '13:00']],
  [['Matemáticas', '10:00', '12:00'], ['Proyecto', '16:00', '18:00']],
  [['Física', '9:00', '11:00'], ['Inglés', '11:30', '12:30']],
  [['Biblioteca', '10:00', '13:00']],
];
function semana(caja) {
  const zona = E('div', { class: 'panel semana' });
  let dia = '';
  caja.append(zona);
  return () => {
    const a = hoy(), k = clave(a);
    if (k === dia) return;
    dia = k;
    const n = (a.getDay() + 6) % 7, f = o => a.toLocaleDateString('es-ES', o), quedan = 6 - n;
    zona.replaceChildren(
      E('div', { class: 'hoyes' }, E('p', { class: 'cifra' }, `${a.getDate()}`), E('p', {}, f({ weekday: 'long' }), E('br'), f({ month: 'long' }))),
      E('div', { class: 'bloques', role: 'img', 'aria-label': quedan ? `${quedan === 1 ? 'Queda 1 día' : `Quedan ${quedan} días`} de semana` : 'Último día de la semana' }, ...bloques(7, i => (i < n ? 'on' : i === n ? 'ahora' : ''))),
      E('ul', { class: 'horario' }, ...['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d, i) => E('li', i === n ? { class: 'es', 'aria-current': 'date' } : {}, E('b', {}, d),
        E('div', {}, ...(HORARIO[(i + 1) % 7].length ? HORARIO[(i + 1) % 7].map(([q, de, hasta]) => E('p', { title: `${q}, de ${de} a ${hasta}` }, E('span', {}, q), E('span', {}, de, E('span', { class: 'fin' }, ` a ${hasta}`)))) : [E('p', { class: 'gris' }, 'Libre')]))))));
  };
}
function progresoTiempo(caja) {
  const zona = E('div', { class: 'panel avance' });
  let hora = '';
  caja.append(zona);
  return () => {
    const a = new Date(), k = `${clave(a)} ${a.getHours()}`;
    if (k === hora) return;
    hora = k;
    const mes = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(), sem = (a.getDay() + 6) % 7;
    const q = (n, uno, varios) => (n ? `${n === 1 ? 'Queda' : 'Quedan'} ${n} ${n === 1 ? uno : varios}` : `Último ${uno}`);
    zona.replaceChildren(...[
      ['Día', 24, a.getHours(), a.getHours() === 23 ? 'Última hora' : q(23 - a.getHours(), 'hora', 'horas')],
      ['Semana', 7, sem, q(6 - sem, 'día', 'días')],
      ['Mes', mes, a.getDate() - 1, q(mes - a.getDate(), 'día', 'días')],
      ['Año', 12, a.getMonth(), q(11 - a.getMonth(), 'mes', 'meses')],
    ].map(([t, n, v, r]) => E('div', {}, E('p', {}, t, E('span', { class: 'gris' }, r)), E('div', { class: 'bloques', 'aria-hidden': true }, ...bloques(n, i => (i < v ? 'on' : i === v ? 'ahora' : ''))))));
  };
}

function enlaces(caja) {
  const K = 'enlaces-v1', zona = E('div', { class: 'panel' });
  let lista = lee(K, [['Intranet de 42', 'https://intra.42.fr'], ['Google Calendar', 'https://calendar.google.com'], ['TickTick', 'https://ticktick.com/webapp'], ['GitHub', 'https://github.com']]), editando = false;
  caja.append(zona);
  const pon = l => { lista = l; guarda(K, l); pinta(); };
  function pinta() {
    const nombre = E('input', { required: '', maxlength: 40 }), dir = E('input', { required: '', inputmode: 'url', placeholder: 'https://' }), error = E('p', { class: 'error', role: 'alert' });
    zona.replaceChildren(E('div', { class: 'enlaces' }, ...lista.map(l => E('div', {}, E('a', { class: 'tecla', href: l[1], target: '_blank', rel: 'noopener noreferrer' }, l[0]),
      ...(editando ? [E('button', { type: 'button', class: 'mini', 'aria-label': `Quitar ${l[0]}`, onclick: () => pon(lista.filter(x => x !== l)) }, 'Quitar')] : [])))),
    ...(editando ? [E('form', { novalidate: '', onsubmit: ev => {
      ev.preventDefault();
      let u; try { u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(dir.value.trim()) ? dir.value.trim() : `https://${dir.value.trim()}`); } catch { /* no es una dirección */ }
      if (!nombre.value.trim()) error.textContent = 'Ponle un nombre.';
      else if (!u || !/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) error.textContent = 'Esa dirección no vale. Cópiala entera del navegador.';
      else pon([...lista, [nombre.value.trim(), u.href]]);
    } }, E('label', {}, 'Nombre', nombre), E('label', {}, 'Dirección', dir), E('button', { class: 'tecla' }, 'Añadir'), error)] : []),
    boton(editando ? 'Listo' : 'Editar', () => { editando = !editando; pinta(); }, { style: 'margin-top: 14px' }));
  }
  pinta();
}

function animo(caja) {
  const K = 'animo-v1', NOMBRES = ['Fatal', 'Mal', 'Normal', 'Bien', 'Genial'], TONO = ['#6b5689', '#93689c', '#bb7795', '#d6957f', '#FAE7BC'];
  // cuatro filas; la primera siempre libre, para que la boca no toque los ojos
  const BOCAS = [['mmmmm', 'mmmkk', 'mmkkk', 'mmkmm'], ['mmmmm', 'mmmkk', 'mmkmm', 'mmmmm'], ['mmmmm', 'mmkkk', 'mmmmm', 'mmmmm'], ['mmmmm', 'mmkmm', 'mmmkk', 'mmmmm'], ['mmmmm', 'mmkkk', 'mmkkk', 'mmmkk']];
  const zona = E('div', { class: 'panel' });
  let d = lee(K, {}), dia = '';
  if (demo) d = Object.fromEntries([4, 3, 4, 2, 5, 4, 3, 1, 3, 4, 5, 3, 4].map((v, i) => [clave(sumar(hoy(), -i - 1)), v]));
  caja.append(zona);
  const cara = n => {
    const s = S('svg', { viewBox: '0 0 10 10', 'shape-rendering': 'crispEdges', 'aria-hidden': true });
    ['.mmmm', 'mmmmm', 'mmkmm', 'mmkmm', ...BOCAS[n], '.mmmm'].forEach((f, y) => [...f, ...[...f].reverse()].forEach((c, x) => { if (c !== '.') s.append(S('rect', { x, y, width: 1, height: 1, fill: c === 'k' ? '#0B0908' : TONO[n] })); }));
    s.setAttribute('viewBox', '0 0 10 9');
    return s;
  };
  function pinta() {
    const k = dia = clave(hoy());
    const dias = Array.from({ length: 14 }, (_, i) => sumar(hoy(), i - 13)), t = f => (d[clave(f)] ? NOMBRES[d[clave(f)] - 1] : 'sin apuntar');
    zona.replaceChildren(
      E('div', { class: 'caras', role: 'group', 'aria-label': '¿Cómo estás hoy?' }, ...NOMBRES.map((n, i) => E('button', { type: 'button', 'data-n': i, 'aria-pressed': d[k] === i + 1, onclick: () => {
        if (d[k] === i + 1) delete d[k]; else d[k] = i + 1;
        if (!demo) guarda(K, d);
        pinta(); zona.querySelector(`[data-n="${i}"]`).focus();
      } }, cara(i), n))),
      E('div', { class: 'dias', role: 'img', 'aria-label': dias.map(f => `${texto(f)}: ${t(f)}`).join('. ') }, ...dias.map(f => {
        const v = d[clave(f)] ?? 0;
        return E('div', { title: `${texto(f)}: ${t(f)}` }, ...Array.from({ length: v }, () => E('i', { style: `background:${TONO[v - 1]}` })));
      })),
      E('p', { class: 'pieDias gris' }, E('span', {}, 'Hace dos semanas'), E('span', {}, 'Hoy')));
  }
  return () => { if (dia !== clave(hoy())) pinta(); };
}

function frase(caja) {
  // Escritas para este widget
  const F = ['Empieza por lo más pequeño. Lo demás se mueve solo.', 'Un apunte hoy vale más que diez el día del examen.', 'Si no compila, ya sabes algo que antes no sabías.', 'Cansado también cuenta. Mañana sigues.',
    'Haz una cosa. Luego la siguiente.', 'Explícalo en voz alta: si te atascas, ahí está el hueco.', 'Lo que entiendes no hace falta memorizarlo.', 'Hoy no tiene que salir perfecto, tiene que salir.',
    'Descansar a tiempo también es avanzar.', 'Pregunta pronto. Sale más barato que buscarlo tres horas.', 'Una semana buena son cuatro días normales.', 'Lee el error entero antes de tocar nada.',
    'Quien repasa poco y a menudo llega tranquilo.', 'Deja el sitio listo para el tú de mañana.', 'Si lo dibujas y no se entiende, todavía no está claro.', 'No compares tu primer mes con el tercer año de otro.',
    'Borrar código también es programar.', 'La racha empieza el día que vuelves.', 'Diez minutos con ganas ganan a una hora mirando el móvil.', 'Lo difícil de ayer es lo que hoy haces sin pensar.', 'Cierra pestañas. Te quedan las que importan.'];
  const p = E('p', { class: 'frase' });
  caja.append(p);
  return () => { const t = F[Math.round(Date.UTC(hoy().getFullYear(), hoy().getMonth(), hoy().getDate()) / 864e5) % F.length]; if (p.textContent !== t) p.textContent = t; };
}

const WIDGETS = { semana: ['Tu semana', semana, 'papel'], reloj: ['Reloj', reloj, 'papel'], pomodoro: ['Pomodoro', pomodoro, 'papel'], cuenta: ['Cuenta atrás', cuenta, 'papel'], estanteria: ['Estantería', estanteria, 'abismo'],
  progreso: ['Progreso del tiempo', progresoTiempo, 'papel'], enlaces: ['Enlaces', enlaces, 'papel'], animo: ['Estado de ánimo', animo, 'ciruela'], frase: ['Frase del día', frase, 'ciruela'], copia: ['Copia de seguridad', caja => copia(caja, solo && (() => {})), 'papel'] };
const pedido = url.get('widget'), solo = Object.hasOwn(WIDGETS, pedido ?? '');
document.body.classList.toggle('solo', solo);
const refrescos = [];
for (const k of solo ? [pedido] : Object.keys(WIDGETS)) {
  const caja = E('section', { class: WIDGETS[k][2] === 'papel' ? 'w papel' : 'w', id: k, style: `--c:var(--${WIDGETS[k][2]})`, 'aria-label': WIDGETS[k][0] }, E('h2', {}, WIDGETS[k][0]));
  $('todo').append(caja);
  const f = WIDGETS[k][1](caja);
  if (f) { f(); refrescos.push(f); }
}
// Si otro widget cambia los datos de este, por ejemplo al recuperar una copia, vuelve a leerlos
const MIOS = { cuenta: 'fechas-v1', enlaces: 'enlaces-v1', animo: 'animo-v1', pomodoro: 'pomodoro-v1' };
if (solo && !demo) addEventListener('storage', ev => { if (ev.key === MIOS[pedido]) location.reload(); });
setInterval(() => refrescos.forEach(f => f()), 500);
