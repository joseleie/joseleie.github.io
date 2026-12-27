// Hashtags de cada vídeo: propone según el título y el lugar, y deja añadir y quitar. Lo usan index.html y lotes.html.
window.Hashtags = (() => {
  const MAX = 5;                                    // Instagram no admite más
  const plano = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const RE = /#[\p{L}\p{N}_]+/gu, tags = s => String(s || "").match(RE) || [], igual = (a, b) => plano(a) === plano(b);
  const tiene = (l, t) => l.some(x => igual(x, t)), unicos = l => l.filter((t, i) => t && l.findIndex(x => igual(x, t)) === i);
  // [palabras sin acentos, etiquetas]
  const SITIOS = [
    ["ha ?noi", "#Hanoi"], ["saigon|saigao|ho chi minh", "#Saigon #HoChiMinh"], ["hoi ?an", "#HoiAn"], ["da ?nang", "#DaNang"], ["ba na", "#BaNaHills"],
    ["hue", "#Hue"], ["sa ?pa", "#Sapa"], ["ha ?long", "#HaLongBay"], ["lan ha", "#LanHaBay"], ["cat ba", "#CatBa"], ["ninh ?binh", "#NinhBinh"], ["tam coc", "#TamCoc"], ["trang an", "#TrangAn"],
    ["phu ?quoc", "#PhuQuoc"], ["mekong", "#MekongDelta"], ["can tho", "#CanTho"], ["ben tre", "#BenTre"], ["nha ?trang", "#NhaTrang"], ["da ?lat", "#DaLat"], ["ha ?giang", "#HaGiang"], ["phong ?nha", "#PhongNha"],
    ["mui ?ne", "#MuiNe"], ["mai chau", "#MaiChau"], ["pu luong", "#PuLuong"], ["cu chi", "#CuChi"], ["my son", "#MySon"], ["con dao", "#ConDao"],
    ["costa ?rica|pura ?vida", "#CostaRica"], ["arenal", "#VolcanArenal"], ["la fortuna", "#LaFortuna"], ["monteverde", "#Monteverde"], ["manuel ?antonio", "#ManuelAntonio"], ["tamarindo", "#Tamarindo"],
    ["tailandia|thailand", "#Thailand"], ["bangkok|banguecoque", "#Bangkok"], ["phuket", "#Phuket"], ["chiang ?mai", "#ChiangMai"], ["krabi", "#Krabi"],
    ["mexico", "#Mexico"], ["cancun", "#Cancun"], ["tulum", "#Tulum"], ["oaxaca", "#Oaxaca"], ["dominicana", "#RepublicaDominicana"], ["punta ?cana", "#PuntaCana"], ["samana", "#Samana"],
    ["barcelona", "#Barcelona"], ["madrid", "#Madrid"], ["sevilla", "#Sevilla"], ["portugal", "#Portugal"], ["lisboa", "#Lisboa"], ["algarve", "#Algarve"]];
  // [palabras, en portugués, en español]
  const TEMAS = [
    ["pho", "#Pho #ComidaVietnamita", "#Pho #ComidaVietnamita"], ["banh ?mi", "#BanhMi #StreetFood", "#BanhMi #StreetFood"],
    ["street ?food|comida de rua|comida callejera", "#StreetFood", "#StreetFood"], ["comida|food|almoco|almuerzo|jantar|cena|prato|plato|mesa|sabor(es)?|comer|noodles?|sopa", "#ComidaTipica #Foodie", "#ComidaTipica #Foodie"],
    ["mercados?|market|feira", "#Mercado #StreetFood", "#Mercado #StreetFood"], ["cafes?|coffee|ca phe", "#Cafe #CoffeeLovers", "#Cafe #CoffeeLovers"], ["cacau|cacao|chocolate", "#Cacau #Chocolate", "#Cacao #Chocolate"],
    ["cocos?", "#Coco", "#Coco"], ["frutas?|fruit|ananas|abacaxi|pina", "#FrutaTropical", "#FrutaTropical"], ["tacos?", "#Tacos", "#Tacos"],
    ["motas?|motos?|scooters?|motorbike", "#Mota #RoadTrip", "#Moto #RoadTrip"], ["transito|trafico|traffic", "#Transito", "#Trafico"], ["tuk ?-?tuk", "#TukTuk", "#TukTuk"], ["comboio|trem|tren|train", "#Comboio", "#Tren"],
    ["barcos?|boat|kayak|cruzeiro|crucero", "#PasseioDeBarco", "#PaseoEnBarco"], ["aviao|avion|voo|vuelo|flight|aeroporto|aeropuerto", "#Voo #Aeroporto", "#Vuelo #Aeropuerto"],
    ["templos?|pagodes?|pagodas?|temple", "#Templo #Budismo", "#Templo #Budismo"], ["lanternas?|linternas?|farolillos?|lanterns?", "#Lanternas", "#Farolillos"], ["ponte|puente|bridge", "#Ponte", "#Puente"],
    ["praias?|playas?|beach", "#Praia #BeachLife", "#Playa #BeachLife"], ["mar|oceano|ocean", "#Mar", "#Mar"], ["ilhas?|islas?|island", "#Ilha #IslandLife", "#Isla #IslandLife"], ["mergulho|buceo|snorkel|debaixo de agua|bajo el agua", "#Snorkeling", "#Snorkeling"],
    ["por do sol|sunset|atardecer", "#PorDoSol #Sunset", "#Atardecer #Sunset"], ["amanhecer|nascer do sol|amanecer|sunrise", "#NascerDoSol #Sunrise", "#Amanecer #Sunrise"], ["noites?|noches?|night|nightlife", "#Noite #Nightlife", "#Noche #Nightlife"],
    ["cascatas?|cascadas?|cataratas?|waterfall", "#Cascata #Natureza", "#Cascada #Naturaleza"], ["vulcao|volcan|volcano", "#Vulcao #Natureza", "#Volcan #Naturaleza"], ["selva|floresta|jungle|bosque", "#Selva #Natureza", "#Selva #Naturaleza"],
    ["arroza(l|is|les)|rice", "#Arrozais #Natureza", "#Arrozales #Naturaleza"], ["grutas?|cuevas?|caves?", "#Gruta", "#Cueva"], ["montanhas?|montanas?|trilhos?|senderos?|trek(king)?|hike|hiking|caminhada", "#Trekking #Natureza", "#Trekking #Naturaleza"], ["lagos?|lake", "#Lago", "#Lago"],
    ["preguicas?|perezosos?|sloth", "#Preguica #VidaSelvagem", "#Perezoso #VidaSalvaje"], ["macacos?|monos?|monkeys?", "#Macacos #VidaSelvagem", "#Monos #VidaSalvaje"], ["borboletas?|mariposas?", "#Borboletas", "#Mariposas"],
    ["tucanos?|tucan(es)?", "#Tucano #VidaSelvagem", "#Tucan #VidaSalvaje"], ["tartarugas?|tortugas?|turtles?", "#Tartaruga #VidaSelvagem", "#Tortuga #VidaSalvaje"], ["elefantes?|elephants?", "#Elefantes", "#Elefantes"], ["bufalos?|buffalo", "#Bufalo", "#Bufalo"],
    ["ras?|ranas?|sapos?|frog", "#Ra #VidaSelvagem", "#Rana #VidaSalvaje"], ["tarantulas?|aranhas?|aranas?", "#Tarantula #VidaSelvagem", "#Tarantula #VidaSalvaje"], ["gatos?", "#Gatos", "#Gatos"], ["cao|caes|perros?", "#Caes", "#Perros"],
    ["familia", "#Familia", "#Familia"], ["amigos", "#Amigos", "#Amigos"], ["historia|imperial|museu|museo", "#Historia", "#Historia"], ["compras|shopping", "#Compras", "#Compras"], ["chuva|lluvia|rain", "#Chuva", "#Lluvia"]];
  const GENERICAS = /^#(vietnam|vietname|viagens?|viajes?|travel|aminhaviagem|miviaje|shorts)$/;
  const busca = (lista, txt, col) => lista.map(f => [txt.search(new RegExp("(^|[^a-z0-9])(" + f[0] + ")(?![a-z0-9])")), tags(f[col])]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  /** Convierte lo escrito («ha long» o «#HaLong») en una etiqueta, o null. */
  function limpia(x) {
    const p = String(x || "").replace(/#/g, " ").split(/[^\p{L}\p{N}_]+/u).filter(Boolean);
    const t = p.length > 1 ? p.map(w => w[0].toUpperCase() + w.slice(1)).join("") : p[0] || "";
    return t && t.length <= 40 && !/^\d+$/.test(t) ? "#" + t : null;
  }
  /** {puestos: las que se ponen solas, ideas: las que solo se ofrecen}. Las genéricas nunca se ponen solas. */
  function sugerir({titulo = "", detalle = "", mas = "", idioma = "pt", extra = []}) {
    const es = idioma === "es", txt = plano([titulo, detalle, mas].join(" . "));
    const sitios = busca(SITIOS, txt, 1), temas = busca(TEMAS, txt, es ? 2 : 1), primera = l => l.map(x => x[0]), resto = l => l.flatMap(x => x.slice(1));
    const deTitulo = titulo.trim().length <= 24 ? limpia(titulo) : null;
    let buenas = unicos([...primera(sitios), ...extra, ...primera(temas), ...resto(temas), ...resto(sitios)]).filter(t => !GENERICAS.test(plano(t)));
    if (!buenas.length && deTitulo && !GENERICAS.test(plano(deTitulo))) buenas = [deTitulo];
    const lugares = detalle.split(/[,·]/).map(s => s.trim()).filter(s => /^\p{Lu}/u.test(s) && s.split(/\s+/).length <= 3 && !/\d/.test(s)).map(limpia);
    const generales = es ? ["#Vietnam", "#Viajes", "#Travel"] : ["#Vietname", "#Viagens", "#Travel"];
    const puestos = buenas.slice(0, MAX);
    return {puestos, ideas:unicos([...buenas.slice(MAX), ...lugares, deTitulo, ...generales]).filter(t => !tiene(puestos, t)).slice(0, 8)};
  }
  /** Texto con sus etiquetas al final, sin repetir las que ya lleve escritas. */
  function unir(texto, lista, obligadas = []) {
    let n = 0, t = String(texto || "").replace(RE, m => ++n > MAX ? "" : m).trim();
    const pon = unicos(lista).filter(x => !tiene(tags(t), x)).slice(0, Math.max(0, MAX - tags(t).length));
    pon.push(...obligadas.filter(x => !tiene([...tags(t), ...pon], x)));
    return pon.length ? (t ? t + "\n\n" : "") + pon.join(" ") : t;
  }
  /** Quita las etiquetas del final de un texto y las devuelve aparte. */
  function separar(texto) {
    const m = /(?:^|\s)((?:#[\p{L}\p{N}_]+\s*)+)$/u.exec(String(texto || ""));
    return m ? [texto.slice(0, m.index).trim(), tags(m[1])] : [String(texto || ""), []];
  }

  const css = document.createElement("style");
  css.textContent = `.ht-l{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}
.ht button{width:auto;margin:0;min-height:44px;padding:8px 14px;border-radius:99px;font:inherit;font-size:15px;font-weight:600;cursor:pointer;max-width:100%;overflow-wrap:anywhere}
.ht-p button{background:#F2B705;color:#0F3B3A;border:0}.ht-i button{background:none;color:#F7F9F8;border:1.5px solid #8FB5B0}.ht-i button:disabled{opacity:.45}
.ht p{font-size:14px;margin:8px 0 0}.ht-f{display:flex;gap:8px;align-items:stretch;margin-top:10px}
.ht-f input{flex:1 1 0;min-width:0;width:auto;margin:0;min-height:48px;font:inherit;font-size:16px;padding:8px 12px;border:0;border-radius:10px;background:#fff;color:#111}
.ht-f button{flex:none;border:0;border-radius:10px;background:#0A2B2A;color:#F7F9F8;min-height:48px}.ht button:focus-visible,.ht input:focus-visible{outline:3px solid #fff;outline-offset:2px}`;
  document.head.append(css);

  /** Editor de un vídeo. cambios = {mas:[], menos:[]} guarda lo que toca la persona, y se respeta aunque cambie el título. */
  function editor({cambios = {mas:[], menos:[]}, alCambiar = () => {}, nota = ""} = {}) {
    const el = (t, p, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h); return e; };
    let sug = {puestos:[], ideas:[]}, ahora = [];
    const puestas = el("div", {className:"ht-l ht-p"}), ideas = el("div", {className:"ht-l ht-i"}), rot = el("p", {textContent:"Otras ideas"}), info = el("p", {}), caja = el("input", {type:"text", placeholder:"Escribe otro", maxLength:80, autocapitalize:"off", autocomplete:"off", enterKeyHint:"done"});
    info.setAttribute("role", "status"); caja.setAttribute("aria-label", "Añadir un hashtag");
    const calcular = () => unicos([...sug.puestos.filter(t => !tiene(cambios.menos, t)), ...cambios.mas]).slice(0, MAX + cambios.mas.length);
    function pintar(aviso) {
      ahora = calcular();
      while (ahora.length > MAX) { const i = ahora.findLastIndex(t => !tiene(cambios.mas, t)); ahora.splice(i < 0 ? MAX : i, 1); }     // lo que añade la persona manda
      const lleno = ahora.length >= MAX;
      puestas.replaceChildren(...ahora.map(t => { const b = el("button", {type:"button", textContent:t + "  ✕", onclick:() => quitar(t)}); b.setAttribute("aria-label", "Quitar " + t); return b; }));
      const otras = unicos([...sug.ideas, ...sug.puestos, ...cambios.menos]).filter(t => !tiene(ahora, t));
      ideas.replaceChildren(...otras.map(t => { const b = el("button", {type:"button", textContent:"+ " + t, disabled:lleno, onclick:() => anadir([t])}); b.setAttribute("aria-label", "Añadir " + t); return b; }));
      rot.hidden = !otras.length;
      info.textContent = aviso || (!ahora.length ? "Este vídeo saldrá sin hashtags." : lleno ? `Van ${MAX}, el máximo. Quita uno para poner otro.` : "") || nota; info.hidden = !info.textContent;
      alCambiar(ahora);
    }
    function quitar(t) { cambios.mas = cambios.mas.filter(x => !igual(x, t)); if (!tiene(cambios.menos, t)) cambios.menos.push(t); pintar(); }
    function anadir(l) {
      const nuevas = unicos(l).filter(t => !tiene(ahora, t)), caben = nuevas.slice(0, MAX - ahora.length);
      for (const t of caben) { cambios.menos = cambios.menos.filter(x => !igual(x, t)); if (!tiene(cambios.mas, t)) cambios.mas.push(t); }
      pintar(caben.length < nuevas.length ? `No cabe ${nuevas.slice(caben.length).join(" ")}: el máximo es ${MAX}. Quita uno antes.` : "");
      return caben.length === nuevas.length;
    }
    function escrito() {
      const v = caja.value.trim(); if (!v) return;
      const l = (v.includes("#") ? v.split("#") : v.split(",")).map(limpia).filter(Boolean);
      if (!l.length) return pintar("Usa letras, por ejemplo: HoiAn");
      if (anadir(l)) caja.value = "";
    }
    caja.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); escrito(); } };
    const nodo = el("div", {className:"ht"}, puestas, rot, ideas, el("div", {className:"ht-f"}, caja, el("button", {type:"button", textContent:"Añadir", onclick:escrito})), info);
    return {nodo, valor:() => { escrito(); return [...ahora]; }, poner:d => { sug = sugerir(d); pintar(); },
      reiniciar:() => { cambios.mas = []; cambios.menos = []; caja.value = ""; }};
  }
  return {MAX, sugerir, limpia, unir, separar, editor};
})();
