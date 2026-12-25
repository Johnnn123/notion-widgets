// Copia de seguridad: un texto que se pega en Notion. Lo usan widgets.html y habitos.html. Va después de comun.js.
const boton = (texto, clic, mas = {}) => E('button', { type: 'button', class: 'tecla floja', onclick: clic, ...mas }, texto);

function copia(caja, alRecuperar) {
  // Todo cabe en un texto comprimido, para pegarlo en una página de Notion: las descargas pueden estar bloqueadas dentro de Notion.
  const MARCA = 'NOTION1.', CLAVES = [CLAVE, 'fechas-v1', 'enlaces-v1', 'animo-v1'], ULTIMA = 'copia-v1', ANTES = 'copia-antes-v1';
  const falso = new Map([[CLAVE, JSON.stringify(datos)]]);
  const sitio = demo ? { getItem: k => falso.get(k) ?? null, setItem: (k, v) => falso.set(k, v), removeItem: k => falso.delete(k) } : localStorage;
  const DIA = /^\d{4}-\d\d-\d\d$/, objeto = o => o && typeof o === 'object' && !Array.isArray(o);
  const pasa = async (bytes, tubo) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(tubo)).arrayBuffer());
  async function empaqueta() {
    const d = {};
    for (const k of CLAVES) { const v = sitio.getItem(k); if (v) d[k] = JSON.parse(v); }
    const b = await pasa(new TextEncoder().encode(JSON.stringify({ dia: clave(hoy()), datos: d })), new CompressionStream('gzip'));
    return MARCA + btoa(Array.from(b, c => String.fromCharCode(c)).join(''));
  }
  // Solo se queda con lo que reconoce: un texto a medias o de otra cosa no puede estropear nada
  async function abre(t) {
    t = t.replace(/\s/g, '');
    if (!t.startsWith(MARCA)) throw Error('marca');
    const b = Uint8Array.from(atob(t.slice(MARCA.length)), c => c.charCodeAt(0));
    const { dia, datos: d } = JSON.parse(new TextDecoder().decode(await pasa(b, new DecompressionStream('gzip'))));
    if (!DIA.test(dia) || !objeto(d)) throw Error('forma');
    const porDia = (o, max) => Object.fromEntries(Object.entries(objeto(o) ? o : {}).filter(([k, v]) => DIA.test(k) && Number.isFinite(v) && v > 0 && v <= max));
    const hab = objeto(d[CLAVE]) ? d[CLAVE] : {}, limpio = {}, h = {};
    for (const id of ids) h[id] = porDia(hab[id], TOPE);
    if (objeto(hab.descanso)) h.descanso = Object.fromEntries(ids.filter(id => objeto(hab.descanso[id])).map(id => {
      const { desde: d0, ...semanas } = hab.descanso[id];
      return [id, { ...porDia(semanas, 1), ...(DIA.test(d0) ? { desde: d0 } : {}) }];
    }));
    limpio[CLAVE] = h;
    if (Array.isArray(d['fechas-v1'])) limpio['fechas-v1'] = d['fechas-v1'].filter(f => typeof f?.que === 'string' && DIA.test(f.dia)).map(({ que, dia }) => ({ que: que.slice(0, 60), dia }));
    if (Array.isArray(d['enlaces-v1'])) limpio['enlaces-v1'] = d['enlaces-v1'].filter(l => Array.isArray(l) && typeof l[0] === 'string' && /^https?:\/\//i.test(l[1])).map(l => [l[0].slice(0, 40), l[1]]);
    if (objeto(d['animo-v1'])) limpio['animo-v1'] = porDia(d['animo-v1'], 5);
    return { dia, datos: limpio, dias: new Set(ids.flatMap(id => Object.keys(h[id]))).size };
  }
  const pon = d => { for (const k of CLAVES) d[k] == null ? sitio.removeItem(k) : sitio.setItem(k, typeof d[k] === 'string' ? d[k] : JSON.stringify(d[k])); };
  const zona = E('div', { class: 'panel copia' });
  caja.append(zona);
  const fila = (...b) => E('div', { class: 'botones' }, ...b);
  const principal = (t, f) => E('button', { type: 'button', class: 'tecla', onclick: f }, t);
  const dice = (t, gris) => E('p', gris ? { class: 'gris' } : { class: 'titulo', role: 'status' }, t);

  function inicio(aviso) {
    const u = sitio.getItem(ULTIMA), n = DIA.test(u) ? Math.round((hoy() - desde(u)) / 864e5) : null;
    zona.replaceChildren(dice(aviso ?? (n === null ? 'Aún no has hecho ninguna copia' : n ? `Última copia: hace ${n} ${n === 1 ? 'día' : 'días'}` : 'Copia hecha hoy')),
      dice('Copia tus datos y pégalos en una página de Notion. Con una vez al mes basta.', true),
      fila(principal('Copiar mis datos', copiar), boton('Recuperar', recuperar), ...(sitio.getItem(ANTES) ? [boton('Deshacer lo recuperado', deshacer)] : [])));
  }
  async function copiar() {
    let t; try { t = await empaqueta(); } catch { return inicio('Este navegador no puede hacer la copia'); }
    const caja = E('textarea', { readonly: '', 'aria-label': 'Tu copia' });
    caja.value = t;
    zona.replaceChildren(caja); caja.select();
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch { try { ok = document.execCommand('copy'); } catch { /* se copia a mano */ } }
    const hecho = () => { sitio.setItem(ULTIMA, clave(hoy())); inicio(); };
    zona.replaceChildren(dice(ok ? 'Copiado. Pégalo ya en Notion' : 'Cópialo con Ctrl+C y pégalo en Notion'), caja, fila(principal('Ya lo he pegado', hecho), boton('Cancelar', () => inicio())));
    caja.focus(); caja.select();
  }
  function recuperar() {
    const caja = E('textarea', { 'aria-label': 'Pega aquí tu copia', placeholder: 'Pega aquí tu copia' }), error = E('p', { role: 'alert' });
    zona.replaceChildren(caja, error, fila(principal('Comprobar', async () => {
      try { confirmar(await abre(caja.value)); } catch { error.textContent = 'Ese texto no es una copia completa. Cópialo entero desde Notion.'; }
    }), boton('Cancelar', () => inicio())));
    caja.focus();
  }
  function confirmar(c) {
    zona.replaceChildren(dice(`Copia del ${texto(desde(c.dia))}: ${c.dias} ${c.dias === 1 ? 'día' : 'días'} de hábitos`), dice('Sustituye todo lo que hay ahora. Podrás deshacerlo.', true),
      fila(principal('Sustituir', () => {
        sitio.setItem(ANTES, JSON.stringify(Object.fromEntries(CLAVES.map(k => [k, sitio.getItem(k)]))));
        pon(c.datos); fin('Recuperado');
      }), boton('Cancelar', () => inicio())));
  }
  function deshacer() { pon(JSON.parse(sitio.getItem(ANTES))); sitio.removeItem(ANTES); fin('Deshecho'); }
  // Si hay más widgets en esta misma página, se recarga para que lean lo nuevo
  const fin = t => { if (alRecuperar) alRecuperar(); if (alRecuperar || demo) inicio(t); else location.reload(); };
  inicio();
}
