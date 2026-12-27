// Sugerencias a partir del nombre del archivo: título, detalle, dibujo, música y sonido.
// Cada entrada: palabras que la activan, dibujo de formas.json, música y títulos en portugués y español.
const TEMAS = [
  ["perguica|preguica|perezoso|sloth", "perezoso", "Selva", ["Preguiças", "A preguiça sem pressa"], ["Perezosos", "El perezoso sin prisa"]],
  ["macaco|mono|monkey", "mono", "Selva", ["Macacos", "Macacos à solta"], ["Monos", "Monos en libertad"]],
  ["borboleta|mariposa|butterfl", "mariposa", "Selva", ["Borboletas", "Asas de cor"], ["Mariposas", "Alas de color"]],
  ["tucan|tucano|toucan", "tucan", "Selva", ["Tucano", "O tucano da selva"], ["Tucán", "El tucán de la selva"]],
  ["rana|sapo|frog", "rana", "Selva", ["Rã de olhos vermelhos"], ["Rana de ojos rojos"]],
  ["tartaruga|tortuga|turtle", "tortuga", "Playa relax", ["Tartarugas"], ["Tortugas"]],
  ["elefante|elephant", "elefante", "Selva", ["Elefantes"], ["Elefantes"]],
  ["bufalo|buffalo", "bufalo", "Aventura", ["Búfalos"], ["Búfalos"]],
  ["caranguejo|cangrejo|crab", "cangrejo", "Playa relax", ["Caranguejo"], ["Cangrejo"]],
  ["peixe|pez|peces|fish|mergulho|buceo|snorkel", "pez", "Playa relax", ["Debaixo de água"], ["Bajo el agua"]],
  ["tarantula|aranha|arana|spider", "exclama", "Selva", ["Tarântula", "Uma tarântula!"], ["Tarántula", "¡Una tarántula!"]],
  ["gato|cat", "gato", "Atardecer lo-fi", ["Gato viajante"], ["Gato viajero"]],
  ["cao|perro|dog", "perro", "Atardecer lo-fi", ["Amigo de quatro patas"], ["Amigo de cuatro patas"]],
  ["cascata|cascada|catarata|waterfall", "ola", "Selva", ["Cascata", "A cascata"], ["Cascada", "La cascada"]],
  ["vulcao|volcan|arenal|volcano", "volcan", "Viaje épico", ["O vulcão", "Vulcão Arenal"], ["El volcán", "Volcán Arenal"]],
  ["cacao|cacau|chocolate", "destello", "Mercado vivo", ["Do cacau ao chocolate", "Cacau"], ["Del cacao al chocolate", "Cacao"]],
  ["casado|comida|food|almoco|jantar|cena|prato|plato", "", "Playa relax", ["Comida típica", "À mesa"], ["Comida típica", "A la mesa"]],
  ["pho|banhmi|noodle|sopa", "pho", "Mercado vivo", ["Um bom pho"], ["Un buen pho"]],
  ["cafe|coffee|caphe", "cafe", "Atardecer lo-fi", ["Pausa para café"], ["Pausa para café"]],
  ["taco|tacos", "taco", "Mercado vivo", ["Tacos!"], ["¡Tacos!"]],
  ["coco", "coco", "Playa relax", ["Água de coco"], ["Agua de coco"]],
  ["abacaxi|ananas|pina|fruta|fruit", "pina", "Mercado vivo", ["Fruta fresca"], ["Fruta fresca"]],
  ["aviao|avion|voo|vuelo|flight|aeroporto|aeropuerto|janela", "avion", "Viaje épico", ["Lá em cima", "A voar"], ["Allá arriba", "Volando"]],
  ["tuktuk|tuk", "tuktuk", "Aventura", ["De tuk-tuk"], ["En tuk-tuk"]],
  ["moto|mota|motas|scooter", "moto", "Aventura", ["De mota", "Motas e mais motas"], ["En moto", "Motos y más motos"]],
  ["carro|carrinho|coche|car", "coche", "Aventura", ["Na estrada"], ["En la carretera"]],
  ["comboio|trem|tren|train", "tren", "Viaje épico", ["De comboio"], ["En tren"]],
  ["barco|boat|kayak|longtail", "barco", "Playa relax", ["Passeio de barco"], ["Paseo en barco"]],
  ["mapa|map", "pin", "Aventura", ["O mapa da viagem"], ["El mapa del viaje"]],
  ["templo|pagoda|temple|wat", "pagoda", "Atardecer lo-fi", ["O templo"], ["El templo"]],
  ["lanterna|linterna|farolillo|lantern", "linterna", "Atardecer lo-fi", ["Noite de lanternas"], ["Noche de farolillos"]],
  ["mercado|market|feira", "destello", "Mercado vivo", ["No mercado"], ["En el mercado"]],
  ["praia|playa|beach|mar", "palmera", "Playa relax", ["Dia de praia"], ["Día de playa"]],
  ["porsol|sunset|atardecer|amanhecer|sol", "sol", "Atardecer lo-fi", ["Pôr do sol"], ["Atardecer"]],
  ["noite|noche|night", "estrella", "Noche de ciudad", ["À noite"], ["De noche"]],
  ["selva|floresta|jungle|forest", "palmera", "Selva", ["Na selva"], ["En la selva"]],
  ["trilho|sendero|ruta|hike|trek|montanha|montana", "mochila", "Aventura", ["A caminhar"], ["De ruta"]],
];
// Lugares que se juntan con otra palabra: «macacos-praia» -> «Macacos na praia»
const EN = { praia: ["na praia", "en la playa"], playa: ["na praia", "en la playa"], selva: ["na selva", "en la selva"], rio: ["no rio", "en el río"],
  mercado: ["no mercado", "en el mercado"], noite: ["à noite", "de noche"], noche: ["à noite", "de noche"], mar: ["no mar", "en el mar"], templo: ["no templo", "en el templo"] };
const LIGA = { liberdade: "da Liberdade", libertad: "de la Libertad", fortuna: "La Fortuna" };
const TILDES = { perguisas: "preguiças", perguisa: "preguiça", preguicas: "preguiças", perguicas: "preguiças", vulcao: "vulcão", aviao: "avião", cafe: "café", pilao: "pilão", tarantula: "tarântula", tucan: "tucán", volcan: "volcán", ha: "Ha", hoi: "Hoi", an: "An", hanoi: "Hanói" };
const VIAJES = {
  "Costa Rica": ["bandera_cr", "costarica|puravida|arenal|monteverde|manuelantonio|tamarindo|fortuna", ["Pura vida!", "Selva e mar"], ["¡Pura vida!", "Selva y mar"]],
  "Vietnam": ["bandera", "vietnam|vietname|hanoi|saigon|hoian|danang|halong|sapa|hue|mekong|ninhbinh|phuquoc", ["Cheiros, cores e motas", "Vietname sem filtro"], ["Olores, colores y motos", "Vietnam sin filtros"]],
  "Tailandia": ["bandera_th", "tailandia|thailand|bangkok|phuket|chiangmai|krabi", ["Sorrisos e templos", "Ilhas de sonho"], ["Sonrisas y templos", "Islas de ensueño"]],
  "México": ["bandera_mx", "mexico|cancun|tulum|oaxaca|yucatan", ["Cor e sabor", "Ruínas e tacos"], ["Color y sabor", "Ruinas y tacos"]],
  "Rep. Dominicana": ["bandera_do", "dominicana|puntacana|samana|bavaro", ["Sol e merengue", "Mar turquesa"], ["Sol y merengue", "Mar turquesa"]],
  "España": ["bandera_es", "espana|spain|barcelona|madrid|sevilla", ["Um passeio por Espanha"], ["De paseo por España"]],
  "Portugal": ["bandera_pt", "portugal|lisboa|porto|algarve", ["Saudade"], ["Con saudade"]],
};
// Músicas propias de cada país: [animada, más tranquila]. Salen de tools/generar_musica_paises.py
const TIPICAS = {"Costa Rica": ["Marimba tica", "Calipso del Caribe"], "Vietnam": ["Bambú y arrozales", "Cítara de Hanoi"], "Tailandia": ["Fiesta de Isan", "Templo de Bangkok"], "México": ["Mariachi en la plaza", "Son jarocho"], "Rep. Dominicana": ["Merengue del barrio", "Bachata de noche"], "España": ["Pasodoble al sol", "Rumba flamenca"], "Portugal": ["Vira do Minho", "Fado de Lisboa"]};
const TRANQUILAS = ["Playa relax", "Atardecer lo-fi", "Selva", "Viaje épico"];
const NOMBRE_PT = { Vietnam: "Vietname", Tailandia: "Tailândia" };
const plano = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const mayus = s => s ? s[0].toUpperCase() + s.slice(1) : s;

function palabras(archivo) {
  const base = archivo.replace(/\.[^.]+$/, "").replace(/([a-zà-ÿ])([A-Z])/g, "$1 $2");
  return base.split(/[^\p{L}]+/u).filter(p => p.length > 1 && !/^(img|vid|dsc|dscn|mov|pxl|video|foto|photo|image|whatsapp|wa|gopr|gh|dji|screenshot|copia|copy|final|mp|hd|at|trim)$/i.test(p));
}
function detectarViaje(archivos) {
  const t = archivos.map(a => plano(a).replace(/[^a-z]/g, "")).join(" ");
  return Object.keys(VIAJES).find(v => new RegExp(VIAJES[v][1]).test(t)) || null;
}
/** Devuelve las opciones de cada lista; la primera es la elegida por defecto. */
function sugerir(archivo, viaje, anio, idioma) {
  const i = idioma === "es" ? 1 : 0, ps = palabras(archivo), pl = ps.map(plano);
  const [bandera, , ...frases] = VIAJES[viaje] || ["pin", "", ["Diário de viagem"], ["Diario de viaje"]];
  const pais = !VIAJES[viaje] ? (i ? "Mi viaje" : "A minha viagem") : i ? viaje : NOMBRE_PT[viaje] || viaje;
  const temas = TEMAS.map(t => [pl.findIndex(p => new RegExp("^(" + t[0] + ")(s|es)?$").test(TILDES[p] ? plano(TILDES[p]) : p)), t]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const titulos = [];
  if (temas.length && ps.length > 1) {
    const ult = pl[pl.length - 1], primero = temas[0][3 + i][0];
    if (EN[ult] && pl.length === 2) titulos.push(primero + " " + EN[ult][i]);
    else if (LIGA[ult] && pl.length === 2) titulos.push(primero + " " + LIGA[ult]);
  }
  // si todas las palabras son temas o lugares, el título hecho queda mejor que juntar las palabras
  const todo = temas.length && ps.length > 1 && pl.every(p => new RegExp(VIAJES[viaje]?.[1] || "^$").test(p) || TEMAS.some(t => new RegExp("^(" + t[0] + ")(s|es)?$").test(p)));
  if (todo && !titulos.length) titulos.push(temas[0][3 + i][0]);
  if (ps.length && !todo && !(i && temas.length)) titulos.push(mayus(ps.map((p, k) => TILDES[pl[k]] || p.toLowerCase()).join(" ")));
  temas.forEach(t => titulos.push(...t[3 + i]));
  const sinNombre = !titulos.length;
  if (sinNombre) titulos.push(pais);
  titulos.push(...(i ? ["Momentos de " + pais] : ["Momentos: " + pais]));
  const unicos = l => [...new Map(l.map(x => [plano(x).trim(), x])).values()];
  const dibujos = unicos([...temas.map(t => t[1]).filter(Boolean), bandera, "camara", "corazon"]);
  const habla = pl.some(p => /^(explica|conta|cuenta|historia|entrevista|fala|habla|voz|guia)/.test(p));
  return {
    sinNombre,
    titulo: unicos(titulos).slice(0, 6),
    detalle: unicos([`${pais} ${anio}`, ...frases[i], pais]),
    dibujo: dibujos,
    // la típica del país: la tranquila para playa, naturaleza o paisajes, la animada para lo demás; si no se sabe qué es, se alternan
    musica: TIPICAS[viaje] ? TIPICAS[viaje][temas[0] ? +TRANQUILAS.includes(temas[0][2]) : [...archivo].reduce((s, c) => s + c.charCodeAt(0), 0) % 2] : temas[0] ? temas[0][2] : "Aventura",
    sonido: habla ? "mezcla" : "musica",
  };
}
