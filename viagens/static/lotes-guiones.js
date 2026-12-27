// Pestaña «Guiones»: la historia de cada lugar, comidas e ideas virales para contar a cámara. Con el GPS pone primero lo que hay cerca.
// Cada guion lleva tipo: nada (lugar), «comida» o «viral». Las comidas y las ideas no tienen coordenadas: valen para su zona o para todo el país.
// Los textos están en guiones.json. Todo queda guardado en el móvil (sw.js): funciona sin conexión.
window.Guiones = (() => {
  const nuevo = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h); return e; };
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacén: vale para esta visita */ } };
  const TIPOS = [["lugar", "Lugares"], ["comida", "Comidas"], ["viral", "Ideas virales"]], tipoDe = g => g.tipo || "lugar";
  let datos, caja, usar, idioma, tipo = "lugar", zona = "", yo = null, buscando = false, aviso = "", hechos = new Set(leer("lotes_grabados", [])), destino = null;
  const cargar = () => datos ? Promise.resolve(datos) : fetch("guiones.json").then(r => { if (!r.ok) throw Error(); return r.json(); }).then(d => (datos = d));
  const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  const lejos = d => d < 1 ? "a menos de 1 km" : `a unos ${Math.round(d).toLocaleString("es")} km`;
  const segundos = t => Math.round(t.trim().split(/\s+/).length / 2.4);

  function ubicar() {
    if (!navigator.geolocation) { aviso = "Este navegador no da la ubicación. Elige la zona."; return pintar(); }
    buscando = true; aviso = "Buscando dónde estás. Sin internet puede tardar un minuto, mejor al aire libre."; pintar();
    navigator.geolocation.getCurrentPosition(p => {
      buscando = false; yo = {lat:p.coords.latitude, lon:p.coords.longitude}; zona = "";
      const d = Math.min(...datos.filter(x => x.lat).map(x => km(yo, x)));
      aviso = d > 60 ? `Lo más cercano está ${lejos(d)}. Están ordenados por distancia.` : "Ordenados por distancia. La posición de cada lugar es aproximada."; pintar();
    }, e => {
      buscando = false; aviso = e.code === 1 ? "La app no tiene permiso para ver tu ubicación. Dáselo en los ajustes del navegador o elige la zona." : "No se ha podido encontrar tu ubicación. Prueba al aire libre o elige la zona."; pintar();
    }, {enableHighAccuracy:true, timeout:60000, maximumAge:120000});
  }
  const dlg = nuevo("dialog", {style:"width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;border:0;padding:0;background:#0A2B2A;color:#F7F9F8;overflow:auto"}); document.body.append(dlg);
  /** El guion en letra grande, para ensayarlo o leerlo. */
  function leerGrande(g) {
    let i = idioma, letra = leer("lotes_letra", 28);
    const ver = () => {
      const b = (t, f, on) => { const x = nuevo("button", {type:"button", textContent:t, onclick:f, style:"padding:8px 14px"}); if (on !== undefined) { x.setAttribute("aria-pressed", on); if (on) x.style.cssText += ";background:var(--sol);color:#0F3B3A"; } return x; };
      const tam = d => () => { letra = Math.max(20, Math.min(52, letra + d)); guardar("lotes_letra", letra); ver(); };
      dlg.replaceChildren(nuevo("div", {style:"position:sticky;top:0;background:#0A2B2A;padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px"},
        b("Cerrar", () => dlg.close()), b("Portugués", () => { i = 0; ver(); }, !i), b("Español", () => { i = 1; ver(); }, !!i), Object.assign(b("A−", tam(-4)), {ariaLabel:"Letra más pequeña"}), Object.assign(b("A+", tam(4)), {ariaLabel:"Letra más grande"})),
      nuevo("div", {style:"padding:12px 20px 60px;max-width:900px;margin:auto"}, nuevo("p", {textContent:`${g.nombre}. Se dice «${g.suena}».`, style:"opacity:.85"}),
        ...g.guion[i].split(/(?<=[.!?…])\s+(?=[\p{Lu}¿¡])/u).map(f => nuevo("p", {lang:i ? "es" : "pt", textContent:f, style:`font-size:${letra}px;line-height:1.4;margin:0 0 .6em;max-width:none`}))));
      dlg.scrollTop = 0;
    };
    ver(); dlg.showModal();
  }
  /** Lo que se publicará en cada red, con botón para copiarlo a mano. */
  function listos(g) {
    const t = g.redes_por[idioma], tags = g.tags[idioma].join(" ");
    const uno = (rot, x) => { const b = nuevo("button", {type:"button", textContent:"Copiar", ariaLabel:"Copiar " + rot, style:"background:var(--hondo);font-size:15px;min-height:44px;flex:none", async onclick() { try { await navigator.clipboard.writeText(x); b.textContent = "Copiado"; } catch { b.textContent = "No se pudo"; } setTimeout(() => { b.textContent = "Copiar"; }, 2000); }});
      return nuevo("div", {style:"margin-top:12px"}, nuevo("div", {style:"display:flex;justify-content:space-between;align-items:center;gap:10px"}, nuevo("b", {textContent:rot}), b), nuevo("p", {lang:idioma ? "es" : "pt", textContent:x, style:"white-space:pre-line;font-size:15px;margin:4px 0 0"})); };
    return nuevo("details", {}, nuevo("summary", {textContent:"Textos para cada red"}), uno("Título en YouTube", g.yt[idioma]), uno("YouTube", `${t.youtube}\n\n${tags} #Shorts`), uno("TikTok", `${t.tiktok}\n\n${tags}`), uno("Instagram", `${t.instagram}\n\n${tags}`));
  }
  function ficha(g) {
    const visto = hechos.has(g.id), d = yo && g.lat ? km(yo, g) : null, i = idioma, que = {comida:"Hacer un vídeo de esta comida", viral:"Hacer un vídeo con esta idea"}[g.tipo] || "Hacer un vídeo de este lugar";
    const marca = nuevo("button", {type:"button", textContent:visto ? "✓ Grabado" : "Marcar grabado", style:"background:var(--hondo);font-size:15px", onclick() { visto ? hechos.delete(g.id) : hechos.add(g.id); guardar("lotes_grabados", [...hechos]); pintar(); }});
    marca.setAttribute("aria-pressed", visto);
    const dato = (t, x) => nuevo("p", {style:"font-size:15px"}, nuevo("b", {textContent:t + " "}), x), enlace = (t, u) => nuevo("a", {textContent:t, href:u, target:"_blank", rel:"noopener", style:"display:inline-block;padding:10px 14px 10px 0"});
    const a = nuevo("article", {style:"margin-bottom:14px"}, nuevo("h3", {textContent:g.nombre, style:"margin:0;font-size:19px;line-height:1.25"}),
      nuevo("p", {className:"arch", style:"white-space:normal;margin:2px 0 10px", textContent:[g.zona, d != null && lejos(d), `unos ${segundos(g.guion[i])} s`, visto && "grabado"].filter(Boolean).join(", ")}),
      nuevo("p", {lang:i ? "es" : "pt", textContent:g.guion[i], style:"font-size:17px"}),
      ...(g.tipo ? [nuevo("p", {style:"font-size:15px;background:var(--hondo);border-radius:10px;padding:10px 12px"}, nuevo("b", {textContent:"Cómo grabarlo: "}), g.consejo)] : []),
      nuevo("div", {style:"display:grid;grid-template-columns:1fr 1fr;gap:8px"}, nuevo("button", {type:"button", textContent:"Leer en grande", style:"background:var(--hondo);font-size:15px", onclick:() => leerGrande(g)}), marca),
      nuevo("button", {type:"button", className:"sol", style:"width:100%;margin-top:8px", textContent:destino ? "Usar en este vídeo" : que, onclick:() => { const t = destino; destino = null; usar(g, t); }}),
      listos(g), nuevo("details", {}, nuevo("summary", {textContent:"Curiosidades y consejos"}), dato("Cómo suena:", `${g.vi}, «${g.suena}»`), dato("Qué es:", g.descripcion), dato("Curiosidad:", g.curiosidad), dato(g.tipo ? "¿Es verdad?" : "¿Hecho o leyenda?", g.rigor), ...(g.tipo ? [] : [dato("Para grabar:", g.consejo)]),
        nuevo("p", {}, ...(g.mapa ? [enlace(g.tipo === "comida" ? "Buscar dónde comerlo" : "Ver en el mapa", g.mapa)] : []), ...(g.fuente ? [enlace("Fuente", g.fuente)] : []))));
    a.dataset.lugar = g.id; return a;
  }
  function pintar() {
    if (!caja || !datos) return;
    const deTipo = datos.filter(g => tipoDe(g) === tipo), zonas = [...new Set(deTipo.map(g => g.zona))], chip = (t, on, f) => { const b = nuevo("button", {type:"button", textContent:t, onclick:() => { f(); pintar(); }}); b.setAttribute("aria-pressed", on); return b; };
    if (zona && !zonas.includes(zona)) zona = "";
    let l = deTipo.filter(g => !zona || g.zona === zona);
    if (yo) { const cerca = z => Math.min(9e4, ...datos.filter(x => x.lat && x.zona === z).map(x => km(yo, x))), d = g => g.lat ? km(yo, g) : cerca(g.zona); l = [...l].sort((a, b) => d(a) - d(b)); }      // sin coordenadas: por su zona; lo de todo el país, al final
    caja.replaceChildren(...(destino ? [nuevo("p", {className:"nota", textContent:"Elige un lugar, una comida o una idea para tu vídeo. Se cambiarán el título, los textos, los hashtags, los efectos y el sonido."})] : []),
      nuevo("button", {type:"button", className:"sol", id:"cerca", style:"width:100%;min-height:56px", disabled:buscando, textContent:buscando ? "Buscando…" : "¿Qué tengo cerca?", onclick:ubicar}),
      nuevo("p", {className:"est", role:"status", textContent:aviso, style:"margin-bottom:12px"}),
      nuevo("div", {className:"filtros", role:"group", ariaLabel:"Elegir qué contar"}, ...TIPOS.map(([k, t]) => chip(`${t} (${datos.filter(g => tipoDe(g) === k).length})`, tipo === k, () => { tipo = k; }))),
      ...(zonas.length > 1 ? [nuevo("div", {className:"filtros", role:"group", ariaLabel:"Elegir zona"}, chip("Todas las zonas", !zona, () => { zona = ""; }), ...zonas.map(z => chip(z, zona === z, () => { zona = z; })))] : []),
      nuevo("p", {className:"arch", style:"white-space:normal;margin-bottom:12px", textContent:`${deTipo.filter(g => hechos.has(g.id)).length} de ${deTipo.length} grabados`}), ...l.map(ficha));
  }
  return {
    /** alUsar(lugar, vídeo o null). «para» es el vídeo que ya está empezado, si se viene de su tarjeta. */
    async abrir(nodo, {alUsar, enEspanol, para}) {
      caja = nodo; usar = alUsar; idioma = enEspanol ? 1 : 0; destino = para || null;
      await cargar(); pintar();
      try { if (!yo && !buscando && (await navigator.permissions.query({name:"geolocation"})).state === "granted") ubicar(); } catch { /* se pulsa el botón */ }
    },
    /** Relee los marcados: al subir un vídeo se marca su lugar. */
    releer() { hechos = new Set(leer("lotes_grabados", [])); },
  };
})();
