// Pestaña «Creadores»: gente que hace vídeos del mismo destino, para conocerla, comentar o colaborar.
// La lista la busca la acción creadores.yml (creadores.py). Aquí solo se enseña y se apunta a quién sigues o escribiste:
// «Seguir» abre el perfil en su red; la app no sigue, no comenta y no escribe a nadie por su cuenta.
const Creadores = (() => {
  const REDES = {youtube:"YouTube", tiktok:"TikTok", instagram:"Instagram"}, ACCION = "/actions/workflows/creadores.yml", RAMA = "datos-creadores", MARCAS = "/contents/marcas.json";
  // nombre en portugués, en inglés y sitios: sirven para buscar y para descartar vídeos de otra cosa
  const DESTINOS = {
    "Vietnam":["Vietname", "Vietnam", "Hanoi", "Saigon", "Ho Chi Minh", "Hoi An", "Da Nang", "Ha Long", "Sapa", "Phu Quoc", "Ninh Binh"],
    "Tailandia":["Tailândia", "Thailand", "Bangkok", "Phuket", "Chiang Mai", "Krabi"], "Costa Rica":["Costa Rica", "Costa Rica", "Monteverde", "La Fortuna", "Tamarindo"],
    "México":["México", "Mexico", "Cancún", "Tulum", "Oaxaca", "Yucatán"], "República Dominicana":["República Dominicana", "Dominican Republic", "Punta Cana", "Samaná"],
    "España":["Espanha", "Spain", "Barcelona", "Madrid", "Sevilla"], "Portugal":["Portugal", "Portugal", "Lisboa", "Algarve", "Madeira"]};
  const IDIOMAS = {pt:"portugués", es:"español", en:"inglés"};
  const VER = {nuevos:"Por ver", sigo:"Los sigo", me_sigue:"Me siguen", escrito:"Ya les escribí", no:"Descartados"};
  const el = (t, p = {}, ...h) => { const {data, ...x} = p, e = Object.assign(document.createElement(t), x); if (data) Object.assign(e.dataset, data); e.append(...h.flat().filter(y => y != null && y !== false)); return e; };
  const espera = ms => new Promise(ok => setTimeout(ok, ms));
  const leer = k => { try { return localStorage.getItem(k); } catch { return null; } }, guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* vale para esta visita */ } };
  const n = x => x >= 1e6 ? (x / 1e6).toLocaleString("es", {maximumFractionDigits:1}) + " M" : x >= 1e4 ? Math.round(x / 1e3) + " mil" : x.toLocaleString("es");
  const hace = s => { const d = Math.floor((Date.now() - Date.parse(s)) / 864e5); return d < 1 ? "hoy" : d === 1 ? "ayer" : d < 30 ? `hace ${d} días` : d < 60 ? "hace un mes" : `hace ${Math.floor(d / 30)} meses`; };
  const perfil = (red, u) => red === "youtube" ? "https://www.youtube.com/channel/" + encodeURIComponent(u) : red === "tiktok" ? "https://www.tiktok.com/@" + encodeURIComponent(u) : `https://www.instagram.com/${encodeURIComponent(u)}/`;
  const enlace = (href, t) => el("a", {href, textContent:t, target:"_blank", rel:"noopener"});
  let gh, caja, sinPermiso, datos = {destinos:{}}, marcas = {m:{}, manual:[]}, destino = leer("crea_destino") || leerViaje() || "Vietnam", red = "todas", ver = "nuevos", idioma = "", cuantos = 20, buscando = false, aviso = "", avisoMio = "", otro = false;
  function leerViaje() { try { const v = JSON.parse(leer("lotes_viaje"))[0]; return DESTINOS[v] ? v : v === "Rep. Dominicana" ? "República Dominicana" : null; } catch { return null; } }

  document.head.append(el("style", {textContent:`
#v8 h2{margin:0 0 6px}#v8 .sub{font-size:14px;margin:0 0 14px}
.cr-pon{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:end;margin-bottom:12px}
.cr-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:14px;align-items:start}
.cr-c{background:var(--sup);border-radius:16px;padding:14px}.cr-c p{margin:8px 0 0;font-size:15px;overflow-wrap:anywhere}
.cr-q{display:flex;gap:12px;align-items:center}.cr-q img,.cr-q i{width:48px;height:48px;border-radius:50%;flex:none;background:var(--hondo)}.cr-q b{font-size:17px;overflow-wrap:anywhere}.cr-q span{display:block;font-size:14px}
.cr-r{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin-top:10px}.cr-r b{flex:1 1 100%;font-size:15px;overflow-wrap:anywhere}.cr-r a{min-height:44px;padding:0 18px;border-radius:12px;display:inline-flex;align-items:center;font-size:15px;font-weight:800;text-decoration:none;background:var(--sol);color:#0F3B3A}.cr-r a.ya{background:none;color:#FFD34D;text-decoration:underline;padding:0 6px;font-weight:600}.cr-s{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--hondo);border-radius:12px;padding:10px 12px}.cr-s span{flex:1 1 100%;font-size:15px}.cr-s button{background:var(--sup)}
.cr-r button,.cr-f button{min-height:44px;padding:0 12px;font-size:14px;background:var(--hondo)}.cr-r button[aria-pressed=true],.cr-f button[aria-pressed=true]{background:var(--sol);color:#0F3B3A}
.cr-f{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.cr-c textarea{min-height:150px;font-size:15px}`}));

  // ---------- Lo que se apunta: va a GitHub, para que sea igual en todos los aparatos ----------
  const aTexto = b => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, "")), c => c.charCodeAt(0)));
  const aBase = t => { let s = ""; for (const b of new TextEncoder().encode(t)) s += String.fromCharCode(b); return btoa(s); };
  async function leerMarcas() {
    try { const r = await gh(`${MARCAS}?ref=${RAMA}&t=${Date.now()}`), d = JSON.parse(aTexto(r.content)); return {sha:r.sha, d:{m:d.m || {}, manual:d.manual || []}}; }
    catch (e) { if (e.status === 404) return {d:{m:{}, manual:[]}}; throw e; }
  }
  let cola = Promise.resolve(), pendientes = [];
  /** Aplica un cambio aquí al momento y lo guarda sobre la última copia, sin pisar lo apuntado desde otro aparato. */
  function apuntar(cambio) {
    cambio(marcas); pendientes.push(cambio); pintar();
    cola = cola.then(async () => {
      if (!pendientes.length) return; const estos = pendientes.slice();
      try {
        for (let i = 0; ; i++) {
          const {sha, d} = await leerMarcas(); estos.forEach(f => f(d));
          const cuerpo = JSON.stringify({message:"Marcas de creadores", branch:RAMA, content:aBase(JSON.stringify(d)), ...(sha ? {sha} : {})});
          try { await gh(MARCAS, {metodo:"PUT", cuerpo}); break; }
          catch (e) {
            if (e.status === 404 && i < 3) { const main = await gh("/git/ref/heads/main"); await gh("/git/refs", {cuerpo:JSON.stringify({ref:"refs/heads/" + RAMA, sha:main.object.sha})}).catch(x => { if (x.status !== 422) throw x; }); continue; }
            if (![409, 422].includes(e.status) || i >= 5) throw e;      // otro aparato guardó a la vez: se lee otra vez y se repite
            await espera(400 * (i + 1));
          }
        }
        pendientes = pendientes.filter(f => !estos.includes(f)); if (avisoMio) { avisoMio = ""; pintar(); }
      } catch (e) { if (caducado(e)) return; avisoMio = "No se ha podido guardar lo último que apuntaste. Se reintentará con el próximo cambio."; pintar(); }
    });
    return cola;
  }
  const poner = (id, donde, campo, v) => d => { const x = d.m[id] ||= {}, y = donde ? x[donde] ||= {} : x; y[campo] = v; };
  const marca = (c, k, campo) => marcas.m[c.id]?.[k]?.[campo] ?? (k === "youtube" && !c.manual ? !!c[campo] : false);
  const redesDe = c => Object.keys(REDES).filter(k => k === "youtube" ? !c.manual : c[k]);
  const usuario = (c, k) => k === "youtube" && !c.manual ? c.id : c[k];
  const cumple = (c, f, ks) => { const x = marcas.m[c.id] || {}; if (f === "no") return !!x.no; if (x.no) return false; if (f === "escrito") return !!x.escrito; const s = ks.some(k => marca(c, k, f)); return f === "nuevos" ? recientes.has(c.id) || [...preguntas].some(l => l.startsWith(c.id + "|")) || !x.escrito && !ks.some(k => marca(c, k, "sigo")) : s; };
  const caducado = e => { if (e.constructor.name !== "SinPermiso") return false; sinPermiso(e.message); return true; };

  function mensaje(c) {
    const l = IDIOMAS[c.idioma] ? c.idioma : "en", t = c.video?.titulo, d = (l === "pt" && DESTINOS[destino]?.[0]) || (l === "en" && DESTINOS[destino]?.[1]) || destino;
    return {pt:`Olá, ${c.nombre}! ${t ? `Cheguei a ti pelo vídeo «${t}». ` : ""}O que mais gostei: ___\n\nTambém faço vídeos curtos de viagens (${d}). Queres combinar um vídeo a meias, cada um a mostrar o mesmo sítio à sua maneira?`,
      es:`¡Hola, ${c.nombre}! ${t ? `Llegué a ti por el vídeo «${t}». ` : ""}Lo que más me gustó: ___\n\nYo también hago vídeos cortos de viajes (${d}). ¿Te apetece que hagamos uno a medias, cada uno enseñando el mismo sitio a su manera?`,
      en:`Hi ${c.nombre}! ${t ? `I found you through your video "${t}". ` : ""}What I liked most: ___\n\nI also make short travel videos (${d}). Would you like to make one together, each of us showing the same place in our own way?`}[l];
  }
  // «Seguir» abre el perfil en su red, donde se pulsa seguir. Al volver se pregunta: así no se apunta a nadie que no sigas.
  let preguntas = new Set((() => { try { return JSON.parse(leer("crea_preguntas")) || []; } catch { return []; } })()), recientes = new Set();
  const preguntar = (l, si) => { si ? preguntas.add(l) : preguntas.delete(l); guardar("crea_preguntas", JSON.stringify([...preguntas].slice(-30))); };
  function filaRed(c, k, bot) {
    const u = usuario(c, k), l = c.id + "|" + k, sigo = marca(c, k, "sigo"), arroba = k === "youtube" ? c.usuario : c[k], f = x => c.id + k + x;
    const a = enlace(perfil(k, u) + (k === "youtube" && !sigo ? "?sub_confirmation=1" : ""), sigo ? "Abrir" : "Seguir"); a.className = sigo ? "ya" : ""; a.dataset.f = f("a");
    a.setAttribute("aria-label", `${sigo ? "Abrir" : "Seguir"} a ${c.nombre} en ${REDES[k]}`);
    if (!sigo) a.onclick = () => { preguntar(l, true); recientes.add(c.id); setTimeout(pintar, 300); };
    const copiar = arroba && el("button", {type:"button", textContent:"Copiar @", data:{f:f("c")}, ariaLabel:`Copiar @${arroba} para mencionarlo en ${REDES[k]}`, onclick:async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText("@" + arroba); b.textContent = "Copiado"; } catch { b.textContent = "@" + arroba; } setTimeout(() => { b.textContent = "Copiar @"; }, 2500); }});
    const responder = si => { preguntar(l, false); if (si) { recientes.add(c.id); apuntar(poner(c.id, k, "sigo", true)); } else pintar(); };
    return el("div", {className:"cr-r"}, el("b", {textContent:REDES[k] + (arroba ? ": @" + arroba : "")}), a,
      sigo && bot("Lo sigo", true, () => { recientes.add(c.id); apuntar(poner(c.id, k, "sigo", false)); }), bot("Me sigue", marca(c, k, "me_sigue"), () => apuntar(poner(c.id, k, "me_sigue", !marca(c, k, "me_sigue")))), copiar,
      !sigo && preguntas.has(l) && el("div", {className:"cr-s", role:"group", ariaLabel:"¿Ya lo sigues?"}, el("span", {textContent:`¿Le has dado a seguir en ${REDES[k]}?`}), el("button", {type:"button", textContent:"Sí, ya lo sigo", onclick:() => responder(true)}), el("button", {type:"button", textContent:"Todavía no", onclick:() => responder(false)})));
  }
  function tarjeta(c) {
    const x = marcas.m[c.id] || {}, ks = red === "todas" ? redesDe(c) : [red];
    const bot = (t, puesto, alPulsar) => { const b = el("button", {type:"button", textContent:t, onclick:alPulsar}); b.setAttribute("aria-pressed", !!puesto); return b; };
    const txt = el("textarea", {value:mensaje(c), ariaLabel:"Idea de mensaje para " + c.nombre}), est = el("p", {className:"est", role:"status"});
    const copiar = el("button", {type:"button", textContent:"Copiar", style:"width:100%;margin-top:8px", onclick:async () => {
      if (txt.value.includes("___")) { est.textContent = "Antes cambia ___ por algo que te haya gustado de verdad."; txt.focus(); const i = txt.value.indexOf("___"); txt.setSelectionRange(i, i + 3); return; }
      try { await navigator.clipboard.writeText(txt.value); est.textContent = "Copiado. Pégalo en su perfil."; } catch { txt.select(); est.textContent = "No se ha podido copiar solo. Mantén pulsado el texto y copia."; } }});
    return el("article", {className:"cr-c"},
      el("div", {className:"cr-q"}, c.foto?.startsWith("https://") ? el("img", {src:c.foto, alt:"", loading:"lazy", referrerPolicy:"no-referrer", onerror() { this.style.visibility = "hidden"; }}) : el("i"),
        el("div", {}, el("b", {textContent:c.nombre}), el("span", {textContent:c.manual ? "Añadido por ti" : [`${n(c.subs)} suscriptores en YouTube`, IDIOMAS[c.idioma] || c.idioma].filter(Boolean).join(", ")}))),
      c.video && el("p", {}, "Último vídeo del destino, ", hace(c.video.cuando), ": ", enlace("https://www.youtube.com/watch?v=" + encodeURIComponent(c.video.id), c.video.titulo)),
      c.del_destino > 1 && el("p", {textContent:`${c.del_destino} vídeos de ${destino} en los últimos 4 meses`}),
      ks.map(k => filaRed(c, k, bot)),
      el("details", {style:"margin-top:12px"}, el("summary", {textContent:"Idea de mensaje"}), el("p", {textContent:"Mira antes el vídeo y cámbialo a tu gusto: el mismo texto para todos parece spam."}), txt, copiar, est),
      el("div", {className:"cr-f"}, bot("Ya le escribí", x.escrito, () => { recientes.delete(c.id); apuntar(poner(c.id, "", "escrito", !x.escrito)); }), bot(x.no ? "Recuperar" : "No me interesa", false, () => apuntar(poner(c.id, "", "no", !x.no)))));
  }
  const barra = (op, puesto, alPulsar, nombre) => el("div", {className:"filtros", role:"group", ariaLabel:nombre}, op.map(([k, t]) => { const b = el("button", {type:"button", textContent:t, data:{f:nombre + k}, onclick:() => { alPulsar(k); recientes.clear(); cuantos = 20; pintar(); }}); b.setAttribute("aria-pressed", k === puesto); return b; }));
  function anadir() {
    const url = el("input", {type:"text", inputMode:"url", placeholder:"https://www.instagram.com/usuario", id:"crUrl", autocapitalize:"none"}), est = el("p", {className:"est", role:"status"});
    const f = el("form", {onsubmit:e => { e.preventDefault();
      const m = /(?:www\.|m\.)?(tiktok|instagram)\.com\/@?([\w.]{2,30})/i.exec(url.value); if (!m || /^(p|reel|reels|explore|stories|tag|discover|video)$/i.test(m[2])) { est.textContent = "Pega el enlace de un perfil de TikTok o de Instagram, no el de un vídeo."; return; }
      const k = m[1].toLowerCase(), u = m[2].toLowerCase(), id = `m-${k}-${u}`, ya = lista().find(c => c[k] === u); if (ya) { est.textContent = `Ya está en la lista: ${ya.nombre}.`; return; }
      const nuevo = {id, manual:true, nombre:"@" + u, [k]:u, destino, idioma:"pt"}; if (red !== "todas") red = k; ver = "nuevos"; idioma = "";
      apuntar(d => { if (!d.manual.some(x => x.id === id && x.destino === nuevo.destino)) d.manual.unshift(nuevo); }); }}, el("label", {htmlFor:"crUrl", textContent:"Añadir un perfil que has encontrado"}), url, el("button", {type:"submit", textContent:"Añadir", style:"width:100%;margin-top:8px"}), est);
    const q = encodeURIComponent((DESTINOS[destino]?.[0] || destino) + " viagem");
    return el("details", {style:"margin:14px 0", className:"cr-c", data:{d:"mas"}, open:abierto, ontoggle() { abierto = this.open; }}, el("summary", {textContent:"Buscar más en TikTok e Instagram"}),
      el("p", {textContent:"Estas dos redes no dejan que una app busque personas. Ábrelas ya buscando tu destino y pega aquí los perfiles que te gusten."}),
      el("p", {}, enlace("https://www.tiktok.com/search/user?q=" + q, "Buscar en TikTok")), el("p", {}, enlace("https://www.instagram.com/explore/search/keyword/?q=" + q, "Buscar en Instagram")), f);
  }
  let abierto = false;
  const lista = () => [...marcas.manual.filter(c => c.destino === destino), ...(datos.destinos[destino]?.lista || [])];

  function pintar() {
    const foco = document.activeElement?.dataset?.f, d = datos.destinos[destino], sel = el("select", {id:"crDestino"}), nombres = [...new Set([...Object.keys(DESTINOS), ...Object.keys(datos.destinos), ...marcas.manual.map(c => c.destino), ...(otro ? [] : [destino])])];
    const escrito = el("input", {type:"text", id:"crOtro", placeholder:"País o ciudad", maxLength:60, value:caja.querySelector("#crOtro")?.value || ""});
    sel.append(...nombres.map(x => new Option(x, x)), new Option("Otro sitio…", "")); sel.value = otro ? "" : destino;
    sel.onchange = () => { otro = !sel.value; if (!otro) { destino = sel.value; guardar("crea_destino", destino); aviso = ""; } cuantos = 20; pintar(); if (otro) caja.querySelector("#crOtro").focus(); };
    const boton = el("button", {type:"button", className:d && !otro ? "" : "sol", disabled:buscando, textContent:buscando ? "Buscando…" : d && !otro ? "Buscar de nuevo" : "Buscar", onclick:() => {
      if (otro) { const t = escrito.value.trim().replace(/\s+/g, " "); if (!t) { escrito.focus(); return; } destino = nombres.find(x => x.toLowerCase() === t.toLowerCase()) || t; otro = false; guardar("crea_destino", destino); }
      buscar(); }});
    const todos = otro ? [] : lista().filter(c => (red === "todas" || redesDe(c).includes(red)) && (!idioma || c.idioma === idioma || c.manual)), ks = c => red === "todas" ? redesDe(c) : [red];
    const estos = todos.filter(c => cumple(c, ver, ks(c)));
    const hay = [...new Set((d?.lista || []).map(c => c.idioma))].filter(l => IDIOMAS[l]), lengua = el("select", {id:"crIdioma"}); lengua.append(new Option("Todos los idiomas", ""), ...hay.map(l => new Option(IDIOMAS[l][0].toUpperCase() + IDIOMAS[l].slice(1), l))); lengua.value = idioma; lengua.onchange = () => { idioma = lengua.value; cuantos = 20; pintar(); };
    const con = k => lista().filter(c => k === "todas" || redesDe(c).includes(k)).length;
    const vacio = !d && !lista().length ? "Todavía no has buscado en este destino." : !todos.length ? `No hay nadie con ${REDES[red] || "ese idioma"} a la vista. Prueba a buscar más abajo.` : {nuevos:"No queda nadie por ver.", sigo:"Aún no has marcado a nadie que sigas.", me_sigue:"Aún no hay nadie que te siga.", escrito:"Aún no has marcado a nadie.", no:"No has descartado a nadie."}[ver];
    caja.replaceChildren(el("h2", {textContent:"Creadores de viajes"}), el("p", {className:"sub", textContent:"Gente que hace vídeos del mismo destino. «Seguir» abre su perfil y allí lo confirmas."}),
      el("div", {className:"cr-pon"}, el("label", {}, "Destino", sel), boton), ...(otro ? [el("label", {style:"display:block;margin-bottom:12px"}, "¿Cuál?", escrito)] : []),
      el("p", {className:"est", role:"status", textContent:aviso || (d && !otro ? `Buscado ${hace(d.cuando)}.` : "")}), ...(avisoMio ? [el("p", {className:"malo", textContent:avisoMio})] : []),
      ...(otro || !(d || lista().length) ? [] : [barra([["todas", `Todas (${con("todas")})`], ...Object.entries(REDES).map(([k, t]) => [k, `${t} (${con(k)})`])], red, k => { red = k; }, "Red"),
        barra(Object.entries(VER).map(([k, t]) => [k, `${t} (${todos.filter(c => cumple(c, k, ks(c))).length})`]), ver, k => { ver = k; }, "Mostrar"), ...(hay.length > 1 ? [el("label", {style:"display:block;margin-bottom:14px"}, "Idioma", lengua)] : [])]),
      ...(estos.length || otro ? [] : [el("p", {textContent:vacio})]), el("div", {className:"cr-l"}, estos.slice(0, cuantos).map(tarjeta)),
      ...(estos.length > cuantos ? [el("button", {type:"button", textContent:`Ver más (quedan ${estos.length - cuantos})`, style:"width:100%;margin-top:14px", onclick:() => { cuantos += 20; pintar(); }})] : []), ...(otro ? [] : [anadir()]));
    if (foco) [...caja.querySelectorAll("[data-f]")].find(x => x.dataset.f === foco)?.focus({preventScroll:true});
  }

  async function traer() { try { datos = JSON.parse(await (await gh(`/contents/creadores.json?ref=${RAMA}&t=${Date.now()}`, {tipo:"blob"})).text()); } catch (e) { if (e.status !== 404) throw e; } datos.destinos ||= {}; }
  async function abrir(...a) {
    [gh, caja, sinPermiso] = a; pintar();
    try { const [, m] = await Promise.all([traer(), leerMarcas()]); marcas = m.d; pendientes.forEach(f => f(marcas)); } catch (e) { if (caducado(e)) return; aviso = "No he podido leer la lista: " + e.message; }
    if (!caja.hidden && !caja.contains(document.activeElement)) pintar();
    else if (!caja.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) pintar();
  }
  async function buscar() {
    if (buscando) return; const cual = destino, antes = datos.destinos[cual]?.cuando, titulo = "creadores|" + cual;
    buscando = true; aviso = "Buscando en YouTube. Tarda alrededor de un minuto."; pintar();
    try {
      const runs = async () => (await gh(`${ACCION}/runs?event=workflow_dispatch&per_page=10&t=${Date.now()}`)).workflow_runs, previa = Math.max(0, ...(await runs()).map(r => r.id)); let run;
      await gh(ACCION + "/dispatches", {intentos:1, cuerpo:JSON.stringify({ref:"main", inputs:{destino:cual, otros:(DESTINOS[cual] || []).join(","), idiomas:"pt,es,en"}})});
      for (const tope = Date.now() + 6 * 60000; Date.now() < tope;) { await espera(5000); run = (await runs()).find(r => r.id > previa && r.display_title === titulo) || run; if (run?.status === "completed") break; }
      await traer(); const d = datos.destinos[cual];
      aviso = d && d.cuando !== antes ? d.lista.length ? "" : "No he encontrado creadores de ese sitio. Prueba con el país en vez de la ciudad." : run?.status === "completed" ? "La búsqueda ha fallado. Puede ser el permiso de YouTube o el límite de búsquedas de hoy. Prueba más tarde." : "Está tardando más de lo normal. Vuelve en unos minutos.";
    } catch (e) { buscando = false; if (caducado(e)) return; aviso = "No se ha podido buscar: " + e.message; }
    buscando = false; pintar();
  }
  return {abrir};
})();
