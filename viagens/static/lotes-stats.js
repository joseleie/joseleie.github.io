// Pestaña «Stats»: cómo van los vídeos en cada red. Aquí solo se enseñan los números.
// Los lee la acción metricas.yml (metricas.py) cada 3 horas y los deja en metricas.json, en la rama datos-metricas.
const Stats = (() => {
  const REDES = {tiktok:"TikTok", instagram:"Instagram", youtube:"YouTube"}, ACCION = "/actions/workflows/metricas.yml";
  const COLOR = {tiktok:"#2FA8D8", instagram:"#E8609A", youtube:"#D08A10"};   // validados entre sí para daltónicos sobre #0A2B2A
  const NS = "http://www.w3.org/2000/svg";
  const el = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h.filter(x => x != null)); return e; };
  const n = x => x == null ? "sin dato" : x.toLocaleString("es", {maximumFractionDigits:1});
  const pct = x => Math.round(x * 100) + " %";
  const cosas = (x, una, varias) => x == null ? null : `${n(x)} ${x === 1 ? una : varias}`;
  const hora = s => new Date(s).toLocaleString("es", {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"});
  const dia = s => new Date(s).toLocaleDateString("es", {day:"numeric", month:"short"});
  const espera = ms => new Promise(ok => setTimeout(ok, ms));
  const suma = (l, f) => l.reduce((a, x) => a + (f(x) || 0), 0);
  const porVistas = (a, b) => (b.vistas || 0) - (a.vistas || 0);
  // El mismo vídeo publicado con una errata en alguna red: aquí cuenta como uno, con el título bueno.
  const ERRATAS = {"Blões de São João":"Balões de São João"};
  let gh, caja, sinPermiso, datos = null, vista = "stats", red = "todas", pidiendo = false, aviso = "", ancho = 0;

  document.head.append(el("style", {textContent:`
:is(#v4,#v6) h2{margin:0 0 8px;font-size:19px}:is(#v4,#v6) .paso{padding:16px;border-radius:16px;margin-bottom:14px}
:is(#v4,#v6) .sub{font-size:14px;margin:0 0 12px;opacity:.9}
.st-tabs{display:flex;gap:8px;overflow-x:auto;margin-bottom:16px;scrollbar-width:none}.st-tabs button{flex:1 0 auto;min-height:44px;padding:6px 12px;font-size:15px;font-weight:600;background:var(--hondo)}
.st-tabs button[aria-pressed=true]{background:var(--ink);color:#0F3B3A}
.st-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px;flex:none}
.st-hero{margin:0 0 16px}.st-hero strong{display:block;font-size:64px;line-height:1;font-weight:800;letter-spacing:-.02em}.st-hero span{font-size:16px}
.st-datos{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 18px}.st-datos strong{display:block;font-size:24px;line-height:1.2}.st-datos span{font-size:13px;line-height:1.3;display:block}
.st-dia{display:grid;grid-template-columns:auto minmax(0,1fr);gap:20px;align-items:end;background:var(--sup);border-radius:16px;padding:14px 16px;margin:0 0 14px}.st-dia strong{display:block;font-size:34px;line-height:1.1;font-weight:800}.st-dia span{font-size:13px}.st-dia svg{display:block;width:100%;max-width:420px;justify-self:end;overflow:visible}.st-dia text{fill:#DCE8E6;font:12px 'Be Vietnam Pro',system-ui,sans-serif}
.st-g{position:relative;background:var(--hondo);border-radius:12px;padding:10px 0 4px;touch-action:pan-y}.st-g svg{display:block;width:100%}
.st-g text{fill:#DCE8E6;font:12px 'Be Vietnam Pro',system-ui,sans-serif}.st-g:focus-visible{outline:3px solid #fff;outline-offset:2px}
.st-tip{position:absolute;top:8px;pointer-events:none;background:#F7F9F8;color:#10302F;border-radius:8px;padding:7px 10px;font-size:13px;line-height:1.45;white-space:nowrap;z-index:1}
.st-tip i,.st-ley i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:6px}
.st-ley{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px;margin:0 0 10px;padding:0;list-style:none}
.st-bar{list-style:none;margin:0;padding:0}.st-bar li{margin-bottom:13px}.st-bar .t{display:flex;justify-content:space-between;gap:12px;font-size:15px;line-height:1.35}.st-bar a{color:inherit;text-underline-offset:3px}
.st-bar .b{display:flex;gap:2px;height:12px;margin-top:5px}.st-bar .b i{display:block;border-radius:0 4px 4px 0;min-width:2px}.st-bar small{font-size:13px;display:block;margin-top:3px;opacity:.9}
.st-top{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px}.st-top img{width:96px;aspect-ratio:9/16;object-fit:cover;border-radius:10px;background:var(--hondo)}.st-top.solo{display:block}
.st-top b{font-size:18px;line-height:1.25;display:block}.st-top strong{font-size:34px;line-height:1.2;display:block}
.st-pistas{margin:0;padding:0;list-style:none}.st-pistas li{padding:11px 0;border-top:1px solid #ffffff22;font-size:16px;line-height:1.45}.st-pistas li:first-child{border:0;padding-top:4px}.st-pistas b{color:#FFD34D}
.st-tabla{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}.st-tabla th,.st-tabla td{text-align:right;padding:7px 4px;border-top:1px solid #ffffff22}.st-tabla th:first-child,.st-tabla td:first-child{text-align:left}
@media(max-width:420px){.st-tabs{gap:5px}.st-tabs button{font-size:14px;padding:6px 5px}.st-tabs .st-dot{width:8px;height:8px;margin-right:5px}}
@media(min-width:900px){:is(#v4,#v6) .st-dos{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}}`}));

  const punto = k => { const s = el("span", {className:"st-dot"}); s.style.background = COLOR[k]; return s; };
  const enlace = v => /^https:\/\//.test(v.url || "") ? el("a", {href:v.url, textContent:v.titulo || "Sin título", target:"_blank", rel:"noopener"}) : el("span", {textContent:v.titulo || "Sin título"});
  const bloque = (titulo, sub, ...h) => el("section", {className:"paso"}, el("h2", {textContent:titulo}), sub ? el("p", {className:"sub", textContent:sub}) : null, ...h);
  const videos = k => datos.videos.filter(v => v.red === k);

  // ---------- Gráfica de líneas. series: [{nombre, color, puntos:[[x, y]]}] ----------
  function grafica(series, {textoX, textoY = n, maxY, descripcion, marcas, medio}) {
    const g = el("div", {className:"st-g", tabIndex:0}); g.setAttribute("role", "img"); g.setAttribute("aria-label", descripcion);
    const W = Math.max(240, medio && innerWidth >= 900 ? (ancho - 46) / 2 : ancho), H = 210, der = 16, arr = 12, aba = 26;
    const xs = [...new Set(series.flatMap(s => s.puntos.map(p => p[0])))].sort((a, b) => a - b);
    const tope = maxY || escala(Math.max(1, ...series.flatMap(s => s.puntos.map(p => p[1]))));
    const izq = Math.max(44, 18 + 7.4 * Math.max(...[tope / 2, tope].map(y => textoY(y).length)));      // que quepa el número más largo
    const X = x => xs.length < 2 ? izq : izq + (x - xs[0]) / (xs.at(-1) - xs[0]) * (W - izq - der), Y = y => arr + (1 - y / tope) * (H - arr - aba);
    const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", `0 0 ${W} ${H}`); s.setAttribute("aria-hidden", "true");
    const nodo = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; s.append(e); return e; };
    for (const y of tope > 1 && tope < 2 ? [0, tope] : [0, tope / 2, tope]) { nodo("line", {x1:izq, x2:W - der, y1:Y(y), y2:Y(y), stroke:"#ffffff26"}); nodo("text", {x:izq - 7, y:Y(y) + 4, "text-anchor":"end"}, textoY(y)); }
    for (const [i, x] of (marcas || [xs[0], xs.at(-1)]).entries()) nodo("text", {x:X(x), y:H - 7, "text-anchor":i ? "end" : "start"}, textoX(x));
    for (const l of series) {
      const d = l.puntos.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join("");
      if (series.length === 1) nodo("path", {d:`${d}L${X(l.puntos.at(-1)[0])} ${Y(0)}L${X(l.puntos[0][0])} ${Y(0)}Z`, fill:l.color, opacity:.14});
      nodo("path", {d, fill:"none", stroke:l.color, "stroke-width":2.5, "stroke-linejoin":"round", "stroke-linecap":"round"});
      const u = l.puntos.at(-1); nodo("circle", {cx:X(u[0]), cy:Y(u[1]), r:5, fill:l.color, stroke:"#0A2B2A", "stroke-width":2});
    }
    const raya = nodo("line", {y1:arr, y2:H - aba, stroke:"#F7F9F8", visibility:"hidden"}), tip = el("div", {className:"st-tip", hidden:true});
    let pos = xs.length - 1;
    const ensena = i => { pos = Math.max(0, Math.min(xs.length - 1, i)); const x = xs[pos];
      raya.setAttribute("x1", X(x)); raya.setAttribute("x2", X(x)); raya.setAttribute("visibility", "visible");
      tip.replaceChildren(el("div", {textContent:textoX(x, true)}), ...series.map(l => { const p = l.puntos.findLast(q => q[0] <= x); if (!p) return null; const c = el("i"); c.style.background = l.color; return el("div", {}, c, el("b", {textContent:textoY(p[1])}), series.length > 1 ? " " + l.nombre : ""); }).filter(Boolean));
      tip.hidden = false; const f = X(x) / W; tip.style.left = f < .5 ? `calc(${f * 100}% + 10px)` : "auto"; tip.style.right = f < .5 ? "auto" : `calc(${(1 - f) * 100}% + 10px)`; };
    const fuera = () => { tip.hidden = true; raya.setAttribute("visibility", "hidden"); };
    g.onpointermove = g.onpointerdown = e => { const r = s.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W; ensena(xs.reduce((m, x, i) => Math.abs(X(x) - px) < Math.abs(X(xs[m]) - px) ? i : m, 0)); };
    g.onpointerleave = g.onblur = fuera; g.onfocus = () => ensena(xs.length - 1);
    g.onkeydown = e => { const d = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (d) { e.preventDefault(); ensena(pos + d); } };
    g.append(s, tip); return g;
  }
  function escala(m) { const p = 10 ** Math.floor(Math.log10(m)); return Math.max(2, [1, 2, 4, 6, 8, 10].map(k => k * p).find(k => k >= m)); }
  const tabla = (cab, filas) => el("details", {}, el("summary", {textContent:"Ver los números"}), el("table", {className:"st-tabla"},
    el("tr", {}, ...cab.map(t => el("th", {textContent:t}))), ...filas.map(f => el("tr", {}, ...f.map(t => el("td", {textContent:t}))))));

  /** Vistas acumuladas: sale de 0 cuando se publicó el primer vídeo y sigue con cada lectura guardada. */
  function acumulado(k, campo = "vistas") {
    const p = datos.historia.filter(h => h[k]?.[campo] != null).map(h => [Date.parse(h.t), h[k][campo]]), vs = videos(k);
    const ini = Math.min(...vs.map(v => Date.parse(v.cuando)));
    return p.length && ini < p[0][0] ? [[ini, 0], ...p] : p;
  }
  function graficaAcumulados(claves) {
    const series = claves.map(k => ({nombre:REDES[k], color:COLOR[k], puntos:acumulado(k)})).filter(s => s.puntos.length);
    if (!series.length) return null;
    const filas = datos.historia.slice(-30).reverse().map(h => [hora(h.t), ...claves.map(k => n(h[k]?.vistas))]);
    return bloque("Vistas acumuladas", `Una lectura cada 3 horas desde el ${dia(datos.historia[0].t)}. Entre una y otra, la línea es aproximada.`,
      claves.length > 1 ? el("ul", {className:"st-ley"}, ...series.map(s => { const c = el("i"); c.style.background = s.color; return el("li", {}, c, s.nombre); })) : null,
      grafica(series, {textoX:(x, largo) => largo ? hora(x) : dia(x), descripcion:"Vistas acumuladas: " + series.map(s => `${s.nombre}, ${n(s.puntos.at(-1)[1])}`).join("; ")}),
      tabla(["Lectura", ...claves.map(k => REDES[k])], filas));
  }
  /** Lo ganado en las últimas 24 horas, o null si aún no hay lecturas de hace un día. */
  function ganado(claves) {
    const h = datos.historia, ult = h.at(-1); if (!ult) return null;
    const ref = h.findLast(x => Date.parse(ult.t) - Date.parse(x.t) >= 23 * 3600000 && claves.every(k => x[k])); if (!ref) return null;
    return suma(claves, k => (ult[k] || datos.redes[k])?.vistas) - suma(claves, k => ref[k].vistas);
  }
  /** Vistas ganadas cada día: la última lectura del día menos la última del anterior. Solo días seguidos y con todas las redes. */
  function porDia(claves) {
    const dias = new Map(); for (const h of datos.historia) if (claves.every(k => h[k]?.vistas != null)) { const d = new Date(h.t); d.setHours(12, 0, 0, 0); dias.set(d.getTime(), suma(claves, k => h[k].vistas)); }
    const l = [...dias]; return l.slice(1).map(([d, v], i) => ({d, v:Math.max(0, v - l[i][1]), seguido:Math.round((d - l[i][0]) / 86400000) === 1})).filter(x => x.seguido).slice(-7);
  }
  /** Lo último: las 24 horas en grande y, al lado, una barra por día. En claro, el último día, que aún no ha acabado. */
  function ultimoDia(claves) {
    const g = ganado(claves), l = porDia(claves); if (g == null) return null;
    const c = el("section", {className:"st-dia"}, el("div", {}, el("span", {textContent:"Últimas 24 horas"}), el("strong", {textContent:(g > 0 ? "+" : "") + n(g)}), el("span", {textContent:g === 1 ? "vista" : "vistas"})));
    if (l.length < 3) return c;
    const W = Math.max(120, Math.min(ancho - 125, 420)), H = 74, s = document.createElementNS(NS, "svg"), paso = W / l.length, max = Math.max(1, ...l.map(x => x.v)), mejor = l.findIndex(x => x.v === max);
    s.setAttribute("viewBox", `0 0 ${W} ${H}`); s.setAttribute("role", "img"); s.setAttribute("aria-label", "Vistas ganadas por día: " + l.map(x => `${dia(x.d)}, ${n(x.v)}`).join("; "));
    const nodo = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; s.append(e); };
    l.forEach((x, i) => { const alto = Math.max(2, x.v / max * (H - 34)), b = Math.min(26, paso - 4), cx = paso * (i + .5); nodo("rect", {x:cx - b / 2, y:H - 16 - alto, width:b, height:alto, rx:3, fill:i === l.length - 1 ? "#F7F9F8" : "#7FA9A4"});
      if (i === mejor || i === l.length - 1) nodo("text", {x:Math.max(18, Math.min(W - 18, cx)), y:H - 21 - alto, "text-anchor":"middle"}, n(x.v)); });
    nodo("text", {x:0, y:H - 1}, dia(l[0].d)); nodo("text", {x:W, y:H - 1, "text-anchor":"end"}, dia(l.at(-1).d)); c.append(s); return c;
  }
  function hero(claves) {
    const t = suma(claves, k => datos.redes[k]?.vistas);
    return el("p", {className:"st-hero"}, el("strong", {textContent:n(t)}), el("span", {textContent:(t === 1 ? "vista" : "vistas") + (claves.length > 1 ? " entre las tres redes" : ` en ${REDES[claves[0]]}`)}));
  }
  const cifras = l => el("div", {className:"st-datos"}, ...l.filter(x => x[0] != null).map(([x, t]) => el("div", {}, el("strong", {textContent:n(x)}), el("span", {textContent:t}))));

  // ---------- Hashtags ----------
  let ordenTags = "media";
  /** Vistas por vídeo de cada hashtag. Con las tres redes, un vídeo cuenta una vez y suma lo de todas. */
  function porTag(claves) {
    const vs = new Map(), tags = new Map(), clave = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (const v of datos.videos) if (claves.includes(v.red) && v.publico && v.tags) {
      const id = claves.length > 1 ? v.titulo : v.red + (v.id || v.post), x = vs.get(id) || vs.set(id, {vistas:0, gusta:0, tags:new Map()}).get(id);
      x.vistas += v.vistas || 0; x.gusta += v.me_gusta || 0; for (const t of v.tags) if (clave(t) !== "shorts" && !x.tags.has(clave(t))) x.tags.set(clave(t), t);
    }
    for (const x of vs.values()) for (const [k, t] of x.tags) { const g = tags.get(k) || tags.set(k, {t, n:0, vistas:0, gusta:0}).get(k); g.n++; g.vistas += x.vistas; g.gusta += x.gusta; }
    return {media:vs.size ? suma([...vs.values()], x => x.vistas) / vs.size : 0, total:vs.size, l:[...tags.values()].filter(g => g.n < vs.size * .85).map(g => ({...g, media:g.vistas / g.n}))};
  }
  function bloqueTags(claves) {
    const {media, total, l} = porTag(claves), MIN = 3; if (!total) return datos.videos.some(v => v.tags) ? null : bloque("Hashtags", "Saldrán con la próxima lectura. Pulsa «Actualizar ahora».");
    const campo = ordenTags, buenos = l.filter(g => g.n >= MIN).sort((a, b) => b[campo] - a[campo] || b.n - a.n), pocos = l.filter(g => g.n < MIN).sort((a, b) => b.media - a.media), max = Math.max(1, ...buenos.map(g => g[campo]));
    const color = claves.length > 1 ? "#F4B90A" : COLOR[claves[0]];
    const fila = g => { const b = el("i"), r = media ? g.media / media : 1; b.style.cssText = `background:${r >= 1.15 ? color : "#7FA9A4"};width:${g[campo] / max * 100}%`; if (!g[campo]) b.style.display = "none";
      const frente = r >= 1.15 ? `${n(r)} veces tu media` : r <= .85 ? `${pct(1 - r)} menos que tu media` : "como tu media";
      return el("li", {}, el("div", {className:"t"}, el("span", {textContent:"#" + g.t}), el("b", {textContent:n(Math.round(g[campo]))})), el("div", {className:"b"}, b),
        el("small", {textContent:[cosas(g.n, "vídeo", "vídeos"), campo === "media" ? frente : `${n(Math.round(g.media))} por vídeo`, g.gusta ? cosas(g.gusta, "me gusta", "me gusta") : null].filter(Boolean).join(", ")})); };
    const chip = (k, t) => { const b = el("button", {type:"button", textContent:t, onclick() { ordenTags = k; pintar(); }}); b.setAttribute("aria-pressed", campo === k); return b; };
    return bloque("Qué hashtags funcionan", `${campo === "media" ? "Vistas por vídeo" : "Vistas en total"} con cada hashtag${claves.length > 1 ? ", sumando las redes" : ""}. Tu media es de ${n(Math.round(media))} por vídeo. En color, los que la superan.`,
      el("div", {className:"st-tabs", role:"group", ariaLabel:"Ordenar los hashtags"}, chip("media", "Por vídeo"), chip("vistas", "En total")),
      buenos.length ? el("ul", {className:"st-bar"}, ...buenos.slice(0, 5).map(fila)) : el("p", {className:"sub", textContent:`Ningún hashtag sale todavía en ${MIN} vídeos.`}),
      buenos.length > 5 ? el("details", {}, el("summary", {textContent:`Ver los otros ${buenos.length - 5}`}), el("ul", {className:"st-bar"}, ...buenos.slice(5).map(fila))) : null,
      pocos.length ? el("details", {}, el("summary", {textContent:`Usados en menos de ${MIN} vídeos (${pocos.length})`}), el("p", {className:"sub", textContent:"Son muy pocos vídeos para sacar conclusiones."}), el("table", {className:"st-tabla"}, el("tr", {}, ...["Hashtag", "Vídeos", "Por vídeo"].map(t => el("th", {textContent:t}))), ...pocos.map(g => el("tr", {}, ...["#" + g.t, n(g.n), n(Math.round(g.media))].map(t => el("td", {textContent:t})))))) : null,
      el("p", {className:"sub", style:"margin:10px 0 0", textContent:"Es una pista: también cuentan el tema del vídeo y los días que lleva publicado."}));
  }

  // ---------- Todas las redes ----------
  function todas() {
    const claves = Object.keys(REDES).filter(k => datos.redes[k]), grupos = new Map();
    for (const v of datos.videos) { if (!grupos.has(v.titulo)) grupos.set(v.titulo, {}); const g = grupos.get(v.titulo); g[v.red] = (g[v.red] || 0) + (v.vistas || 0); }
    const total = g => suma(claves, k => g[k]), lista = [...grupos].map(([t, g]) => ({t, g, total:total(g)})).sort((a, b) => b.total - a.total).filter(x => x.total);
    const max = lista[0]?.total || 1, orden = [...claves].sort((a, b) => datos.redes[b].vistas - datos.redes[a].vistas), mv = datos.redes[orden[0]].vistas || 1;
    const filaVideo = x => el("li", {}, el("div", {className:"t"}, el("span", {textContent:x.t}), el("b", {textContent:n(x.total)})),
      el("div", {className:"b"}, ...claves.filter(k => x.g[k]).map(k => { const b = el("i"); b.style.cssText = `background:${COLOR[k]};width:${x.g[k] / max * 100}%`; return b; })),
      el("small", {textContent:claves.filter(k => x.g[k] != null).map(k => `${REDES[k]} ${n(x.g[k])}`).join(", ")}));
    return [hero(claves),
      cifras([[suma(claves, k => datos.redes[k].me_gusta), "me gusta"], [suma(claves, k => datos.redes[k].seguidores), "seguidores"], [grupos.size, "vídeos distintos"]]),
      ultimoDia(claves), graficaAcumulados(claves), bloqueTags(claves),
      el("div", {className:"st-dos"},
        bloque("Dónde te ven más", null, el("ul", {className:"st-bar"}, ...orden.map(k => { const r = datos.redes[k], b = el("i"); b.style.cssText = `background:${COLOR[k]};width:${r.vistas / mv * 100}%`;
          return el("li", {}, el("div", {className:"t"}, el("span", {}, punto(k), REDES[k]), el("b", {textContent:n(r.vistas)})), el("div", {className:"b"}, b), el("small", {textContent:`${n(r.videos ? r.vistas / r.videos : 0)} vistas por vídeo, ${cosas(r.seguidores, "seguidor", "seguidores")}`})); }))),
        lista.length ? bloque("Dónde gusta cada vídeo", "Los más vistos, sumando las tres redes.", el("ul", {className:"st-ley"}, ...claves.map(k => el("li", {}, punto(k), REDES[k]))),
          el("ul", {className:"st-bar"}, ...lista.slice(0, 5).map(filaVideo)),
          lista.length > 5 ? el("details", {}, el("summary", {textContent:`Ver los otros ${lista.length - 5}`}), el("ul", {className:"st-bar"}, ...lista.slice(5).map(filaVideo))) : null) : null)];
  }

  // ---------- Una red ----------
  /** Frases con lo que cuentan los números. Solo salen las que tienen datos detrás. */
  function pistas(k) {
    const vs = videos(k).sort(porVistas), t = suma(vs, v => v.vistas), out = [], frase = (...h) => out.push(el("li", {}, ...h)), b = x => el("b", {textContent:x});
    if (!t) return out;
    if (vs.length >= 6) { const p = suma(vs.slice(0, 3), v => v.vistas) / t; if (p >= .5) frase("Tus 3 vídeos más vistos hacen el ", b(pct(p)), " de las vistas."); }
    const cero = vs.filter(v => !v.vistas).length; if (cero) frase(b(cosas(cero, "vídeo", "vídeos")), cero === 1 ? " aún no tiene ninguna vista." : " aún no tienen ninguna vista.");
    const media = f => { const l = vs.filter(v => v.vistas && v[f] != null); const c = suma(l, v => v.vistas); return c >= t / 2 ? suma(l, v => v[f] * v.vistas) / c : null; };   // solo si el dato cubre al menos la mitad de las vistas
    const pt = media("para_ti"); if (pt != null) frase("El ", b(pct(pt)), " de las vistas llega de «Para ti»: TikTok te enseña a gente nueva.");
    const nu = media("nuevos"); if (nu != null) frase("El ", b(pct(nu)), " de quienes te ven no te sigue todavía.");
    const sa = media("salto"); if (sa != null) frase("El ", b(pct(sa)), " pasa de largo en los primeros segundos. Lo que enseñas al empezar es lo que más pesa.");
    const ret = vs.filter(v => v.vistas >= 10 && v.segundos_medios && v.duracion).map(v => ({v, p:Math.min(1, v.segundos_medios / v.duracion)})).sort((a, c) => c.p - a.p)[0];
    if (ret) frase("El que más engancha es ", b(ret.v.titulo), `: se ve de media ${n(ret.v.segundos_medios)} de sus ${n(Math.round(ret.v.duracion))} segundos.`);
    const mg = datos.redes[k].me_gusta; if (mg && t >= 50) frase("Consigues ", b(cosas(Math.round(mg / t * 1000) / 10, "me gusta", "me gusta")), " por cada 100 vistas.");
    return out;
  }
  function una(k) {
    const r = datos.redes[k]; if (!r) return [el("p", {}, `Aún no hay datos de ${REDES[k]}.`)];
    const vs = videos(k).sort(porVistas), top = vs[0], t = r.vistas || 0, max = top?.vistas || 1, ps = pistas(k), out = [hero([k]),
      cifras([[r.seguidores, r.seguidores === 1 ? "seguidor" : "seguidores"], [r.me_gusta, "me gusta"], [r.videos ? t / r.videos : 0, "vistas por vídeo"]]), ultimoDia([k]), graficaAcumulados([k])];
    const der = [];
    if (top?.vistas) {
      const yt = datos.videos.find(v => v.red === "youtube" && v.publico && v.titulo === top.titulo), info = el("div", {}, el("b", {}, enlace(top)), el("strong", {textContent:n(top.vistas)}), el("span", {textContent:(top.vistas === 1 ? "vista" : "vistas") + `, ${pct(top.vistas / t)} del total`}),
        el("p", {className:"sub", style:"margin:8px 0 0", textContent:[cosas(top.me_gusta, "me gusta", "me gusta"), cosas(top.comentarios, "comentario", "comentarios"), top.guardados ? cosas(top.guardados, "guardado", "guardados") : null, top.compartidos ? cosas(top.compartidos, "compartido", "compartidos") : null, top.segundos_medios ? `${n(top.segundos_medios)} s de media` : null].filter(Boolean).join(", ")}));
      const f = el("div", {className:"st-top" + (yt ? "" : " solo")}, yt ? el("img", {src:`https://i.ytimg.com/vi/${encodeURIComponent(yt.id)}/hqdefault.jpg`, alt:"", loading:"lazy", onerror(){ this.parentNode.classList.add("solo"); this.remove(); }}) : null, info);
      der.push(bloque("Tu vídeo estrella", null, f));
      if (top.curva?.length > 2) { const cae = top.curva.find(c => c[1] < .5);
        der.push(bloque("Cuándo dejan de mirarlo", (cae ? `En ${top.titulo}, más de la mitad ya no está en el segundo ${cae[0]}.` : `En ${top.titulo}, más de la mitad llega al final.`),
          grafica([{nombre:"Siguen mirando", color:COLOR[k], puntos:top.curva}], {textoX:x => `${x} s`, textoY:pct, maxY:1, medio:true, descripcion:"Parte de la gente que sigue mirando en cada segundo"}),
          tabla(["Segundo", "Siguen mirando"], top.curva.map(c => [c[0] + " s", pct(c[1])])))); }
    }
    const izq = [];
    if (ps.length) izq.push(bloque("Lo que cuentan los números", t < 500 ? "Aún son pocas vistas. Tómalo como una pista, no como una regla." : null, el("ul", {className:"st-pistas"}, ...ps)));
    const sd = (r.seguidores_dia || []).map(([d, x]) => [Date.parse(d), x]);
    if (sd.length > 2) izq.push(bloque("Seguidores", (d => d ? `${d > 0 ? "Has ganado" : "Has perdido"} ${n(Math.abs(d))} desde el ${dia(sd[0][0])}.` : `Sin cambios desde el ${dia(sd[0][0])}.`)(sd.at(-1)[1] - sd[0][1]),
      grafica([{nombre:"Seguidores", color:COLOR[k], puntos:sd}], {textoX:x => dia(x), medio:true, descripcion:`Seguidores por día, ahora ${n(sd.at(-1)[1])}`}), tabla(["Día", "Seguidores"], sd.slice(-30).reverse().map(([d, x]) => [dia(d), n(x)]))));
    const fila = v => { const b = el("i"); b.style.cssText = `background:${COLOR[k]};width:${(v.vistas || 0) / max * 100}%`; if (!v.vistas) b.style.display = "none";
      return el("li", {}, el("div", {className:"t"}, enlace(v), el("b", {textContent:n(v.vistas)})), el("div", {className:"b"}, b),
        el("small", {textContent:[dia(v.cuando), v.publico ? null : "solo tú", v.me_gusta ? cosas(v.me_gusta, "me gusta", "me gusta") : null, v.comentarios ? cosas(v.comentarios, "comentario", "comentarios") : null, v.segundos_medios ? `${n(v.segundos_medios)} s de media` : null].filter(Boolean).join(", ")})); };
    const lista = bloque("Todos tus vídeos", "Del más visto al menos.", el("ul", {className:"st-bar"}, ...vs.slice(0, 5).map(fila)), vs.length > 5 ? el("details", {}, el("summary", {textContent:`Ver los otros ${vs.length - 5}`}), el("ul", {className:"st-bar"}, ...vs.slice(5).map(fila))) : null);
    return [...out, el("div", {className:"st-dos"}, el("div", {}, ...der, ...izq), el("div", {}, bloqueTags([k]), lista))];
  }

  // ---------- Dinero: cuánto falta para que cada red pague ----------
  // Requisitos comprobados el 25 de diciembre de 2026. Las redes los cambian: al tocarlos, cambia también COMPROBADO.
  const COMPROBADO = "25 de diciembre de 2026", DIA = 86400000;
  /** Vistas de los últimos «dias» días. Si aún no hay lecturas tan viejas, todas las que hay (como mucho serán esas). */
  function recientes(k, dias) {
    const corte = Date.now() - dias * DIA, ref = datos.historia.findLast(h => h[k]?.vistas != null && Date.parse(h.t) <= corte);
    return Math.max(0, (datos.redes[k].vistas || 0) - (ref ? ref[k].vistas : 0));
  }
  function programas(k) {
    const seg = meta => ({que:"Seguidores", tengo:datos.redes[k].seguidores, meta}), vis = (dias, meta) => ({que:`Vistas en ${dias} días`, tengo:recientes(k, dias), meta});
    const largos = videos(k).filter(v => v.duracion > 60).length, subidos = videos(k).filter(v => v.publico && Date.now() - Date.parse(v.cuando) < 90 * DIA).length;
    if (k === "instagram") return [
      {n:"Regalos en los reels", paga:"Quien te ve te manda estrellas, y cada una vale 0,01 dólares.", req:[seg(500)], url:"https://help.instagram.com/738469380549477"},
      {n:"Trabajar con marcas", paga:"Las marcas te encuentran en el Creator Marketplace y te pagan por un vídeo.", req:[seg(1000)], url:"https://help.instagram.com/1389278101788752"},
      {n:"Suscripciones", paga:"Tus seguidores pagan una cuota al mes.", req:[seg(10000)], url:"https://help.instagram.com/478012211024479"}];
    if (k === "youtube") { const nuevo = Date.now() >= Date.parse("2027-02-01"); return [
      {n:"Aportaciones de los fans", paga:"Súper gracias, miembros del canal y tienda. Sin anuncios todavía.", req:[seg(500), {que:"Vídeos públicos en 90 días", tengo:subidos, meta:3}, vis(90, 3e6)], url:"https://support.google.com/youtube/answer/72851"},
      {n:"Anuncios", paga:"Una parte de lo que ingresan los anuncios entre Shorts.", req:[seg(1000), vis(90, nuevo ? 2e7 : 1e7)], nota:nuevo ? null : "Desde el 1 de febrero de 2027 pedirán 20 millones de vistas a los canales nuevos.", url:"https://support.google.com/youtube/answer/72851"}]; }
    return [{n:"Creator Rewards", paga:"TikTok paga por las vistas, pero solo de vídeos de más de 1 minuto.", req:[seg(10000), vis(30, 1e5), {que:"Vídeos de más de 1 minuto", tengo:largos, meta:1}],
      nota:"Solo para cuentas de Estados Unidos, Reino Unido, Alemania, Francia, Japón, Corea del Sur, México y Brasil. Portugal y España no entran.", cerrado:true, url:"https://support.tiktok.com/en/business-and-creator/creator-rewards-program/creator-rewards-program"}];
  }
  const parte = r => Math.min(1, (r.tengo || 0) / r.meta), avance = p => Math.min(...p.req.map(parte));
  /** Lo que tardaría en llegar a la meta de seguidores al ritmo de los últimos 14 días. Necesita una semana de lecturas. */
  function ritmo(k, meta) {
    const h = datos.historia.filter(x => x[k]?.seguidores != null && Date.now() - Date.parse(x.t) < 14 * DIA), a = h[0], z = h.at(-1); if (!a) return null;
    const dias = (Date.parse(z.t) - Date.parse(a.t)) / DIA, gana = z[k].seguidores - a[k].seguidores; if (dias < 7 || gana <= 0) return null;
    const d = (meta - z[k].seguidores) / (gana / dias); if (d <= 0) return null;
    return "Al ritmo de ahora, " + (d < 60 ? `unos ${Math.ceil(d)} días.` : d < 730 ? `unos ${Math.round(d / 30)} meses.` : "más de 2 años.");
  }
  function requisito(k, r) {
    const b = el("i"), falta = r.meta - (r.tengo || 0); b.style.cssText = `background:${COLOR[k]};width:${parte(r) * 100}%;border-radius:4px`; if (!r.tengo) b.style.display = "none";
    const pista = el("div", {className:"b"}, b); pista.style.cssText = "background:var(--hondo);border-radius:4px;overflow:hidden";
    return el("li", {}, el("div", {className:"t"}, el("span", {textContent:r.que}), el("b", {textContent:`${n(r.tengo)} de ${n(r.meta)}`})), pista,
      el("small", {textContent:falta <= 0 ? "✓ Conseguido" : [`${falta === 1 ? "Falta" : "Faltan"} ${n(falta)}.`, r.que === "Seguidores" ? ritmo(k, r.meta) : null].filter(Boolean).join(" ")}));
  }
  function dinero() {
    const claves = ["instagram", "youtube", "tiktok"].filter(k => datos.redes[k]), todos = claves.flatMap(k => programas(k).map(p => ({...p, k}))), abiertos = todos.filter(p => !p.cerrado);
    const listos = abiertos.filter(p => avance(p) >= 1), cerca = abiertos.filter(p => avance(p) < 1).sort((a, b) => avance(b) - avance(a))[0];
    const out = [listos.length ? el("p", {className:"st-hero"}, el("strong", {textContent:listos.length}), el("span", {textContent:(listos.length === 1 ? "forma de ganar dinero que ya puedes pedir" : "formas de ganar dinero que ya puedes pedir") + ". Lo ganado se ve en la app de cada red."}))
      : el("p", {className:"st-hero"}, el("strong", {textContent:"0 €"}), el("span", {textContent:"ganados. Ninguna red te paga todavía: antes hay que llegar a sus mínimos."}))];
    if (listos.length) out.push(bloque("Ya puedes pedirlo", null, el("ul", {className:"st-pistas"}, ...listos.map(p => el("li", {}, el("b", {textContent:`${REDES[p.k]}: ${p.n}. `}), p.paga)))));
    if (cerca) out.push(bloque("Lo que tienes más cerca", `${cerca.n}, en ${REDES[cerca.k]}. ${cerca.paga}`, el("ul", {className:"st-bar"}, ...cerca.req.map(r => requisito(cerca.k, r)))));
    for (const k of claves) out.push(el("section", {className:"paso"}, el("h2", {}, punto(k), REDES[k]), ...programas(k).map((p, i) => {
      const c = el("div", {}, el("b", {style:"font-size:17px", textContent:p.n}), el("p", {className:"sub", textContent:p.paga}), p.nota ? el("p", {className:"sub", style:"color:#FFE08A", textContent:p.nota}) : null,
        el("ul", {className:"st-bar"}, ...p.req.map(r => requisito(k, r))), el("a", {href:p.url, target:"_blank", rel:"noopener", textContent:"Ver las condiciones", ariaLabel:`Ver las condiciones de ${p.n}`, style:"font-size:14px;display:inline-block;padding:8px 0"}));
      if (i) c.style.cssText = "border-top:1px solid #ffffff22;padding-top:14px;margin-top:8px"; return c; })));
    out.push(el("p", {className:"sub", textContent:`Requisitos comprobados el ${COMPROBADO}. Aquí se cuentan todas las vistas, y cada red descarta algunas, así que su número puede ser menor. También piden ser mayor de edad y cumplir sus normas.`}));
    return out;
  }

  function pintar() {
    ancho = Math.min(1028, caja.clientWidth) - 32;
    const partes = vista === "dinero" ? [] : [el("div", {className:"st-tabs"}, ...[["todas", "Todas"], ...Object.entries(REDES)].map(([k, t]) => { const b = el("button", {type:"button"}, k === "todas" ? null : punto(k), t); b.setAttribute("aria-pressed", k === red); b.onclick = () => { red = k; pintar(); }; return b; }))];
    if (!datos) partes.push(el("p", {textContent:aviso || "Buscando tus números…"}));
    else {
      const viejas = Object.keys(REDES).filter(k => datos.fallos?.[k === "youtube" ? "youtube" : "zernio"]);
      if (viejas.length) partes.push(el("p", {className:"malo", textContent:`La última vez no se pudo leer ${viejas.map(k => REDES[k]).join(" ni ")}. Lo que ves es de la lectura anterior.`}));
      partes.push(...(vista === "dinero" ? dinero() : red === "todas" ? todas() : una(red)));
    }
    const b = el("button", {type:"button", textContent:pidiendo ? "Actualizando…" : "Actualizar ahora", disabled:pidiendo, style:"width:100%"}), est = el("p", {className:"est"}, datos ? aviso : ""); est.setAttribute("aria-live", "polite"); b.onclick = actualizar;
    if (datos) partes.push(el("p", {className:"sub", textContent:`Leído el ${hora(datos.leido)}. TikTok e Instagram van con hasta hora y media de retraso, e Instagram puede contar como 0 lo que no llega a 5.`}));
    partes.push(b, est); caja.replaceChildren(...partes.filter(Boolean)); if (datos && vista !== "dinero") window.Animar?.numeros(caja, ordenTags + red);
  }

  async function leer() { datos = JSON.parse(await (await gh("/contents/metricas.json?ref=datos-metricas&t=" + Date.now(), {tipo:"blob"})).text()); for (const v of datos.videos) v.titulo = ERRATAS[v.titulo] || v.titulo; }
  const caducado = e => { if (e.constructor.name !== "SinPermiso") return false; sinPermiso(e.message); return true; };
  async function abrir(...a) {
    [gh, caja, sinPermiso, vista = "stats"] = a; pintar(); if (pidiendo) return;
    try { await leer(); aviso = ""; } catch (e) { if (caducado(e)) return; aviso = e.status === 404 ? "Aún no se han leído los números. Pulsa «Actualizar ahora»." : "No he podido leer los números: " + e.message; }
    pintar();
  }
  async function actualizar() {
    if (pidiendo) return;
    pidiendo = true; aviso = "Preguntando a las tres redes. Tarda un minuto o dos."; pintar();
    const antes = datos?.leido, ultima = async () => (await gh(ACCION + "/runs?event=workflow_dispatch&per_page=1")).workflow_runs[0];
    try {
      const previa = (await ultima())?.id || 0; let run;
      await gh(ACCION + "/dispatches", {intentos:1, cuerpo:JSON.stringify({ref:"main"})});
      for (const tope = Date.now() + 6 * 60000; Date.now() < tope;) { await espera(5000); const u = await ultima(); if (u && u.id !== previa && (run = u).status === "completed") break; }
      await leer();
      aviso = datos.leido !== antes ? "Actualizado." : run?.status === "completed" ? "No se han podido leer los números. Prueba más tarde." : "Está tardando más de lo normal. Vuelve en unos minutos.";
    } catch (e) { if (caducado(e)) { pidiendo = false; return; } aviso = "No se ha podido actualizar: " + e.message; }
    pidiendo = false; pintar(); aviso = "";
  }
  addEventListener("resize", () => { if (caja && !caja.hidden && Math.min(1028, caja.clientWidth) - 32 !== ancho) pintar(); });
  return {abrir};
})();
