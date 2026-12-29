// «Cambiar el fondo» de un clip o una foto. El montaje lo hace fondo.py (rama lote); aquí se elige y se ve cómo queda.
// La vista previa del color usa la misma cuenta que el filtro chromakey de FFmpeg.
const Fondo = (() => {
  const W = 270, H = 480, MEZCLA = .08;
  const el = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h.flat().filter(x => x != null && x !== false)); return e; };
  const DETRAS = [["archivo", "Una foto o un vídeo mío"], ["borroso", "El mismo, desenfocado"], ["blanco y negro", "El mismo, en blanco y negro"], ["color", "Un color"]];
  document.head.append(el("style", {textContent:`
#dlgFondo{width:min(96vw,460px);max-height:94dvh;overflow:auto;padding:16px}#dlgFondo h2{margin:0 0 10px}#dlgFondo h3{font-size:16px;margin:16px 0 8px}
.fo-ops{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fo-ops button{min-height:52px;padding:8px 10px;font-size:15px;line-height:1.25;background:var(--hondo)}.fo-ops button[aria-pressed=true]{background:var(--sol);color:#0F3B3A}
.fo-v{position:relative;width:min(56vw,216px);margin:14px auto 0}.fo-v canvas{display:block;width:100%;border-radius:12px;background:repeating-conic-gradient(#5d7f7c 0 25%,#3f605e 0 50%) 0 0/20px 20px;touch-action:manipulation}.fo-v canvas.toca{cursor:crosshair}
#dlgFondo p{font-size:15px;margin:8px 0}#dlgFondo input[type=range]{width:100%;height:44px;accent-color:var(--sol)}#dlgFondo input[type=color]{width:100%;height:48px;border:0;border-radius:12px;background:var(--hondo);padding:4px}
.fo-c{display:flex;align-items:center;gap:10px;font-size:15px}.fo-c i{width:30px;height:30px;border-radius:50%;border:2px solid #fff;flex:none}`}));

  const hex = (r, g, b) => [r, g, b].map(x => Math.round(x).toString(16).padStart(2, "0")).join("").toUpperCase();
  const rgb = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
  /** Dibuja un cuadro llenando la pantalla, o entero y apoyado abajo (fotos), como hace fondo.py. */
  function encajar(g, x, w, h, entero) { const k = entero ? Math.min(W / w, H / h) : Math.max(W / w, H / h), a = w * k, b = h * k; g.drawImage(x, (W - a) / 2, entero ? H - b : (H - b) / 2, a, b); }
  const lienzo = () => el("canvas", {width:W, height:H});
  /** Quita el color a los píxeles: chromakey de FFmpeg (media de 3 x 3 en U y V) y, si es tela verde o azul, su reflejo. */
  function quitar(im, color, fuerza) {
    const d = im.data, [r0, g0, b0] = rgb(color), n = W * H, u0 = -.16874 * r0 - .33126 * g0 + .5 * b0 + 128, v0 = .5 * r0 - .41869 * g0 - .08131 * b0 + 128;
    const dif = new Float32Array(n), sim = fuerza / 200, verde = g0 > b0, limpia = Math.max(g0, b0) > r0 + 30 && Math.abs(g0 - b0) > 20;
    for (let i = 0, p = 0; i < n; i++, p += 4) { const r = d[p], g = d[p + 1], b = d[p + 2], u = -.1006 * r - .3386 * g + .4392 * b + 128, v = .4392 * r - .3989 * g - .0403 * b + 128; dif[i] = Math.hypot(u - u0, v - v0) / (255 * Math.SQRT2); }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let s = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) s += dif[Math.min(H - 1, Math.max(0, y + j)) * W + Math.min(W - 1, Math.max(0, x + i))];
      const p = (y * W + x) * 4; d[p + 3] = Math.min(d[p + 3], 255 * Math.min(1, Math.max(0, (s / 9 - sim) / MEZCLA)));
      if (limpia) { if (verde) d[p + 1] = Math.min(d[p + 1], (d[p] + d[p + 2]) / 2); else d[p + 2] = Math.min(d[p + 2], (d[p] + d[p + 1]) / 2); }
    }
    return im;
  }
  /** El color que más se repite en los bordes de arriba y de los lados: casi siempre es la tela. */
  function adivinar(im) {
    const d = im.data, n = {}; let mejor = null;
    for (let y = 0; y < H * .6; y += 3) for (let x = 0; x < W; x += 3) { if (y > 30 && x > 25 && x < W - 25) continue; const p = (y * W + x) * 4; if (d[p + 3] < 200) continue;
      const k = (d[p] >> 4) + "," + (d[p + 1] >> 4) + "," + (d[p + 2] >> 4), c = n[k] ||= [0, 0, 0, 0]; c[0] += d[p]; c[1] += d[p + 1]; c[2] += d[p + 2]; c[3]++; if (!mejor || c[3] > mejor[3]) mejor = c; }
    return mejor ? hex(mejor[0] / mejor[3], mejor[1] / mejor[3], mejor[2] / mejor[3]) : "00B140";
  }
  async function abrirMedio(c) {      // {dib, w, h, dur, ir(s), soltar()}
    if (c.foto) { const b = await createImageBitmap(c.file, {resizeWidth:720}); return {dib:b, w:b.width, h:b.height, dur:0, ir:async () => {}, soltar:() => b.close()}; }
    const v = el("video", {muted:true, playsInline:true, preload:"auto", src:c.url});
    const ir = s => new Promise(ok => { const t = setTimeout(ok, 4000); v.onseeked = () => { clearTimeout(t); ok(); }; v.currentTime = s; });
    await new Promise((ok, no) => { const t = setTimeout(no, 10000); v.onloadeddata = () => { clearTimeout(t); ok(); }; v.onerror = no; });
    return {dib:v, w:v.videoWidth, h:v.videoHeight, dur:isFinite(v.duration) ? v.duration : 0, ir, soltar() { v.removeAttribute("src"); v.load(); }};
  }
  const resumen = f => !f ? "" : (f.modo === "persona" ? "Solo la persona" : "Sin el color elegido") + ", y detrás " + ({archivo:f.clip?.nombre || "tu archivo", borroso:"lo mismo desenfocado", "blanco y negro":"lo mismo en blanco y negro"}[f.detras] || "un color");
  /** Abre el editor. nuevoClip(file) crea un clip como los de la página. Devuelve el fondo elegido, null para quitarlo o undefined si se cierra. */
  async function editar(c, nuevoClip) {
    const f = {modo:"persona", fuerza:25, detras:"borroso", liso:"0F3B3A", ...c.fondo};
    const vista = lienzo(), aux = lienzo(), g = vista.getContext("2d"), ga = aux.getContext("2d", {willReadFrequently:true}), dlg = el("dialog", {id:"dlgFondo"}); dlg.setAttribute("aria-labelledby", "foTit");
    let medio, detras, ultimo = "", fin, creado = null, turno = 0; const res = new Promise(ok => { fin = ok; });
    const entera = () => c.foto && ["archivo", "color"].includes(f.detras);
    const cuerpo = el("div"), est = el("p", {role:"status"});
    async function verDetras() { if (f.detras !== "archivo" || !f.clip) return null; if (ultimo !== f.clip.url) { detras?.soltar(); detras = null; ultimo = f.clip.url; detras = await abrirMedio(f.clip).catch(() => null); if (detras?.dur) await detras.ir(Math.min(.5, detras.dur / 2)); } return detras; }
    async function pintar() {
      if (!medio) return; const mio = ++turno, atras = await verDetras(); if (mio !== turno || !dlg.open) return;
      ga.clearRect(0, 0, W, H); encajar(ga, medio.dib, medio.w, medio.h, entera());
      const im = ga.getImageData(0, 0, W, H); if (f.modo === "color" && !f.color) { f.color = adivinar(im); controles(); }
      g.filter = "none"; g.clearRect(0, 0, W, H);
      if (f.modo === "persona") { encajar(g, medio.dib, medio.w, medio.h, entera()); return; }
      if (f.detras === "color") { g.fillStyle = "#" + f.liso; g.fillRect(0, 0, W, H); }
      else if (f.detras !== "archivo") { g.filter = f.detras === "borroso" ? "blur(8px)" : "grayscale(1) contrast(1.1)"; encajar(g, medio.dib, medio.w, medio.h, false); g.filter = "none"; }
      else if (atras) encajar(g, atras.dib, atras.w, atras.h, false);
      ga.putImageData(quitar(im, f.color, f.fuerza), 0, 0); g.drawImage(aux, 0, 0);
    }
    vista.onclick = e => { if (f.modo !== "color" || !medio) return; const r = vista.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) * W / r.width), y = Math.floor((e.clientY - r.top) * H / r.height);
      ga.clearRect(0, 0, W, H); encajar(ga, medio.dib, medio.w, medio.h, entera()); const d = ga.getImageData(Math.max(0, x - 2), Math.max(0, y - 2), 5, 5).data, s = [0, 0, 0]; let n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; } if (!n) return; f.color = hex(s[0] / n, s[1] / n, s[2] / n); controles(); pintar(); };
    const ops = (lista, puesto, alPulsar) => el("div", {className:"fo-ops"}, lista.map(([k, t]) => { const b = el("button", {type:"button", textContent:t, onclick:() => { alPulsar(k); controles(); pintar(); }}); b.setAttribute("aria-pressed", k === puesto); return b; }));
    const sube = el("input", {type:"file", accept:"video/*,image/*" + (/Android/i.test(navigator.userAgent) ? ",application/octet-stream" : ""), hidden:true, onchange() { const x = this.files[0]; this.value = ""; if (!x) return; if (creado) URL.revokeObjectURL(creado.url); f.clip = creado = nuevoClip(x); f.detras = "archivo"; controles(); pintar(); }});
    function controles() {
      vista.className = f.modo === "color" ? "toca" : ""; vista.setAttribute("aria-label", f.modo === "color" ? "Vista previa. Toca el color que quieres quitar" : "Tu vídeo"); vista.setAttribute("role", "img");
      const fuerza = el("input", {type:"range", min:4, max:80, value:f.fuerza, ariaLabel:"Cuánto se quita", oninput() { f.fuerza = Number(this.value); pintar(); }}), punto = el("i"); punto.style.background = "#" + (f.color || "00B140");
      cuerpo.replaceChildren(ops([["persona", "Dejar solo a la persona"], ["color", "Quitar un color (tela verde…)"]], f.modo, k => { f.modo = k; }),
        ...(f.modo === "persona" ? [el("p", {textContent:"No hace falta tela verde: se recorta a quien salga. El recorte se ve cuando el vídeo esté montado, y tarda unos 5 segundos más por cada segundo de vídeo."})]
          : [el("p", {className:"fo-c"}, punto, "Toca en la imagen el color que sobra."), el("label", {}, "Cuánto se quita", fuerza)]),
        el("h3", {textContent:"Detrás va"}), ops(DETRAS, f.detras, k => { f.detras = k; if (k === "archivo" && !f.clip) sube.click(); }),
        ...(f.detras === "archivo" ? [el("p", {textContent:f.clip ? f.clip.nombre : "Elige la foto o el vídeo que va detrás."}), el("button", {type:"button", textContent:f.clip ? "Elegir otro" : "Elegir", style:"background:var(--hondo);width:100%", onclick:() => sube.click()})] : []),
        ...(f.detras === "color" ? [el("input", {type:"color", value:"#" + f.liso, ariaLabel:"Color de detrás", style:"margin-top:8px", oninput() { f.liso = this.value.slice(1).toUpperCase(); pintar(); }})] : []));
    }
    const tiempo = el("input", {type:"range", min:0, max:100, value:0, hidden:true, ariaLabel:"Mirar otro momento del vídeo", async onchange() { await medio.ir(this.value / 100 * Math.max(0, medio.dur - .1)); pintar(); }});
    dlg.append(el("h2", {id:"foTit", textContent:"Cambiar el fondo"}), el("div", {className:"fo-v"}, vista), tiempo, cuerpo, sube, est, el("div", {className:"dos", style:"margin-top:16px"},
      el("button", {type:"button", textContent:c.fondo ? "Quitar el cambio" : "Cancelar", style:"background:var(--hondo)", onclick:() => cerrar(c.fondo ? null : undefined)}),
      el("button", {type:"button", className:"sol", textContent:"Listo", onclick:async () => {
        if (f.detras === "archivo" && !f.clip) { est.textContent = "Falta elegir qué va detrás."; return; }
        const out = {modo:f.modo, detras:f.detras, liso:f.liso, fuerza:f.fuerza, ...(f.color ? {color:f.color} : {}), ...(f.detras === "archivo" ? {clip:f.clip} : {})};
        if (f.modo === "color") { if (!f.color) { est.textContent = "Toca en la imagen el color que sobra."; return; } await pintar(); const p = el("canvas", {width:108, height:192}); p.getContext("2d").drawImage(vista, 0, 0, 108, 192); out.muestra = p.toDataURL("image/jpeg", .8); }
        cerrar(out); }})));
    function cerrar(x) { if (creado && x?.clip !== creado) URL.revokeObjectURL(creado.url); fin(x); dlg.close(); }
    dlg.onclose = () => { fin(undefined); medio?.soltar(); detras?.soltar(); dlg.remove(); };
    document.body.append(dlg); controles(); dlg.showModal();
    try { medio = await abrirMedio(c); if (medio.dur) { await medio.ir(Math.min(.5, medio.dur / 2)); tiempo.hidden = medio.dur < 1; } await pintar(); } catch { est.textContent = "Este móvil no puede enseñar la imagen, pero el cambio de fondo funciona igual."; }
    return res;
  }
  return {editar, resumen};
})();
