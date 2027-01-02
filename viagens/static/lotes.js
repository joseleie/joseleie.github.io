// Página de lotes («Bulk»): elegir, rellenar, subir a GitHub, historial y publicar. Ver LOTE.md en la rama lote.
{
const $ = id => document.getElementById(id), NS = "http://www.w3.org/2000/svg";
const COL = {rojo:"#E63946",amarillo:"#FFD60A",blanco:"#FFFFFF",verde:"#2EC4B6",azul:"#3A86FF",rosa:"#FF4D8D",negro:"#444444",beige:"#E8C98A",naranja:"#FF8A00"};
const SIN_SERVIDOR = location.hostname.endsWith(".github.io");      // página suelta en GitHub: el permiso se pega una vez y se queda en el móvil
const ESTILO = {verde:["#0F3B3A","#F2B705"],clasico:["#C8321E","#F2B705"],azul:["#0B4F8A","#8FE3FF"],oscuro:["#111111","#F2B705"]};
const FILTRO = {ninguno:"none",vivido:"saturate(1.45) contrast(1.12)",calido:"sepia(.25) saturate(1.2)",cine:"contrast(1.1) saturate(.85)",fresco:"saturate(1.2) hue-rotate(8deg)",bn:"grayscale(1) contrast(1.15)",vintage:"sepia(.5) contrast(.95)"};
const MUSICAS = {"Marimba tica": "Costa Rica: marimba y guitarra, alegre", "Calipso del Caribe": "Costa Rica: banjo y tambores, playera", "Cítara de Hanoi": "Vietnam: cuerdas y flauta, tranquila", "Bambú y arrozales": "Vietnam: xilófono de bambú, animada", "Templo de Bangkok": "Tailandia: gongs y láminas, tranquila", "Fiesta de Isan": "Tailandia: laúd y tambores, animada", "Mariachi en la plaza": "México: trompetas y violines, animada", "Son jarocho": "México: arpa y jarana, con ritmo suave", "Merengue del barrio": "Rep. Dominicana: acordeón y güira, muy animada", "Bachata de noche": "Rep. Dominicana: guitarra y bongós, romántica", "Rumba flamenca": "España: guitarra y palmas, con ritmo", "Pasodoble al sol": "España: trompetas y castañuelas, festiva", "Fado de Lisboa": "Portugal: guitarra portuguesa, melancólica", "Vira do Minho": "Portugal: acordeón y bombo, muy alegre", "Playa relax": "suave, para playas", "Aventura": "alegre, con ritmo", "Atardecer lo-fi": "cálida y tranquila", "Mercado vivo": "percusión, para mercados", "Selva": "naturaleza y cascadas", "Viaje épico": "amplia, para paisajes", "Noche de ciudad": "urbana, para la noche"};
const PISTA = {"Playa relax": "playa-relax", "Aventura": "aventura", "Atardecer lo-fi": "atardecer-lofi", "Mercado vivo": "mercado-vivo", "Selva": "selva", "Viaje épico": "viaje-epico", "Noche de ciudad": "noche-ciudad", "Marimba tica": "cr-marimba-tica", "Calipso del Caribe": "cr-calipso-caribe", "Cítara de Hanoi": "vn-citara-de-hanoi", "Bambú y arrozales": "vn-bambu-y-arrozales", "Templo de Bangkok": "th-templo-de-bangkok", "Fiesta de Isan": "th-fiesta-de-isan", "Mariachi en la plaza": "mx-mariachi-en-la-plaza", "Son jarocho": "mx-son-jarocho", "Merengue del barrio": "do-merengue-del-barrio", "Bachata de noche": "do-bachata-de-noche", "Rumba flamenca": "es-rumba-flamenca", "Pasodoble al sol": "es-pasodoble-al-sol", "Fado de Lisboa": "pt-fado-de-lisboa", "Vira do Minho": "pt-vira-do-minho"};
const FIJAS = {
  sonido:[["musica","Solo la música"],["mezcla","La voz del vídeo y música bajita"],["original","Solo el sonido del vídeo"]],
  parte:[["","Entero"],["0-1","El primer segundo"],["0-2","Los primeros 2 s"],["0-3","Los primeros 3 s"],["0-5","Los primeros 5 s"],["0-10","Los primeros 10 s"],["0-20","Los primeros 20 s"],["0-30","Los primeros 30 s"],["0-60","El primer minuto"]],
  separador:[["fundido","Fundido"],["variado","Variado: una distinta cada vez"],["latigazo","Golpe de cámara"],["arriba","Golpe de cámara hacia arriba"],["zoomrapido","Zoom rápido"],["vuelta","Giro rápido"],["glitch","Glitch"],["luz","Entrada de luz"],["sacudida","Sacudida"],["corte","Corte directo"],["suave","Barrido suave"],["deslizar","Deslizar al lado"],["subir","Deslizar hacia arriba"],["zoom","Zoom"],["movido","Movimiento borroso"],["flash","Destello blanco"],["negro","Pasar por negro"],["circulo","Círculo que se abre"],["cerrar","Círculo que se cierra"],["reloj","Aguja de reloj"],["puertas","Puertas"],["diagonal","En diagonal"],["persianas","Persianas"],["tiras","Tiras"],["pixeles","Píxeles"],["puntos","Puntos"]],
  entrada:[["ninguno","Sin efecto"],["zoom","Zoom de entrada"],["giro","Giro con zoom"],["enfoque","De borroso a nítido"],["color","De blanco y negro a color"],["destello","Destello blanco"],["fundido","Desde negro"],["temblor","Temblor"],["interferencia","Interferencia de tele"],["cortina","Cortina que se abre"],["telon","Telón que sube"],["persianas","Franjas"],["circulo","Círculo que se abre"],["cine","Barras de cine"]],
  duracion:[["","Como quede (máximo 3 min)"],["acelerar 90","Acelerar hasta 1 min y medio"],["acelerar 60","Acelerar hasta 1 minuto"],["acelerar 30","Acelerar hasta 30 s"],["cortar 90","Cortar en 1 min y medio"],["cortar 60","Cortar en 1 minuto"],["cortar 30","Cortar en 30 s"]],
  segundos:[["5","5 segundos"],["1","1 segundo"],["2","2 segundos"],["3","3 segundos"],["8","8 segundos"]],
  subs:[["sin","Sin subtítulos"],["auto","Automáticos, de la voz"],["con","Los escribo yo"]],
  filtro:[["vivido","Colores vivos"],["ninguno","Sin filtro"],["calido","Cálido"],["fresco","Fresco"],["cine","Cine"],["vintage","Antiguo"],["bn","Blanco y negro"]],
  estilo:[["verde","Verde"],["clasico","Rojo"],["azul","Azul"],["oscuro","Negro"]],
};
const OTRO = "\u0000otro";
let formas = {}, n = 0, modo = "bulk";
// Un vídeo («it») tiene uno o varios clips. En «Bulk» cada archivo es un vídeo; en «Un vídeo» todos se unen en uno.
// «Un vídeo» puede guardar varios ya preparados (it.aparte), por ejemplo sin conexión: cada uno se sube solo, con su botón.
const porModo = {uno:[], bulk:[]};
const actual = () => porModo.uno.find(it => !it.aparte);

const el = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h); return e; };
const opciones = (s, l) => s.replaceChildren(...l.map(([v, t]) => new Option(t, v)));
const nombreForma = k => (formas[k] ? formas[k].label.replace(/^\S+\s/, "") : k);
const emoji = k => (formas[k] ? formas[k].label : k);

// ---------- Vista previa: mismas medidas que usa el montaje (1080 × 1920) ----------
function dibujar(it) {
  etiquetar(it);
  const s = it.svg, v = it.val, nodo = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; s.append(e); return e; };
  s.replaceChildren();
  it.medio.style.filter = FILTRO[v.filtro];
  const f = formas[v.dibujo], logo = () => nodo("image", {href:"logo.png", x:36, y:140, width:270});      // mismas medidas que logo.py
  if (f) for (const p of f.partes) { const c = p.c === "main" ? COL[f.def] : p.c;
    nodo("path", {d:p.d, transform:"translate(540 269) scale(.9)", fill:p.aro ? "none" : c, stroke:p.aro ? c : "#000", "stroke-width":p.aro ? 26 : 5}); }
  const t = v.titulo.trim().toUpperCase(), d = v.detalle.trim().slice(0, 34);
  if (!t) return logo();
  let l = [t];
  if (t.length > 14 && t.includes(" ")) { let m = -1; [...t].forEach((c, i) => { if (c === " " && (m < 0 || Math.abs(i - t.length / 2) < Math.abs(m - t.length / 2))) m = i; }); l = [t.slice(0, m), t.slice(m + 1)]; }
  const pie = v.guia ? techoGuia(v) - (d ? 140 : 14) : 0, fs = Math.min(pie ? (pie - 450) / (l.length * 1.2) : 170, Math.max(64, Math.min(170, 920 / (.72 * Math.max(...l.map(x => x.length)))))), h = l.length * fs * 1.2 + 90, yc = it.yc = pie ? pie - h / 2 : 1480, y = yc - h / 2, [a, b] = ESTILO[v.estilo];
  nodo("rect", {x:0, y, width:1080, height:h, fill:a}); nodo("rect", {x:0, y:y + h, width:1080, height:14, fill:b});
  l.forEach((x, i) => nodo("text", {x:540, y:yc + (i - (l.length - 1) / 2) * fs * 1.2, "font-size":fs, fill:"#fff", "text-anchor":"middle", "dominant-baseline":"central", "font-family":"Arial,Liberation Sans,sans-serif", "font-weight":700}, x));
  if (d) { nodo("rect", {x:120, y:y + h + 40, width:840, height:100, fill:b}); nodo("text", {x:540, y:y + h + 90, "font-size":56, fill:"#1a1a1a", "text-anchor":"middle", "dominant-baseline":"central", "font-family":"Arial,Liberation Sans,sans-serif", "font-weight":700}, d); }
  logo();
}
function medio(c) {
  if (c.foto) return el("img", {src:c.url, alt:"", onerror(){ this.style.visibility = "hidden"; }});
  const v = el("video", {src:c.url + "#t=0.5", muted:true, playsInline:true, loop:true, preload:"metadata"});
  v.onclick = () => v.paused ? v.play().catch(() => {}) : v.pause();
  return v;
}
function vista(it) {
  const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 1080 1920"); s.style.pointerEvents = "none";
  it.svg = s; it.medio = medio(it.clips[0]);
  return el("div", {className:"pv"}, it.medio, s);
}

// ---------- «Ver cómo queda»: el vídeo entero antes de crearlo, con los tiempos de montaje.py, efectos.py, ffmpeg_render.py y guia.py ----------
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), VARIADO = ["latigazo", "zoomrapido", "luz", "suave", "vuelta", "circulo", "arriba", "glitch", "sacudida", "flash"];
/** Qué trozo de cada clip sale, cuándo empieza y a qué velocidad. Igual que ajustar.repartir. */
function guionDe(it) {
  const cl = it.clips.map(c => { const [a, b] = tramo(c) || [0, 0], l = c.largo || 0; return {c, a, d:c.foto ? Number(it.val.segundos) || 5 : Math.max(.2, (b ? (l ? Math.min(b, l) : b) : l || 5) - a)}; });
  const sol = it.val.separador === "corte" || cl.length < 2 ? 0 : Math.min(.5, Math.min(...cl.map(x => x.d)) / 5), m = /(\w+) (\d+)/.exec(it.val.duracion || ""), n = cl.length - 1, suma = cl.reduce((t, x) => t + x.d, 0);
  const vel = m && m[1] === "acelerar" && suma - sol * n > m[2] ? lim(suma / (Number(m[2]) + sol * n), 1, 2) : 1; let t = 0;
  for (const x of cl) { x.d /= vel; x.ini = t; t += x.d - sol; }
  return {cl, sol, vel, dur:Math.min(t + sol, m ? Number(m[2]) : 180)};
}
/** Paso de un clip (a) al siguiente (b): p va de 0 a 1. */
function pasar(q, p, a, b, luz) {
  const e = p * p * (3 - 2 * p), pc = x => x * 100 + "%", A = a.style, B = b.style, mueve = (eje, d, bl) => { A.transform = `translate${eje}(${pc(-d)})`; B.transform = `translate${eje}(${pc(1 - d)})`; if (bl) A.filter = B.filter = `blur(${bl}px)`; };
  const rayas = (n, dir) => { const w = 100 / n; B.maskImage = `repeating-linear-gradient(${dir},#000 0 ${w * p}%,transparent ${w * p}% ${w}%)`; }, tapa = (c, k) => { luz.style.background = c; luz.style.opacity = k; B.opacity = p < .5 ? 0 : 1; };
  switch (q) {
    case "latigazo": return mueve("X", e, 14 * Math.sin(p * Math.PI)); case "arriba": return mueve("Y", e, 14 * Math.sin(p * Math.PI)); case "deslizar": return mueve("X", p); case "subir": return mueve("Y", p);
    case "suave": B.maskImage = `linear-gradient(to left,#000 ${pc(p * 1.3 - .3)},transparent ${pc(p * 1.3)})`; return;
    case "zoom": case "zoomrapido": A.transform = `scale(${1 + 2 * e})`; B.transform = `scale(${1 + .6 * (1 - e)})`; B.opacity = lim(p * 3 - 1); return;
    case "vuelta": A.transform = `scale(1.6) rotate(${90 * e}deg)`; B.transform = `scale(${1 + .8 * (1 - e)}) rotate(${-90 * (1 - e)}deg)`; B.opacity = p < .5 ? 0 : 1; return;
    case "glitch": case "sacudida": { const x = Math.sin(p * 60) * 4 * (1 - p), y = q === "glitch" ? 0 : Math.cos(p * 47) * 3 * (1 - p); A.transform = B.transform = `translate(${x}%,${y}%) scale(1.08)`; if (q === "glitch") A.filter = B.filter = `hue-rotate(${p < .5 ? 70 : -40}deg) contrast(1.4)`; B.opacity = p < .5 ? 0 : 1; return; }
    case "luz": return tapa("linear-gradient(100deg,#ffb347,#fff3d0,#ff7a3c)", Math.sin(p * Math.PI)); case "flash": return tapa("#fff", Math.sin(p * Math.PI)); case "negro": return tapa("#000", Math.sin(p * Math.PI));
    case "circulo": B.clipPath = `circle(${p * 72}% at 50% 50%)`; return; case "cerrar": B.maskImage = `radial-gradient(circle,transparent ${(1 - p) * 72}%,#000 ${(1 - p) * 72 + 1}%)`; return;
    case "reloj": B.maskImage = `conic-gradient(#000 ${pc(p)},transparent 0)`; return; case "diagonal": B.maskImage = `linear-gradient(to bottom right,#000 ${pc(p)},transparent ${pc(p + .02)})`; return;
    case "puertas": B.clipPath = `inset(0 ${(1 - p) * 50}%)`; return; case "persianas": return rayas(8, "to bottom"); case "tiras": return rayas(8, "to right");
    case "puntos": B.maskImage = `radial-gradient(circle,#000 ${p * 75}%,transparent ${p * 75 + 1}%)`; B.maskSize = "12px 12px"; return;
    case "pixeles": case "movido": A.filter = B.filter = `blur(${12 * Math.sin(p * Math.PI)}px)`; }
  B.opacity = p;
}
/** Efecto al empezar: mueve la imagen y dibuja encima. */
function entrar(q, t, caja, tapas, col) {
  const k = Math.pow(Math.max(0, 1 - t / .8), 3), s = caja.style; let tr = "", f = "";
  if (q === "zoom") tr = `scale(${1 + .6 * k})`; else if (q === "giro") tr = `rotate(${.45 * k}rad) scale(${1 + .81 * k})`;
  else if (q === "enfoque") f = `blur(${14 * Math.max(0, 1 - t / .84) ** 1.6}px)`; else if (q === "color") f = `saturate(${lim((t - .3) / .7)})`;
  else if (q === "temblor") { const z = .12 * Math.max(0, 1 - t / .7); tr = `scale(${1 + z}) translate(${Math.sin(t * 70) * z * 45}%,${Math.cos(t * 53) * z * 45}%)`; }
  else if (q === "interferencia" && t < .75 && t % .25 < .14) f = "hue-rotate(60deg) contrast(1.5) brightness(1.15)";
  s.transform = tr; s.filter = f;
  const u = (a, b) => lim((t - a) / (b - a)) * 100, R = (x, y, w, h, c, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`, x = u(.15, .8) * 6, [c1, c2] = col; let d = "";
  if (t < 1.1) switch (q) {
    case "fundido": d = R(0, 0, 1080, 1920, "#000", 1 - lim(t / .8)); break; case "destello": d = R(0, 0, 1080, 1920, "#fff", 1 - lim(t / .6)); break;
    case "cortina": d = R(-20 - x, 0, 560, 1920, c1) + R(540 + x, 0, 560, 1920, c1) + R(526 - x, 0, 14, 1920, c2) + R(540 + x, 0, 14, 1920, c2); break;
    case "telon": { const y = u(.15, .85) * 19.6; d = R(0, -y, 1080, 1940, c1) + R(0, 1900 - y, 1080, 24, c2); break; }
    case "persianas": for (let i = 0; i < 8; i++) d += R((i % 2 ? 11 : -11) * u(.06 * i, .5 + .06 * i), i * 240, 1080, 241, i % 4 === 3 ? c2 : c1); break;
    case "circulo": { const r = 90 + 1070 * lim((t * 30 - 3) / 22) ** 1.7; if (t < .87) d = `<path fill-rule="evenodd" fill="${c1}" d="M0 0H1080V1920H0ZM${540 - r} 960a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0"/>`; break; }
    case "cine": { const y = u(.25, 1) * 7.8; d = R(0, -y, 1080, 760, "#000") + R(0, 1160 + y, 1080, 760, "#000"); } }
  if (tapas._d !== d) tapas.innerHTML = tapas._d = d;
}
let previaAbierta = null;
async function verPrevia(it, desde = 0) {
  if (previaAbierta) return;
  callar(); it.medio.pause?.();
  const v = it.val, P = {position:"absolute", inset:"0", width:"100%", height:"100%"}, pon = (e, s) => { Object.assign(e.style, s); return e; }, svg = () => { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 1080 1920"); return pon(s, {...P, pointerEvents:"none"}); };
  const dlg = el("dialog", {ariaLabel:"Cómo queda el vídeo"}), caja = el("div"), luz = el("div"), tapas = svg(), capas = pon(it.svg.cloneNode(true), {...P, pointerEvents:"none"}), letras = el("p"), estado = el("p", {textContent:"Preparando…"}), linea = el("i"), nota = el("p");
  const esc = el("div", {}, caja, tapas, letras, capas, estado), boton = el("button", {type:"button", className:"sol", textContent:"Pausa"}), cerrar = el("button", {type:"button", textContent:"Cerrar", style:"background:var(--hondo)", onclick:() => dlg.close()});
  pon(dlg, {padding:"10px", boxSizing:"border-box", overflowX:"hidden", width:"min(96vw, 460px)", maxHeight:"98dvh"}); pon(esc, {position:"relative", aspectRatio:"9/16", width:"min(100%, calc((98dvh - 170px) * 9 / 16))", margin:"0 auto", overflow:"hidden", borderRadius:"10px", background:"#000", containerType:"size"});
  pon(caja, {...P, overflow:"hidden", isolation:"isolate"}); pon(luz, {...P, opacity:0, zIndex:3}); caja.append(luz); pon(letras, {position:"absolute", left:"6%", right:"6%", bottom:"33cqh", margin:0, textAlign:"center", font:"700 4.4cqh/1.2 Arial,sans-serif", color:"#fff", textShadow:"0 0 4px #000,0 0 4px #000,0 0 4px #000"});
  if (v.subs === "con") letras.style.bottom = "34cqh";
  pon(estado, {...P, margin:0, display:"grid", placeItems:"center", textAlign:"center", padding:"20px", background:"#0009"}); estado.setAttribute("role", "status");
  pon(linea, {display:"block", height:"5px", width:0, background:"var(--sol)", borderRadius:"3px"}); pon(nota, {fontSize:"13px", lineHeight:1.35, margin:"8px 2px", opacity:.9});
  dlg.append(esc, el("div", {style:"background:var(--hondo);border-radius:3px;margin-top:8px"}, linea), nota, el("div", {className:"dos"}, cerrar, boton)); document.body.append(dlg);
  let vivo = true, reloj = 0, voces = [];
  const musica = v.sonido === "original" || !PISTA[v.musica] ? null : Object.assign(new Audio(`musica/${PISTA[v.musica]}.mp3`), {loop:true}), hojas = new Map(), habla = window.speechSynthesis;
  previaAbierta = dlg;
  dlg.onclose = () => { vivo = false; cancelAnimationFrame(reloj); habla?.cancel(); musica?.pause(); for (const h of hojas.values()) h.fuera(); hojas.clear(); dlg.remove(); previaAbierta = null; document.removeEventListener("visibilitychange", oculto); };
  dlg.showModal();
  for (const c of it.clips) if (!c.foto && !c.largo) c.largo = await duracion(c);
  if (habla) { voces = habla.getVoices(); if (!voces.length) voces = await new Promise(ok => { const f = () => ok(habla.getVoices()); habla.addEventListener("voiceschanged", f, {once:true}); setTimeout(f, 1200); }); }
  if (!vivo) return;
  const {cl, sol, vel, dur} = guionDe(it), subs = v.subs === "con" ? tiemposSubs(v.texto, dur) : null;
  // guía animado: solo se usa una voz de Portugal, nunca una de Brasil
  const entra = HABLA - .45, hayGuia = v.guia && dur >= entra + 1.5 && !(v.guia === "voz" && v.sonido === "musica"), deAqui = voces.filter(x => /^pt[-_]pt/i.test(x.lang)), voz = deAqui.find(x => !/joaquim|duarte|crist[ió]ano|h[ée]lio|\bmale|masculin|-(jmn|pmj)\b/i.test(x.name || "")) || deAqui[0], leido = hayGuia && v.guia === "leer" ? (v.guia_texto || "").match(/[^.!?…]+[.!?…]*\s*/g) || [] : [];
  const ritmo = lim(segundosLeer(v.guia_texto || "") / Math.max(1, dur - HABLA - .4), 1, 1.09); let dicho = 0, hablando = false, suena = false, hablo = null, nivel = 1; const empieza = HABLA;
  let muneco = null, boca = null;
  if (hayGuia) { const alto = altoGuia(v) / 19.2;
    boca = pon(el("i"), {position:"absolute", left:"37.5%", top:`${315 / 6.42}%`, width:"25%", height:`${70 / 6.42}%`, background:"url(guia/bocas.png) 0 0/100% 500%"});
    muneco = pon(el("div", {}, pon(el("img", {src:`guia/${v.guia_quien || guiaDe(it)}-grande.webp`, alt:""}), {width:"100%", height:"100%", display:"block"}), boca), {position:"absolute", height:alto + "%", aspectRatio:"400/642", top:1720 / 19.2 - alto + "%", [v.guia_lado === "derecha" ? "right" : "left"]:(v.guia_lado === "derecha" ? 150 : 40) / 10.8 + "%", visibility:"hidden"}); esc.insertBefore(muneco, estado); }
  const avisos = ["Muestra rápida: el vídeo final sale con más calidad y acaba con 2 segundos que piden seguirte."];
  if (leido.length) avisos.push(voz && habla ? "La voz es la de tu móvil; la del vídeo final es otra." : "Tu móvil no tiene voz de Portugal: aquí el guía no suena, pero en el vídeo final sí habla.");
  if (v.guia && !hayGuia) avisos.push("El guía no sale: el vídeo es demasiado corto o solo lleva música.");
  avisos.push(...sobraTexto(it));
  if (v.ritmo && valeMejora(it, "ritmo")) avisos.push("Los cortes al ritmo se ajustan al crear el vídeo.");
  if (v.subs === "auto") avisos.push("Los subtítulos automáticos se hacen al crear el vídeo."); if (it.clips.some(c => c.fondo)) avisos.push("El cambio de fondo solo se ve en el vídeo final.");
  nota.textContent = avisos.join(" ");
  // capas del dibujo de la miniatura, cada una con su momento
  const g = {}; for (const n of [...capas.children]) { const k = n.tagName === "path" ? "dib" : n.tagName; (g[k] ||= []).push(n); }
  const dib = document.createElementNS(NS, "g"); capas.prepend(dib); dib.append(...(g.dib || [])); dib.style.transformOrigin = "540px 269px";
  const rects = g.rect || [], textos = g.text || [];
  const HOJA = i => {
    if (hojas.has(i)) return hojas.get(i);
    const x = cl[i], w = pon(el("div"), {...P, overflow:"hidden", visibility:"hidden", zIndex:1}), h = {w, x, m:null, mal:false, fuera() { if (h.m) { h.m.pause(); h.m.removeAttribute("src"); h.m.load(); } w.remove(); }}; w.style.maskRepeat = "repeat";
    if (x.c.foto) w.append(h.zoom = pon(el("div", {}, pon(el("img", {src:x.c.url, alt:""}), {...P, objectFit:"cover", filter:"blur(12px)", transform:"scale(1.1)"}), pon(el("img", {src:x.c.url, alt:""}), {...P, objectFit:"contain"})), P));
    else { const m = h.m = pon(el("video", {src:x.c.url, playsInline:true, preload:"auto", muted:v.sonido === "musica"}), {...P, objectFit:"cover"}); m.disableRemotePlayback = true; m.defaultPlaybackRate = m.playbackRate = vel; m.onloadedmetadata = () => { const q = x.a + Math.max(0, t - x.ini) * vel; if (q) m.currentTime = q; }; m.onerror = () => { h.mal = true; leeTrozo(x.c.file, 0, 1).then(ok => { h.roto = !ok; }); }; w.append(m); }
    for (const e of h.zoom ? h.zoom.children : w.children) e.style.filter = [e.style.filter, FILTRO[v.filtro] === "none" ? "" : FILTRO[v.filtro]].filter(Boolean).join(" ");
    caja.append(w); hojas.set(i, h); return h; };
  const vivas = v.foto_viva ? cl.filter(x => x.c.foto && !x.c.fondo) : [];
  let t = Math.min(desde, Math.max(0, dur - .5)), antes = 0, en = true, fin = false, atasco = 0;
  for (let q = empieza; dicho < leido.length && (q += segundosLeer(leido[dicho]) / ritmo) <= t;) dicho++;
  const datos = losDatos(v.datos), cuando = tiemposDatos(datos.length, dur), fichas = svg(); esc.insertBefore(fichas, letras); let pintada = "";
  const callo = () => { if (hablo) hablo.onend = hablo.onerror = null; hablo = null; hablando = suena = false; habla?.cancel(); };
  function decir() {
    if (dicho >= leido.length || !voz || hablando) return;
    const u = hablo = new SpeechSynthesisUtterance(leido[dicho].trim()); u.voice = voz; u.lang = "pt-PT"; u.rate = ritmo; hablando = true; u.onstart = () => { if (hablo === u) suena = true; };
    u.onend = () => { if (hablo === u) { hablando = suena = false; dicho++; } }; u.onerror = () => { if (hablo === u) { hablando = suena = false; dicho = leido.length; } }; habla.speak(u);
  }
  function parado() { for (const h of hojas.values()) h.m?.pause(); musica?.pause(); callo(); }
  function boton_() { boton.textContent = fin ? "Ver otra vez" : en ? "Pausa" : "Seguir"; }
  function pausa() { if (fin) { fin = false; t = 0; dicho = 0; en = true; for (const h of hojas.values()) h.fuera(); hojas.clear(); if (musica) musica.currentTime = 0; } else en = !en; if (!en) parado(); boton_(); }
  boton.onclick = esc.onclick = pausa;
  function oculto() { if (document.visibilityState === "hidden" && en && !fin) pausa(); }
  document.addEventListener("visibilitychange", oculto);
  function cuadro(ahora) {
    if (!vivo) return; reloj = requestAnimationFrame(cuadro);
    const dt = Math.min(.1, (ahora - (antes || ahora)) / 1000); antes = ahora;
    let i = 0; while (i + 1 < cl.length && t >= cl[i + 1].ini) i++;
    const h = HOJA(i), sig = i + 1 < cl.length ? HOJA(i + 1) : null, p = i && sol ? (t - cl[i].ini) / sol : 1, prev = p < 1 ? HOJA(i - 1) : null;
    for (const [k, x] of hojas) if (x !== h && x !== sig && x !== prev) { x.fuera(); hojas.delete(k); }
    const listo = x => !x?.m || x.mal || x.m.ended || (x.m.readyState >= 3 && !x.m.seeking), va = listo(h);
    if (en && !fin) {
      if (h.m && !h.mal && h.m.paused && !h.m.ended) h.m.play().catch(() => {});
      if (sig?.m && !sig.m.paused) sig.m.pause();
      if (va) { atasco = 0; const m = h.m; let n = t + dt; if (m && !h.mal && !m.ended && !m.paused) { const real = cl[i].ini + (m.currentTime - cl[i].a) / vel; if (Math.abs(real - n) > .25) n = Math.max(t, Math.min(n + .05, real)); } t = n; } else atasco += dt;
      if (t >= dur) { t = dur; fin = true; parado(); boton_(); }
    }
    const espera = h.roto ? "Android ya no deja leer este archivo. Quítalo y elígelo otra vez." : h.mal ? "Este vídeo no se puede ver aquí, pero se puede crear igual." : !fin && atasco > .4 ? "Preparando…" : fin ? "▶ Ver otra vez" : en ? "" : "▶ Seguir"; if (estado.textContent !== espera) estado.textContent = espera; estado.style.visibility = espera ? "visible" : "hidden";
    // imagen
    luz.style.opacity = 0; for (const x of hojas.values()) { const s = x.w.style; s.visibility = x === h || x === prev ? "visible" : "hidden"; s.zIndex = x === h ? 2 : 1; s.opacity = 1; s.transform = s.filter = s.clipPath = s.maskImage = s.maskSize = "";
      const k = vivas.indexOf(x.x); if (k >= 0) { const u = .5 - .5 * Math.cos(Math.PI * lim((t - x.x.ini) / (Number(v.segundos) || 5))); x.zoom.style.transform = `scale(${1 + .12 * (k % 2 ? 1 - u : u)})`; } }
    if (prev) pasar(v.separador === "variado" ? VARIADO[(i - 1) % 10] : v.separador, lim(p), prev.w, h.w, luz);
    entrar(v.entrada, t, caja, tapas, ESTILO[v.estilo]);
    // título, dibujo y subtítulos
    const cub = lim((3.8 - t) / .35), desde = (n, ini, x0) => { n.setAttribute("transform", `translate(${x0 * (1 - lim((t - ini) / .45))} 0)`); n.setAttribute("opacity", t < ini ? 0 : cub); };
    [[.2, -1080], [.35, 1080], [.7, 1080]].forEach(([a, x], k) => rects[k] && desde(rects[k], a, x));
    textos.forEach((n, k) => { const det = rects.length > 2 && k === textos.length - 1, a = det ? 1 : .45, z = det ? 1 : 1 + .4 * (1 - lim((t - a) / .55)); n.style.transformOrigin = `540px ${det ? 1480 : it.yc || 1480}px`; n.style.transform = `scale(${z})`; n.setAttribute("opacity", Math.min(cub, lim((t - a) / .3))); });
    dib.style.transform = `scale(${lim(t / .2) + .15 * Math.sin(lim(t / .35) * Math.PI)})`; dib.setAttribute("opacity", lim((3 - t) / .2));
    const frase = subs?.l.find(x => t >= x.a && t < x.b)?.f || ""; if (letras.textContent !== frase) { letras.replaceChildren(...frase.split(/(\s+)/).map(x => el("span", {textContent:x}))); }
    if (frase && v.palabra) { const l = subs.l.find(x => t >= x.a && t < x.b), ps = [...letras.children].filter(x => x.textContent.trim()), tot = ps.reduce((a, x) => a + x.textContent.length + 2, 0); let va = (t - l.a) / (l.b - l.a) * tot, y = 0; while (y < ps.length - 1 && (va -= ps[y].textContent.length + 2) >= 0) y++; ps.forEach((x, j) => { x.style.color = j === y ? "#F2B705" : ""; }); }
    const dq = cuando.findIndex(([a, b]) => t >= a && t < b), ficha = dq < 0 ? "" : fichaDato(datos[dq], t - cuando[dq][0], cuando[dq][1] - cuando[dq][0], ESTILO[v.estilo]); if (pintada !== ficha) fichas.innerHTML = pintada = ficha;
    // guía y sonido
    if (en && !fin && va && leido.length && t >= empieza) decir();
    if (muneco) { muneco.style.visibility = t >= entra ? "visible" : "hidden"; muneco.style.transform = `translateY(${220 * Math.max(0, 1 - (t - entra) / .45) ** 3}%) rotate(${Math.sin(t * 2) * .6}deg)`;
      const mueve = en && !fin && (v.guia === "voz" || (voz ? suena : t >= empieza && t < empieza + segundosLeer(v.guia_texto || "") / ritmo)); boca.style.backgroundPositionY = `${(mueve ? [1, 3, 2, 4, 1, 2, 0][Math.floor(t * 9) % 7] : 0) * 25}%`; }
    // mientras habla el guía baja el resto, y vuelve cuando calla
    const meta = hablando || (dicho && dicho < leido.length) ? {ambiente:.28, voz:.06}[v.guia_sonido] || .13 : 1; nivel = meta < nivel ? Math.max(meta, nivel - dt / .3) : Math.min(meta, nivel + dt / .8);
    if (musica) { const suena = en && !fin && va; musica.volume = lim((v.sonido === "mezcla" ? .2 : .6) * nivel * lim(t) * lim((dur - t) / 1.5)); if (suena && musica.paused) musica.play().catch(() => {}); else if (!suena && !musica.paused) musica.pause(); }
    for (const x of [h, prev]) if (x?.m) x.m.volume = lim((x === prev ? 1 - p : lim(p)) * nivel);
    linea.style.width = t / dur * 100 + "%";
  }
  reloj = requestAnimationFrame(cuadro);
}

// ---------- Hashtags ----------
const resumenTags = l => "Hashtags: " + (l.length ? l.join(" ") : "ninguno");
/** Bloque plegable con el editor. alCambiar es opcional. */
function bloqueTags(cambios, alCambiar) {
  const res = el("span", {style:"overflow-wrap:anywhere"}), ed = Hashtags.editor({cambios, alCambiar:l => { res.textContent = resumenTags(l); alCambiar?.(l); }});
  return {...ed, caja:el("details", {}, el("summary", {}, res), ed.nodo)};
}
/** Vuelve a proponer con el título y el detalle de ahora. Respeta lo que la persona añadió o quitó. */
function etiquetar(it) { it.hash?.poner({titulo:it.val.titulo || "", detalle:it.val.detalle || "", mas:it.clips.map(c => palabras(c.nombre).join(" ")).join(" . "), idioma:$("idioma").value}); }

// ---------- Escuchar una música ----------
const altavoz = new Audio(); let sonando = null;
const callar = () => { altavoz.pause(); if (sonando) sonando.textContent = "▶ Escuchar"; sonando = null; };
altavoz.onended = callar;
function escuchar(titulo, boton) {
  const era = sonando; callar(); if (era === boton) return;
  sonando = boton; boton.textContent = "■ Parar"; altavoz.src = `musica/${PISTA[titulo]}.mp3`;
  altavoz.play().catch(() => { if (sonando === boton) { callar(); boton.textContent = "No se pudo oír. Mira la conexión"; } });
}

// ---------- Tarjeta de un vídeo ----------
function resumen(it) {
  const v = it.val;
  it.res.textContent = "Cambiar más: " + [v.dibujo ? nombreForma(v.dibujo) : "Sin dibujo", v.sonido === "original" ? "Sin música" : v.musica].join(", ");
}
function lista(it, campo, etiqueta, ops, {libre, max, clase} = {}) {
  const s = el("select", {id:campo + it.id}), lab = el("label", {}, etiqueta, s); if (clase) lab.className = clase;
  opciones(s, libre ? [...ops, [OTRO, "Escribir otro…"]] : ops);
  let caja;
  if (libre) { caja = el("input", {id:campo + "txt" + it.id, type:"text", maxLength:max, placeholder:"Escribe aquí", hidden:true}); caja.setAttribute("aria-label", etiqueta + ", escrito por ti");
    caja.oninput = () => { it.val[campo] = it.tocado[campo] = caja.value; dibujar(it); }; lab.append(caja); }
  s.onchange = () => { const o = s.value === OTRO; it.tocado[campo] = o ? it.val[campo] : s.value; if (caja) { caja.hidden = !o; if (o) { caja.value = it.val[campo]; caja.focus(); caja.select(); return; } }
    if (campo === "musica" || campo === "sonido") callar();
    it.val[campo] = s.value; if (campo === "sonido") it.mus.hidden = s.value === "original"; if (campo === "subs") { it.texto.hidden = s.value !== "con"; if (s.value === "con") it.texto.focus(); } dibujar(it); resumen(it); };
  it.sel[campo] = s; if (caja) it.caja[campo] = caja;
  return lab;
}
/** Lista de efectos con una muestra animada del elegido, hecha con los mismos filtros que el vídeo final. */
function efecto(it, campo, etiqueta) {
  const lab = lista(it, campo, etiqueta, FIJAS[campo]), s = it.sel[campo], foto = el("img", {alt:"", width:90, height:160, loading:"lazy", onerror() { this.hidden = true; }});
  const todos = el("button", {type:"button", textContent:"Usar en todos los vídeos", onclick() {
    for (const o of porModo[modo]) if (o !== it && o.sel[campo]) { o.sel[campo].value = s.value; o.sel[campo].dispatchEvent(new Event("change", {bubbles:true})); }
    todos.textContent = "Puesto en todos"; setTimeout(() => { todos.textContent = "Usar en todos los vídeos"; }, 2500); }});
  const caja = el("div", {className:"muestra"}, foto, todos), ver = () => {
    const v = s.value, simple = ["ninguno", "fundido", "corte"].includes(v) && !(campo === "entrada" && v === "fundido"), src = `efectos/${campo}-${v}.webp`;
    foto.hidden = simple; if (!simple && foto.getAttribute("src") !== src) foto.src = src;
    todos.hidden = !(campo in it.tocado) || porModo[modo].filter(o => o.sel?.[campo]).length < 2; caja.hidden = simple && todos.hidden; };
  s.value = it.val[campo]; s.addEventListener("change", ver); (it.alPintar ||= {})[campo] = ver; ver();
  return el("div", {className:"efecto"}, lab, caja);
}
function rellenar(it) {   // aplica las sugerencias sin pisar lo que ya cambió la persona
  const g = sugerir(it.clips[0].nombre, detectarViaje(it.clips.map(c => c.nombre)) || $("viaje").value, $("anio").value, $("idioma").value);
  const pon = (c, ops, def) => { if (c in it.tocado) { const v = it.val[c]; opciones(it.sel[c], ops); it.sel[c].value = v; if (it.sel[c].value !== v) it.sel[c].value = OTRO; return; } opciones(it.sel[c], ops); it.val[c] = def; it.sel[c].value = def; };
  pon("titulo", [...g.titulo.map(x => [x, x]), [OTRO, "Escribir otro…"]], g.titulo[0]);
  pon("detalle", [...g.detalle.map(x => [x, x]), ["", "Sin detalle"], [OTRO, "Escribir otro…"]], g.detalle[0]);
  const resto = Object.keys(formas).filter(k => !g.dibujo.includes(k)).sort((a, b) => nombreForma(a).localeCompare(nombreForma(b), "es"));
  pon("dibujo", [...g.dibujo.map(k => [k, emoji(k)]), ["", "Sin dibujo"], ...resto.map(k => [k, emoji(k)])], g.dibujo[0]);
  const pais = Object.values(TIPICAS).find(l => l.includes(g.musica)) || [], primero = [g.musica, ...pais.filter(m => m !== g.musica)];
  pon("musica", [...primero, ...Object.keys(MUSICAS).filter(m => !primero.includes(m))].map(m => [m, `${m} (${MUSICAS[m]})`]), g.musica);
  pon("sonido", FIJAS.sonido, g.sonido);
  it.aviso.hidden = !g.sinNombre || "titulo" in it.tocado;
  dibujar(it); resumen(it);
}
/** Lista para elegir qué trozo de un clip se usa. */
function parte(c) {
  const s = el("select", {id:"parte" + c.id}), caja = el("input", {type:"text", id:"partetxt" + c.id, hidden:true, placeholder:"Ej.: 5-20", inputMode:"text", maxLength:12});
  caja.setAttribute("aria-label", "Segundos de inicio y fin, por ejemplo 5-20");
  opciones(s, [...FIJAS.parte, [OTRO, "Elegir segundos…"]]); c.parte ??= ""; s.value = c.parte;
  if (s.value !== c.parte) { s.value = OTRO; caja.value = c.parte; caja.hidden = false; }
  s.onchange = () => { caja.hidden = s.value !== OTRO; if (s.value !== OTRO) c.parte = s.value; else { c.parte = caja.value; caja.focus(); } };
  caja.oninput = () => { c.parte = caja.value; }; c.caja = caja;
  return [s, caja];
}
const tramo = c => { const m = /^\s*(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)?\s*$/.exec(c.parte || "0-"); if (!m) return null; const [a, b] = [m[1], m[2] || "0"].map(x => Number(x.replace(",", "."))); return b && b <= a ? null : [a, b]; };
const MAX_CLIPS = 20, segs = x => x === "1" ? "1 segundo" : x + " segundos";
// Miniatura pequeña de cada archivo, de una en una: 20 fotos grandes a la vez dejarían al móvil sin memoria
let colaMini = Promise.resolve();
const miniatura = c => c.mini ||= (colaMini = colaMini.then(async () => {
  const ancho = 260, lienzo = (x, w, h) => { const l = el("canvas", {width:ancho, height:Math.max(1, Math.round(h * ancho / w))}); l.getContext("2d").drawImage(x, 0, 0, l.width, l.height); return l.toDataURL("image/jpeg", .75); };
  try {
    if (c.foto) { const b = await createImageBitmap(c.file, {resizeWidth:ancho}), r = lienzo(b, b.width, b.height); b.close(); return r; }
    const v = el("video", {muted:true, playsInline:true, preload:"auto", src:c.url});
    try {
      await Promise.race([new Promise((ok, no) => { v.onloadeddata = () => { v.currentTime = Math.min(tramo(c)?.[0] || .5, (v.duration || 1) / 2); }; v.onseeked = ok; v.onerror = no; }), espera(8000).then(() => { throw 0; })]);
      return lienzo(v, v.videoWidth, v.videoHeight);
    } finally { v.removeAttribute("src"); v.load(); }
  } catch { return ""; }
}));
/** Arrastrar una miniatura: con el ratón al momento, con el dedo tras mantenerla pulsada (así se puede deslizar la página).
    Se mueven las vecinas, no la que se arrastra: así el dedo no la pierde. */
function arrastrar(asa, caja, rejilla, alSoltar) {
  let activa = false, movida = false, reloj2 = 0, x0 = 0, y0 = 0;
  const empezar = id => { activa = true; movida = false; asa.setPointerCapture(id); caja.classList.add("arr"); navigator.vibrate?.(30); };
  const acabar = () => { clearTimeout(reloj2); if (!activa) return; activa = false; caja.classList.remove("arr"); if (movida) alSoltar([...rejilla.children].filter(h => h._c)); };
  asa.onpointerdown = e => { if (e.button || !e.isPrimary) return; x0 = e.clientX; y0 = e.clientY; clearTimeout(reloj2);
    if (e.pointerType === "mouse") { e.preventDefault(); empezar(e.pointerId); } else reloj2 = setTimeout(empezar, 280, e.pointerId); };
  asa.onpointermove = m => {
    if (!activa) { if (Math.hypot(m.clientX - x0, m.clientY - y0) > 10) clearTimeout(reloj2); return; }
    if (m.clientY < 60) scrollBy(0, -12); else if (m.clientY > innerHeight - 130) scrollBy(0, 12);
    const hijos = [...rejilla.children].filter(h => h._c), destino = hijos.findIndex(h => { const r = h.getBoundingClientRect(); return m.clientX >= r.left && m.clientX <= r.right && m.clientY >= r.top && m.clientY <= r.bottom; });
    let ahora = hijos.indexOf(caja); if (destino < 0 || destino === ahora) return; movida = true;
    while (ahora < destino) { rejilla.insertBefore(caja.nextSibling, caja); ahora++; }
    while (ahora > destino) { rejilla.insertBefore(caja.previousSibling, caja.nextSibling); ahora--; }
  };
  asa.onpointerup = asa.onpointercancel = acabar; asa.oncontextmenu = e => e.preventDefault();
  asa.addEventListener("touchmove", e => { if (activa) e.preventDefault(); }, {passive:false});
}
// Un clip puede llevar otro archivo detrás (c.fondo.clip): se guarda, se sube y se borra con él
const conFondo = c => c.fondo?.clip ? [c, c.fondo.clip] : [c];
const tirar = c => conFondo(c).forEach(x => { URL.revokeObjectURL(x.url); olvidar(x); });
// Solo fotos y vídeos: así Android abre su galería, con lo de la cámara primero. A veces entrega archivos ilegibles, y por eso se copian al elegirlos (legible).
const ACEPTA = "video/*,image/*";
$("archivos").accept = ACEPTA;
const leeTrozo = (f, a, b) => f.slice(a, b).arrayBuffer().then(x => x.byteLength === b - a ? x : null, () => null);
/** Copia a memoria los primeros «fin» bytes, a trozos. null si alguno no se puede leer. */
async function copiar(f, fin = f.size) {
  const partes = []; for (let a = 0; a < fin; a += 4194304) { const x = await leeTrozo(f, a, Math.min(fin, a + 4194304)); if (!x) return null; partes.push(new Blob([x])); }
  return new File(partes, f.name, {type:f.type, lastModified:f.lastModified});
}
/** Una copia legible del archivo, también si Android dice mal su tamaño, o null si no hay forma de leerlo. */
async function legible(f) {
  if (!f.size || !await leeTrozo(f, 0, 1)) return null;
  if (await leeTrozo(f, f.size - 1, f.size)) {      // siempre una copia propia: el permiso del original puede caducar en cualquier momento
    if (f.size > 1e9) return f;
    const c = await copiar(f); return !c ? null : await leeTrozo(c, c.size - 1, c.size) ? c : f;      // sin sitio para la copia: el original
  }
  let a = 1, z = f.size - 1;      // [0, a) se lee; el byte z, no
  while (a < z) { const m = (a + z) >> 1 || 1; if (await leeTrozo(f, m, m + 1)) a = m + 1; else z = m; }
  return await leeTrozo(f, 0, 1) && a > 1000 ? copiar(f, a) : null;
}
const NO_LEE = k => `${k === 1 ? "Android no deja leer 1 archivo y no se ha añadido" : `Android no deja leer ${k} archivos y no se han añadido`}. Elige otra vez con el botón «Archivos o Google Fotos», arriba. Si solo está en la nube, descárgalo antes.`;
const hacerClip = f => ({id:++n, uid:crypto.randomUUID(), nombre:f.name, url:URL.createObjectURL(f), file:f, foto:f.type.startsWith("image/") || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)});
let cargaFondo;
async function cambiarFondo(it, c) {
  try { await (cargaFondo ||= new Promise((ok, ko) => document.head.append(el("script", {src:"lotes-fondo.js", onload:ok, onerror:ko})))); }
  catch { cargaFondo = null; it.malo.textContent = "No se ha podido abrir el editor. Mira la conexión."; it.malo.hidden = false; return; }
  const viejo = c.fondo?.clip, f = await Fondo.editar(c, hacerClip); if (f === undefined) return;
  if (viejo && f?.clip !== viejo) { URL.revokeObjectURL(viejo.url); olvidar(viejo); }
  if (f) { f.dice = Fondo.resumen(f); c.fondo = f; } else delete c.fondo;
  repintar(it); if (f?.clip && !f.clip.guardado) await guardarArchivos([f.clip]); guardarPronto();
}
/** Lo que se ve en la tarjeta de un vídeo de un solo archivo. */
// Textos propios de cada red: [clave, etiqueta, máximo, filas]. Las claves son las que lee publicar_lote.py (rama lote).
const TEXTOS = [["yt_titulo", "Título en YouTube", 100, 1], ["txt_youtube", "Descripción de YouTube", 4500, 7], ["txt_tiktok", "Texto de TikTok", 2000, 4], ["txt_instagram", "Texto de Instagram", 2000, 7]];
/** Lo que saldrá en YouTube, TikTok e Instagram. Un campo vacío usa el título y el detalle. */
function bloqueRedes(it) {
  const v = it.val, res = el("summary"), decir = () => { const k = TEXTOS.filter(([c]) => v[c]?.trim()).length; res.textContent = "Textos para cada red: " + (k === TEXTOS.length ? "listos" : k ? `${k} de ${TEXTOS.length}` : "título y detalle"); };
  if (v.redes) { for (const c of ["txt_youtube", "txt_tiktok", "txt_instagram"]) v[c] ||= v.redes; delete v.redes; }      // antes había un solo texto
  const campos = TEXTOS.map(([c, t, max, filas]) => el("label", {style:"margin-top:10px"}, t, el(filas ? "textarea" : "input", {id:c + it.id, maxLength:max, ...(filas ? {rows:filas} : {type:"text"}), placeholder:filas > 1 ? "Vacío: el título y el detalle" : "Vacío: el título del vídeo", value:v[c] || "", oninput() { if (filas === 1 && /\n/.test(this.value)) this.value = this.value.replace(/\s*\n\s*/g, " "); v[c] = this.value; decir(); }})));
  decir();
  return el("details", {}, res, el("p", {className:"arch", style:"white-space:normal", textContent:"Los hashtags de arriba se añaden al final en las tres. En YouTube va también #Shorts."}), ...campos,
    el("button", {type:"button", textContent:"Poner un guion: lugar, comida o idea", style:"background:var(--hondo);width:100%;margin-top:10px", onclick() { paraEste = it; ver("guia"); }}));
}
// ---------- Guía animado (lo pone guia.py, rama lote) ----------
// Personajes: [clave, nombre, palabras que lo eligen solo]. Los dibujos están en static/guia y las claves son las de guia.py
const GUIAS = [["vietnam", "Vietnam", VIAJES.Vietnam[1]], ["tailandia", "Tailandia", VIAJES.Tailandia[1]], ["espana", "España", VIAJES["España"][1]], ["portugal", "Portugal", VIAJES.Portugal[1]],
  ["italia", "Italia", "italia|italy|roma|veneza|venecia|florenca|florencia|milao|napoles|sicilia|toscana"], ["grecia", "Grecia", "grecia|greece|atenas|santorini|mykonos|creta|corfu"], ["montenegro", "Montenegro", "montenegro|kotor|budva|perast|durmitor"],
  ["costarica", "Costa Rica", VIAJES["Costa Rica"][1]], ["mexico", "México", VIAJES["México"][1]], ["dominicana", "Rep. Dominicana", VIAJES["Rep. Dominicana"][1]], ["viajero", "Viajera", "mocambique|mozambique|viajera"]];
/** El del país del título, el detalle o el archivo; si no dicen nada, el del viaje elegido. */
function guiaDe(it) {
  const v = $("viaje").value, de = x => { const t = plano(x || "").replace(/[^a-z]/g, ""); return t && GUIAS.find(g => new RegExp(g[2]).test(t)); };
  return (it.val.lugar ? GUIAS[0] : de(it.val.detalle) || de(it.val.titulo) || de(it.clips.map(c => c.nombre).join(" ")) || GUIAS.find(g => g[1] === v) || GUIAS.at(-1))[0];
}
/** Lo que duraría el vídeo montado, o 0 si aún no se sabe. */
/** Segundos del cierre «Síguenos» que se añade al final de todos los vídeos. Igual que cierre.py. */
const CIERRE = 2;
function segundosVideo(it) {
  let t = 0;
  for (const c of it.clips) { const [a, b] = tramo(c) || [0, 0], l = c.largo || 0; const d = c.foto ? Number(it.val.segundos) || 5 : b ? (l ? Math.min(b, l) : b) - a : l - a; if (d <= 0) return 0; t += d; }
  if (it.val.separador !== "corte") t -= .5 * (it.clips.length - 1);
  const tope = Number((/\d+/.exec(it.val.duracion || "") || [])[0]) || 180;
  return Math.min(t, Math.max(3, tope - CIERRE));
}
/** Segundos que tarda en leerlo. Medido con las voces de verdad, en los textos de los 34 lugares. */
function segundosLeer(t) { t = t.trim(); return t ? .0463 * t.length + .48 * t.split(/[.!?…]+(?:\s|$)/).filter(x => x.trim()).length : 0; }
/** La voz y los subtítulos escritos empiezan en este segundo. Igual que guia.py y lote.py. */
const HABLA = 2;
/** Alto del guía y hasta dónde baja el título para no taparlo. Igual que guia.py. */
const altoGuia = v => Math.min({pequeno:440, grande:700}[v.guia_tam] || 560, v.subs === "sin" ? 700 : 440), techoGuia = v => v.subs === "sin" ? 1690 - altoGuia(v) : 880;
/** Cuándo sale cada subtítulo escrito: lo que se tarda en leerlo, y más deprisa solo si no caben. Igual que escribir_srt. */
function tiemposSubs(texto, dur) {
  const f = texto.split("\n").map(x => x.trim()).filter(Boolean), pide = f.map(x => Math.max(1.5, .5 + .06 * x.length)), lee = pide.reduce((a, b) => a + b, 0), ini = Math.min(HABLA, dur * .3), k = Math.min(1, (dur - ini - .2) / (lee || 1)); let t = ini;
  return {lee, hueco:Math.max(0, dur - ini - .2), k, l:f.map((x, i) => ({f:x, a:t, b:t += pide[i] * k}))};
}
/** Compara lo que se tarda en leer con lo que dura el vídeo. Devuelve un aviso por cada texto que no cabe. */
function sobraTexto(it) {
  const v = it.val, dur = segundosVideo(it), n = x => Math.max(1, Math.round(x)), out = []; if (!dur) return out;
  const di = (que, texto, lee, hueco, cabe, si) => { if (lee > cabe) out.push(`Sobra texto en ${que}: se tarda ${n(lee)} s en leer y hay ${n(hueco)} s (el vídeo dura ${n(dur)}). Quita unas ${Math.ceil(texto.trim().split(/\s+/).length * (1 - cabe / lee))} palabras. ${si}`); };
  if (v.guia === "leer" && v.guia_texto?.trim() && dur >= 4) { const h = dur - HABLA - .4; di("la voz", v.guia_texto, segundosLeer(v.guia_texto), h, h * 1.09, "Si no, no leerá el final."); }
  if (v.subs === "con" && v.texto?.trim()) { const s = tiemposSubs(v.texto, dur); di("los subtítulos", v.texto, s.lee, s.hueco, s.hueco / .75, "Si no, pasarán muy deprisa."); }
  return out;
}
function pintarSobra(it) { const m = sobraTexto(it).join(" "); if (it.sobra.textContent !== m) it.sobra.textContent = m; it.sobra.hidden = !m; it.verDatos?.(); }
/** Opcional en cada vídeo y apagado si no se elige. */
function bloqueGuia(it) {
  const v = it.val, res = el("summary"), nota = el("p", {className:"arch", style:"white-space:normal;margin:8px 0 0"}); nota.setAttribute("role", "status");
  const elige = (campo, rot, ops, def) => { const s = el("select", {id:campo + it.id}); opciones(s, ops); s.value = v[campo] || def; s.onchange = () => { v[campo] = s.value; ver(); }; return el("label", {}, rot, s); };
  const txt = it.guiaTexto = el("textarea", {id:"guia_texto" + it.id, rows:5, maxLength:1500, placeholder:"Escribe lo que quieres que diga", oninput() { v.guia_texto = this.value; v.guia_mio = true; pintar(); }});
  const auto = el("button", {type:"button", textContent:"Volver al texto del guion", style:"background:var(--hondo);width:100%;margin-top:8px", onclick() { v.guia_mio = false; ver(); }});
  const caja = el("div", {}, el("label", {style:"margin-top:10px"}, "Qué dice (en portugués de Portugal)", txt), auto,
    el("div", {style:"margin-top:10px"}, elige("guia_sonido", "Música y sonido mientras habla", [["equilibrado", "Equilibrado"], ["ambiente", "Más ambiente"], ["voz", "Más voz"]], "equilibrado")));
  const quienes = el("div", {role:"group", ariaLabel:"Elegir personaje", style:"display:flex;gap:8px;overflow-x:auto;padding:4px 2px 8px;margin-top:10px"}, ...GUIAS.map(([k, n]) => { const b = el("button", {type:"button", style:"flex:none;width:88px;padding:6px 4px;background:var(--hondo);font-size:13px;font-weight:600;line-height:1.2", onclick() { v.guia_quien = k; ver(); }},
    el("img", {src:`guia/${k}.png`, alt:"", width:56, height:90, loading:"lazy", style:"display:block;margin:0 auto 4px"}), n); b.dataset.k = k; return b; }));
  // Claude escribe el texto: se abre con el encargo ya puesto (y copiado, por si no se rellena solo) y aquí se pega la respuesta. No necesita clave ni servidor.
  const dice = el("p", {className:"arch", style:"white-space:normal;margin:8px 0 0"}); dice.setAttribute("role", "status");
  const pegar = el("button", {type:"button", className:"sol", hidden:!v.guia_pedido, textContent:"Pegar lo que escribió Claude", style:"width:100%;margin-top:8px", async onclick() {
    let t = ""; try { t = (await navigator.clipboard.readText()).trim(); } catch (e) { }
    if (t.startsWith("Escreve o texto para a voz")) { dice.textContent = "Eso es el encargo. Copia primero la respuesta de Claude y vuelve a pulsar."; return; }
    if (!t) { if (!v.guia) { v.guia = que.lastChild.value = "leer"; ver(); } txt.focus(); dice.textContent = "No pude leer lo copiado. Mantén pulsado el cuadro de texto y elige «Pegar»."; return; }
    v.guia_texto = t.replace(/\*\*|^["“«]|["”»]$/g, "").slice(0, 1500); v.guia_mio = true; v.guia_pedido = false; pegar.hidden = true; if (!v.guia) v.guia = que.lastChild.value = "leer"; ver(); guardarPronto(); dice.textContent = "Texto puesto. Léelo antes de crear el vídeo: Claude puede equivocarse en algún dato."; }});
  const pedir = el("button", {type:"button", textContent:"Pedir el texto a Claude", style:"background:var(--hondo);width:100%;margin-top:10px", onclick() {
    const de = [v.titulo, v.detalle].map(x => x.trim()).filter(Boolean).join(", "), dur = segundosVideo(it), pal = dur ? lim(Math.floor((dur - HABLA - .4) * 2.4), 8, 55) : 45;
    if (!de) { dice.textContent = "Escribe antes el título, por ejemplo «Córdoba»."; return; }
    if (!navigator.onLine) { dice.textContent = "Para pedirlo a Claude hace falta conexión. En «Guiones» tienes textos que funcionan sin ella."; return; }
    const q = `Escreve o texto para a voz de um vídeo curto de viagem sobre: ${de}. Escreve como um guionista profissional de documentários de viagem, em português de Portugal. ${pal < 25 ? "Em 1 ou 2 frases curtas: abre com algo que prenda logo a atenção e conta o essencial da sua história." : "Em 3 frases: a primeira prende logo a atenção e diz o que é; a segunda conta a sua história com um dado concreto; a terceira fecha com uma curiosidade que fique na memória."} Tom natural e próximo, frases fáceis de ler em voz alta, sem lugares-comuns como «joia escondida». No máximo ${pal} palavras. Confirma os factos e deixa de fora o que não for seguro. Escreve os números por extenso. Responde só com o texto, sem título, aspas, emojis nem ligações.`;
    navigator.clipboard?.writeText(q).catch(() => {}); open("https://claude.ai/new?q=" + encodeURIComponent(q), "_blank", "noopener");
    v.guia_pedido = true; pegar.hidden = false; guardarPronto(); dice.textContent = "En Claude, envía el encargo y copia la respuesta. Si sale vacío, pégalo: ya está copiado. Después vuelve aquí."; }});
  const mas = el("div", {}, quienes, el("div", {style:"display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"},
    elige("guia_lado", "Lado", [["izquierda", "Izquierda"], ["derecha", "Derecha"]], "izquierda"), elige("guia_tam", "Tamaño", [["pequeno", "Pequeño"], ["normal", "Normal"], ["grande", "Grande"]], "normal")));
  const CORTO = () => v.guia === "leer" ? 4 : 3.05;
  function pintar() {
    const dur = segundosVideo(it), hueco = dur - HABLA - .4, t = v.guia_texto || "", lee = segundosLeer(t), n = x => Math.max(1, Math.round(x));
    let m = "";
    if (dur && dur < CORTO()) m = `El vídeo es demasiado corto para el guía: necesita al menos ${v.guia === "leer" ? 4 : 3} segundos.`;
    else if (v.guia === "voz") m = v.sonido === "musica" ? "Este vídeo lleva solo música. En «Cambiar más», elige un sonido con la voz del vídeo." : "Moverá la boca cuando se oiga tu voz.";
    else if (!t.trim()) m = "Escribe el texto. En un vídeo de 15 segundos caben unas 30 palabras.";
    else if (!dur) m = `Tarda unos ${n(lee)} s en leerlo.`;
    else if (lee <= hueco) m = `Cabe: tarda unos ${n(lee)} s y tiene ${n(hueco)} s para hablar.`;
    else if (lee <= hueco * 1.09) m = `Cabe hablando un poco más deprisa: tiene ${n(hueco)} s para hablar.`;
    else m = `No cabe en los ${n(hueco)} s que tiene para hablar: quita unas ${Math.ceil(t.trim().split(/\s+/).length * (1 - hueco * 1.09 / lee))} palabras. Si no, no leerá el final.`;
    if (dur >= CORTO() || !dur) m += v.guia === "leer" ? " Empieza a hablar en el segundo 2." : " Aparece en el segundo 2.";
    pintarSobra(it);
    nota.textContent = m; auto.hidden = !v.guia_mio || !v.guia_ops?.length;
    res.textContent = "Voz y guía animado: " + ({leer:"lee el texto", voz:"sigue tu voz"}[v.guia] || "no");
  }
  function ver() {
    nota.hidden = mas.hidden = !v.guia; caja.hidden = v.guia !== "leer";
    const quien = v.guia_quien || guiaDe(it); for (const b of quienes.children) { const si = b.dataset.k === quien; b.setAttribute("aria-pressed", si); b.style.outline = si ? "3px solid var(--sol)" : ""; b.style.outlineOffset = "-3px"; }
    if (v.guia_ops?.length && !v.guia_mio) { const h = (segundosVideo(it) || 25) - HABLA - .4; v.guia_texto = v.guia_ops.find(t => segundosLeer(t) <= h) || v.guia_ops.at(-1); }      // la versión más larga que quepa
    if (txt.value !== (v.guia_texto || "")) txt.value = v.guia_texto || "";
    pintar(); if (it.nodo && v.titulo != null) dibujar(it);      // el título sube cuando hay guía
    const faltan = v.guia || v.subs === "con" ? it.clips.filter(c => !c.foto && !c.largo && !c.midiendo) : [];
    if (faltan.length) Promise.all(faltan.map(async c => { c.midiendo = true; c.largo = await duracion(c); })).then(ver);
  }
  it.verGuia = () => { if (v.guia || v.subs === "con") ver(); else pintarSobra(it); };
  const que = elige("guia", "Personaje sobre el vídeo", [["", "Sin guía"], ["leer", "Lee un texto en voz alta"], ["voz", "Mueve la boca con mi voz"]], "");
  ver();
  return el("details", {open:!!v.guia || !!v.guia_pedido}, res, que, caja, nota, pedir, pegar, dice, mas);
}
function filaFondo(it, c) {
  const b = el("button", {type:"button", textContent:c.fondo ? "Cambiar otra vez" : "Cambiar el fondo", style:"background:var(--hondo);min-height:48px;" + (c.fondo ? "" : "width:100%"), onclick:() => cambiarFondo(it, c)});
  return el("div", {className:"efecto"}, ...(c.fondo ? [el("p", {textContent:"Fondo: " + c.fondo.dice + ".", style:"margin:0;font-size:15px;overflow-wrap:anywhere"}), el("div", {className:"muestra"}, ...(c.fondo.muestra ? [el("img", {src:c.fondo.muestra, alt:"Cómo queda", width:90, height:160})] : []), b)] : [b]));
}
/** Botón para sumar más vídeos o fotos a un vídeo que ya está empezado. */
function sumar(it, clase, ...dentro) {
  const x = el("input", {type:"file", accept:ACEPTA, multiple:true, ariaLabel:"Añadir más vídeos o fotos a este vídeo"});
  x.onchange = () => { const f = [...x.files]; x.value = ""; anadirArchivos(f, it); };
  return el("label", {className:clase}, ...dentro, x);
}
// ---------- Mapa animado de la ruta: un clip más, solo si la persona lo añade (tools/mapa/ruta.py) ----------
const MAPAS = [["Mapa de la ruta.mp4", () => "vietnam", "+ Mapa de la ruta (5 s)"], ["Mapa con sitios.mp4", () => "vietnam-sitios-" + $("idioma").value, "+ Mapa con los sitios de cada zona (11 s)"]], esMapa = c => MAPAS.some(m => m[0] === c.nombre);
function botonesMapa(it) {
  if (modo !== "uno" || $("viaje").value !== "Vietnam" || it.clips.length >= MAX_CLIPS || it.clips.some(esMapa)) return [];
  return MAPAS.map(([nombre, archivo, texto]) => {
  const b = el("button", {type:"button", className:"solouno", style:"background:var(--hondo);width:100%;margin:0 0 10px", textContent:texto});
  b.onclick = async () => {
    b.disabled = true; b.textContent = "Añadiendo el mapa…";
    try {
      const r = await fetch(`mapas/${archivo()}.mp4`); if (!r.ok) throw 0;
      const c = hacerClip(new File([await r.arrayBuffer()], nombre, {type:"video/mp4"}));
      it.clips.splice(1, 0, c); repintar(it); guardarArchivos([c]);      // el segundo: lo primero que se ve sigue siendo tuyo
    } catch { b.disabled = false; b.textContent = "No se ha podido cargar el mapa. Toca para probar otra vez"; }
  };
  return b;
  });
}
function filasClips(it) {   // «Un vídeo» con varios archivos: ver, ordenar, elegir el trozo y quitar
  const n = it.clips.length, mover = (i, d) => { const [c] = it.clips.splice(i, 1); it.clips.splice(i + d, 0, c); repintar(it); };
  const cada = el("select", {id:"cada" + it.id}); opciones(cada, [["", "Elegir…"], ...["1", "2", "3", "5"].map(x => [x, segs(x)])]);
  cada.onchange = () => { if (!cada.value) return; it.val.segundos = it.tocado.segundos = cada.value; for (const c of it.clips) if (!c.foto && !esMapa(c)) c.parte = "0-" + cada.value; repintar(it); };
  const rejilla = el("div", {className:"minis"});
  rejilla.append(...it.clips.map((c, i) => {
    const foto = el("div", {className:"foto"}), caja = el("div", {className:"mini" + (i >= MAX_CLIPS ? " sobra" : "")});
    miniatura(c).then(u => foto.replaceChildren(u ? el("img", {src:u, alt:c.nombre}) : el("span", {textContent:c.roto ? "No se puede leer. Quítalo y elígelo otra vez." : c.nombre})));
    const quita = el("button", {type:"button", className:"fuera", ariaLabel:"Quitar " + c.nombre, onclick(){ tirar(c); it.clips.splice(i, 1); if (it.clips.length) repintar(it); else quitar(it); }}, el("b", {textContent:"✕"}));
    caja._c = c; caja.append(foto, el("span", {className:"num", textContent:i + 1}), quita, el("div", {className:"dos"},
      el("button", {type:"button", textContent:"←", disabled:!i, ariaLabel:"Poner antes " + c.nombre, onclick:() => mover(i, -1)}), el("button", {type:"button", textContent:"→", disabled:i === n - 1, ariaLabel:"Poner después " + c.nombre, onclick:() => mover(i, 1)})),
      ...(c.foto ? [] : parte(c)), el("button", {type:"button", className:"fo", textContent:c.fondo ? "Fondo ✓" : "Fondo", ariaLabel:(c.fondo ? "Fondo cambiado de " : "Cambiar el fondo de ") + c.nombre, onclick:() => cambiarFondo(it, c)}));
    if (!c.foto) caja.querySelector("select").setAttribute("aria-label", "Qué parte de " + c.nombre);
    arrastrar(foto, caja, rejilla, cajas => { it.clips = cajas.map(x => x._c); repintar(it); });
    return caja;
  }));
  if (n < MAX_CLIPS) rejilla.append(sumar(it, "mini suma", el("b", {textContent:"+"}), el("span", {textContent:"Añadir"})));
  return [...(n > MAX_CLIPS ? [el("p", {className:"malo", textContent:`Has elegido ${n} y el máximo es ${MAX_CLIPS}. Quita ${n - MAX_CLIPS} con la ✕.`})] : []),
    el("p", {className:"arch", style:"white-space:normal", textContent:"Para cambiar el orden, mantén pulsada una imagen y arrástrala, o usa las flechas."}), rejilla, ...botonesMapa(it), el("label", {}, "Que todos duren", cada)];
}
function quitar(it) { it.clips.forEach(tirar); porModo[modo] = porModo[modo].filter(x => x !== it); it.nodo.remove(); contar(); }
// Quitar de golpe todos los que se están preparando. Se crea aquí y no en el HTML: así nunca falta si el móvil tiene guardada la página anterior.
const todosFuera = {boton:el("button", {type:"button", hidden:true, textContent:"✕ Quitar todos", style:"background:var(--sup);width:100%;min-height:48px;margin:0 0 14px"}), dlg:el("dialog"), tit:el("h2", {id:"fueraTit", style:"margin-top:0"})};
todosFuera.dlg.setAttribute("aria-labelledby", "fueraTit");
todosFuera.dlg.append(todosFuera.tit, el("p", {textContent:"Se borran de esta lista. Los originales siguen en tu galería."}), el("div", {className:"dos"},
  el("button", {type:"button", textContent:"No quitar", onclick:() => todosFuera.dlg.close()}),
  el("button", {type:"button", className:"sol", textContent:"Quitar todos", onclick(){ todosFuera.dlg.close(); parar = true; [...porModo[modo]].forEach(quitar); guardarEstado(); scrollTo(0, 0); }})));
document.body.append(todosFuera.dlg); $("cuantos").after(todosFuera.boton);
todosFuera.boton.onclick = () => { todosFuera.tit.textContent = `¿Quitar los ${porModo[modo].length} vídeos?`; todosFuera.dlg.showModal(); };
// ---------- Mejoras de imagen y sonido (mejoras.py) y estilo guardado ----------
const MEJORAS = [["foto_viva", "Fotos con movimiento", "Se acercan y se alejan despacio."], ["estabilizar", "Quitar el temblor", "Recorta un poco los bordes y tarda más en crearse."], ["viento", "Quitar el viento", "Limpia el ruido del sonido grabado."], ["ritmo", "Cortes al ritmo de la música", "Acorta un poco los clips para que el cambio caiga en el golpe."], ["palabra", "Subtítulos palabra a palabra", "La palabra que toca se pone en amarillo."]];
function valeMejora(it, k) {
  const video = it.clips.some(c => !c.foto && !esMapa(c));
  return k === "palabra" ? it.val.subs !== "sin" : k === "foto_viva" ? it.clips.some(c => c.foto) : k === "ritmo" ? it.clips.length > 1 && it.val.sonido !== "original" : k === "viento" ? video && it.val.sonido !== "musica" : video;
}
const DE_ESTILO = ["filtro", "estilo", "separador", "entrada", "segundos", ...MEJORAS.map(m => m[0])];
function estiloGuardado() { try { const e = JSON.parse(localStorage.getItem("lotes_estilo")); return e && typeof e === "object" ? Object.fromEntries(DE_ESTILO.filter(k => k in e).map(k => [k, e[k]])) : null; } catch { return null; } }
document.head.append(el("style", {textContent:".sino{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;background:var(--hondo);padding:10px 14px;margin-top:8px;font-size:16px;line-height:1.3}.sino small{display:block;font-weight:400;font-size:13px;margin-top:2px;opacity:.9}.sino b{flex:none;min-width:44px;text-align:center;border-radius:99px;padding:5px 10px;background:var(--sup)}.sino[aria-checked=true] b{background:var(--sol);color:#0F3B3A}"}));
function bloqueMejoras(it) {
  const res = el("summary"), sub = el("p", {className:"arch", style:"white-space:normal;margin:6px 0 0", textContent:"La nitidez, el volumen y el color de los vídeos HDR se arreglan solos."});
  const filas = MEJORAS.map(([k, t, d]) => { const b = el("b"), f = el("button", {type:"button", className:"sino", onclick() { it.val[k] = it.tocado[k] = !it.val[k]; pintar(); guardarEstado(); }}, el("span", {}, t, el("small", {textContent:d})), b); f.setAttribute("role", "switch"); return {k, t, f, b}; });
  const dicho = el("p", {className:"arch", hidden:true, style:"white-space:normal;margin:8px 0 0"}); dicho.setAttribute("role", "status");
  const olvida = el("button", {type:"button", textContent:"Volver al estilo normal", style:"background:none;width:100%;min-height:44px;font-size:15px;text-decoration:underline", onclick() { try { localStorage.removeItem("lotes_estilo"); } catch { /* da igual */ } dicho.textContent = "Los próximos vídeos empezarán con el estilo normal."; dicho.hidden = false; olvida.hidden = true; }});
  const guarda = el("button", {type:"button", textContent:"Empezar siempre con este estilo", style:"background:var(--hondo);width:100%;min-height:48px;margin-top:12px", onclick() {
    try { localStorage.setItem("lotes_estilo", JSON.stringify(Object.fromEntries(DE_ESTILO.map(k => [k, it.val[k] ?? false])))); dicho.textContent = "Guardado. Los próximos vídeos empezarán con estos filtros, efectos, color del título y mejoras."; olvida.hidden = false; } catch { dicho.textContent = "No se ha podido guardar en este navegador."; }
    dicho.hidden = false; }});
  function pintar() {
    const hay = filas.filter(x => valeMejora(it, x.k)); for (const x of filas) { x.f.hidden = !hay.includes(x); x.f.setAttribute("aria-checked", !!it.val[x.k]); x.b.textContent = it.val[x.k] ? "Sí" : "No"; }
    res.textContent = "Mejoras: " + (hay.filter(x => it.val[x.k]).map(x => x.t.toLowerCase()).join(", ") || "ninguna activada"); olvida.hidden = !estiloGuardado();
  }
  it.filaPalabra = filas.at(-1).f; it.filaPalabra.classList.add("ancho"); it.verMejoras = pintar; return el("details", {}, res, ...filas.filter(x => x.k !== "palabra").map(x => x.f), sub, guarda, olvida, dicho);
}
// ---------- Datos en pantalla (textos_vivos.py usa los mismos tiempos) ----------
const losDatos = t => (t || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => { const i = l.includes("=") ? l.indexOf("=") : l.indexOf(":"), a = i < 0 ? "" : l.slice(0, i).trim(), b = i < 0 ? l : l.slice(i + 1).trim(); return b ? [a.slice(0, 28), b.slice(0, 16)] : ["", a.slice(0, 16)]; }).filter(x => x[1]);
function tiemposDatos(k, dur) { const h = dur - 4.3, n = h > 0 ? Math.min(k, 4, Math.floor(h / 1.5 + 1e-6)) : 0, cada = n ? Math.min(3.2, h / n) : 0; return Array.from({length:n}, (_, i) => [4 + i * cada, 4 + (i + 1) * cada]); }
/** El número sube desde cero con su mismo formato. Con varios números (o ninguno) se queda fijo. */
function contarDato(v, f) {
  const ms = v.match(/\d+(?:[.,]\d+)*/g) || []; if (ms.length !== 1 || f >= 1) return v;
  const m = ms[0]; if (/^\d{1,3}([.,]\d{3})+$/.test(m)) return v.replace(m, String(Math.floor(m.replace(/[.,]/g, "") * f)).replace(/\B(?=(\d{3})+$)/g, /[.,]/.exec(m)[0]));
  return /[.,].*[.,]/.test(m) ? v : v.replace(m, (m.replace(",", ".") * f).toFixed((m.split(/[.,]/)[1] || "").length).replace(".", m.includes(",") ? "," : "."));
}
const seguro = t => t.replace(/[&<>]/g, x => ({"&":"&amp;", "<":"&lt;", ">":"&gt;"})[x]);
function fichaDato([eti, val], t, d, [c1, c2]) {      // t: segundos desde que entra
  const z = t < .22 ? 1.06 * t / .22 : t < .34 ? 1.06 - .06 * (t - .22) / .12 : 1, f = 1 - (1 - lim((t - .3) / .8)) ** 3, y = eti ? 638 : 596;
  return `<g opacity="${lim((d - t) / .22)}"><rect x="140" y="470" width="800" height="290" rx="44" fill="${c1}" fill-opacity=".92" style="transform-origin:540px 615px;transform:scale(${z})"/><rect x="220" y="718" width="${640 * lim((t - .3) / .8) ** .6}" height="10" fill="${c2}"/>`
    + `<g font-family="Arial,sans-serif" font-weight="700" text-anchor="middle" dominant-baseline="central"><text x="540" y="536" fill="#fff" font-size="${Math.min(62, 700 / (.56 * (eti.length || 1))) * .85}" opacity="${lim((t - .2) / .2)}">${seguro(eti)}</text><text x="540" y="${y}" fill="${c2}" font-size="${Math.min(140, 700 / (.6 * val.length)) * .85}" opacity="${t < .3 ? 0 : 1}">${seguro(contarDato(val, f))}</text></g></g>`;
}
function bloqueDatos(it) {
  const res = el("summary"), nota = el("p", {className:"arch", style:"white-space:normal;margin:6px 0 0"}); nota.setAttribute("role", "status");
  const txt = el("textarea", {id:"datos" + it.id, rows:3, maxLength:200, placeholder:"Pho = 2 €\nCafé = 1,50 €", value:it.val.datos || "", oninput() { it.val.datos = this.value; ver(); }});
  function ver() {
    const l = losDatos(it.val.datos), dur = segundosVideo(it), n = dur ? tiemposDatos(l.length, dur).length : Math.min(4, l.length);
    res.textContent = "Datos en pantalla: " + (l.length || "ninguno"); it.verLinea?.();
    nota.textContent = l.length > n ? (n ? `Solo caben ${n} de los ${l.length}.` : "El vídeo es demasiado corto: hacen falta unos 6 segundos.") : "Salen al irse el título, uno detrás de otro, y el número sube desde cero.";
  }
  it.verDatos = ver; ver();
  return el("details", {}, res, el("label", {}, "Uno por línea: nombre = número", txt), nota);
}

// ---------- Línea de tiempo: qué sale en cada momento ----------
document.head.append(el("style", {textContent:".linea{margin-top:14px}.linea button{position:relative;display:block;width:100%;min-height:0;padding:0;background:var(--hondo);border-radius:10px;overflow:hidden}.linea .tira{position:relative;display:block;height:20px;border-top:1px solid #ffffff14}.linea .tira.cl{height:44px;border:0}.linea i{position:absolute;top:2px;bottom:2px;border-radius:4px;font:600 12px/16px Inter,sans-serif;padding:0 5px;white-space:nowrap;overflow:hidden;text-align:left;box-sizing:border-box}.linea .cl i{top:0;bottom:0;border-radius:0;line-height:44px;text-align:center;padding:0;font-size:15px;color:#fff}.linea p{font-size:13px;margin:6px 2px 0;opacity:.9}#lista.rapido .mas-op{display:none}"}));
function lineaTiempo(it) {
  const tiras = el("button", {type:"button"}), pie = el("p"), caja = el("div", {className:"linea"}, tiras, pie); let dur = 0;
  tiras.setAttribute("aria-label", "Línea de tiempo. Toca un punto para ver el vídeo desde ahí");
  tiras.onclick = e => { const r = tiras.getBoundingClientRect(); verPrevia(it, e.detail ? lim((e.clientX - r.left) / r.width) * dur : 0); };
  it.verLinea = () => {
    caja.hidden = !segundosVideo(it); if (caja.hidden) return;
    const v = it.val, g = guionDe(it); dur = g.dur;
    const tira = (l, clase = "") => el("span", {className:"tira " + clase}, ...l.map(([a, b, t, fondo, color]) => { const x = el("i", {textContent:t}); Object.assign(x.style, {left:a / dur * 100 + "%", width:Math.max(0, Math.min(b, dur) - a) / dur * 100 + "%", background:fondo, color}); return x; })), filas = [];
    filas.push(tira(g.cl.map((x, i) => [x.ini, i + 1 < g.cl.length ? g.cl[i + 1].ini : dur, g.cl.length > 1 ? i + 1 : "Vídeo", i % 2 ? "#2F7F78" : "#1F5F5A"]), "cl"));
    const d = tiemposDatos(losDatos(v.datos).length, dur); filas.push(tira([[.2, 3.8, "Título", "#F2B705", "#0F3B3A"], ...d.map(([a, b], i) => [a, b, d.length > 1 ? "Dato " + (i + 1) : "Dato", "#FFD98A", "#0F3B3A"])]));
    if (v.subs !== "sin") { const l = v.subs === "con" ? tiemposSubs(v.texto, dur).l : [{a:0, b:dur}]; if (l.length) filas.push(tira([[l[0].a, l.at(-1).b, v.subs === "con" ? "Subtítulos" : "Subtítulos de la voz", "#fff", "#0F3B3A"]])); }
    if (v.guia) filas.push(tira([[HABLA, v.guia === "leer" ? HABLA + segundosLeer(v.guia_texto || "") / lim(segundosLeer(v.guia_texto || "") / Math.max(1, dur - HABLA - .4), 1, 1.09) : dur, "Guía", "#E8734A", "#1A0B05"]]));
    tiras.replaceChildren(...filas); pie.textContent = `Dura ${Math.round(dur)} s. Toca un punto para verlo desde ahí.`;
  };
  return caja;
}

// ---------- Modo rápido: solo archivos, título y orden ----------
const rapido = el("button", {type:"button", className:"sino", onclick() { ponRapido(rapido.getAttribute("aria-checked") !== "true"); }}, el("span", {}, "Modo rápido", el("small", {textContent:"Solo título y orden. Lo demás va con tu estilo guardado."})), el("b"));
rapido.setAttribute("role", "switch"); rapido.style.margin = "0 0 14px";
function ponRapido(si, guarda = true) { rapido.setAttribute("aria-checked", si); rapido.lastChild.textContent = si ? "Sí" : "No"; $("lista").classList.toggle("rapido", si); if (guarda) try { localStorage.setItem("lotes_rapido", si ? "1" : ""); } catch { /* da igual */ } }
$("lista").before(rapido); { let si = false; try { si = localStorage.getItem("lotes_rapido") === "1"; } catch { /* da igual */ } ponRapido(si, false); }
const masOp = n => { n.classList.add("mas-op"); return n; };
function repintar(it) { const {val, tocado} = it, viejo = it.nodo; const nuevo = tarjeta(it, val, tocado); viejo.replaceWith(nuevo); contar(); }
function tarjeta(it, val, tocado) {
  it.val = val || {filtro:"vivido", estilo:"verde", segundos:"5", subs:"sin", separador:"fundido", entrada:"ninguno", texto:""}; it.val.entrada ||= "ninguno"; it.tocado = {}; it.sel = {}; it.caja = {};
  if (!val && !tocado) tocado = estiloGuardado();
  const varios = it.clips.length > 1, c0 = it.clips[0], foto = it.clips.some(c => c.foto);
  it.hash = bloqueTags(it.tags ||= {mas:[], menos:[]});
  it.aviso = el("p", {className:"aviso", hidden:true, textContent:"El nombre del archivo no dice qué es. Elige o escribe el título."});
  it.res = el("span");
  const oir = el("button", {type:"button", textContent:"▶ Escuchar", style:"background:var(--hondo);min-height:44px;width:100%;margin-top:8px", onclick:() => escuchar(it.val.musica, oir)});
  it.mus = el("div", {className:"ancho"}, lista(it, "musica", "Música", []), oir);
  const abrir = el("summary", {}, it.res), txt = el("textarea", {id:"subtxt" + it.id, rows:3, placeholder:"Una frase por línea", value:it.val.texto, oninput(){ it.val.texto = this.value; pintarSobra(it); }});
  it.sobra = el("p", {className:"malo", hidden:true, style:"margin:10px 0 0"}); it.sobra.setAttribute("role", "status");
  const ls = lista(it, "subs", "Subtítulos", FIJAS.subs, {clase:"ancho"}); it.texto = txt; txt.setAttribute("aria-label", "Texto de los subtítulos"); ls.append(txt);
  const a = el("article", {}, el("div", {className:"fila"}, vista(it),
    el("div", {className:"campos"}, el("p", {className:"arch", style:"white-space:normal;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3", textContent:varios ? it.clips.length + " archivos unidos" : c0.nombre}),
      el("button", {type:"button", textContent:"▶ Ver cómo queda", style:"background:var(--hondo);min-height:56px;outline:2px solid var(--sol);outline-offset:-2px", onclick:() => verPrevia(it)}),
      el("button", {type:"button", textContent:"✕ Quitar", ariaLabel:"Quitar el vídeo " + c0.nombre, style:"background:var(--hondo);min-height:44px;padding:4px 12px;font-size:14px", onclick:() => quitar(it)}))), it.sobra,
    el("div", {className:"campos", style:"margin-top:14px"}, lista(it, "titulo", "Título", [], {libre:true, max:40}), it.aviso, lista(it, "detalle", "Detalle", [], {libre:true, max:34})),
    ...(varios ? [el("details", {open:true}, el("summary", {textContent:`Orden: ${it.clips.length} de ${MAX_CLIPS}`}), ...filasClips(it), masOp(efecto(it, "separador", "Paso de uno a otro")))] : [sumar(it, "boton otra solouno", "+ Añadir más vídeos o fotos"), ...botonesMapa(it)]),
    ...(varios ? [] : [masOp(filaFondo(it, c0))]), masOp(efecto(it, "entrada", "Efecto al empezar")), lineaTiempo(it), ...[it.hash.caja, bloqueRedes(it), bloqueGuia(it), bloqueDatos(it), bloqueMejoras(it)].map(masOp), masOp(el("details", {}, abrir, el("div", {className:"mas"}, lista(it, "dibujo", "Dibujo", [], {clase:"ancho"}), lista(it, "sonido", "Sonido", FIJAS.sonido, {clase:"ancho"}), it.mus,
      ...(foto ? [lista(it, "segundos", varios ? "Cada foto dura" : "Cuánto dura", FIJAS.segundos)] : []), ...(varios || c0.foto ? [] : [el("label", {}, "Qué parte", ...parte(c0))]),
      lista(it, "duracion", "Duración final", FIJAS.duracion, {clase:"ancho"}),
      lista(it, "filtro", "Filtro", FIJAS.filtro), lista(it, "estilo", "Color del título", FIJAS.estilo), ls, it.filaPalabra))),
    it.malo = el("p", {className:"malo", hidden:true, style:"margin:10px 0 0"}), it.subir = el("button", {type:"button", className:"sol", hidden:true, textContent:"Subir solo este vídeo", style:"width:100%;min-height:52px;margin-top:10px", onclick(){ if (!subiendo) crear(it); }}));
  it.malo.setAttribute("role", "alert"); for (const ev of ["input", "change"]) a.addEventListener(ev, () => { it.malo.hidden = true; }); a.addEventListener("change", () => { it.verGuia(); it.verMejoras(); });
  it.nodo = a;
  rellenar(it);
  for (const k of Object.keys(tocado || {})) {          // lo que ya había cambiado la persona
    const v = tocado[k], s = it.sel[k]; it.tocado[k] = v; it.val[k] = v; if (!s) continue; s.value = v;      // sin fotos no hay lista de segundos, etc.
    if (s.value !== v && it.caja[k]) { s.value = OTRO; it.caja[k].value = v; it.caja[k].hidden = false; } }
  if ("titulo" in it.tocado) it.aviso.hidden = true;
  for (const f of Object.values(it.alPintar)) f();
  it.mus.hidden = it.val.sonido === "original"; txt.hidden = it.val.subs !== "con"; dibujar(it); resumen(it); it.verGuia(); it.verMejoras();
  return a;
}
function contar() {
  const its = porModo[modo], k = its.length, q = k === 1 ? "1 vídeo" : k + " vídeos", uno = modo === "uno", hay = actual(); seguir = null;
  for (const it of its) { it.subir.hidden = k < 2 && !it.aparte; it.subir.textContent = it.cola ? "En la cola ✓" : "Subir solo este vídeo"; it.malo.hidden = true; }
  for (const [b, m, t] of [["modoUno", "uno", "Un vídeo"], ["modoBulk", "bulk", "Bulk"]]) $(b).textContent = t + (m !== modo && porModo[m].length ? ` (${porModo[m].length})` : "");
  $("lista").classList.toggle("bulk", !uno); guardarPronto(); pintarBarra(); todosFuera.boton.hidden = k < 2;
  $("cuantos").textContent = !k ? "" : !uno ? q : k > 1 ? q + ", cada uno por separado" : hay ? "Así quedará" : "1 vídeo guardado";
  $("crear").textContent = uno ? "Crear el vídeo" : "Crear " + q; $("pie").hidden = !k || (uno && (k > 1 || !hay)) || $("v1").hidden;
  $("elegir").textContent = uno ? (hay ? "Añadir fotos y vídeos" : k ? "Hacer otro vídeo" : "Elegir fotos y vídeos") : "Elegir fotos y vídeos";
  $("ayuda").textContent = k ? "" : uno ? `Si eliges varios clips o fotos (hasta ${MAX_CLIPS}), se unen en un solo vídeo.` : "Cada archivo será un vídeo. Vienen ya rellenos, y cambias solo lo que quieras.";
}
// ---------- Lugar elegido en «Guiones» ----------
let paraEste = null;                  // el vídeo que pidió la historia de un lugar
const lugarPendiente = () => { try { const x = JSON.parse(leer("lotes_lugar")); return x?.g.redes_por && Date.now() - x.cuando < 12 * 3600000 ? x.g : null; } catch { return null; } };
const avisoLugar = el("div", {className:"nota", hidden:true, style:"display:flex;gap:10px;align-items:center;justify-content:space-between"}); $("v1").prepend(avisoLugar);
// ---------- Instalar: solo instalada aparece en «Compartir» de Google Fotos ----------
const suelta = matchMedia("(display-mode: standalone)").matches, instalar = el("div", {className:"nota", hidden:true});
$("v1").prepend(instalar);
let pideInstalar = null;
function pintarInstalar(hecho) {
  if (suelta || !/Android/i.test(navigator.userAgent)) return;
  instalar.hidden = !hecho && leer("lotes_sin_instalar") === "1"; if (instalar.hidden) return;
  const txt = t => el("p", {textContent:t, style:"margin:0 0 8px"}), b = (t, f, c) => el("button", {type:"button", textContent:t, className:c || "", style:"margin-right:8px", onclick:f});
  const luego = b("Ahora no", () => { guardar("lotes_sin_instalar", "1"); instalar.hidden = true; });
  if (hecho) return instalar.replaceChildren(txt("Instalada. Espera un minuto y ábrela desde su icono. Ya podrás usar «Compartir» en Google Fotos y elegir Viagens Influencer."));
  if (!pideInstalar) return instalar.replaceChildren(txt("Para compartir desde Google Fotos, usa la app instalada. Si ya la instalaste, ábrela desde su icono. Si no, abre esta página en Chrome y en el menú ⋮ pulsa «Añadir a pantalla de inicio» y luego «Instalar»."), luego);
  instalar.replaceChildren(txt("Instala la app para que aparezca en «Compartir» de Google Fotos."), b("Instalar", async () => { const x = pideInstalar; pideInstalar = null; await x.prompt(); if ((await x.userChoice).outcome === "accepted") pintarInstalar(true); else pintarInstalar(); }, "sol"), luego);
}
addEventListener("beforeinstallprompt", e => { e.preventDefault(); pideInstalar = e; pintarInstalar(); });
addEventListener("appinstalled", () => pintarInstalar(true));
setTimeout(() => { if (!pideInstalar) pintarInstalar(); }, 6000);
/** Recuerda el lugar mientras se graba o se elige el vídeo, aunque el móvil cierre la app. */
function esperarLugar(g) { guardar("lotes_lugar", g ? JSON.stringify({g:{id:g.id, nombre:g.nombre, titulo:g.titulo, detalle:g.detalle, dibujo:g.dibujo, serio:g.serio, yt:g.yt, tags:g.tags, redes_por:g.redes_por, efectos:g.efectos, guion:g.guion}, cuando:Date.now()}) : null); pintarLugar(); }
function pintarLugar() {
  const g = modo === "uno" && lugarPendiente(); avisoLugar.hidden = !g; if (!g) return;
  avisoLugar.replaceChildren(el("span", {textContent:`${g.nombre}: elige el vídeo que has grabado y se rellenará solo.`}), el("button", {type:"button", textContent:"Cancelar", style:"flex:none;font-size:15px", onclick:() => esperarLugar(null)}));
}
/** Lo que puede leer el guía, de más largo a más corto y siempre en portugués: el guion, la historia resumida y la frase de gancho. */
function versiones(g) { const i = 0, [a, b] = g.redes_por[i].youtube.split("\n\n"); return [g.guion?.[i], a + " " + b, a, g.redes_por[i].instagram.split("\n\n")[0]].filter(Boolean); }
function ponerLugar(it, g) {
  const i = $("idioma").value === "es" ? 1 : 0, pon = {titulo:g.titulo[i], detalle:g.detalle[i], dibujo:g.dibujo, sonido:g.serio ? "original" : "mezcla", ...g.efectos}, t = g.redes_por[i];
  Object.assign(it.val, pon, {yt_titulo:g.yt[i], txt_youtube:t.youtube, txt_tiktok:t.tiktok, txt_instagram:t.instagram, lugar:g.id, guia_mio:false, guia_quien:"", guia_ops:versiones(g)}); delete it.val.redes; it.tags = {mas:[...g.tags[i]], menos:[]}; Object.assign(it.tocado, pon); repintar(it);
}
function usarLugar(g, it) {
  if (it && [...porModo.uno, ...porModo.bulk].includes(it)) { const m = porModo.uno.includes(it) ? "uno" : "bulk"; ver(m); ponerLugar(it, g); guardarEstado(); it.nodo.scrollIntoView({block:"start"}); return; }
  const otro = actual(); if (otro) { otro.aparte = true; guardarEstado(); }      // lo que hubiera a medias queda guardado
  esperarLugar(g); ver("uno");
}
let cargaGuia;
function abrirGuiones() {
  const para = paraEste; paraEste = null;
  cargaGuia ||= new Promise((ok, ko) => document.head.append(el("script", {src:"lotes-guiones.js", onload:ok, onerror:ko})));
  cargaGuia.then(() => Guiones.abrir($("v9"), {alUsar:usarLugar, enEspanol:$("idioma").value === "es", para})).catch(() => { if (!window.Guiones) cargaGuia = null; $("v9").replaceChildren(el("p", {textContent:"No se han podido abrir los guiones. Conéctate una vez para que se guarden en el móvil."})); });
}
async function anadirArchivos(files, destino) {
  files = [...files]; if (!files.length) return;
  const lento = setTimeout(() => { $("cuantos").textContent = "Leyendo los archivos…"; }, 500), leidos = [];
  for (const f of files) leidos.push(await legible(f));      // antes que nada: Android puede retirar el permiso enseguida
  clearTimeout(lento); await restaurado; if ($("cuantos").textContent === "Leyendo los archivos…") contar();
  const clips = leidos.filter(Boolean).map(hacerClip), mal = files.length - clips.length;
  if (mal && !destino) { $("compartirMal").hidden = false; $("compartirMal").textContent = NO_LEE(mal); $("compartirMal").scrollIntoView({block:"center"}); }
  if (!clips.length) { if (destino) { destino.malo.textContent = NO_LEE(mal); destino.malo.hidden = false; } return false; }
  if (destino) {                                   // sumar a un vídeo ya empezado: no cambia el viaje ni mueve la página arriba
    destino.clips.push(...clips); repintar(destino); destino.nodo.querySelector(".suma, .mini:last-child")?.scrollIntoView({block:"nearest"});
    if (mal) { destino.malo.textContent = NO_LEE(mal); destino.malo.hidden = false; }
    return guardarArchivos(clips);
  }
  const v = detectarViaje(clips.map(c => c.nombre)); if (v) { $("viaje").value = v; guardarViaje(); }
  if (modo === "uno" && actual()) { const it = actual(); it.clips.push(...clips); repintar(it); }
  else { const its = (modo === "uno" ? [clips] : clips.map(c => [c])).map(cs => ({id:++n, clips:cs})); const nodos = its.map(it => tarjeta(it)); if (modo === "uno") { porModo.uno.unshift(...its); $("lista").prepend(...nodos); } else { porModo.bulk.push(...its); $("lista").append(...nodos); } contar(); }
  if (modo === "uno" && lugarPendiente()) { const g = lugarPendiente(); ponerLugar(actual(), g); esperarLugar(null); }
  if (!mal) $("cuantos").scrollIntoView({block:"start"});
  return guardarArchivos(clips);
}
// El segundo botón no filtra por tipo: así Android enseña su explorador con las demás apps (Google Fotos, Drive...).
for (const x of ["archivos", "archivosOtra"]) $(x).onchange = e => {
  const f = [...e.target.files]; e.target.value = "";
  const bien = f.filter(a => /^(video|image)\//.test(a.type) || /\.(mp4|mov|m4v|webm|mkv|3gp|jpe?g|png|webp|heic|heif)$/i.test(a.name)), mal = f.length - bien.length;
  $("compartirMal").hidden = !mal; $("compartirMal").textContent = mal ? (mal === 1 ? "Un archivo no es vídeo ni foto y no se ha añadido." : `${mal} archivos no son vídeos ni fotos y no se han añadido.`) : "";
  anadirArchivos(bien);
};
// ---------- Google Fotos (selector oficial) ----------
let clienteFotos = null, fotosEnCurso = null;
const enMB = x => (x / 1048576).toFixed(x < 1e7 ? 1 : 0);
/** Sin conectar, en Android queda el explorador del móvil, que ya enseña Google Fotos. */
// En Android hay dos botones y en los dos se marcan fotos y vídeos a la vez: la galería (cámara) y el explorador, con otras apps como Google Fotos.
const ayudaElegir = el("p", {className:"arch", hidden:true, style:"white-space:normal;margin-top:8px", textContent:"El botón amarillo abre las fotos y vídeos de tu cámara. En los dos puedes marcar fotos y vídeos a la vez."});
$("otraCaja").after(ayudaElegir); $("otraCaja").firstChild.textContent = "Archivos o Google Fotos";
function pintarFotos() { const movil = /Android/i.test(navigator.userAgent) && !clienteFotos; ayudaElegir.hidden = !movil; $("otraCaja").hidden = !movil; $("fotos").hidden = movil || SIN_SERVIDOR; }
function decirFotos(t, enCurso) { $("fotosCaja").hidden = !t; $("fotosTxt").textContent = t || ""; $("fotosNo").textContent = enCurso ? "Cancelar" : "Cerrar"; $("fotos").disabled = !!enCurso; }
$("fotosNo").onclick = () => { fotosEnCurso?.abort(); fotosEnCurso = null; decirFotos(""); };
$("fotos").onclick = async () => {
  if (!contesto) return decirFotos("El servidor se está despertando. Espera un momento y pulsa otra vez.");
  if (SIN_SERVIDOR) return decirFotos("Aquí no se puede abrir Google Fotos. Descarga el vídeo al móvil o compártelo con la app desde Google Fotos.");
  if (!clienteFotos) return decirFotos("Falta conectar Google Fotos con la app. Se hace una sola vez, en Render, con GOOGLE_FOTOS_CLIENT_ID.");
  const estado = crypto.randomUUID(), corte = fotosEnCurso = new AbortController(), {signal} = corte;
  try { localStorage.setItem("fotos_estado", estado); } catch { return decirFotos("Este navegador no deja guardar datos. Prueba fuera del modo privado."); }
  const canal = new BroadcastChannel("fotos");
  const aviso = new Promise((ok, no) => { canal.onmessage = e => { if (e.data?.estado === estado) e.data.error ? no(Error(e.data.error)) : ok(e.data); }; signal.addEventListener("abort", () => no(Error("cancelado"))); });
  const v = open("https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({client_id:clienteFotos, redirect_uri:location.origin + "/static/fotos.html", response_type:"token",
    scope:"https://www.googleapis.com/auth/photospicker.mediaitems.readonly", state:estado}), "fotos", "popup,width=1000,height=760");
  if (!v) { canal.close(); aviso.catch(() => {}); corte.abort(); return decirFotos("El navegador bloqueó la ventana de Google. Permite las ventanas emergentes de esta página y pulsa otra vez."); }
  const pide = async (que, d) => {
    const r = await fetch("/api/fotos/" + que, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(d), signal});
    if (!r.ok) throw Error((await r.json().catch(() => ({}))).error || "El servidor no contesta. Prueba otra vez.");
    return r;
  };
  try {
    decirFotos("Elige en la ventana de Google Fotos y pulsa Listo. Los archivos llegarán aquí solos.", true);
    const {token:t, id, cada, tope} = await aviso, fin = Date.now() + tope * 1000;
    for (let fallos = 0;;) {
      await espera(Math.max(2, cada) * 1000); signal.throwIfAborted();
      try { if ((await (await pide("estado", {token:t, id})).json()).listo) break; fallos = 0; } catch (e) { if (signal.aborted || ++fallos > 4) throw e; }
      if (Date.now() > fin) throw Error("Pasó el tiempo para elegir. Pulsa otra vez el botón.");
    }
    const lista = (await (await pide("lista", {token:t, id})).json()).archivos, bien = [], mal = [];
    for (const [i, a] of lista.entries()) {
      const pre = `Trayendo ${i + 1} de ${lista.length}: ${a.nombre}`; decirFotos(pre, true);
      if (!a.listo) { mal.push(a.nombre + " (Google aún lo está procesando)"); continue; }
      for (let k = 0; ; k++) try {
        const r = await pide("bajar", {token:t, url:a.url, video:a.video}), total = +r.headers.get("Content-Length") || 0, partes = [], tipo = r.headers.get("Content-Type").split(";")[0]; let n = 0;
        for (const l = r.body.getReader();;) { const {done, value} = await l.read(); if (done) break; partes.push(value); n += value.length; decirFotos(`${pre} (${enMB(n)}${total ? " de " + enMB(total) : ""} MB)`, true); }
        if (!n || (total && n < total)) throw Error("incompleto");
        const ext = {"image/jpeg":"jpg", "image/png":"png", "image/webp":"webp", "image/gif":"gif", "video/mp4":"mp4", "video/quicktime":"mov", "video/webm":"webm"}[tipo];
        bien.push(new File(partes, ext ? a.nombre.replace(/\.\w{2,5}$/, "") + "." + ext : a.nombre, {type:tipo})); break;
      } catch (e) { if (signal.aborted) throw e; if (k) { mal.push(a.nombre); break; } await espera(2000); }
    }
    pide("fin", {token:t, id}).catch(() => {});
    fotosEnCurso = null;
    decirFotos(mal.length ? "No llegaron: " + mal.join(", ") + ". Elígelos otra vez." : lista.length ? "" : "No elegiste nada en Google Fotos.");
    if (bien.length) await anadirArchivos(bien);
  } catch (e) { if (!signal.aborted) { fotosEnCurso = null; decirFotos(e.message === "Failed to fetch" ? "Se cortó la conexión. Prueba otra vez." : e.message); } }
  finally { canal.close(); }
};
pintarFotos();
/** Lo que llega desde «Compartir» en la Galería: sw.js lo deja guardado en el móvil. */
async function recogerCompartido() {
  const mal = {vacio:"No llegó ningún vídeo ni foto. Prueba a compartirlo otra vez.", espacio:"El móvil no pudo guardar lo compartido. Libera espacio o elige los archivos aquí.",
    espera:"La app aún se estaba preparando. Vuelve a compartir el vídeo."}[new URLSearchParams(location.search).get("compartir")];
  if (location.search) history.replaceState(null, "", location.pathname);
  $("compartirMal").hidden = !mal; $("compartirMal").textContent = mal || "";
  if (!window.caches) return;
  const files = [];
  try {
    const c = await caches.open("compartido");
    for (let i = 0, r; (r = await c.match("/compartido/" + i)); i++) files.push(new File([await r.blob()], decodeURIComponent(r.headers.get("X-Nombre")), {type:r.headers.get("Content-Type")}));
  } catch { $("compartirMal").hidden = false; $("compartirMal").textContent = "No pude abrir lo compartido. Elige los archivos aquí."; return; }
  if (!files.length) return;
  let que = "uno";
  if (files.length > 1) que = await new Promise(ok => {
    const d = $("dlgVarios"); $("variosTit").textContent = `Has compartido ${files.length} archivos`;
    $("variosUno").onclick = () => { d.close(); ok("uno"); }; $("variosBulk").onclick = () => { d.close(); ok("bulk"); }; d.oncancel = () => ok("bulk"); d.showModal();
  });
  ver(que);
  if (await anadirArchivos(files)) caches.delete("compartido");      // ya está en los borradores
  else servidor.then(() => { if (contesto) caches.delete("compartido"); });
}
for (const id of ["viaje", "anio", "idioma"]) $(id).onchange = () => { guardarViaje(); porModo[modo].forEach(rellenar); };


// ---------- GitHub ----------
const REPO = "joseleie/diario-vietnam", API = "https://api.github.com/repos/" + REPO, PIEZA = 8 * 1024 * 1024;
const espera = ms => new Promise(r => setTimeout(r, ms));
const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
const guardar = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* sin almacenamiento: vale para esta visita */ } };
let token = leer("lotes_permiso"), delServidor = null, contesto = SIN_SERVIDOR;   // contesto: el servidor ya dijo si tiene uno.   delServidor: el guardado en Render, vale en cualquier navegador
class SinPermiso extends Error {}

/** Llama a GitHub. Reintenta si falla la red, si GitHub pide esperar o si tiene un error suyo. */
async function gh(ruta, {cuerpo, tipo = "json", progreso, metodo, intentos = 5, corte} = {}) {
  if (!token) { if (!contesto) preguntar(); await servidor; if (!token) throw contesto ? new SinPermiso("") : Error("El servidor no contesta. Mira la conexión y vuelve a intentarlo"); }
  for (let i = 1; ; i++) {
    let x, fallo;
    corte?.throwIfAborted();
    try {
      x = await new Promise((ok, ko) => {
        const q = new XMLHttpRequest(); q.open(metodo || (cuerpo ? "POST" : "GET"), API + ruta);
        q.setRequestHeader("Authorization", "Bearer " + token);
        q.setRequestHeader("Accept", tipo === "blob" ? "application/vnd.github.raw" : "application/vnd.github+json");
        if (cuerpo) q.setRequestHeader("Content-Type", "application/json");
        q.responseType = tipo === "blob" ? "blob" : "text"; q.timeout = 600000;
        if (progreso) q.upload.onprogress = e => progreso(e.loaded / e.total);
        q.onload = () => ok(q); q.onerror = q.ontimeout = () => ko(Error("Sin conexión con GitHub"));
        q.onabort = () => ko(Error("Cancelado")); corte?.addEventListener("abort", () => q.abort(), {once:true});
        q.send(cuerpo || null);
      });
    } catch (e) { corte?.throwIfAborted(); fallo = e; }
    if (x && x.status < 300) return tipo === "blob" ? x.response : x.responseText ? JSON.parse(x.responseText) : null;
    let txt = ""; if (x && tipo !== "blob") try { const j = JSON.parse(x.responseText); txt = (j.message || "") + " " + JSON.stringify(j.errors || ""); } catch { /* sin detalle */ }
    if (x) {
      if (x.status === 401 && delServidor && token !== delServidor && token === leer("lotes_permiso")) { guardar("lotes_permiso", null); token = delServidor; continue; }
      if (x.status === 401) throw new SinPermiso("GitHub ya no acepta el permiso (puede haber caducado). Crea uno nuevo.");
      const limite = x.status === 429 || (x.status === 403 && /rate limit|abuse/i.test(txt));
      fallo = Object.assign(Error(x.status === 403 && !limite ? "El permiso de GitHub no llega para esto. Crea uno nuevo siguiendo los pasos." : `GitHub respondió ${x.status}: ${txt.slice(0, 200)}`), {status:x.status});
      if (!limite && x.status < 500) throw fallo;
      if (limite) { if (i >= intentos) throw fallo; await espera(1000 * (Number(x.getResponseHeader("Retry-After")) || 60)); continue; }
    }
    if (i >= intentos) throw fallo;
    await espera(1500 * 2 ** i);
  }
}
const base64 = b => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(",") + 1)); r.onerror = () => ko(Error("El móvil no pudo leer el archivo. Vuelve a elegirlo.")); r.readAsDataURL(b); });
const subirPieza = async (b, progreso, corte) => (await gh("/git/blobs", {cuerpo:JSON.stringify({encoding:"base64", content:await base64(b)}), progreso, corte})).sha;

// ---------- Permiso ----------
$("crearPermiso").href = "https://github.com/settings/personal-access-tokens/new?" + new URLSearchParams({name:"Videos en lote", description:"Subir, montar y publicar los videos en lote", expires_in:"366", contents:"write", actions:"write"});
function pedirPermiso(motivo) {
  for (const s of ["v1", "v2", "v3", "v4", "v5", "v6", "v9", "nav", "pie"]) $(s).hidden = true;
  $("permiso").hidden = false; $("permisoMal").hidden = !motivo; $("permisoMal").textContent = motivo || "";
}
$("guardarPermiso").onclick = async () => {
  const b = $("guardarPermiso"), mal = t => { $("permisoMal").textContent = t; $("permisoMal").hidden = false; };
  const antes = token; token = $("codigo").value.trim(); $("permisoMal").hidden = true;
  if (!/^[\w-]{20,}$/.test(token)) { token = antes; return mal("Ese código no parece completo. Cópialo otra vez desde GitHub."); }
  b.disabled = true; b.textContent = "Comprobando…";
  try {
    await gh("/git/blobs", {cuerpo:JSON.stringify({encoding:"utf-8", content:"prueba de permiso"}), intentos:2});
    await gh("/actions/runs?per_page=1", {intentos:2});
    guardar("lotes_permiso", token); $("codigo").value = ""; ver(modo);
  } catch (e) {
    token = antes;
    mal(e.status === 404 ? "El permiso no incluye «diario-vietnam». Repite el paso 2 y elige ese repositorio." : e instanceof SinPermiso ? "GitHub no reconoce ese código. Cópialo otra vez." : e.message);
  }
  b.disabled = false; b.textContent = "Guardar y empezar";
};

// ---------- Aligerar el vídeo en el móvil: el resultado sale a 1080p, así que no hace falta subir el 4K entero ----------
let mb;
const cargarMB = () => mb ||= new Promise(ok => { const s = el("script", {src:"mediabunny.min.js", onload:() => ok(window.Mediabunny), onerror:() => ok(null)}); document.head.append(s); });
/** Devuelve {b: archivo que se sube, cortado: si ya lleva aplicado el trozo elegido}. */
async function aligerar(c, progreso, corte) {
  const f = c.file, igual = {b:f, cortado:false}, [ini, fin] = tramo(c);
  if (c.foto || !window.VideoEncoder || f.size < 12e6) return igual;
  let conv, vigia;
  try {
    const M = await cargarMB(); if (!M) return igual;
    const input = new M.Input({source:new M.BlobSource(f), formats:M.ALL_FORMATS}), v = await input.getPrimaryVideoTrack();
    if (!v || await v.hasHighDynamicRange()) return igual;                 // HDR: convertirlo aquí estropearía los colores
    const w = await v.getDisplayWidth(), h = await v.getDisplayHeight(), seg = await input.computeDuration(), lado = Math.max(w, h);
    if (lado <= 1920 && f.size * 8 / seg < 16e6 && seg <= 185) return igual;
    const hasta = Math.min(fin || seg, ini + 180, seg), corta = ini > 0 || hasta < seg - .1;
    if (hasta <= ini) return igual;
    const k = Math.min(1, 1920 / lado), par = x => Math.round(x * k / 2) * 2, destino = new M.BufferTarget();
    conv = await M.Conversion.init({input, output:new M.Output({format:new M.Mp4OutputFormat({fastStart:"in-memory"}), target:destino}), showWarnings:false,
      video:{width:par(w), height:par(h), fit:"fill", codec:"avc", bitrate:12e6, allowRotationMetadata:false}, ...(corta ? {trim:{start:ini, end:hasta}} : {})});
    if (!conv.isValid || conv.discardedTracks.some(d => d.track.type === "video" || d.track.type === "audio")) return igual;
    let ultimo = Date.now(); conv.onProgress = p => { ultimo = Date.now(); progreso(p); };
    vigia = setInterval(() => { if (corte?.aborted || Date.now() - ultimo > 30000) conv.cancel(); }, 1000);
    await conv.execute();
    const b = new Blob([destino.buffer], {type:"video/mp4"});
    return b.size > 10000 && b.size < f.size * .85 ? {b, cortado:true} : igual;
  } catch { return {...igual, fallo:true}; }                                                // si el móvil no puede, se sube el original
  finally { clearInterval(vigia); }
}

// ---------- Borradores: todo se guarda solo en el móvil, para preparar vídeos sin conexión y subirlos después ----------
// IndexedDB «borradores»: «estado» = lo rellenado; «f:uid» = cada archivo; «l:uid» = su copia aligerada.
const DIA3 = 3 * 24 * 3600000;       // las piezas ya subidas a GitHub valen unos días; pasado eso se suben otra vez
let bd, puedeGuardar = false, reloj2, aligerando = null, parar = false, espacioMal = false, hayRestaurado;
const restaurado = new Promise(ok => { hayRestaurado = ok; });
const almacen = (modoBD, f) => new Promise((ok, ko) => { const t = bd.transaction("todo", modoBD), q = f(t.objectStore("todo")); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => ko(t.error || Error("No se pudo guardar")); });
const poner = (k, v) => almacen("readwrite", s => s.put(v, k)), sacar = k => almacen("readonly", s => s.get(k)), borrar = ks => almacen("readwrite", s => { ks.forEach(k => s.delete(k)); });
const olvidar = c => { if (puedeGuardar && c.uid) borrar(["f:" + c.uid, "l:" + c.uid]).catch(() => {}); };
const todosClips = () => [...porModo.uno, ...porModo.bulk].flatMap(it => it.clips).flatMap(conFondo);
function guardarEstado() {
  clearTimeout(reloj2); if (!puedeGuardar) return Promise.resolve();
  const clip = c => ({uid:c.uid, nombre:c.nombre, foto:c.foto, parte:c.parte, largo:c.largo, hechoCon:c.hechoCon, preparado:!!c.preparado, ligero:!!c.ligero, cortado:!!c.cortado,
    ...(c.fondo && (!c.fondo.clip || c.fondo.clip.guardado) ? {fondo:{...c.fondo, ...(c.fondo.clip ? {clip:clip(c.fondo.clip)} : {})}} : {}),
    ...(c.volatil ? {} : {partes:c.partes, subido:c.subido, cuando:c.cuando})});
  const uno = it => ({val:it.val, tocado:it.tocado, tags:it.tags, aparte:!!it.aparte, cola:!!it.cola, clips:it.clips.filter(c => c.guardado).map(clip)});
  const e = JSON.parse(JSON.stringify({uno:porModo.uno.map(uno), bulk:porModo.bulk.map(uno)}));
  for (const m of ["uno", "bulk"]) e[m] = e[m].filter(it => it.clips.length);
  return poner("estado", e).catch(() => { espacioMal = true; pintarBarra(); });
}
function guardarPronto() { clearTimeout(reloj2); reloj2 = setTimeout(guardarEstado, 400); }
/** Copia los archivos al almacén de la app. Devuelve true si se guardaron todos. */
async function guardarArchivos(clips) {
  if (!puedeGuardar) return false;
  navigator.storage?.persist?.().catch(() => {});
  let bien = true;
  for (const c of clips) {
    const k = "f:" + c.uid;
    try {
      try { await poner(k, c.file); } catch (e) { const f = c.file.size < 3e8 && await copiar(c.file); if (!f) throw e; await poner(k, f); }
      c.guardado = true;
      const f = await sacar(k); if (f && !c.listo) { c.file = f; c.url = URL.createObjectURL(f); }      // desde ahora, la copia de la app: el permiso del original caduca
    } catch { bien = false; espacioMal = true; }
    pintarBarra();
  }
  await guardarEstado(); return bien;
}
async function restaurar() {
  try {
    if (navigator.locks) {      // con la app abierta en dos ventanas, solo guarda la primera
      const mio = await new Promise(ok => { const t = setTimeout(() => ok(false), 1500); navigator.locks.request("borradores", () => { clearTimeout(t); ok(true); return new Promise(() => {}); }).catch(() => ok(false)); });
      if (!mio) return;
    }
    bd = await new Promise((ok, ko) => { const q = indexedDB.open("borradores", 1); q.onupgradeneeded = () => q.result.createObjectStore("todo"); q.onsuccess = () => ok(q.result); q.onerror = () => ko(q.error); });
    const e = await sacar("estado") || {uno:[], bulk:[]}, vivos = new Set(["estado"]);
    await conFormas;
    const revivir = async c => {
      const file = await sacar("f:" + c.uid); if (!file) return null;
      vivos.add("f:" + c.uid);
      const b = c.ligero ? await sacar("l:" + c.uid) : null; if (b) vivos.add("l:" + c.uid);
      if (c.ligero && !b) c.preparado = c.ligero = false, c.partes = c.subido = null;
      if (c.cuando && Date.now() - c.cuando > DIA3) c.partes = c.subido = null;
      const fondo = c.fondo?.clip ? {...c.fondo, clip:await revivir(c.fondo.clip)} : c.fondo;
      return {...c, fondo:fondo && (fondo.detras !== "archivo" || fondo.clip) ? fondo : undefined, id:++n, file, roto:!await leeTrozo(file, 0, 1), url:URL.createObjectURL(file), guardado:true, listo:c.preparado ? {b:b || file, cortado:c.cortado} : null};
    };
    for (const m of ["uno", "bulk"]) {
      const its = [];
      for (const g of e[m]) {
        const clips = [];
        for (const c of g.clips) { const x = await revivir(c); if (x) clips.push(x); }
        if (clips.length) { const it = {id:++n, clips, tags:g.tags, aparte:!!g.aparte, cola:!!g.cola}; tarjeta(it, g.val, g.tocado); its.push(it); }
      }
      porModo[m].unshift(...its);
    }
    puedeGuardar = true;
    const sobran = (await almacen("readonly", s => s.getAllKeys())).filter(k => !vivos.has(k)); if (sobran.length) await borrar(sobran);
    if (todosClips().length) { if (!porModo[modo].length && !lugarPendiente()) modo = modo === "uno" ? "bulk" : "uno"; $("lista").replaceChildren(...porModo[modo].map(it => it.nodo)); if ($("permiso").hidden && !$("v1").hidden) ver(modo); }
  } catch { /* sin almacén: la página funciona igual, pero no recuerda nada al cerrarla */ }
  finally { hayRestaurado(); contar(); }
}
/** Reduce ahora un clip y guarda el resultado, para que luego se suba antes. */
async function preparar(c, progreso, corte) {
  const con = c.parte, r = await aligerar(c, progreso, corte), ligero = r.b !== c.file;
  corte?.throwIfAborted();          // cancelado a medias: el clip se queda como estaba
  Object.assign(c, {listo:r, hechoCon:con, partes:[], subido:null, cortado:r.cortado, ligero:false, preparado:!r.fallo, volatil:false, cuando:Date.now()});
  if (ligero) try { if (!puedeGuardar) throw 0; await poner("l:" + c.uid, r.b); c.listo = {...r, b:await sacar("l:" + c.uid)}; c.ligero = true; } catch { c.preparado = false; c.volatil = true; }
  if (!todosClips().includes(c)) olvidar(c);          // se quitó mientras tanto
  await guardarEstado();
}
const pendientes = () => todosClips().filter(c => !c.foto && c.file.size >= 12e6 && tramo(c) && !c.subido && !(c.preparado && c.hechoCon === c.parte) && !(c.fallido && c.fallido === (c.parte || "-")));
async function aligerarTodo() {
  parar = false; let cerrojo; try { cerrojo = await navigator.wakeLock?.request("screen"); } catch { /* no disponible */ }
  for (let c; !parar && (c = pendientes()[0]);) {
    const quedan = pendientes().length;
    await preparar(c, p => { barra.txt.textContent = `Aligerando ${c.nombre}: ${Math.round(p * 100)} %. ${quedan > 1 ? `Quedan ${quedan}. ` : ""}Deja la pantalla encendida.`; });
    if (!c.preparado) c.fallido = c.parte || "-";      // se subirá entero
  }
  cerrojo?.release?.().catch(() => {});
}
const barra = {caja:el("div", {className:"nota", hidden:true, style:"display:grid;gap:8px"}), txt:el("p", {style:"margin:0"}), alig:el("button", {type:"button"}), otro:el("button", {type:"button", textContent:"Guardar y hacer otro vídeo"})};
barra.txt.setAttribute("role", "status"); barra.caja.append(barra.txt, barra.alig, barra.otro); $("lista").before(barra.caja);
barra.alig.onclick = async () => {
  if (aligerando) { parar = true; barra.alig.disabled = true; barra.alig.textContent = "Parando al acabar este clip…"; return; }
  aligerando = aligerarTodo().catch(() => {}); pintarBarra(); await aligerando; aligerando = null; pintarBarra();
};
barra.otro.onclick = () => { const it = actual(); if (!it) return; it.aparte = true; contar(); guardarEstado(); barra.txt.textContent = "Guardado. Elige arriba los archivos del siguiente vídeo. Cada uno se sube con su botón."; scrollTo(0, 0); };
function pintarBarra() {
  const cs = todosClips(), sin = cs.filter(c => !c.guardado).length, pend = pendientes();
  barra.caja.hidden = !cs.length; barra.otro.hidden = modo !== "uno" || !actual() || !!aligerando;
  barra.alig.hidden = !aligerando && !pend.length; barra.alig.disabled = false;
  if (aligerando) { barra.alig.textContent = "Parar"; return; }
  barra.alig.textContent = `Aligerar ${pend.length === 1 ? "1 clip" : pend.length + " clips"} para subir antes`;
  const cola = enCola().length, van = !cola ? "" : cola === 1 ? " 1 vídeo en la cola: se subirá solo con la app abierta y con internet." : ` ${cola} vídeos en la cola: se subirán solos con la app abierta y con internet.`;
  barra.txt.textContent = !puedeGuardar ? "Aquí no se guarda nada. Si tienes la app abierta en otra ventana, ciérrala y vuelve a entrar."
    : espacioMal && sin ? "No hay sitio en el móvil para guardar todo. Libera espacio o no cierres la app."
    : sin ? `Guardando en el móvil: faltan ${sin}. No cierres la app.`
    : (navigator.onLine ? "Guardado en este móvil. Puedes cerrar la app y seguir luego." : "Sin conexión. Guardado en este móvil: puedes cerrar la app y subirlo todo después.") + van;
}
for (const ev of ["input", "change", "click"]) $("lista").addEventListener(ev, () => { guardarPronto(); if (!aligerando) pintarBarra(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") guardarEstado(); });
addEventListener("offline", pintarBarra);
addEventListener("online", () => { pintarBarra(); atenderCola(); if (!contesto) preguntar(); });

// ---------- Crear el lote ----------
const nombreSeguro = (c, i) => String(i + 1).padStart(2, "0") + "-" + (plano(c.nombre).replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "archivo") + c.subido.ext;
function recorte(c) {
  if (c.foto || c.subido.cortado) return "";
  const [a, b] = tramo(c), l = c.largo || 0;
  if (!a && (!b || (l && l <= b))) return l > 180 ? "0-180" : "";
  return `${a}-${b && !(l && l <= b) ? b : ""}`;
}
const textoFondo = (f, nombre) => (f.modo === "persona" ? "persona" : `#${f.color} ${f.fuerza}`) + " > " + (f.detras === "archivo" ? nombre : f.detras === "color" ? "#" + f.liso : f.detras);      // lo lee fondo.py
function fila(it, i, nombres) {     // las claves son las de lote.py (COLUMNAS)
  const v = it.val, rec = it.clips.map(recorte);
  return {id:i + 1, archivos:it.clips.map(c => nombres.get(c)).join(";"), titulo:v.titulo.trim(), detalle:v.detalle.trim(), elementos:v.dibujo,
    sonido:{musica:"Solo música", mezcla:"Original + música", original:"Original"}[v.sonido], musica:v.sonido === "original" ? "" : v.musica, vol:v.sonido === "mezcla" ? 20 : 60,
    calidad:"HD", ...Object.fromEntries(MEJORAS.filter(([k]) => v[k] && valeMejora(it, k)).map(([k]) => [k, "Sí"])), ...(losDatos(v.datos).length ? {datos:v.datos.trim()} : {}), recorte:rec.some(Boolean) ? rec.join(";") : "", foto_seg:v.segundos, duracion:v.duracion || "", subs:{sin:"Sin", auto:"Auto", con:"Con"}[v.subs], subs_texto:v.subs === "con" ? v.texto.trim() : "",
    idioma:$("idioma").value, filtro:v.filtro === "bn" ? "blanco y negro" : v.filtro, estilo:v.estilo, fondo:it.clips.some(c => c.fondo) ? it.clips.map(c => !c.fondo ? "" : c.fondo.modo === "persona" || c.fondo.color ? textoFondo(c.fondo, nombres.get(c.fondo.clip)) : "").join(";") : "", separador:v.separador, entrada:v.entrada, hashtags:it.hash.valor().join(" "), ...Object.fromEntries(TEXTOS.map(([c]) => [c, v[c]?.trim()]).filter(([, x]) => x)), ...(v.guia ? {guia:v.guia, guia_texto:v.guia === "leer" ? v.guia_texto.trim() : "", guia_lado:v.guia_lado || "izquierda", guia_tam:v.guia_tam || "normal", ...(v.guia === "leer" ? {guia_sonido:v.guia_sonido || "equilibrado"} : {}), guia_quien:v.guia_quien || guiaDe(it)} : {})};
}
/** Primer campo que falta o está mal, o null. */
function falta(its) {
  for (const it of its) {
    const roto = it.clips.find(c => c.roto); if (roto) return [it.caja.titulo, `No se puede leer «${roto.nombre}». Quítalo y elígelo otra vez.`];
    if (!it.val.titulo.trim()) return [it.caja.titulo, "Escribe el título"];
    if (it.val.subs === "con" && !it.val.texto.trim()) return [it.texto, "Escribe los subtítulos o elige «Sin subtítulos»"];
    if (it.val.guia === "leer" && !it.val.guia_texto?.trim()) return [it.guiaTexto, "Escribe lo que dirá el guía o elige «Sin guía»"];
    for (const c of it.clips) if (!c.foto && !tramo(c)) return [c.caja, "Escribe los segundos así: 5-20"];
    if (it.clips.length > MAX_CLIPS) return [it.sel.separador, `Un vídeo puede unir hasta ${MAX_CLIPS} archivos. Quita ${it.clips.length - MAX_CLIPS} con la ✕`];
  }
  return null;
}
let subiendo = false, seguir = null, cortar = null;       // cortar: AbortController de la subida en curso
const noSubir = el("button", {type:"button", textContent:"Cancelar la subida", style:"background:var(--sup);width:100%;min-height:52px;margin-top:6px"});
$("v2").append(noSubir); noSubir.onclick = () => { if (subiendo) cortar?.abort(); else ver(modo); };
addEventListener("beforeunload", e => { if (subiendo || publicando) e.preventDefault(); });
/** Sube y monta todos los de la lista, o solo «solo». */
async function crear(solo) {
  const its = solo ? [solo] : [...porModo[modo]], av = solo && !$("v1").hidden ? solo.malo : $("falta"), clips = its.flatMap(it => it.clips).flatMap(conFondo), total = clips.length, m = falta(its); if (m?.[0]?.closest?.(".mas-op")) ponRapido(false); let cerrojo;
  av.hidden = !m;
  if (m) { av.textContent = m[1]; m[0].closest("details")?.setAttribute("open", ""); m[0].hidden = false; m[0].scrollIntoView({block:"center"}); m[0].focus(); return; }
  if (!navigator.onLine) {      // en el avión: a la cola, y se sube al volver la conexión
    const pon = !its.every(it => it.cola); its.forEach(it => { it.cola = pon; }); contar(); guardarEstado(); av.hidden = false;
    av.textContent = pon ? "En la cola. Se subirá solo cuando abras la app con internet." : "Fuera de la cola. Sigue guardado en este móvil."; return;
  }
  const corte = (cortar = new AbortController()).signal, cancelado = new Promise((_, no) => corte.addEventListener("abort", () => no(Error("Cancelado")), {once:true})), oCorte = p => Promise.race([p, cancelado]);
  cancelado.catch(() => {}); noSubir.hidden = false; noSubir.textContent = "Cancelar la subida";
  subiendo = true; ver("subir");
  const luz = async () => { try { cerrojo = await navigator.wakeLock?.request("screen"); } catch { /* no disponible */ } };
  const alVolver = () => { if (document.visibilityState === "visible") luz(); };
  document.addEventListener("visibilitychange", alVolver); luz();
  const pinta = (i, p, txt) => { $("b1").style.width = 100 * (i + p) / total + "%"; $("e1").textContent = `Archivo ${Math.min(i + 1, total)} de ${total}`; $("d1").textContent = txt; };
  try {
    if (aligerando) { parar = true; $("e1").textContent = "Terminando de aligerar un clip…"; $("d1").textContent = ""; await oCorte(aligerando); }
    for (const [i, c] of clips.entries()) {
      corte.throwIfAborted();
      if (!c.largo && !c.foto) c.largo = await duracion(c);
      if (c.hechoCon !== c.parte) { c.subido = c.partes = c.listo = null; }
      if (c.subido) continue;
      if (!c.listo) {
        pinta(i, 0, `Preparando ${c.nombre}`);
        await oCorte(preparar(c, p => pinta(i, p * .4, `Preparando ${c.nombre}: ${Math.round(p * 100)} %`), corte));
      }
      c.partes ||= []; c.cuando = Date.now();
      const {b, cortado} = c.listo, mbs = x => (x / 1048576).toFixed(x < 1e7 ? 1 : 0);
      while (c.partes.length * PIEZA < b.size) {
        const ini = c.partes.length * PIEZA, z = b.slice(ini, ini + PIEZA);
        const avance = p => pinta(i, .4 + .6 * (ini + p * z.size) / b.size, `Subiendo ${c.nombre}: ${mbs(ini + p * z.size)} de ${mbs(b.size)} MB`);
        avance(0); c.partes.push(await oCorte(subirPieza(z, avance, corte))); guardarPronto();
      }
      const ext = b === c.file ? (c.nombre.match(/\.[a-z0-9]{2,4}$/i) || [c.foto ? ".jpg" : ".mp4"])[0].toLowerCase() : ".mp4";
      c.subido = {ext, cortado, bytes:b.size, partes:c.partes}; c.listo = null; await guardarEstado();
    }
    corte.throwIfAborted(); noSubir.hidden = true;      // desde aquí ya se lanza el montaje
    $("b1").style.width = "100%"; $("e1").textContent = "Todo subido"; $("d1").textContent = "Lanzando el montaje…";
    const nombres = new Map(clips.map((c, i) => [c, nombreSeguro(c, i)]));
    const datos = {version:1, videos:its.map((it, i) => fila(it, i, nombres)), archivos:clips.map(c => ({nombre:nombres.get(c), bytes:c.subido.bytes, partes:c.subido.partes}))};
    const viaje = VIAJES[$("viaje").value] ? $("viaje").value + " " : "";
    await lanzar(await subirPieza(new Blob([JSON.stringify(datos)])), viaje + $("anio").value);
    const yaHechos = its.map(it => it.val.lugar).filter(Boolean);
    if (yaHechos.length) { let h = []; try { h = JSON.parse(leer("lotes_grabados")) || []; } catch { /* se empieza de cero */ } guardar("lotes_grabados", JSON.stringify([...new Set([...h, ...yaHechos])])); window.Guiones?.releer(); }
    clips.forEach(c => { URL.revokeObjectURL(c.url); olvidar(c); }); porModo[modo] = porModo[modo].filter(it => !its.includes(it)); await guardarEstado(); $("lista").replaceChildren(...porModo[modo].map(it => it.nodo)); subiendo = false; ver("hist");
    if (!atendiendo && enCola().length) setTimeout(atenderCola, 1500, true);
  } catch (e) {
    subiendo = false; noSubir.hidden = false;
    if (corte.aborted) { its.forEach(it => { it.cola = false; }); guardarEstado(); return ver(modo); }         // los vídeos siguen en la lista, para seguir luego o quitarlos
    if (e instanceof SinPermiso) return pedirPermiso(e.message);
    $("subirMal").hidden = false; $("subirMal").textContent = `Se ha parado: ${e.message}. Lo que ya subió no se pierde: pulsa «Seguir».`;
    $("nav").hidden = $("pie").hidden = false; $("crear").textContent = "Seguir"; seguir = solo; noSubir.textContent = "Volver a la lista";
  } finally { document.removeEventListener("visibilitychange", alVolver); cerrojo?.release?.().catch(() => {}); }
}
// ---------- Cola: lo que se mandó subir sin conexión ----------
let atendiendo = false;
const enCola = () => [...porModo.uno, ...porModo.bulk].filter(it => it.cola);
/** Sube la cola, de uno en uno. Solo con la app a la vista y sin interrumpir a quien está escribiendo. */
async function atenderCola(forzar) {
  const libre = () => !subiendo && !publicando && navigator.onLine && document.visibilityState === "visible" && enCola().length && (forzar || (!$("v1").hidden && !document.activeElement?.matches("input,textarea,select") && !document.querySelector("dialog[open]")));
  if (atendiendo || !libre()) return;
  atendiendo = true;
  try {
    await restaurado; if (!contesto) await preguntar();
    if (!contesto || !token || !libre()) return;
    for (let it; navigator.onLine && (it = enCola()[0]);) {
      const m = porModo.uno.includes(it) ? "uno" : "bulk"; ver(m); await crear(it);
      if (porModo[m].includes(it)) break;          // falta algo, se canceló o falló: sigue guardado
    }
  } finally { atendiendo = false; }
}
setInterval(atenderCola, 15000);
const duracion = c => new Promise(ok => { const v = el("video", {preload:"metadata", muted:true, src:c.url}), fin = x => { clearTimeout(t); v.src = ""; ok(x); }, t = setTimeout(() => fin(0), 8000); v.onloadedmetadata = () => fin(isFinite(v.duration) ? v.duration : 0); v.onerror = () => fin(0); });
async function lanzar(sha, viaje) {
  const marca = `<!-- lote-json:${sha} -->`;
  for (let i = 0; i < 5; i++) {
    const [rel, tags] = await Promise.all([gh("/releases?per_page=100"), gh("/git/matching-refs/tags/lote-")]);
    if (rel.some(r => (r.body || "").includes(marca))) return;          // ya se creó y solo se perdió la respuesta
    const nums = [...rel.map(r => r.tag_name), ...tags.map(t => t.ref.split("/").pop())].map(t => Number((/^lote-(\d+)$/.exec(t) || [])[1] || 0));
    const N = Math.max(0, ...nums) + 1;
    try { await gh("/releases", {cuerpo:JSON.stringify({tag_name:"lote-" + N, target_commitish:"lote", name:"Lote " + N, body:marca + "\n\n" + viaje}), intentos:1}); return; }
    catch (e) { if (e.status && e.status !== 422) throw e; await espera(3000); }
  }
  throw Error("GitHub no ha creado el lote");
}
$("crear").onclick = () => { if (!subiendo) crear(seguir); };
for (const ev of ["input", "change"]) $("lista").addEventListener(ev, () => { $("falta").hidden = true; });

// ---------- Historial ----------
const REDES = {youtube:"YouTube", tiktok:"TikTok", instagram:"Instagram"};
const ELEGIR = {"":[], t:["youtube", "tiktok", "instagram"], y:["youtube"], k:["tiktok"], i:["instagram"]};
const fecha = s => new Date(s).toLocaleString("es", {day:"numeric", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit"});
const comentario = (body, k) => { const m = new RegExp(`<!-- ${k}:(\\{.*?\\}) -->`).exec(body); try { return m ? JSON.parse(m[1]) : null; } catch { return null; } };
const https = u => typeof u === "string" && u.startsWith("https://");
let reloj, publicando = false, firma = {}; const avisoLote = {};
// Vídeos por cada 24 horas. YouTube no publica su límite: 9 es lo que aceptó este canal el 23-12-2026. Instagram documenta 50; TikTok no da cifra.
const LIMITE = {youtube:9, instagram:50}, DIA = 24 * 3600000;
let limiteYT = 0, salidas = {youtube:[], instagram:[]};   // último rechazo de YouTube por límite, y horas de lo publicado desde aquí
/** Avisos si publicar «mas» = {youtube: n, instagram: n} no cabe en el límite. */
function avisosLimite(mas) {
  const out = [];
  if (mas.youtube && Date.now() - limiteYT < DIA) out.push(`YouTube rechazó un vídeo por el límite diario el ${fecha(limiteYT)}. Es probable que hoy tampoco acepte más. Mejor espera a mañana.`);
  else for (const k of Object.keys(LIMITE)) {
    const libres = Math.max(0, LIMITE[k] - salidas[k].length), n = mas[k] || 0;
    if (n > libres) out.push(`${REDES[k]} admite ${k === "youtube" ? "unos " : ""}${LIMITE[k]} vídeos al día y ya van ${salidas[k].length}. ${libres ? `De estos ${n}, seguramente solo entren ${libres}.` : "Seguramente no acepte más"
      + (salidas[k].length ? ` hasta el ${fecha(salidas[k][0] + DIA)}.` : ".")}`);
  }
  return out;
}
const cuantosPorRed = xs => xs.reduce((o, [redes, n]) => { redes.forEach(k => { o[k] = (o[k] || 0) + n; }); return o; }, {});
function leerResultado(body) {
  const t = body.split("## Resultado")[1]; if (t == null) return null;
  const out = [];
  for (const l of t.split("\n")) {
    let m;
    if ((m = /^- ✅ \*\*(.*)\*\*: `(.+)\.mp4` \((\d+) s\)/.exec(l))) out.push({titulo:m[1], nombre:m[2], seg:m[3], num:(/^LISTO-(.+?)-/.exec(m[2]) || [])[1], avisos:[]});
    else if ((m = /^- ❌ (?:\*\*(.*)\*\* \(fila \d+\): )?(.*)/.exec(l))) out.push({titulo:m[1] || "El lote", error:m[2], avisos:[]});
    else if ((m = /^\s+- Ojo: (.*)/.exec(l)) && out.length) out[out.length - 1].avisos.push(m[1]);
  }
  return out;
}
// ---------- Qué se está publicando ahora ----------
// La verdad está en GitHub (las ejecuciones en marcha y el registro de cada lote), no en esta pestaña: así todas dicen lo mismo.
const FLUJO = "/actions/workflows/publicar-lote.yml", fresco = u => u + (u.includes("?") ? "&" : "?") + "_=" + Date.now();      // GitHub deja guardar las respuestas 60 s
let curso = new Map(), corridas = [], losLotes = []; const canalPub = window.BroadcastChannel ? new BroadcastChannel("publicaciones") : null;
/** Lo pedido hace un momento, que GitHub aún no enseña en su lista. Lo ven las demás pestañas de este navegador. */
const pedidos = () => { try { return (JSON.parse(leer("lotes_pedidos")) || []).filter(x => Date.now() - x.t < 120000); } catch { return []; } };
const ponerPedidos = l => guardar("lotes_pedidos", l.length ? JSON.stringify(l) : null);
const esMio = (c, p) => c.titulo === p.titulo || !c.titulo.includes("|");      // sin nuestro nombre no se distingue: vale la primera nueva
async function leerCurso() {
  const runs = (await gh(fresco(FLUJO + "/runs?event=workflow_dispatch&per_page=30"))).workflow_runs;
  corridas = runs.map(u => ({run:u, titulo:u.display_title || "", activa:u.status !== "completed", marcha:u.status === "in_progress", desde:Date.parse(u.run_started_at || u.created_at) || 0}));
  for (const p of pedidos()) if (!corridas.some(c => c.run?.id > p.antes && esMio(c, p))) corridas.unshift({titulo:p.titulo, activa:true, marcha:false, desde:p.t});
  curso = new Map();
  for (const c of corridas.filter(x => x.activa)) {
    const m = /^([^|]+)\|([^|]*)\|([^|]*)\|publicar$/.exec(c.titulo); if (!m) continue;
    const nums = /^tod/i.test(m[2]) ? ["*"] : m[2].split(/[\s,;]+/).filter(Boolean);
    for (const n of nums) for (const k of m[3].split(",").filter(Boolean)) { const l = `${m[1]}|${n}|${k}`; if (!curso.get(l)?.marcha) curso.set(l, c); }
  }
  const n = new Set([...curso.keys()].map(k => k.replace(/\|[^|]*$/, ""))).size; $("verEstado").textContent = n ? `Estado (${n})` : "Estado";
  return corridas;
}
const ESTADOS = {publicado:"publicado", confirmando:"enviado, la red lo está procesando", publicando:"publicando ahora", turno:"esperando su turno", cola:"en cola", dup:"no se repite: es un vídeo que ya publicaste", duda:"sin confirmar", fallo:"no salió"};
const OCUPADO = ["publicando", "turno", "cola"];
/** Estado de un vídeo en una red. Es la única función que lo decide, para todas las pestañas. */
function estadoRed(tag, num, k, p) {
  if (p?.ok) return p.url || p.confirmado || k === "youtube" ? "publicado" : "confirmando";
  const c = curso.get(`${tag}|${num}|${k}`) || curso.get(`${tag}|*|${k}`);
  if (c) return !c.marcha ? "cola" : p?.enviando && Date.parse(p.cuando) >= c.desde ? "publicando" : "turno";
  return !p ? "" : p.dup ? "dup" : p.duda ? "duda" : "fallo";
}
const estadosDe = (r, v, pub) => Object.fromEntries(Object.keys(REDES).map(k => [k, estadoRed(r.tag_name, v.num, k, pub?.[`${v.nombre}:${k}`])]));
const lineaOcupado = (e, k) => el("p", {className:"arch", style:"white-space:normal;color:var(--sol);font-weight:700", textContent:`${REDES[k]}: ${ESTADOS[e]}`});
const cadaCuanto = () => corridas.some(c => c.activa) ? 10000 : 60000;

/** El motivo de un fallo, en palabras normales. */
function motivo(p, red) {
  const e = String(p.error || ""), cuando = Date.now() - (Date.parse(p.cuando) || 0) < DIA ? "Prueba mañana." : "Ya ha pasado un día: puedes probar otra vez.";
  if (p.duda) return `La conexión con ${red} se cortó y no se sabe si salió. Al pulsar, primero se comprueba y solo se publica si no está.`;
  if (!e) return "No quedó apuntado el motivo.";
  if (/^sin intentar/i.test(e)) return "No se llegó a intentar, porque falló otra red.";
  if (/uploadLimitExceeded|exceeded the number of videos/i.test(e)) return "Tu canal llegó al máximo de vídeos que YouTube deja subir en un día. " + cuando;
  if (/quotaExceeded|quota/i.test(e)) return "YouTube no aceptó más pedidos ese día. " + cuando;
  if (/invalid_grant|expired or revoked|YOUTUBE_TOKEN/i.test(e)) return "El permiso de YouTube ha caducado o falta. Hay que renovarlo antes de repetir.";
  if (/error 401|ZERNIO_API_KEY/i.test(e)) return "La clave de Zernio, que publica en TikTok e Instagram, no vale. Hay que renovarla antes de repetir.";
  if (/too large/i.test(e)) return `El archivo pesaba más de lo que admite ${red}. Pulsa «Repetir»: ahora se comprime solo.`;
  if (/ninguna cuenta conectada/i.test(e)) return `No hay ninguna cuenta de ${red} conectada en Zernio.`;
  return e.slice(0, 220);
}
/** Lo que se eligió al crear el lote, por número de vídeo. Vacío si el lote vino de un Excel. */
const datosLote = {};
async function leerDatos(body) {
  const sha = (/<!-- lote-json:([0-9a-f]{40}) -->/.exec(body) || [])[1]; if (!sha) return {};
  if (!datosLote[sha]) try { datosLote[sha] = Object.fromEntries(JSON.parse(await (await gh("/git/blobs/" + sha, {tipo:"blob", intentos:2})).text()).videos.map((v, i) => [String(v.id || i + 1), v])); }
    catch (e) { if (e instanceof SinPermiso) throw e; return {}; }
  return datosLote[sha];
}
/** Editor de un vídeo ya montado. Los cambios se guardan en este navegador hasta publicar. */
function tagsHecho(v, r, d) {
  const k = `${r.tag_name}:${v.num}`, todos = () => { try { return JSON.parse(leer("lotes_tags")) || {}; } catch { return {}; } };
  const elegidas = d && typeof d.hashtags === "string" ? d.hashtags.split(" ").filter(Boolean) : null, previo = todos()[k];
  let listo = false;
  const cambios = {mas:[...(previo?.mas || elegidas || [])], menos:[...(previo?.menos || [])]};
  const b = bloqueTags(cambios, () => { if (listo) guardar("lotes_tags", JSON.stringify(Object.fromEntries([...Object.entries(todos()).filter(([x]) => x !== k), [k, cambios]].slice(-200)))); });
  const p = {titulo:v.titulo, detalle:d?.detalle || "", idioma:d?.idioma || $("idioma").value};
  if (elegidas && !previo) cambios.menos.push(...Hashtags.sugerir(p).puestos.filter(t => !elegidas.includes(t)));      // lo que quitó al crearlo sigue quitado
  b.poner(p); listo = true;
  return b;
}
/** Acelerar o cortar un vídeo ya montado, solo con lo que tiene sentido para lo que dura. El original no se toca. */
function duracionHecho(v, r) {
  const seg = Number(v.seg), s = el("select", {id:`dur-${r.tag_name}-${v.num}`}), t = x => x > 60 ? `${Math.floor(x / 60)} min${x % 60 ? ` ${x % 60} s` : ""}` : x + " s", menos = [90, 60, 30, 15].filter(x => x < seg - 1);
  const rapido = [...new Set([...menos, Math.ceil(seg / 2)])].filter(x => x >= 5 && x < seg - 1 && seg / x <= 2).sort((a, b) => b - a);
  opciones(s, [["", `Entero, ${t(seg)}`], ...rapido.map(x => ["acelerar " + x, `Acelerar a ${t(x)} (${(seg / x).toFixed(1).replace(".", ",")}×)`]), ...menos.map(x => ["cortar " + x, `Cortar en ${t(x)}`])]);
  return s;
}
function vistaPrevia(v, previas, est) {
  const pv = el("div", {className:"pv"}), sha = previas?.[v.nombre + ".mp4"];
  if (sha) { const b = el("button", {type:"button", textContent:"Ver " + v.titulo}); pv.append(b);
    b.onclick = async () => { b.disabled = true; try { const u = URL.createObjectURL(new Blob([await gh("/git/blobs/" + sha, {tipo:"blob"})], {type:"video/mp4"}));
      const x = el("video", {src:u, controls:true, playsInline:true, loop:true}); pv.replaceChildren(x); x.play().catch(() => {}); } catch (e) { b.disabled = false; est.textContent = e.message; } }; }
  return pv;
}
// ---------- Guardar o compartir un vídeo sin publicarlo ----------
// Los archivos de un release no se pueden leer desde una página, así que el montaje deja también el vídeo en piezas (lote_github.py, «completos»).
const DESCARGA = "/actions/workflows/preparar-descarga.yml/dispatches", bajando = new Map(); let bajado = null;      // bajado: solo el último, que pesan
async function traerHD(v, r, decir) {
  const nombre = v.nombre + ".mp4"; let pedido = 0;
  for (;;) {
    const c = comentario((await gh(fresco("/releases/" + r.id))).body || "", "completos")?.[nombre];
    if (c) try {
      const trozos = [];
      for (const [i, sha] of c.partes.entries()) { decir(`Descargando: ${Math.round(100 * i / c.partes.length)} %`); trozos.push(await gh("/git/blobs/" + sha, {tipo:"blob"})); }
      const b = new Blob(trozos, {type:"video/mp4"}); if (b.size !== c.bytes) throw Error("El vídeo no llegó completo. Vuelve a intentarlo");
      return new File([b], nombre.replace(/^LISTO-\d+-/, ""), {type:"video/mp4"});
    } catch (e) { if (e.status !== 404) throw e; }      // GitHub ya borró las piezas: se piden otra vez
    if (!pedido) { pedido = Date.now(); await gh(DESCARGA, {intentos:1, cuerpo:JSON.stringify({ref:"main", inputs:{lote:r.tag_name, nombre}})}); }
    if (Date.now() - pedido > 6 * 60000) throw Error("GitHub está tardando demasiado. Vuelve a intentarlo en un rato");
    decir("Preparando el vídeo. Suele tardar menos de un minuto…"); await espera(6000);
  }
}
function guardarMovil(v, r) {
  const llave = r.tag_name + ":" + v.nombre, caja = el("div", {style:"display:grid;gap:8px"}), dice = el("p", {className:"arch", role:"status", style:"white-space:normal", hidden:true});
  const decir = t => { dice.textContent = t; dice.hidden = !t; }, bt = (t, f, clase = "") => el("button", {type:"button", textContent:t, className:clase, style:clase ? "min-height:48px" : "min-height:48px;background:var(--hondo)", onclick:f});
  const empezar = bt("Guardar o compartir", () => {
    if (!bajando.has(llave)) { const t = {oyen:new Set()}; t.p = traerHD(v, r, x => t.oyen.forEach(f => f(x))).then(f => { bajado = {llave, f}; }).finally(() => bajando.delete(llave)); bajando.set(llave, t); }
    seguirla();
  });
  function seguirla() { const t = bajando.get(llave); t.oyen.add(decir); empezar.disabled = true; decir("Buscando el vídeo…");
    t.p.then(() => { if (bajado?.llave === llave) lista(bajado.f); }, e => { empezar.disabled = false; decir(e instanceof SinPermiso ? "Hace falta renovar el permiso de GitHub." : e.message + "."); }); }
  function lista(f) {
    const guardar_ = bt("Guardar en el móvil", () => { const u = URL.createObjectURL(f), a = el("a", {href:u, download:f.name}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); decir("Guardado en las descargas del móvil."); });
    const comparte = navigator.canShare?.({files:[f]}) ? [bt("Compartir", async () => { try { await navigator.share({files:[f]}); } catch (e) { if (e.name !== "AbortError") decir("El móvil no ha dejado compartirlo desde aquí. Guárdalo y compártelo desde la Galería."); } }, "sol")] : [];
    decir("Listo. No se publica en ninguna red."); caja.replaceChildren(...comparte, guardar_, dice);
  }
  caja.append(empezar, dice);
  if (bajado?.llave === llave) lista(bajado.f); else if (bajando.has(llave)) seguirla();
  return caja;
}
function videoHecho(v, r, previas, pub, elegidos, d) {
  const est = el("p", {className:"est"}), pv = vistaPrevia(v, previas, est), a = r.assets.find(x => x.name === v.nombre + ".mp4");
  const c = el("div", {className:"campos"}, el("b", {textContent:v.titulo}), el("p", {className:"arch", textContent:v.seg + " segundos"}));
  v.avisos.forEach(t => c.append(el("p", {className:"aviso", textContent:t})));
  if (a) c.append(guardarMovil(v, r));
  const salio = Object.keys(REDES).filter(k => pub?.[`${v.nombre}:${k}`]?.ok);
  const est3 = estadosDe(r, v, pub), libres = Object.keys(REDES).filter(k => ["", "fallo", "duda"].includes(est3[k]));
  const hash = tagsHecho(v, r, d), dur = duracionHecho(v, r), corto = () => dur.value;
  if (libres.length && dur.options.length > 1) c.append(el("label", {}, "Duración al publicar", dur));
  for (const k of Object.keys(REDES)) if (OCUPADO.includes(est3[k])) c.append(lineaOcupado(est3[k], k)); else if (est3[k] === "dup") c.append(el("p", {className:"arch", style:"white-space:normal", textContent:`${REDES[k]}: ${ESTADOS.dup}`}));
  for (const k of salio) { const p = pub[`${v.nombre}:${k}`], t = `${REDES[k]}, ${p.publico ? "público" : "solo tú"}${p.cuando ? ", " + fecha(p.cuando) : ""}`;
    c.append(el("p", {className:"arch", style:"white-space:normal"}, est3[k] === "confirmando" ? "Enviado, falta que lo confirme " : "Publicado en ", https(p.url) ? el("a", {href:p.url, textContent:t, target:"_blank", rel:"noopener"}) : t)); }
  for (const k of Object.keys(REDES)) {
    const p = pub?.[`${v.nombre}:${k}`]; if (!p || !["fallo", "duda"].includes(est3[k])) continue;
    const b = el("button", {type:"button", textContent:p.duda ? `Comprobar y publicar en ${REDES[k]}` : `Repetir en ${REDES[k]}`, style:"min-height:44px;background:var(--hondo);width:100%;margin-top:8px"});
    b.onclick = () => confirmar(r, new Map([[v.num, {titulo:v.titulo, tags:hash.valor, corto, redes:[k], vis:k === "instagram" || (p.publico ?? (!salio.length || salio.some(x => pub[`${v.nombre}:${x}`].publico))) ? "publico" : "privado"}]]), b, est);
    c.append(el("div", {className:"malo"}, el("b", {textContent:(p.duda ? "Sin confirmar en " : "No salió en ") + REDES[k]}), p.cuando ? ", " + fecha(p.cuando) : "", el("br"), motivo(p, REDES[k]), b));
  }
  if (libres.length) {
    const red = el("select", {id:`red-${r.tag_name}-${v.num}`}), quien = el("select", {id:`quien-${r.tag_name}-${v.num}`}), lq = el("label", {hidden:true}, "Quién lo ve", quien), ig = el("p", {className:"arch", hidden:true, style:"white-space:normal"});
    opciones(red, [["", "No publicar"], ...(libres.length < 3 ? [] : [["t", "Las tres redes"]]), ...[["y", "youtube"], ["k", "tiktok"], ["i", "instagram"]].filter(([, k]) => libres.includes(k)).map(([x, k]) => [x, "Solo " + REDES[k]])]);
    opciones(quien, [["publico", "Todo el mundo"], ["privado", "Solo yo"]]);
    red.onchange = quien.onchange = () => {
      const solo = red.value === "i", vis = solo ? "publico" : quien.value; lq.hidden = !red.value || solo;
      ig.hidden = !(solo || (red.value === "t" && vis === "privado")); ig.textContent = solo ? "En Instagram lo verá todo el mundo." : "Instagram no tiene modo privado: ahí no saldrá.";
      const redes = ELEGIR[red.value].filter(k => k !== "instagram" || vis === "publico");
      redes.length ? elegidos.set(v.num, {titulo:v.titulo, tags:hash.valor, corto, redes, vis}) : elegidos.delete(v.num); elegidos.avisar();
    };
    c.append(el("label", {}, salio.length ? "Publicar también en" : "Publicar en", red), lq, ig, hash.caja);
  }
  c.append(est);
  return el("div", {className:"fila"}, pv, c);
}
async function pintarLote(r, caja) {
  const body = r.body || "", res = leerResultado(body), pub = comentario(body, "publicado"), previas = comentario(body, "previas");
  let estado = "", activo = false;
  if (!res) {
    const run = (await gh(`/actions/runs?event=release&branch=${encodeURIComponent(r.tag_name)}&per_page=1`)).workflow_runs[0];
    activo = !run || run.status !== "completed"; const viejo = Date.now() - new Date(r.published_at) > 20 * 60000;
    if (!run && viejo) activo = false;
    estado = run ? (activo ? "Montándose. Suele tardar entre 5 y 20 minutos, y puedes cerrar la página." : "El montaje se ha parado antes de acabar.") : activo ? "En cola para montarse." : "El montaje no ha arrancado.";
    if (!activo && run) estado = [estado + " ", el("a", {href:run.html_url, textContent:"Ver qué ha pasado", target:"_blank", rel:"noopener"})];
  }
  const f = JSON.stringify([body.replace(/<!-- completos:.*? -->/, ""), estado && String(estado), r.assets.length, [...curso].filter(([k]) => k.startsWith(r.tag_name + "|")).map(([k, c]) => [k, c.marcha])]);
  if (firma[r.id] === f) return activo; firma[r.id] = f;             // sin cambios: no tocar lo que se está eligiendo
  const datos = res ? await leerDatos(body) : {};
  const ok = (res || []).filter(x => !x.error), mal = (res || []).filter(x => x.error);
  const elegidos = new Map(), lim = el("div", {style:"margin-top:14px"}), boton = el("button", {type:"button", className:"sol", hidden:true, style:"width:100%;margin-top:14px"}), est = el("p", {className:"est", id:"est-" + r.tag_name}, avisoLote[r.id] || ""); est.setAttribute("aria-live", "polite");
  elegidos.avisar = () => { boton.hidden = !elegidos.size; boton.textContent = elegidos.size === 1 ? "Publicar 1 vídeo" : `Publicar ${elegidos.size} vídeos`;
    lim.replaceChildren(...avisosLimite(cuantosPorRed([...elegidos.values()].map(x => [x.redes, 1]))).map(t => el("p", {className:"malo", textContent:t}))); };
  boton.onclick = () => confirmar(r, elegidos, boton, est);
  const publicados = ok.filter(v => Object.keys(REDES).some(k => pub?.[`${v.nombre}:${k}`]?.ok)).length;
  const fallidos = ok.filter(v => Object.keys(REDES).some(k => pub?.[`${v.nombre}:${k}`]?.ok === false)).length;
  const viaje = body.replace(/<!--[\s\S]*?-->/g, "").split("## Resultado")[0].trim().split("\n")[0].slice(0, 60);
  caja.replaceChildren(el("h3", {textContent:r.name || r.tag_name}),
    el("p", {}, [viaje, fecha(r.published_at), ok.length && (ok.length === 1 ? "1 vídeo" : ok.length + " vídeos"), ok.length && (publicados ? `${publicados} en redes` : "sin publicar"), fallidos && (fallidos === 1 ? "1 con error" : fallidos + " con error")].filter(Boolean).join(", ")),
    ...(estado ? [el("p", {}, ...[estado].flat())] : []),
    ...mal.map(x => el("p", {className:"malo"}, `${x.titulo}: ${x.error}`)),
    ...(ok.length ? [el("details", {open:caja.dataset.abierto === "1", ontoggle(){ caja.dataset.abierto = this.open ? "1" : ""; }}, el("summary", {textContent:"Ver y publicar los vídeos"}), el("div", {className:"vids"}, ...ok.map(v => videoHecho(v, r, previas, pub, elegidos, datos[v.num]))), lim, boton, est)] : []));
  return activo;
}
/** Todos los lotes, del más nuevo al más viejo, y lo que ya salió en 24 horas. */
async function leerLotes() {
  const [rels] = await Promise.all([gh(fresco("/releases?per_page=100")), leerCurso()]);
  const rel = losLotes = rels.filter(r => /^lote-\d+$/.test(r.tag_name) && !r.draft).sort((a, b) => b.tag_name.slice(5) - a.tag_name.slice(5));
  limiteYT = Math.max(0, ...rel.flatMap(r => Object.values(comentario(r.body || "", "publicado") || {})).filter(p => !p.ok && /uploadLimitExceeded/i.test(p.error || "")).map(p => Date.parse(p.cuando) || 0));
  for (const k of Object.keys(LIMITE)) salidas[k] = rel.flatMap(r => Object.entries(comentario(r.body || "", "publicado") || {})).filter(([c, p]) => p.ok && c.endsWith(":" + k)).map(([, p]) => Date.parse(p.cuando) || 0).filter(t => Date.now() - t < DIA).sort((a, b) => a - b);
  $("verPend").textContent = "Por publicar"; const n = sacarPendientes(rel).filter(x => !quitados().has(x.id)).length; if (n) $("verPend").textContent += ` (${n})`;
  return rel;
}
const textoLimites = () => `En las últimas 24 horas: ${salidas.youtube.length} de unos ${LIMITE.youtube} vídeos en YouTube` + (Date.now() - limiteYT < DIA ? " (ya rechazó uno por el límite)" : "") + ` y ${salidas.instagram.length} de ${LIMITE.instagram} en Instagram.`;

// ---------- Por publicar: lo que falló y lo que está montado y nunca se envió, de todos los lotes ----------
const marcados = new Map();                  // id del vídeo -> Set de redes elegidas
let firmaPend = "", verQuitados = false;
const quitados = () => { try { return new Set(JSON.parse(leer("lotes_quitados")) || []); } catch { return new Set(); } };
/** No tiene sentido repetirlo sin hacer algo antes: caducó un permiso, falta una cuenta o quizá ya salió. */
const pideArreglo = p => !!p && (p.duda || /invalid_grant|expired or revoked|YOUTUBE_TOKEN|error 401|ZERNIO_API_KEY|ninguna cuenta conectada/i.test(p.error || ""));
function sacarPendientes(rel) {
  const out = [];
  for (const r of rel) {
    const body = r.body || "", pub = comentario(body, "publicado") || {}, previas = comentario(body, "previas");
    for (const v of (leerResultado(body) || []).filter(x => !x.error)) {
      if (!r.assets.some(a => a.name === v.nombre + ".mp4")) continue;
      const p = Object.fromEntries(Object.keys(REDES).map(k => [k, pub[`${v.nombre}:${k}`]])), e = estadosDe(r, v, pub), malas = Object.keys(REDES).filter(k => ["fallo", "duda"].includes(e[k]));
      const nunca = Object.values(e).every(x => !x);
      if (malas.length || nunca) out.push({id:r.tag_name + ":" + v.nombre, r, v, p, previas, nunca, redes:nunca ? Object.keys(REDES) : malas, salio:Object.keys(REDES).filter(k => p[k]?.ok)});
    }
  }
  return out.sort((a, b) => a.nunca - b.nunca);
}
/** Cuántos vídeos acepta hoy cada red, según lo que ya salió. */
const libresHoy = () => ({youtube:Date.now() - limiteYT < DIA ? 0 : Math.max(0, LIMITE.youtube - salidas.youtube.length), instagram:Math.max(0, LIMITE.instagram - salidas.instagram.length), tiktok:Infinity});
function filaPendiente(x, d, avisar) {
  const {r, v, p} = x, est = el("p", {className:"est"}), hash = tagsHecho(v, r, d), dur = duracionHecho(v, r), quien = el("select", {id:`pquien-${r.tag_name}-${v.num}`});
  opciones(quien, [["publico", "Todo el mundo"], ["privado", "Solo yo"]]);
  if (x.redes.some(k => p[k]?.publico === false)) quien.value = "privado";       // lo eligió así a mano
  const mias = () => marcados.get(x.id) || new Set(), botones = {};
  const pintar = () => { const privado = quien.value === "privado"; for (const k of x.redes) { const no = k === "instagram" && privado; if (no) mias().delete(k); botones[k].disabled = no; botones[k].setAttribute("aria-pressed", mias().has(k)); } avisar(); };
  for (const k of x.redes) botones[k] = el("button", {type:"button", textContent:REDES[k], onclick:() => { const s = mias(); s.has(k) ? s.delete(k) : s.add(k); marcados.set(x.id, s); pintar(); }});
  quien.onchange = pintar;
  const fuera = quitados().has(x.id), quitar = el("button", {type:"button", textContent:fuera ? "Volver a poner" : "Quitar de la lista", style:"background:none;text-decoration:underline;font-weight:600;padding:6px 0", onclick:() => {
    const q = quitados(); fuera ? q.delete(x.id) : q.add(x.id); guardar("lotes_quitados", JSON.stringify([...q].slice(-500))); marcados.delete(x.id); firmaPend = ""; porPublicar(); }});
  const c = el("div", {className:"campos"}, el("b", {textContent:v.titulo}), el("p", {className:"arch", style:"white-space:normal", textContent:`${v.seg} segundos, ${(r.name || r.tag_name)}, ${fecha(r.published_at)}`}),
    ...(x.salio.length ? [el("p", {className:"arch", style:"white-space:normal", textContent:"Ya está en " + x.salio.map(k => REDES[k]).join(" y ")})] : []),
    ...x.redes.filter(k => p[k]).map(k => el("p", {className:"malo"}, el("b", {textContent:REDES[k] + ": "}), motivo(p[k], REDES[k]))),
    el("div", {className:"redes", role:"group", ariaLabel:"Publicar en"}, ...x.redes.map(k => botones[k])), guardarMovil(v, r),
    el("details", {}, el("summary", {textContent:"Quién lo ve y duración"}), el("label", {}, "Quién lo ve", quien), ...(dur.options.length > 1 ? [el("label", {}, "Duración al publicar", dur)] : [])), hash.caja, quitar, est);
  Object.assign(x, {pintar, elegido:() => ({r, num:v.num, titulo:v.titulo, tags:hash.valor, corto:() => dur.value, redes:x.redes.filter(k => mias().has(k)), vis:quien.value})});
  pintar();
  return el("div", {className:"fila"}, vistaPrevia(v, x.previas, est), c);
}
async function porPublicar() {
  clearTimeout(reloj); if ($("v5").hidden) return;
  try {
    if (!$("pend").children.length) $("pendInfo").textContent = "Buscando vídeos por publicar…";
    const todos = sacarPendientes(await leerLotes()), q = quitados(), lista = todos.filter(x => verQuitados === q.has(x.id));
    const nq = todos.filter(x => q.has(x.id)).length; $("pendQuitados").hidden = !nq && !verQuitados; $("pendQuitados").textContent = verQuitados ? "Volver a la lista" : `Ver los quitados (${nq})`;
    const f = JSON.stringify([verQuitados, lista.map(x => [x.id, x.p, x.redes, x.previas?.[x.v.nombre + ".mp4"]]), salidas, limiteYT, !!curso.size]);
    if (f !== firmaPend) {
      for (const id of marcados.keys()) { const x = lista.find(y => y.id === id); if (!x) marcados.delete(id); else for (const k of marcados.get(id)) if (!x.redes.includes(k)) marcados.get(id).delete(k); }
      const datos = new Map(); for (const x of lista) if (!datos.has(x.r)) datos.set(x.r, await leerDatos(x.r.body || ""));
      firmaPend = f;
      let listos = false;
      const elegidos = () => lista.map(x => [x.id, x.elegido()]).filter(([, e]) => e.redes.length);
      const avisar = () => { if (!listos) return; const e = elegidos(); $("pendPub").hidden = !e.length; $("pendPub").textContent = e.length === 1 ? "Publicar 1 vídeo" : `Publicar ${e.length} vídeos`;
        $("pendLim").replaceChildren(...avisosLimite(cuantosPorRed(e.map(([, y]) => [y.redes, 1]))).map(t => el("p", {className:"malo", textContent:t}))); };
      const grupo = (t, l) => l.length ? [el("h2", {textContent:`${t} (${l.length})`}), el("div", {className:"vids"}, ...l.map(x => filaPendiente(x, datos.get(x.r)[x.v.num], avisar)))] : [];
      $("pend").replaceChildren(...grupo("No salieron", lista.filter(x => !x.nunca)), ...grupo("Montados y sin publicar", lista.filter(x => x.nunca)));
      listos = true; avisar();
      $("pendInfo").textContent = (lista.length ? textoLimites() : verQuitados ? "No has quitado ninguno." : "No queda nada por publicar.") + (curso.size ? " Lo que se está publicando ahora está en «Estado»." : "");
      const llenar = () => { const libre = libresHoy(); marcados.clear();
        for (const x of lista) { const s = new Set(), priv = x.elegido().vis === "privado"; for (const k of x.redes) if (!pideArreglo(x.p[k]) && !(priv && k === "instagram") && libre[k] > 0) { s.add(k); libre[k]--; } if (s.size) marcados.set(x.id, s); }
        lista.forEach(x => x.pintar()); if (!marcados.size) $("pendEst").textContent = "Ahora mismo no cabe ninguno. Prueba más tarde."; else $("pendEst").textContent = ""; };
      $("pendCaben").hidden = !lista.length || verQuitados; $("pendCaben").textContent = "Marcar los que caben hoy"; $("pendCaben").onclick = llenar;
      $("pendPub").onclick = () => confirmar(null, new Map(elegidos()), $("pendPub"), $("pendEst"));
    }
  } catch (e) { if (e instanceof SinPermiso) return pedirPermiso(e.message); $("pendInfo").textContent = e.message; }
  clearTimeout(reloj); reloj = setTimeout(porPublicar, cadaCuanto());
}
$("pendQuitados").onclick = () => { verQuitados = !verQuitados; firmaPend = ""; porPublicar(); };
const refrescar = () => !$("v7").hidden ? verEstados() : $("v5").hidden ? historial() : porPublicar();

async function historial() {
  clearTimeout(reloj); if ($("v3").hidden) return;
  let activo = false;
  try {
    if (!$("hist").children.length) $("histInfo").textContent = "Buscando tus lotes…";
    const rel = await leerLotes();
    $("histInfo").textContent = rel.length ? textoLimites() : "Aún no hay ningún lote.";
    for (const [i, r] of rel.entries()) {
      let c = document.getElementById("h-" + r.tag_name);
      if (!c) { c = el("article", {id:"h-" + r.tag_name, className:"lote"}); c.dataset.abierto = i ? "" : "1"; $("hist").insertBefore(c, $("hist").children[i] || null); }
      activo = await pintarLote(r, c) || activo;
    }
  } catch (e) { if (e instanceof SinPermiso) return pedirPermiso(e.message); $("histInfo").textContent = e.message; }
  clearTimeout(reloj); reloj = setTimeout(historial, Math.min(activo ? 20000 : 60000, cadaCuanto()));
}

// ---------- Publicar: siempre con confirmación, y una tanda detrás de otra ----------
/** Otro vídeo con el mismo título que ya salió en esa red. */
function yaSalio(titulo, red, tag, num) {
  const igual = plano(titulo);
  for (const r of losLotes) { const pub = comentario(r.body || "", "publicado"); if (!pub) continue;
    for (const v of leerResultado(r.body) || []) { const p = !v.error && pub[`${v.nombre}:${red}`]; if (p?.ok && plano(v.titulo) === igual && !(r.tag_name === tag && v.num === String(num))) return p; } }
  return null;
}
function confirmar(r, elegidos, boton, est) {
  const tandas = new Map();
  for (const [llave, x] of elegidos) { const num = x.num ?? llave, lote = x.r || r, k = lote.tag_name + "|" + x.redes.join() + "|" + x.vis; if (!tandas.has(k)) tandas.set(k, {...x, r:lote, nums:[], titulos:[], hashtags:{}, ajustes:{}}); const t = tandas.get(k), h = x.tags(), a = x.corto(); if (a) t.ajustes[num] = a; t.nums.push(num); t.titulos.push(`${x.titulo} (${a ? a + " s, " : ""}${h.join(" ") || "sin hashtags"})`); t.hashtags[num] = h; }
  $("dlgTxt").replaceChildren(...[...tandas.values()].map(t => el("p", {}, el("b", {textContent:t.redes.map(k => REDES[k]).join(", ")}), ` (${t.vis === "publico" ? "todo el mundo" : "solo tú"}): ${t.titulos.join(", ")}`)));
  $("dlgTxt").append(...avisosLimite(cuantosPorRed([...tandas.values()].map(t => [t.redes, t.nums.length]))).map(t => el("p", {className:"malo", textContent:t})));
  const iguales = []; for (const [llave, x] of elegidos) for (const k of x.redes) { const y = yaSalio(x.titulo, k, (x.r || r).tag_name, x.num ?? llave); if (y) iguales.push(`${x.titulo}: ya hay un vídeo con este título en ${REDES[k]} (${fecha(y.cuando)}). Comprueba que no sea el mismo.`); }
  $("dlgTxt").append(...iguales.slice(0, 6).map(t => el("p", {className:"malo", textContent:t})));
  $("dlgSi").onclick = () => { $("dlg").close(); publicar(r, [...tandas.values()], boton, est); };
  $("dlg").showModal();
}
$("dlgNo").onclick = () => $("dlg").close();
/** Lo que de verdad falta de una tanda, mirando el estado de ahora mismo: quita lo que ya salió o se está publicando. */
function loQueFalta(t) {
  const r = losLotes.find(x => x.tag_name === t.r.tag_name), pub = comentario(r?.body || "", "publicado"), vs = leerResultado(r?.body || "") || [];
  return t.nums.filter(n => { const v = vs.find(x => x.num === String(n)); if (!v) return true; const e = estadosDe(r, v, pub); return t.redes.some(k => ["", "fallo", "duda"].includes(e[k])); });
}
async function publicar(r, tandas, boton, est) {
  if (publicando) { est.textContent = "Espera a que termine la publicación anterior."; return; }
  publicando = true; boton.disabled = true;
  const decir = t => { est.textContent = t; if (r) { avisoLote[r.id] = t; const e = $("est-" + r.tag_name); if (e) e.textContent = t; } };
  const enFila = f => navigator.locks ? navigator.locks.request("publicar-lote", f) : f();      // dos pestañas no pueden mirar y pedir a la vez
  let mal = null, hechos = 0;
  try {
    for (const [i, t] of tandas.entries()) {
      const cual = tandas.length > 1 ? ` (${i + 1} de ${tandas.length}). No cierres la página` : "";
      let pedido;
      for (const tope = Date.now() + 3 * 3600000;;) {
        decir("Comprobando qué falta" + cual + "…");
        pedido = await enFila(async () => {
          await leerLotes();
          if (corridas.some(c => c.activa)) return "esperar";                                  // GitHub solo guarda una en espera: la tercera se perdería
          const nums = loQueFalta(t); if (!nums.length) return null;
          const de = o => Object.fromEntries(Object.entries(o).filter(([n]) => nums.includes(n))), modo = "publicar";
          const p = {antes:Math.max(0, ...corridas.map(c => c.run?.id || 0)), t:Date.now(), titulo:`${t.r.tag_name}|${nums.join(",")}|${Object.keys(REDES).map(k => t.redes.includes(k) ? k : "").join(",")}|${modo}`};
          ponerPedidos([...pedidos(), p]);
          try {
            await gh(FLUJO + "/dispatches", {intentos:1, cuerpo:JSON.stringify({ref:"main", inputs:{lote:t.r.tag_name, videos:nums.join(","), youtube:String(t.redes.includes("youtube")), tiktok:String(t.redes.includes("tiktok")), instagram:String(t.redes.includes("instagram")), visibilidad:t.vis, hashtags:JSON.stringify(de(t.hashtags)), ajustes:JSON.stringify(de(t.ajustes)), modo}})});
          } catch (e) { if (e.status || e instanceof SinPermiso) { ponerPedidos(pedidos().filter(x => x.t !== p.t)); throw e; } }      // sin respuesta: puede haber llegado, así que se busca
          return p;
        });
        if (pedido !== "esperar") break;
        if (Date.now() > tope) throw Error("Hay otra publicación que no termina. Prueba más tarde.");
        decir("Esperando a que acabe otra publicación" + cual + "…"); canalPub?.postMessage("cambio"); await espera(10000);
      }
      if (!pedido) continue;                                                                   // ya había salido todo, o lo publica otra pestaña
      hechos++; decir("Publicando" + cual + "…"); canalPub?.postMessage("cambio"); refrescar();
      let run;
      for (;;) {
        await espera(8000);
        try { run = (await leerCurso()).find(c => c.run?.id > pedido.antes && esMio(c, pedido))?.run || run; } catch (e) { if (e instanceof SinPermiso) throw e; continue; }
        if (run ? run.status === "completed" : Date.now() - pedido.t > 180000) break;
        if (Date.now() - pedido.t > 3 * 3600000) break;
      }
      if (!run) { mal = {texto:"GitHub no ha empezado la publicación. Mira «Estado» y vuelve a intentarlo."}; break; }
      if (run.conclusion !== "success") mal = run;
    }
  } catch (e) { if (e instanceof SinPermiso) { publicando = false; return pedirPermiso(e.message); } mal = {texto:e.message}; }
  publicando = false; boton.disabled = false; firmaPend = ""; canalPub?.postMessage("cambio");
  for (const t of tandas) delete firma[t.r.id];
  const fin = () => !mal ? [hechos ? "Publicado." : "No había nada que publicar: ya había salido o se está publicando. Míralo en «Estado»."] : [mal.texto || "Algo no se ha publicado. El motivo está en cada vídeo. ", ...(https(mal.html_url) ? [el("a", {href:mal.html_url, textContent:"Ver el informe completo", target:"_blank", rel:"noopener"})] : [])];
  if (r) avisoLote[r.id] = el("span", {}, ...fin());
  est.replaceChildren(...fin());
  return refrescar();
}

// ---------- Estado ----------
const comprobando = () => corridas.some(c => c.activa && /\|comprobar$/.test(c.titulo));
const sinConfirmar = () => losLotes.flatMap(r => { const pub = comentario(r.body || "", "publicado"); return !pub ? [] : (leerResultado(r.body) || []).filter(v => !v.error).flatMap(v => Object.entries(estadosDe(r, v, pub)).filter(([, e]) => ["duda", "confirmando"].includes(e)).map(([k]) => ({tag:r.tag_name, num:v.num, k}))); });
let avisoValidar = "", validando = false;
/** Mira en las redes cómo acabó lo que quedó sin confirmar. Nunca publica. */
async function validar() {
  if (validando) return; validando = true;
  const decir = t => { avisoValidar = t; return verEstados(); };
  try {
    let pedido, antes;
    await decir("Preparando la comprobación…");
    for (const tope = Date.now() + 3600000;;) {
      pedido = await (navigator.locks ? navigator.locks.request("publicar-lote", pedir) : pedir());
      if (pedido !== "esperar") break;
      if (Date.now() > tope) throw Error("Hay otra publicación que no termina. Prueba más tarde.");
      await decir("Esperando a que acabe la publicación en marcha…"); await espera(10000);
    }
    async function pedir() {
      await leerLotes(); if (corridas.some(c => c.activa)) return "esperar";
      antes = sinConfirmar(); if (!antes.length) return null;
      const lote = [...new Set(antes.map(x => x.tag))].join(","), p = {antes:Math.max(0, ...corridas.map(c => c.run?.id || 0)), t:Date.now(), titulo:`${lote}|todos|,,|comprobar`};
      ponerPedidos([...pedidos(), p]);
      try { await gh(FLUJO + "/dispatches", {intentos:1, cuerpo:JSON.stringify({ref:"main", inputs:{lote, videos:"todos", youtube:"false", tiktok:"false", instagram:"false", modo:"comprobar"}})}); }
      catch (e) { if (e.status || e instanceof SinPermiso) { ponerPedidos(pedidos().filter(x => x.t !== p.t)); throw e; } }
      return p;
    }
    if (!pedido) { await decir("Ya no queda nada sin confirmar."); return; }
    await decir("Comprobando en las redes. Tarda alrededor de un minuto y no publica nada."); canalPub?.postMessage("cambio");
    let run;
    for (;;) {
      await espera(6000);
      try { run = (await leerCurso()).find(c => c.run?.id > pedido.antes && esMio(c, pedido))?.run || run; } catch (e) { if (e instanceof SinPermiso) throw e; continue; }
      if (run ? run.status === "completed" : Date.now() - pedido.t > 180000) break;
      if (Date.now() - pedido.t > 1800000) break;
    }
    if (!run) throw Error("GitHub no ha empezado la comprobación. Prueba otra vez.");
    await leerLotes();
    const n = {si:0, no:0, igual:0};
    for (const x of antes) { const r = losLotes.find(y => y.tag_name === x.tag), v = (leerResultado(r?.body || "") || []).find(y => y.num === x.num); if (!v) continue;
      const e = estadoRed(x.tag, x.num, x.k, comentario(r.body, "publicado")?.[`${v.nombre}:${x.k}`]); n[e === "publicado" ? "si" : e === "fallo" ? "no" : "igual"]++; }
    avisoValidar = [n.si && `${n.si} ${n.si === 1 ? "publicado" : "publicados"}`, n.no && `${n.no} no ${n.no === 1 ? "salió y se puede" : "salieron y se pueden"} repetir`, n.igual && `${n.igual} ${n.igual === 1 ? "sigue" : "siguen"} sin confirmar (el motivo está en cada vídeo)`].filter(Boolean).join(", ");
    avisoValidar = (run.conclusion === "success" ? "Comprobado: " : "La comprobación no acabó bien: ") + (avisoValidar || "sin cambios") + ".";
    firmaPend = "";
  } catch (e) { avisoValidar = e.message; if (e instanceof SinPermiso) { validando = false; return pedirPermiso(e.message); } }
  finally { validando = false; canalPub?.postMessage("cambio"); }
  return verEstados();
}
/** Una fila por vídeo con su estado en cada red: arriba lo que se mueve ahora y debajo lo último. */
let firmaEst = "", filtroEst = "todos";
const FILTROS = {todos:["Todos", null], curso:["En curso", OCUPADO], fallo:["No salió", ["fallo"]], duda:["Sin confirmar", ["duda", "confirmando"]], publicado:["Publicado", ["publicado"]], dup:["Repetidos", ["dup"]]};
async function verEstados() {
  clearTimeout(reloj); if ($("v7").hidden) return;
  try {
    const rel = await leerLotes(), ahora = [], antes = [];
    for (const r of rel) {
      const pub = comentario(r.body || "", "publicado") || {};
      for (const v of (leerResultado(r.body || "") || []).filter(x => !x.error)) {
        const e = estadosDe(r, v, pub), ks = Object.keys(REDES).filter(k => e[k]); if (!ks.length) continue;
        const filas = ks.map(k => ({k, e:e[k], p:pub[`${v.nombre}:${k}`]})), t = Math.max(0, ...filas.map(x => Date.parse(x.p?.cuando) || 0));
        (filas.some(x => OCUPADO.includes(x.e)) ? ahora : antes).push({r, v, filas, t});
      }
    }
    antes.sort((a, b) => b.t - a.t);
    const todos = [...ahora, ...antes], pasa = (x, f) => !FILTROS[f][1] || x.filas.some(y => FILTROS[f][1].includes(y.e));
    const cuantos = Object.fromEntries(Object.keys(FILTROS).map(f => [f, todos.filter(x => pasa(x, f)).length])), filtrado = filtroEst !== "todos";
    for (const l of [ahora, antes]) l.splice(0, l.length, ...l.filter(x => pasa(x, filtroEst)));
    antes.splice(40);
    const montando = rel.filter(r => !leerResultado(r.body || "") && Date.now() - new Date(r.published_at) < 20 * 60000);
    const f = JSON.stringify([ahora, antes].map(l => l.map(x => [x.r.tag_name, x.v.num, x.filas])).concat([montando.map(r => r.id), cuantos, filtroEst, avisoValidar, validando, comprobando()]));
    if (f !== firmaEst) {
      firmaEst = f;
      const COLOR = {publicado:"#7BE0A3", confirmando:"#7BE0A3", publicando:"var(--sol)", turno:"var(--sol)", cola:"var(--sol)", duda:"#FFB38A", fallo:"#FFB4A8", dup:"inherit"};
      const fila = x => el("article", {className:"lote"}, el("b", {textContent:x.v.titulo}), el("p", {textContent:x.r.name || x.r.tag_name}),
        ...x.filas.map(({k, e, p}) => el("p", {style:"margin:6px 0;font-size:15px"}, el("b", {textContent:REDES[k] + ": "}), el("span", {style:`color:${COLOR[e]};font-weight:700`, textContent:ESTADOS[e]}), p?.cuando && !["cola", "turno"].includes(e) ? ", " + fecha(p.cuando) : "", ...(p?.ok && https(p.url) ? [" ", el("a", {href:p.url, textContent:"Ver", target:"_blank", rel:"noopener"})] : []), ...(["fallo", "duda"].includes(e) ? [el("br"), motivo(p, REDES[k])] : []), ...(["duda", "confirmando"].includes(e) && p.nota ? [el("br"), `Última comprobación, ${fecha(p.revisado)}: ${p.nota}`] : []))));
      const grupo = (t, l) => l.length ? [el("h2", {textContent:t}), ...l] : [];
      const mal = antes.some(x => x.filas.some(y => ["fallo", "duda"].includes(y.e))), foco = document.activeElement?.dataset?.filtro, porMirar = sinConfirmar().length;
      const chips = Object.keys(FILTROS).filter(f => f === "todos" || cuantos[f] || f === "fallo" || f === filtroEst).map(f => { const b = el("button", {type:"button", textContent:`${FILTROS[f][0]} (${cuantos[f]})`, onclick:() => { filtroEst = f; verEstados(); }}); b.dataset.filtro = f; b.setAttribute("aria-pressed", f === filtroEst); return b; });
      $("v7").replaceChildren(el("div", {className:"filtros", role:"group", ariaLabel:"Filtrar por estado"}, ...chips),
        ...(porMirar || avisoValidar ? [el("div", {style:"margin-bottom:14px"}, ...(porMirar ? [el("button", {type:"button", id:"validar", className:"sol", style:"width:100%", disabled:validando || comprobando(), textContent:validando || comprobando() ? "Comprobando…" : porMirar === 1 ? "Comprobar el que está sin confirmar" : `Comprobar los ${porMirar} sin confirmar`, onclick:validar})] : []), el("p", {className:"est", role:"status", textContent:avisoValidar || "Mira en cada red si salió. No publica nada."}))] : []),
        ...(filtrado && !ahora.length && !antes.length ? [el("p", {textContent:"No hay ningún vídeo en este estado."})] : []), ...grupo("Ahora", ahora.map(fila)), ...grupo("Montándose", filtrado ? [] : montando.map(r => el("p", {textContent:r.name || r.tag_name}))),
        ...(filtrado || ahora.length || montando.length ? [] : [el("p", {textContent:"Ahora no se está publicando nada."})]),
        ...(mal ? [el("button", {type:"button", textContent:"Ir a lo que falta por publicar", style:"width:100%", onclick:() => ver("pend")})] : []), ...grupo(filtrado ? FILTROS[filtroEst][0] : "Lo último", filtroEst === "curso" ? [] : antes.map(fila)));
      if (foco) $("v7").querySelector(`[data-filtro="${foco}"]`)?.focus({preventScroll:true});
    }
  } catch (e) { if (e instanceof SinPermiso) return pedirPermiso(e.message); firmaEst = ""; $("v7").replaceChildren(el("p", {textContent:e.message})); }
  clearTimeout(reloj); reloj = setTimeout(verEstados, cadaCuanto());
}
const alDia = () => { if (document.visibilityState === "visible" && [3, 5, 7].some(n => !$("v" + n).hidden)) refrescar(); };
if (canalPub) canalPub.onmessage = alDia;
document.addEventListener("visibilitychange", alDia);

// ---------- Arranque ----------
// La pestaña «Dinero» se crea aquí y no en el HTML: así nunca falta si el móvil tiene guardada la página anterior.
$("nav").append(el("button", {type:"button", id:"verDinero", textContent:"Dinero"})); $("v4").after(el("section", {id:"v6", hidden:true}), el("section", {id:"v7", hidden:true, ariaLabel:"Estado de las publicaciones"}), el("section", {id:"v8", hidden:true, ariaLabel:"Creadores de viajes"}), el("section", {id:"v9", hidden:true, ariaLabel:"Guiones de cada lugar"}));
$("nav").append(el("button", {type:"button", id:"verCrea", textContent:"Creadores"}));
$("verPend").after(el("button", {type:"button", id:"verEstado", textContent:"Estado"}));
$("modoUno").after(el("button", {type:"button", id:"verGuia", textContent:"Guiones"}));
// En el móvil, las cuatro menos usadas van detrás de «Más». Si una de ellas está abierta, el botón lleva su nombre.
const RESTO = ["modoBulk", "verHist", "verDinero", "verCrea"], botonMas = el("button", {type:"button", id:"verMas", textContent:"Más ▾"});
$("nav").append($("verStats"), botonMas, ...RESTO.map($)); $("nav").classList.add("plegado"); for (const id of RESTO) $(id).classList.add("resto");
function pintarMas() {
  const abierto = !$("nav").classList.contains("plegado"), b = RESTO.map($).find(x => x.getAttribute("aria-pressed") === "true");
  botonMas.textContent = `${b && !abierto ? b.textContent : "Más"} ${abierto ? "▴" : "▾"}`; botonMas.setAttribute("aria-expanded", abierto); botonMas.classList.toggle("activo", !!b && !abierto);
}
botonMas.onclick = () => { $("nav").classList.toggle("plegado"); pintarMas(); };
document.head.append(el("style", {textContent:"#nav #verMas{display:none}@media(max-width:820px){#nav #verMas{display:block}#nav.plegado .resto{display:none}#nav .resto:nth-child(n){grid-column:span 6}}#nav #verMas.activo{background:var(--sol);color:#0F3B3A}"}));
document.head.append(el("style", {textContent:"textarea{field-sizing:content;font-size:16px;line-height:1.45;padding:12px;resize:none}article details>label,article .mas label{margin-top:12px}.mini .fo{min-height:44px;width:100%;padding:0;margin-top:5px;font-size:14px;background:var(--sup)}.efecto{margin-top:12px}.muestra{display:flex;gap:12px;align-items:center;margin-top:8px}.muestra[hidden],.muestra [hidden]{display:none}.muestra img{border-radius:10px;background:var(--hondo)}.muestra button{background:var(--hondo);min-height:44px;font-size:14px}.filtros{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.filtros button{min-height:44px;padding:0 14px;border-radius:99px;font-size:15px;background:var(--hondo)}.filtros button[aria-pressed=true]{background:var(--sol);color:#0F3B3A}#nav{grid-template-columns:repeat(9,auto)}@media(max-width:820px){#nav{grid-template-columns:repeat(12,minmax(0,1fr))}#nav button:nth-child(n){grid-column:span 4;padding-left:2px;padding-right:2px;font-size:15px}}"}));
let cargaCrea;      // se carga al abrirla: así funciona aunque el móvil tenga guardada la página anterior
function abrirCreadores() {
  cargaCrea ||= new Promise((ok, ko) => document.head.append(el("script", {src:"lotes-creadores.js", onload:ok, onerror:ko})));
  cargaCrea.then(() => Creadores.abrir(gh, $("v8"), pedirPermiso), () => { cargaCrea = null; $("v8").replaceChildren(el("p", {textContent:"No se ha podido abrir esta pestaña. Mira la conexión y vuelve a tocarla."})); });
}
function ver(que) {
  if (!token && contesto) return pedirPermiso();       // si el servidor aún está despertando, se puede ir preparando el vídeo
  const nuevo = que === "uno" || que === "bulk";
  if (nuevo && (que !== modo || !$("lista").children.length)) { modo = que; $("lista").replaceChildren(...porModo[modo].map(it => it.nodo)); guardar("lotes_modo", modo); }
  $("permiso").hidden = true; $("nav").hidden = que === "subir"; $("v1").hidden = !nuevo; $("v2").hidden = que !== "subir"; $("v3").hidden = que !== "hist"; $("v4").hidden = que !== "stats"; $("v5").hidden = que !== "pend"; $("v6").hidden = que !== "dinero"; $("v7").hidden = que !== "estado"; $("verEstado").setAttribute("aria-pressed", que === "estado"); $("v8").hidden = que !== "crea"; $("v9").hidden = que !== "guia"; $("verGuia").setAttribute("aria-pressed", que === "guia"); pintarLugar(); $("verCrea").setAttribute("aria-pressed", que === "crea");
  $("modoUno").setAttribute("aria-pressed", que === "uno"); $("modoBulk").setAttribute("aria-pressed", que === "bulk"); $("verHist").setAttribute("aria-pressed", que === "hist"); $("verPend").setAttribute("aria-pressed", que === "pend"); $("verStats").setAttribute("aria-pressed", que === "stats"); $("verDinero").setAttribute("aria-pressed", que === "dinero"); $("nav").classList.add("plegado"); pintarMas();
  callar(); $("subirMal").hidden = $("falta").hidden = true; contar(); scrollTo(0, 0); if (que === "hist") historial(); else if (que === "pend") porPublicar(); else if (que === "estado") verEstados(); else clearTimeout(reloj); if (que === "crea") abrirCreadores(); if (que === "guia") abrirGuiones(); if (que === "stats") Stats.abrir(gh, $("v4"), pedirPermiso); else if (que === "dinero") Stats.abrir(gh, $("v6"), pedirPermiso, "dinero");
}
$("modoUno").onclick = () => ver("uno"); $("modoBulk").onclick = () => ver("bulk"); $("verHist").onclick = () => ver("hist"); $("verEstado").onclick = () => ver("estado"); $("verCrea").onclick = () => ver("crea"); $("verGuia").onclick = () => { paraEste = null; ver("guia"); }; $("verPend").onclick = () => ver("pend"); $("verStats").onclick = () => ver("stats"); $("verDinero").onclick = () => ver("dinero");
function guardarViaje() { guardar("lotes_viaje", JSON.stringify([$("viaje").value, $("anio").value, $("idioma").value])); }
opciones($("viaje"), [...Object.keys(VIAJES), "Otro viaje"].map(v => [v, v]));
const hoy = new Date().getFullYear(); opciones($("anio"), Array.from({length:10}, (_, i) => [hoy - i, hoy - i]));
try { const [v, a, i] = JSON.parse(leer("lotes_viaje")); $("viaje").value = v; $("anio").value = a; $("idioma").value = i; } catch { $("viaje").value = "Vietnam"; }
for (const s of ["viaje", "anio"]) if (!$(s).value) $(s).selectedIndex = 0;
const conFormas = fetch("formas.json").then(r => r.json()).then(f => { formas = f; [...porModo.uno, ...porModo.bulk].forEach(rellenar); }).catch(() => {});
modo = leer("lotes_modo") === "uno" ? "uno" : "bulk";
/** Pregunta al servidor si tiene el permiso de GitHub. Si está dormido, insiste hasta 2 minutos. */
let servidor, preguntando = false;
function preguntar() {
  if (preguntando) return servidor;
  preguntando = true;
  servidor = insistir().finally(() => { preguntando = false; }); servidor.then(() => { if (contesto && !token) pedirPermiso(); });
  return servidor;
}
async function insistir() {
  if (SIN_SERVIDOR) return pintarFotos();
  const fin = Date.now() + 120000;
  for (;;) {
    try {
      const r = await fetch("/api/lotes/permiso", {cache:"no-store", signal:AbortSignal.timeout(60000)});
      if (r.headers.get("X-App") === "1") {
        if (r.status === 401) return location.replace("/login");
        if (r.ok) { const d = await r.json(); clienteFotos = d.fotos || null; pintarFotos(); delServidor = d.permiso || null; token ||= delServidor; contesto = true; return; }
      }
    } catch { /* sin conexión o despertando */ }
    if (Date.now() > fin) return;
    await espera(3000);
  }
}
preguntar();
ver(modo); restaurar().then(recogerCompartido).then(() => atenderCola());
if ("serviceWorker" in navigator) navigator.serviceWorker.register("../sw.js").catch(() => {});
// ---------- Modo avión: guarda también la música (17 MB, una vez) y dice cuándo está todo en el móvil ----------
(async () => {
  if (!window.caches || !("serviceWorker" in navigator)) return;
  const aviso = el("p", {id:"avion", className:"arch", style:"white-space:normal;text-align:center;margin:18px 0 0"}), pistas = [...new Set(Object.values(PISTA))].map(x => `musica/${x}.mp3`), hacen = ["lotes.html", "lotes.js", "lotes-guiones.js", "guiones.json", "hashtags.js", "formas.json", "guia/bocas.png", ...GUIAS.map(g => `guia/${g[0]}-grande.webp`)];
  aviso.setAttribute("role", "status"); $("v1").append(aviso);
  let ocupado = false;
  const mira = async () => {
    if (ocupado) return; ocupado = true;
    try {
      await navigator.serviceWorker.ready;
      const m = await caches.open("musica"), app = await caches.open("app"), falta = async (c, l) => { const r = await Promise.all(l.map(x => c.match(new URL(x, location.href).pathname))); return l.filter((_, i) => !r[i]); };
      let van = await falta(m, pistas);
      if (navigator.onLine) for (const x of van) {
        aviso.textContent = `Guardando la app para usarla sin internet: música ${pistas.length - (await falta(m, pistas)).length} de ${pistas.length}. No cierres.`;
        const r = await fetch(x, {cache:"no-cache"}); if (r.status === 200) await m.put(new URL(x, location.href).pathname, r);
      }
      van = await falta(m, pistas); const nucleo = await falta(app, hacen);
      aviso.textContent = nucleo.length ? "Aún falta guardar parte de la app para usarla sin internet. Déjala abierta con conexión." : van.length ? "Lista para el modo avión, pero falta guardar parte de la música." : "Lista para el modo avión ✓";
      if (nucleo.length && navigator.onLine) setTimeout(mira, 5000);
    } catch { aviso.textContent = "No se pudo guardar todo para el modo avión. Abre la app con conexión otra vez."; } finally { ocupado = false; }
  };
  addEventListener("online", mira); mira();
})();
}
