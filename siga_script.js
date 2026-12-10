//#region DATA – Personagens / Locais
/* ============================================================
   DATA – Personagens / Locais
============================================================ */

// 1. PERSONAGENS_BASE armazena os "templates" dos personagens que serão adaptados dinamicamente para os locais no mapa.
const PERSONAGENS_BASE = {
  verdinho: {
    id: 'verdinho',
    name: 'Verdinho',
    full: 'Verdinho, a Criatura da Floresta',
    emoji: '🌿',
    img: 'imgs/verde.png',
    avatar: 'imgs/avatares/verde_avatar.png',
    marker: 'imgs/avatares/verde_avatar.png',
    color: '#4FB85C',
    xp: 30,
    rarity: '⭐⭐',
    lore: 'Escondido entre as árvores centenárias do parque, Verdinho cuida de cada folha, raiz e bichinho. Ele aparece para crianças que respeitam a natureza. Se você encontrar lixo no parque, pegue-o — Verdinho vai te dar uma bênção verde especial! 🌱🍃',
    qid: 'parqueCentral',
    model3d: 'Verde3D.glb'
  },

  sabidino: {
    id: 'sabidino',
    name: 'Sabidino',
    full: 'Professor Sabidino',
    emoji: '🦖',
    img:'imgs/sabidino.png',
    avatar: 'imgs/avatares/sabidino_avatar.png',
    marker: 'imgs/avatares/sabidino_avatar.png',
    cluster: true,
    clusterDistance: 72,
    color:'#00CEC9',
    xp:60,
    rarity:'⭐⭐⭐',
    lore:'Sabidino é um mini dinossauro cientista que vive cercado de experiências malucas! Ele constrói foguetes, faz poções coloridas e ensina ciência para todas as crianças do SIGA Kids. Seu laboratório vive soltando fumaça brilhante! 🔬🚀',
    qid:'sabina',
    model3d:'3D/little_dino_scientist.glb'
  }
  
};

// 2. Cada personagem guarda seus próprios pontos em PERSONAGENS_BASE[personagemKey].pontos.
// Assim PERSONAGENS_BASE passa a ser a fonte principal dos personagens e das localizações.
Object.entries(PERSONAGENS_BASE).forEach(([key, personagem]) => {
  personagem.characterKey = key;
  if (!Array.isArray(personagem.pontos)) personagem.pontos = [];
});

function getPersonagemBase(characterKey) {
  return PERSONAGENS_BASE[characterKey] || null;
}

function getPersonagensEntries() {
  return Object.entries(PERSONAGENS_BASE);
}

function getCharacterLocs(characterKey) {
  const personagem = getPersonagemBase(characterKey);
  if (!personagem || !Array.isArray(personagem.pontos)) return [];
  return personagem.pontos;
}

function getAllLocs() {
  return getPersonagensEntries().flatMap(([characterKey, personagem]) => {
    const pontos = Array.isArray(personagem.pontos) ? personagem.pontos : [];
    pontos.forEach(loc => {
      loc.characterKey = loc.characterKey || characterKey;
    });
    return pontos;
  });
}

function findLocById(id) {
  return getAllLocs().find(loc => loc.id === id) || null;
}

function getLocCharacterKey(loc) {
  return loc?.characterKey || null;
}

const QUIZZES = {
  billings: [
    { q:'O que devemos evitar jogar na Represa Billings?', o:['Lixo e plástico','Barquinhos de papel','Peixes','Folhas'], a:0 },
    { q:'Para que serve a água da Billings?', o:['Só para nadar','Abastecer cidades','Pintar ruas','Apagar estrelas'], a:1 },
    { q:'Qual personagem protege as águas da Billings?', o:['Ferão','Pérola','Gustão','Cacá'], a:1 },
    { q:'Qual atitude ajuda a preservar represas?', o:['Economizar água','Jogar óleo na pia','Desmatar árvores','Poluir rios'], a:0 },
    { q:'A Billings é uma...', o:['Montanha','Represa','Floresta','Rodovia'], a:1 }
  ],
  paranapiacaba: [
    { q:'Paranapiacaba ficou famosa por causa da sua antiga...', o:['Estação de trem','Fábrica de doces','Pirâmide','Porto marítimo'], a:0 },
    { q:'O que aparece bastante em Paranapiacaba?', o:['Areia do deserto','Neve','Neblina','Vulcões'], a:2 },
    { q:'Qual personagem vive na neblina de Paranapiacaba?', o:['Pérola','Sabidino','Gustão','Andrezinho'], a:2 },
    { q:'Qual meio de transporte marcou a história de Paranapiacaba?', o:['Submarino','Trem','Avião','Foguete'], a:1 },
    { q:'Paranapiacaba fica em uma região de...', o:['Serra','Deserto','Pantanal','Praia'], a:0 }
  ],
  sabina: [
    { q:'O que podemos aprender na Sabina?', o:['Somente futebol','Ciência e natureza','Somente culinária','Corrida de carros'], a:1 },
    { q:'Qual personagem vive fazendo experimentos?', o:['Sabidino','Ferão','Pérola','Celeste'], a:0 },
    { q:'Qual animal famoso pode ser visto na Sabina?', o:['Pinguins','Girafas','Leões','Elefantes'], a:0 },
    { q:'O que um planetário mostra?', o:['Dinossauros','Planetas e estrelas','Peixes','Carros'], a:1 },
    { q:'A ciência ajuda as pessoas a...', o:['Entender o mundo','Dormir mais rápido','Virar super-herói','Parar o tempo'], a:0 }
  ],
  pedroso: [
    { q:'Qual floresta existe na região do Pedroso?', o:['Mata Atlântica','Taiga','Tundra','Savana'], a:0 },
    { q:'Quem protege a floresta do Pedroso?', o:['Ferão','Pedrinho','Andrezinho','Fumaçinha'], a:1 },
    { q:'O que devemos fazer nas trilhas?', o:['Respeitar a natureza','Jogar lixo','Quebrar árvores','Fazer fogueira'], a:0 },
    { q:'Qual destes animais vive na Mata Atlântica?', o:['Panda','Camelo','Capivara','Pinguim-do-gelo'], a:2 },
    { q:'Por que as árvores são importantes?', o:['Produzem oxigênio','Poluem rios','Criam fumaça','Secam lagos'], a:0 }
  ],
  parqueCentral: [
    { q:'Qual personagem passeia pelo Parque Central?', o:['Cacá','Gustão','Pérola','RecicloMax'], a:0 },
    { q:'O que podemos fazer em parques urbanos?', o:['Descansar e brincar','Jogar lixo','Destruir plantas','Fechar trilhas'], a:0 },
    { q:'Qual animal inspirou a personagem Cacá?', o:['Tigre','Capivara','Urso','Raposa'], a:1 },
    { q:'Parques ajudam a cidade a ter...', o:['Mais fumaça','Mais natureza','Mais trânsito','Mais poluição'], a:1 },
    { q:'O que devemos fazer após um piquenique?', o:['Deixar lixo na grama','Limpar o local','Queimar embalagens','Jogar restos no lago'], a:1 }
  ],
  centro: [
    { q:'Qual personagem conhece todas as ruas do centro?', o:['Ferão','Pérola','Lumi','Celeste'], a:0 },
    { q:'Santo André ficou conhecida pelas...', o:['Pirâmides','Indústrias','Geleiras','Cavernas'], a:1 },
    { q:'O que encontramos no centro histórico?', o:['Histórias antigas','Dinossauros vivos','Vulcões','Castelos mágicos'], a:0 },
    { q:'O que é uma prefeitura?', o:['Parque aquático','Governo da cidade','Museu espacial','Cinema'], a:1 },
    { q:'O Grande ABC foi importante para...', o:['A indústria brasileira','A criação da lua','A neve','Os vulcões'], a:0 }
  ],
  museu: [
    { q:'O que um museum guarda?', o:['Memórias e objetos históricos','Somente brinquedos','Animais selvagens','Comidas'], a:0 },
    { q:'Quem protege as memórias de Santo André?', o:['Gaiarso','Sabidino','Cacá','Pérola'], a:0 },
    { q:'Fotografias antigas ajudam a...', o:['Conhecer o passado','Parar o tempo','Criar terremotos','Fazer chover'], a:0 },
    { q:'Qual objeto ajuda a estudar lugares antigos?', o:['Mapa','Videogame','Patins','Capacete espacial'], a:0 },
    { q:'Museus ajudam as pessoas a...', o:['Esquecer histórias','Aprender história','Dormir mais','Virar robôs'], a:1 }
  ],
  estadio: [
    { q:'Qual esporte é jogado no estádio?', o:['Basquete','Futebol','Surf','Tênis de mesa'], a:1 },
    { q:'Quem é o craque mascote do estádio?', o:['Andrezinho','Gustão','Pedrinho','Sabidino'], a:0 },
    { q:'O que um time precisa para vencer?', o:['Trabalho em equipe','Bagunça','Poluição','Desrespeito'], a:0 },
    { q:'Onde a torcida assiste aos jogos?', o:['Na arquibancada','Na floresta','No oceano','Na estação'], a:0 },
    { q:'Qual destes itens é usado no futebol?', o:['Bola','Raquete','Prancha','Capacete espacial'], a:0 }
  ]
};

const SCRAMBLES = [
  {word:'PARANAPIACABA', hint:'A vila da neblina do Gastão 👻'},
  {word:'BILLINGS', hint:'Represa protegida pela Pérola 🧜‍♀️'},
  {word:'SABINA', hint:'Laboratório do Sabidino 🦖'},
  {word:'PEDROSO', hint:'Floresta protegida pela Lumi 🐟'},
  {word:'CAPIVARA', hint:'Animal favorito da Cacá 🦫'},
  {word:'FERROVIA', hint:'Os trilhos históricos de Paranapiacaba 🚂'},
  {word:'RECICLAGEM', hint:'Ajuda o planeta ♻️'},
  {word:'MUSEU', hint:'Lugar cheio de memórias 📚'},
  {word:'FUTEBOL', hint:'Esporte do Andrezinho ⚽'},
  {word:'CIENCIA', hint:'O que Sabidino ama ensinar 🔬'},
  {word:'NATUREZA', hint:'Precisamos proteger 🌿'},
  {word:'AVENTURA', hint:'O que acontece no SIGA Kids 🗺️'}
];  

const TAP_E = ['👻','🌿','🧜‍♀️','🤖','🦜','🧚','⭐','🌟','🎯','🎪','🍎','🎈','🎀','🐦','🐸'];
//#endregion

//#region STATE
/* ============================================================
   STATE
============================================================ */
let S = {name:'',xp:0,level:1,coins:0,found:[],places:0};
try { const sv=JSON.parse(localStorage.getItem('sigakids')||'{}'); Object.assign(S,sv); } catch(e){}

function saveS() { try{localStorage.setItem('sigakids',JSON.stringify(S));}catch(e){} }

//#endregion

//#region LAYERS
/* ============================================================
   LAYERS E ADAPTAÇÃO DINÂMICA DE PERSONAGENS
============================================================ */
function setInitialLayers() {
  var layer_limite_municipal = setLayerLimiteMunicipal();
  map.addLayer(layer_limite_municipal);

  // 1. PARQUES - VERDINHO
  carregarCamadaPersonagens(carregarParques(), 'verdinho');

  // 2. ESCOLAS ESTADUAIS E MUNICIPAIS - SABIDINO
  carregarCamadaPersonagens(carregarEscolas(), 'sabidino');
}

function carregarCamadaPersonagens(camada, personagemKey) {
  if (!camada) return;
  camada.setVisible(true);
  map.addLayer(camada);

  camada.getSource().on('change', function () {
    if (camada.getSource().getState() === 'ready') {
      var features = camada.getSource().getFeatures();

      // Flag para impedir que processe a camada repetidas vezes
      if (!camada.processed) {
        camada.processed = true;

        features.forEach(function(feature) {
          adicionarPersonagemLocalizacao(feature, personagemKey);
        });

        // Removendo a camada visual de polígonos/pontos do OpenLayers para deixar apenas os overlays com os ícones
        map.removeLayer(camada);
        criarMarcadores();
        renderCharacterPanel();
        if (selectedCharacterKey === personagemKey) fitToCharacterPoints(selectedCharacterKey);

        // Atualiza a tela de Coleção caso ela já esteja aberta
        if (activePanel === 'colpanel') renderCol();
      }
    }
  });
}

function adicionarPersonagemLocalizacao(feature, personagemKey) {
  const template = PERSONAGENS_BASE[personagemKey];
  if (!template) return;

  const center3857 = ol.extent.getCenter(feature.getGeometry().getExtent());
  const [lng, lat] = ol.proj.toLonLat(center3857);

  // Procura diferentes propriedades do GeoJSON, cobrindo Parques, Escolas, Lagos, Centros, etc.
  const nomeFeicao = feature.get('NOM_ESCOLA') || feature.get('ESCOLA') || feature.get('NOM_PARQUE') || feature.get('NOM_EQUIPAMENTO') || feature.get('name') || feature.NOM_PARQUE || feature.NOM_ESCOLA || 'Local Desconhecido';

  // Slug limpa acentos e espaços para criar um ID único na base de dados
  const slug = nomeFeicao.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
  const uniqueId = `${personagemKey}-${slug}`;

  if (!Array.isArray(template.pontos)) template.pontos = [];

  // PROTEÇÃO 1 CONTRA DUPLICATAS DE DADOS: se a criatura com este ID específico já estiver nos pontos do personagem, pula!
  if (template.pontos.some(l => l.id === uniqueId)) return;

  const novaInstancia = {
    id: uniqueId,
    characterKey: personagemKey,
    name: template.name,
    full: `${template.name} (${nomeFeicao})`,
    emoji: template.emoji,
    img: template.img,
    avatar: template.avatar || template.img,
    marker: template.marker || template.avatar || template.img,
    loc: nomeFeicao,
    coords: [lng, lat],
    color: template.color,
    xp: template.xp,
    rarity: template.rarity,
    lore: template.lore,
    qid: template.qid,
    model3d: template.model3d
  };

  template.pontos.push(novaInstancia);
}
//#endregion

/* ============================================================
   MAP SETUP
============================================================ */
//#region MAP SETUP
// Inicializa o mapa chamando diretamente a fonte local do OpenLayers (OSM) para maior estabilidade
const map = new ol.Map({
  target:'map',
  layers: [
    new ol.layer.Tile({ source: new ol.source.OSM() })
  ],
  view: new ol.View({
    center: ol.proj.fromLonLat([-46.528,-23.664]),
    zoom:13, minZoom:11, maxZoom:18,
  }),
  controls: ol.control.defaults({zoom:false, attribution:false}),
});

const markerEls = {};
let selectedCharacterKey = null;

/* ============================================================
   CLUSTERS
   - Não altera o estilo dos ícones HTML existentes (.pm/.pb/.marker-avatar/.pn).
   - Personagens clusterizados continuam tendo marcadores HTML criados normalmente.
   - Em zoom baixo: mostra camada clusterizada.
   - Em zoom alto: esconde cluster e mostra os mesmos ícones HTML do Verdinho.
============================================================ */
const CLUSTER_HTML_MARKER_ZOOM = 16;
const CLUSTER_ZOOM_TOLERANCE = 0.15;
const characterClusterLayers = {};
let clusterHandlersInitialized = false;
const openedClusterLocIdsByCharacter = {}; // characterKey -> Set(ids) abertos via clique no cluster
let lastClusterZoom = null;
let ignoreClusterZoomOutUntil = 0;

function isClusteredCharacter(characterKey) {
  return !!getPersonagemBase(characterKey)?.cluster;
}

function rebuildCharacterClusterLayer(characterKey) {
  const personagem = getPersonagemBase(characterKey);
  if (!personagem || !isClusteredCharacter(characterKey)) return;

  if (characterClusterLayers[characterKey]) {
    map.removeLayer(characterClusterLayers[characterKey]);
    delete characterClusterLayers[characterKey];
  }

  const features = getCharacterLocs(characterKey).map(loc => {
    const feature = new ol.Feature({
      geometry: new ol.geom.Point(ol.proj.fromLonLat(loc.coords)),
      loc
    });
    feature.setId(loc.id);
    return feature;
  });

  const vectorSource = new ol.source.Vector({ features });
  const clusterSource = new ol.source.Cluster({
    distance: personagem.clusterDistance || 72,
    source: vectorSource
  });

  const clusterLayer = new ol.layer.Vector({
    source: clusterSource,
    visible: false,
    zIndex: 90,
    style: feature => getClusterStyle(feature, personagem)
  });

  clusterLayer.set('clusterCharacterKey', characterKey);
  map.addLayer(clusterLayer);
  characterClusterLayers[characterKey] = clusterLayer;
  atualizarVisibilidadeMarcadores();
}

function rebuildAllCharacterClusterLayers() {
  getPersonagensEntries().forEach(([characterKey]) => {
    if (isClusteredCharacter(characterKey)) rebuildCharacterClusterLayer(characterKey);
  });
  initClusterHandlers();
}


function getOpenedClusterLocIds(characterKey) {
  if (!openedClusterLocIdsByCharacter[characterKey]) {
    openedClusterLocIdsByCharacter[characterKey] = new Set();
  }
  return openedClusterLocIdsByCharacter[characterKey];
}

function openClusterAsHtmlMarkers(characterKey, clusteredFeatures) {
  // Evita que a animação de abertura do cluster seja interpretada como zoom-out.
  ignoreClusterZoomOutUntil = performance.now() + 900;

  const ids = getOpenedClusterLocIds(characterKey);

  clusteredFeatures.forEach(f => {
    const loc = f.get('loc');
    if (loc?.id) ids.add(loc.id);
  });

  const layer = characterClusterLayers[characterKey];
  if (layer) layer.changed();
  atualizarVisibilidadeMarcadores();
}

function resetOpenedClusterHtmlMarkers(characterKey = null) {
  if (characterKey) {
    delete openedClusterLocIdsByCharacter[characterKey];
  } else {
    Object.keys(openedClusterLocIdsByCharacter).forEach(key => {
      delete openedClusterLocIdsByCharacter[key];
    });
  }
}


function handleClusterZoomOutRecluster() {
  const zoom = map.getView().getZoom() || 0;
  const now = performance.now();

  if (
    lastClusterZoom !== null &&
    zoom < lastClusterZoom - 0.06 &&
    now > ignoreClusterZoomOutUntil
  ) {
    // Ao aplicar zoom-out, pontos que tinham sido abertos por clique voltam a ser clusters.
    resetOpenedClusterHtmlMarkers();
    Object.values(characterClusterLayers).forEach(layer => layer.changed());
  }

  lastClusterZoom = zoom;
}

function getClusterStyle(feature, personagem) {
  const clustered = feature.get('features') || [];
  const count = clustered.length;

  // Evita o "terceiro estilo": quando o cluster se separa em um único ponto,
  // a camada de cluster não desenha nada. O ponto individual será mostrado somente
  // pelo marcador HTML original (.pm/.pb/.marker-avatar/.pn), igual ao Verdinho.
  if (count <= 1) return [];

  const characterKey = personagem.characterKey || personagem.id;
  const openedIds = getOpenedClusterLocIds(characterKey);
  const allClusterPointsAlreadyOpened = clustered.every(f => {
    const loc = f.get('loc');
    return loc?.id && openedIds.has(loc.id);
  });

  // Se esse grupo já foi clicado, quem aparece são os marcadores HTML originais.
  // Assim não existe estilo intermediário nem cluster vazio.
  if (allClusterPointsAlreadyOpened) return [];

  const isGroup = true;
  const color = personagem.color || '#00CEC9';
  const cacheKey = `${personagem.id}-${count}`;

  if (!getClusterStyle.cache) getClusterStyle.cache = {};
  if (getClusterStyle.cache[cacheKey]) return getClusterStyle.cache[cacheKey];

  const radius = isGroup ? Math.min(32 + Math.log(count + 1) * 7, 52) : 30;
  const styles = [
    new ol.style.Style({
      image: new ol.style.Circle({
        radius: radius + 5,
        fill: new ol.style.Fill({ color: 'rgba(255,255,255,0.94)' }),
        stroke: new ol.style.Stroke({ color, width: 5 })
      })
    }),
    new ol.style.Style({
      image: new ol.style.Icon({
        src: personagem.marker || personagem.avatar || personagem.img,
        crossOrigin: 'anonymous',
        scale: 0.13,
        anchor: [0.5, 0.5]
      })
    })
  ];

  if (isGroup) {
    styles.push(
      new ol.style.Style({
        text: new ol.style.Text({
          text: String(count),
          font: '900 16px Nunito, Arial, sans-serif',
          offsetX: radius - 5,
          offsetY: -radius + 8,
          padding: [4, 7, 4, 7],
          fill: new ol.style.Fill({ color: '#ffffff' }),
          stroke: new ol.style.Stroke({ color: '#123', width: 3 }),
          backgroundFill: new ol.style.Fill({ color }),
          backgroundStroke: new ol.style.Stroke({ color: '#ffffff', width: 3 })
        })
      }),
      new ol.style.Style({
        text: new ol.style.Text({
          text: 'turminha',
          font: '900 11px Nunito, Arial, sans-serif',
          offsetY: radius + 15,
          fill: new ol.style.Fill({ color: '#1A1A2E' }),
          stroke: new ol.style.Stroke({ color: '#ffffff', width: 4 })
        })
      })
    );
  }

  getClusterStyle.cache[cacheKey] = styles;
  return styles;
}


function getSingleClusterLocIds(characterKey) {
  const layer = characterClusterLayers[characterKey];
  const source = layer?.getSource?.();
  const singles = new Set();
  if (!source) return singles;

  source.getFeatures().forEach(clusterFeature => {
    const clustered = clusterFeature.get('features') || [];
    if (clustered.length === 1) {
      const loc = clustered[0].get('loc');
      if (loc?.id) singles.add(loc.id);
    }
  });

  return singles;
}

function hasGroupedClusters(characterKey) {
  const layer = characterClusterLayers[characterKey];
  const source = layer?.getSource?.();
  if (!source) return false;

  return source.getFeatures().some(clusterFeature => {
    const clustered = clusterFeature.get('features') || [];
    return clustered.length > 1;
  });
}

function initClusterHandlers() {
  if (clusterHandlersInitialized) return;
  clusterHandlersInitialized = true;

  map.getView().on('change:resolution', () => {
    handleClusterZoomOutRecluster();
    atualizarVisibilidadeMarcadores();
  });

  // Garante que, assim que o OpenLayers recalcular os clusters no fim do movimento,
  // os pontos que viraram clusters de 1 item apareçam imediatamente como HTML original.
  map.on('moveend', () => {
    handleClusterZoomOutRecluster();
    atualizarVisibilidadeMarcadores();
  });

  map.on('pointermove', function(evt) {
    if (evt.dragging) return;

    let overCluster = false;
    map.forEachFeatureAtPixel(evt.pixel, function(feature, layer) {
      if (layer && layer.get('clusterCharacterKey')) {
        overCluster = true;
        return true;
      }
    }, { hitTolerance: 8 });

    map.getTargetElement().style.cursor = overCluster ? 'pointer' : '';
  });

  map.on('singleclick', function(evt) {
    let handled = false;

    map.forEachFeatureAtPixel(evt.pixel, function(feature, layer) {
      if (handled || !layer || !layer.get('clusterCharacterKey')) return;

      const characterKey = layer.get('clusterCharacterKey');
      const personagem = getPersonagemBase(characterKey);
      const clustered = feature.get('features') || [];
      if (!clustered.length) return;

      handled = true;

      if (clustered.length === 1) {
        const loc = clustered[0].get('loc');
        if (loc) openLocModal(loc);
        return;
      }

      // Mostra imediatamente os marcadores HTML originais do grupo clicado.
      openClusterAsHtmlMarkers(characterKey, clustered);

      const extent = ol.extent.createEmpty();
      clustered.forEach(f => ol.extent.extend(extent, f.getGeometry().getExtent()));

      const view = map.getView();
      view.fit(extent, {
        padding: [120, 60, 130, 260],
        maxZoom: CLUSTER_HTML_MARKER_ZOOM,
        duration: 650
      });

      // Após o fit, mostra imediatamente os pontos que deixaram de estar agrupados,
      // usando os marcadores HTML originais.
      setTimeout(atualizarVisibilidadeMarcadores, 680);

      toast(`📚 Turminha do ${personagem?.name || 'personagem'}: ${clustered.length} pontos!`, personagem?.color || '#00CEC9');
    }, { hitTolerance: 8 });
  });
}

function ensureCharacterPanel() {
  if (!document.getElementById('char-sidebar')) {
    document.body.insertAdjacentHTML('beforeend', `
      <aside id="char-sidebar" aria-label="Personagens do mapa">
        <div class="char-sidebar-title">Personagens</div>
        <div class="char-sidebar-subtitle">Escolha um personagem para ver seus pontos no mapa.</div>
        <div id="char-list"></div>
        <button id="char-clear" type="button" onclick="clearCharacterSelection()">Ocultar pontos</button>
      </aside>
    `);
  }
}

function renderCharacterPanel() {
  ensureCharacterPanel();
  const list = document.getElementById('char-list');
  if (!list) return;

  list.innerHTML = getPersonagensEntries().map(([key, ch]) => {
    const count = getCharacterLocs(key).length;
    const active = selectedCharacterKey === key;
    const labelCount = count ? `${count} ponto${count === 1 ? '' : 's'}` : 'carregando...';

    return `
      <button
        type="button"
        class="char-card ${active ? 'active' : ''}"
        style="--char-color:${ch.color}"
        onclick="selectCharacter('${key}')"
        aria-pressed="${active ? 'true' : 'false'}"
      >
        <div class="char-avatar">
          <img src="${ch.avatar || ch.marker || ch.img}" alt="${ch.name}">
        </div>
        <div class="char-info">
          <div class="char-name">${ch.name}</div>
          <div class="char-full">${ch.full || ''}</div>
          <div class="char-count">📍 ${labelCount}</div>
        </div>
      </button>`;
  }).join('');

  const clearBtn = document.getElementById('char-clear');
  if (clearBtn) clearBtn.style.display = selectedCharacterKey ? 'block' : 'none';
}

function selectCharacter(characterKey) {
  selectedCharacterKey = characterKey;
  resetOpenedClusterHtmlMarkers();
  lastClusterZoom = map.getView().getZoom() || null;
  atualizarVisibilidadeMarcadores();
  renderCharacterPanel();

  const ch = getPersonagemBase(characterKey);
  const count = fitToCharacterPoints(characterKey);

  if (count) {
    toast(`${ch?.emoji || '📍'} ${ch?.name || 'Personagem'}: ${count} ponto${count === 1 ? '' : 's'} no mapa!`, ch?.color || '#4ECDC4');
  } else {
    toast(`⏳ Carregando pontos de ${ch?.name || 'personagem'}...`, ch?.color || '#4ECDC4');
  }
}

function clearCharacterSelection() {
  selectedCharacterKey = null;
  resetOpenedClusterHtmlMarkers();
  lastClusterZoom = map.getView().getZoom() || null;
  atualizarVisibilidadeMarcadores();
  renderCharacterPanel();
  toast('👈 Escolha um personagem para mostrar os pontos.', '#4ECDC4');
}

function atualizarVisibilidadeMarcadores() {
  const zoom = map.getView().getZoom() || 0;
  const singleClusterIdsByCharacter = {};

  Object.keys(characterClusterLayers).forEach(characterKey => {
    singleClusterIdsByCharacter[characterKey] = getSingleClusterLocIds(characterKey);
  });

  getAllLocs().forEach(loc => {
    const el = markerEls[loc.id];
    if (!el) return;

    const characterKey = getLocCharacterKey(loc);
    const isSelected = selectedCharacterKey && characterKey === selectedCharacterKey;
    const isClustered = isClusteredCharacter(characterKey);
    const openedAsSingle = isClustered && singleClusterIdsByCharacter[characterKey]?.has(loc.id);
    const openedByClick = isClustered && getOpenedClusterLocIds(characterKey).has(loc.id);

    // Não mexe no estilo do ícone. Só liga/desliga a exibição:
    // - sem cluster: mostra quando selecionado;
    // - com cluster agrupado: fica escondido;
    // - quando clica num cluster: mostra imediatamente os HTML originais daquele grupo;
    // - quando o cluster abre e aquele ponto vira cluster de 1 item: mostra o HTML original imediatamente;
    // - no zoom alto: mostra todos os HTML originais.
    const show = !!isSelected && (
      !isClustered ||
      openedByClick ||
      openedAsSingle ||
      zoom >= CLUSTER_HTML_MARKER_ZOOM - CLUSTER_ZOOM_TOLERANCE
    );

    el.style.display = show ? '' : 'none';
  });

  Object.entries(characterClusterLayers).forEach(([characterKey, layer]) => {
    // Importante: não usar hasGroupedClusters() aqui para decidir se a layer aparece.
    // Em alguns momentos o ol.source.Cluster ainda não recalculou as features e isso
    // fazia a camada ficar invisível antes mesmo de renderizar.
    // O próprio getClusterStyle() já esconde clusters de 1 ponto ou grupos abertos.
    const showCluster =
      selectedCharacterKey === characterKey &&
      zoom < CLUSTER_HTML_MARKER_ZOOM - CLUSTER_ZOOM_TOLERANCE;

    layer.setVisible(showCluster);
    if (showCluster) layer.changed();
  });
}

function fitToCharacterPoints(characterKey) {
  const locs = getCharacterLocs(characterKey);
  if (!locs.length) return 0;

  if (locs.length === 1) {
    map.getView().animate({
      center: ol.proj.fromLonLat(locs[0].coords),
      zoom: 16,
      duration: 700
    });
    return locs.length;
  }

  const xs = [];
  const ys = [];
  locs.forEach(loc => {
    const [x, y] = ol.proj.fromLonLat(loc.coords);
    xs.push(x);
    ys.push(y);
  });

  const extent = [
    Math.min(...xs),
    Math.min(...ys),
    Math.max(...xs),
    Math.max(...ys)
  ];

  map.getView().fit(extent, {
    padding: [120, 60, 130, 260],
    maxZoom: isClusteredCharacter(characterKey) ? CLUSTER_HTML_MARKER_ZOOM - 1 : 16,
    duration: 700
  });

  return locs.length;
}

function criarMarcadores(){
  getAllLocs().forEach(loc => {
    // PROTEÇÃO 2 CONTRA DUPLICATAS VISUAIS NO MAPA: se o marcador/overlay para este exacto ID já existe, não adiciona outro!
    if (markerEls[loc.id]) return;

    const el = document.createElement('div');
    el.className = 'pm ' + (S.found.includes(loc.id) ? 'found' : 'undiscovered');
    el.style.color = loc.color;
    el.innerHTML = `<div class="pb" style="border-color:${loc.color}">
      <img src="${loc.marker || loc.avatar || loc.img}" alt="${loc.name}" class="marker-avatar">
      <div class="pn">${loc.name}</div>
    </div>`;
    el.addEventListener('click', () => openLocModal(loc));    

    const ov = new ol.Overlay({
      element: el,
      position: ol.proj.fromLonLat(loc.coords),
      positioning: 'bottom-center',
      stopEvent: true,
    });
    map.addOverlay(ov);
    markerEls[loc.id] = el;  
  });
  rebuildAllCharacterClusterLayers();
  atualizarVisibilidadeMarcadores();
}
//#endregion


//#region PANELS
/* ============================================================
   PANELS
============================================================ */
let activePanel = null;
function openPanel(id) {
  closeAll();
  document.getElementById(id).classList.add('open');
  activePanel = id;
  if (id==='colpanel')  renderCol();
  if (id==='rnkpanel')  renderRnk();
  if (id==='pfpanel')   renderPf();
}
function closeAll() {
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('open'));
  activePanel=null;
}
document.getElementById('map').addEventListener('click', ()=>{ if(activePanel) closeAll(); });
//#endregion

//#region LOCATION MODAL
/* ============================================================
   LOCATION MODAL
============================================================ */
function openLocModal(loc) {
  const found = S.found.includes(loc.id);
  document.getElementById('mchar').innerHTML = '<img src="'+loc.img+'" alt="'+loc.name+'" style="width:108px;height:108px;border-radius:24px;object-fit:cover;">';
  document.getElementById('mname').textContent = loc.full;
  document.getElementById('mloc').textContent  = '📍 ' + loc.loc;
  document.getElementById('mlore').textContent = loc.lore;
  document.getElementById('mlore').style.display = 'block';
  document.getElementById('mga').className = '';
  document.getElementById('mga').innerHTML = '';
  document.getElementById('mga').style.display = 'none';
  document.getElementById('macts').innerHTML = `
    <button class="btn ${found?'bc':'bp'}" onclick="discoverLoc('${loc.id}')">
      ${found ? '✅ Visitado! ('+loc.xp+' XP ganho)' : '🗺️ Explorar! (+'+loc.xp+' XP)'}
    </button>
    <button class="btn bs" onclick="openLocGame('${loc.id}')">🎮 Quiz Especial</button>
    <button class="btn bc" onclick="closeModal()">✕ Fechar</button>
  `;
  openModal();
}

function discoverLoc(id) {
  const loc = findLocById(id);
  if(!loc) return;
  if(!S.found.includes(id)) {
    S.found.push(id);
    S.places++;
    addXP(loc.xp);
    addCoins(5);
    saveS();
    if (markerEls[id]) {
      markerEls[id].className = 'pm found';
      markerEls[id].style.color = loc.color;
    }
    const characterKey = getLocCharacterKey(loc);
    if (characterKey && characterClusterLayers[characterKey]) {
      characterClusterLayers[characterKey].changed();
    }
    toast(`🎉 ${loc.name} descoberto! +${loc.xp} XP!`, loc.color);
    confetti();
    document.getElementById('macts').innerHTML = `
      <button class="btn bc" disabled>✅ Visitado!</button>
      <button class="btn bs" onclick="openLocGame('${id}')">🎮 Quiz Especial</button>
      <button class="btn bc" onclick="closeModal()">✕ Fechar</button>
    `;
  } else {
    toast('✅ Local já explorado! Faça o Quiz!');
  }
}

function openLocGame(id) {
  const loc = findLocById(id);
  if(!loc) return;
  document.getElementById('mlore').style.display = 'none';
  document.getElementById('macts').innerHTML = '<button class="btn bc" onclick="closeModal()">✕ Fechar</button>';
  const mga = document.getElementById('mga');
  mga.style.display = 'block';
  mga.className = 'on';
  mga.innerHTML = '';
  startQuiz(loc.qid);
}
//#endregion

/* ============================================================
   MODAL HELPERS
============================================================ */
function openModal()  { document.getElementById('mover').classList.add('open'); }
function closeModal() { document.getElementById('mover').classList.remove('open'); stopTap(); }
function mOverClick(e){ if(e.target===document.getElementById('mover')) closeModal(); }

//#region LAUNCH GAME
/* ============================================================
   LAUNCH GAME
============================================================ */
function launchGame(type) {
  closeAll();
  document.getElementById('mchar').textContent = {quiz:'🧠',tap:'🎯',memory:'🃏',scramble:'🔤'}[type]||'🎮';
  document.getElementById('mname').textContent = {
    quiz:'Quiz de Santo André', tap:'Caçada de Personagens',
    memory:'Jogo da Memória', scramble:'Palavra Embaralhada'
  }[type];
  document.getElementById('mloc').textContent = '🌟 Ganhe XP e estrelas!';
  document.getElementById('mlore').style.display = 'none';
  document.getElementById('macts').innerHTML = '<button class="btn bc" onclick="closeModal()">✕ Fechar</button>';
  const mga = document.getElementById('mga');
  mga.style.display = 'block';
  mga.className = 'on';
  mga.innerHTML = '';
  if(type==='quiz')    startQuiz(randCat());
  if(type==='tap')     startTap();
  if(type==='memory')  startMemory();
  if(type==='scramble') startScramble();
  openModal();
}

function randCat() { const c=['hist','nat','env','city']; return c[Math.floor(Math.random()*c.length)]; }
//#endregion

//#region QUIZ
/* ============================================================
   QUIZ
============================================================ */
let qqs=[], qi=0, qs=0, qcat='';

function startQuiz(cat) {
  qcat = cat;
  const pool = QUIZZES[cat]||QUIZZES.billings;
  qqs = [...pool].sort(()=>Math.random()-.5).slice(0,3);
  qi=0; qs=0;
  renderQ();
}

function renderQ() {
  const mga = document.getElementById('mga');
  if(qi>=qqs.length) {
    const xpw = qs*15;
    addXP(xpw); addCoins(qs);
    mga.innerHTML = `<div class="result-box">
      <div class="big">${qs===qqs.length?'🏆':'⭐'}</div>
      <div class="rtitle">${qs}/${qqs.length} corretas!</div>
      <div class="rxp">+${xpw} XP ganhos!</div>
      <button class="btn bp" onclick="startQuiz('${qcat}')" style="margin-top:14px;width:100%">🔄 Jogar Novamente</button>
    </div>`;
    if(qs===qqs.length) confetti();
    return;
  }
  const q = qqs[qi];
  mga.innerHTML = `
    <div style="font-size:11px;color:rgba(0,0,0,.38);font-weight:800;margin-bottom:6px">PERGUNTA ${qi+1} DE ${qqs.length}</div>
    <div class="qq">${q.q}</div>
    <div class="qopts">${q.o.map((opt,i)=>`
      <button class="qo" onclick="ansQ(${i},${q.a},this)">${'ABCD'[i]}. ${opt}</button>
    `).join('')}</div>`;
}

function ansQ(chosen, correct, btn) {
  document.querySelectorAll('.qo').forEach(b=>b.disabled=true);
  if(chosen===correct) {
    btn.classList.add('ok'); qs++;
    toast('✅ Correto! +15 XP','#6BCB77');
  } else {
    btn.classList.add('no');
    document.querySelectorAll('.qo')[correct].classList.add('ok');
    toast('❌ Errou! Tente novamente!','#FF3366');
  }
  setTimeout(()=>{ qi++; renderQ(); },1400);
}
//#endregion

//#region TAP GAME
/* ============================================================
   TAP GAME
============================================================ */
let tapSc=0, tapT=20, tapInt=null, tapSpawnInt=null;

function startTap() {
  tapSc=0; tapT=20;
  const mga=document.getElementById('mga');
  mga.innerHTML=`
    <div id="arena">
      <div class="clouds">
        <span class="cloud">☁️</span><span class="cloud">☁️</span>
        <span class="cloud" style="font-size:40px">☁️</span>
      </div>
      <div class="tap-hud">⭐<span id="tsc">0</span> | ⏱<span id="ttm">${tapT}</span>s</div>
    </div>
    <p style="text-align:center;font-size:11px;color:rgba(0,0,0,.4);margin-top:8px">Toque nos personagens o mais rápido que puder!</p>`;

  spawnTt();
  tapInt = setInterval(()=>{
    tapT--;
    const te=document.getElementById('ttm');
    if(te) te.textContent=tapT;
    if(tapT<=0) { clearInterval(tapInt); clearInterval(tapSpawnInt); endTap(); }
  },1000);
  tapSpawnInt = setInterval(spawnTt, 1200);
}

function spawnTt() {
  const a=document.getElementById('arena');
  if(!a) return;
  const el=document.createElement('div');
  el.className='tt';
  el.textContent=TAP_E[Math.floor(Math.random()*TAP_E.length)];
  el.style.left=(8+Math.random()*78)+'%';
  el.style.top =(8+Math.random()*68)+'%';
  el.addEventListener('click',()=>{
    tapSc++;
    const sc=document.getElementById('tsc');
    if(sc) sc.textContent=tapSc;
    el.style.transform='scale(2.2)';
    el.style.opacity='0';
    toast(`⭐ +1`,'#FFD93D');
    setTimeout(()=>el.remove(),250);
  });
  a.appendChild(el);
  setTimeout(()=>{ if(el.parentNode) el.remove(); },2800);
}

function stopTap() {
  clearInterval(tapInt); clearInterval(tapSpawnInt);
  tapInt=null; tapSpawnInt=null;
}

function endTap() {
  const xpw=tapSc*5; addXP(xpw); addCoins(Math.floor(tapSc/2));
  const mga=document.getElementById('mga');
  mga.innerHTML=`<div class="result-box">
    <div class="big">🎯</div>
    <div class="rtitle">${tapSc} acertos!</div>
    <div class="rxp">+${xpw} XP ganhos!</div>
    <button class="btn bp" onclick="startTap()" style="margin-top:14px;width:100%">🔄 Jogar Novamente</button>
  </div>`;
  if(tapSc>=10) confetti();
}
//#endregion

//#region MEMORY GAME
/* ============================================================
   MEMORY GAME
============================================================ */
let mPairs=[], mFlipped=[], mLocked=false, mMatched=0;

function startMemory() {
  const faces=['👻','🌿','🧜‍♀️','🤖','🦜','🧚','⭐','🌟'];
  mPairs=[...faces,...faces].sort(()=>Math.random()-.5);
  mFlipped=[]; mLocked=false; mMatched=0;
  const mga=document.getElementById('mga');
  mga.innerHTML=`
    <div id="memgrid">${mPairs.map((_,i)=>`
      <div class="mc" data-i="${i}" onclick="flipM(${i})">
        <div class="mf">❓</div>
        <div class="mb">${mPairs[i]}</div>
      </div>`).join('')}</div>
    <p style="text-align:center;font-size:11px;color:rgba(0,0,0,.4)">Encontre os 8 pares iguais!</p>`;
}

function flipM(i) {
  if(mLocked) return;
  const cards=document.querySelectorAll('.mc');
  const c=cards[i];
  if(!c || c.classList.contains('flp') || c.dataset.done) return;
  if(mFlipped.length>=2) return;
  c.classList.add('flp');
  mFlipped.push(i);
  if(mFlipped.length===2) {
    mLocked=true;
    const [a,b]=mFlipped;
    if(mPairs[a]===mPairs[b] && a!==b) {
      cards[a].dataset.done='1'; cards[b].dataset.done='1';
      cards[a].style.opacity='.55'; cards[b].style.opacity='.55';
      mFlipped=[]; mLocked=false; mMatched++;
      addXP(10); toast('🎉 Par encontrado! +10 XP','#6BCB77');
      if(mMatched===8) {
        addCoins(5);
        setTimeout(()=>{
          document.getElementById('mga').innerHTML=`<div class="result-box">
            <div class="big">🏆</div>
            <div class="rtitle">Você venceu!</div>
            <div class="rxp">+80 XP e 5🌟 ganhos!</div>
            <button class="btn bp" onclick="startMemory()" style="margin-top:14px;width:100%">🔄 Jogar Novamente</button>
          </div>`;
          confetti();
        },500);
      }
    } else {
      setTimeout(()=>{
        cards[a].classList.remove('flp');
        cards[b].classList.remove('flp');
        mFlipped=[]; mLocked=false;
      },950);
    }
  }
}
//#endregion

//#region WORD SCRAMBLE
/* ============================================================
   WORD SCRAMBLE
============================================================ */
let scrWord='', scrHint='', scrAnswer=[], scrUsed=[];

function startScramble() {
  const item = SCRAMBLES[Math.floor(Math.random()*SCRAMBLES.length)];
  scrWord = item.word;
  scrHint = item.hint;
  scrAnswer = new Array(scrWord.length).fill('');
  scrUsed = new Array(scrWord.length).fill(false);
  const shuffled = scrWord.split('').sort(()=>Math.random()-.5);
  renderScramble(shuffled);
}

function renderScramble(shuffled) {
  const mga = document.getElementById('mga');
  mga.innerHTML = `
    <div class="wscramble">
      <div style="font-size:13px;opacity:.85;margin-bottom:6px">Forme a palavra!</div>
      <div style="font-family:var(--ft);font-size:15px;margin-bottom:10px">${scrHint}</div>
      <div class="wanswer" id="wans">
        ${scrAnswer.map((l,i)=>`<div class="wans-slot ${l?'filled':''}" id="ws${i}">${l||''}</div>`).join('')}
      </div>
    </div>
    <div class="wletters" id="wltrs">
      ${shuffled.map((l,i)=>`<button class="wltr ${scrUsed[i]?'used':''}" id="wl${i}" onclick="pickLtr('${l}',${i})">${l}</button>`).join('')}
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn bc" onclick="clearScr()" style="flex:1">🔄 Limpar</button>
    </div>`;
  document.getElementById('wltrs').dataset.shuffled = JSON.stringify(shuffled);
}

function pickLtr(letter, btnIdx) {
  const btn = document.getElementById('wl'+btnIdx);
  if(!btn || btn.classList.contains('used')) return;
  const slot = scrAnswer.findIndex(s=>s==='');
  if(slot===-1) return;
  scrAnswer[slot] = letter;
  scrUsed[btnIdx] = true;
  btn.classList.add('used');
  const slotEl = document.getElementById('ws'+slot);
  if(slotEl) { slotEl.textContent=letter; slotEl.classList.add('filled'); }

  if(!scrAnswer.includes('')) checkScramble();
}

function clearScr() {
  scrAnswer = new Array(scrWord.length).fill('');
  scrUsed = new Array(scrWord.length).fill(false);
  const shuffled = JSON.parse(document.getElementById('wltrs')?.dataset.shuffled||'[]');
  if(shuffled.length) renderScramble(shuffled);
  else startScramble();
}

function checkScramble() {
  const attempt = scrAnswer.join('');
  if(attempt===scrWord) {
    addXP(30); addCoins(3); confetti();
    toast('🎉 Correto! +30 XP','#6BCB77');
    setTimeout(()=>{
      document.getElementById('mga').innerHTML=`<div class="result-box">
        <div class="big">🎊</div>
        <div class="rtitle">CORRETO! "${scrWord}"</div>
        <div class="rxp">+30 XP ganhos!</div>
        <button class="btn bp" onclick="startScramble()" style="margin-top:14px;width:100%">🔄 Próxima Palavra</button>
      </div>`;
    },800);
  } else {
    toast('❌ Errou! Tente de novo!','#FF3366');
    setTimeout(clearScr,800);
  }
}
//#endregion

//#region XP / LEVEL SYSTEM
/* ============================================================
   XP / LEVEL SYSTEM
============================================================ */
function addXP(n) {
  S.xp += n;
  const newLv = Math.floor(S.xp/100)+1;
  if(newLv>S.level) {
    S.level=newLv;
    toast(`🎊 NÍVEL ${S.level} ALCANÇADO!`,'#FFD93D');
    confetti();
  }
  saveS(); updateHUD();
}
function addCoins(n) { S.coins+=n; saveS(); updateHUD(); }

function updateHUD() {
  const inLv = S.xp % 100;
  document.getElementById('xpfill').style.width = (inLv)+'%';
  document.getElementById('xplbl').textContent = inLv+'/100 XP';
  document.getElementById('lvlbadge').textContent = '⭐ Nv.'+S.level;
  document.getElementById('ccnt').textContent = S.coins;
  document.getElementById('pname').textContent = S.name || 'Aventureiro';
}
//#endregion

//#region COLLECTION PANEL
/* ============================================================
   COLLECTION PANEL
============================================================ */
function renderCol() {
  document.getElementById('cgrid').innerHTML = getAllLocs().map(loc=>{
    const ok = S.found.includes(loc.id);
    return `<div class="cc ${ok?'':'locked'}" style="${ok?'border-color:'+loc.color:''}" onclick="${ok?'charDetail("'+loc.id+'")':''}">
      <div class="ce">
        <img src="${loc.avatar || loc.marker || loc.img}" alt="${loc.name}" style="width:48px;height:48px;border-radius:24px;object-fit:cover;">
      </div>
      <div class="cn">${loc.name}</div>
      <div class="cl">${loc.loc}</div>
      <div class="cs">${loc.rarity}</div>
    </div>`;
  }).join('');
}

function charDetail(id) {
  const loc=findLocById(id);
  if(loc){ closeAll(); openLocModal(loc); }
}
//#endregion

//#region RANKING PANEL
/* ============================================================
   RANKING PANEL
============================================================ */
function renderRnk() {
  const me = {name:S.name||'Você',xp:S.xp,av:'🦸',isMe:true};
  const fake = [
    {name:'Maria P.',xp:340,av:'🧙‍♀️'},
    {name:'João V.',xp:280,av:'🤠'},
    {name:'Ana L.',xp:210,av:'🧚'},
    {name:'Pedro M.',xp:185,av:'🦄'},
    {name:'Lua S.',xp:150,av:'🌙'},
  ];
  const list = [me,...fake].sort((a,b)=>b.xp-a.xp);
  const medals=['🥇','🥈','🥉'];
  document.getElementById('rnklist').innerHTML = list.map((p,i)=>`
    <div class="ri" style="${p.isMe?'border:2px solid var(--y);background:linear-gradient(135deg,#FFFBEC,white)':''}">
      <div class="rpos">${medals[i]||i+1}</div>
      <div class="rav">${p.av}</div>
      <div class="rnm">${p.name}${p.isMe?' (você)':''}</div>
      <div class="rxp">${p.xp} XP</div>
    </div>`).join('');
}
//#endregion

//#region PROFILE PANEL
/* ============================================================
   PROFILE PANEL
============================================================ */
function renderPf() {
  document.getElementById('pfname').textContent = S.name||'Aventureiro';
  document.getElementById('sxp').textContent = S.xp;
  document.getElementById('sch').textContent = S.found.length;
  document.getElementById('spl').textContent = S.places;
  if(S.name) document.getElementById('ninput').value = S.name;

  const achs = [
    {e:'🏅',l:'Primeira Descoberta', ok:S.found.length>=1},
    {e:'🗺️',l:'Explorador (3 locais)', ok:S.found.length>=3},
    {e:'🏆',l:'Mestre de Santo André', ok:S.found.length>=6},
    {e:'🧠',l:'Gênio do Quiz',         ok:S.xp>=100},
    {e:'⭐',l:'Nível 5',               ok:S.level>=5},
    {e:'🌟',l:'100 estrelas',          ok:S.coins>=100},
  ];
  document.getElementById('achv').innerHTML = achs.map(a=>`
    <div class="badg ${a.ok?'on':''}">${a.e} ${a.l}</div>`).join('');
}

function saveName() {
  const v=document.getElementById('ninput').value.trim();
  if(v) {
    S.name=v; saveS(); updateHUD(); renderPf();
    toast(`👋 Olá, ${v}!`,'#4ECDC4');
  }
}
//#endregion

//#region TOAST
/* ============================================================
   TOAST
============================================================ */
function toast(msg, color='#FFD93D') {
  const c=document.getElementById('toast');
  const t=document.createElement('div');
  t.className='tst';
  t.style.borderLeft=`4px solid ${color}`;
  t.textContent=msg;
  c.appendChild(t);
  setTimeout(()=>{ t.style.animation='tout .3s forwards'; setTimeout(()=>t.remove(),300); },2600);
}
//#endregion

//#region CONFETTI
/* ============================================================
   CONFETTI
============================================================ */
function confetti() {
  const layer=document.getElementById('confetti-layer');
  const cols=['#FFD93D','#FF6B35','#FF3366','#FF6EB4','#7C5CBF','#4ECDC4','#6BCB77','#FFFFFF'];
  for(let i=0;i<52;i++) {
    const p=document.createElement('div');
    p.className='cp';
    p.style.left=(Math.random()*100)+'vw';
    p.style.top='-10px';
    p.style.background=cols[Math.floor(Math.random()*cols.length)];
    const sz=5+Math.random()*9;
    p.style.width=sz+'px'; p.style.height=sz+'px';
    p.style.borderRadius=Math.random()>.5?'50%':'3px';
    p.style.animationDuration=(1.4+Math.random()*2.2)+'s';
    p.style.animationDelay=(Math.random()*.6)+'s';
    layer.appendChild(p);
    setTimeout(()=>p.remove(),4500);
  }
}
//#endregion

//#region INIT
/* ============================================================
   INIT
============================================================ */
setInitialLayers();
updateHUD();
renderCharacterPanel();
if(!S.name && S.found.length===0) {
  setTimeout(()=>toast('🌟 Bem-vindo ao SIGA Kids! Explore o mapa!'),1800);
  setTimeout(()=>toast('👆 Toque nos ícones do mapa para descobrir personagens!','#4ECDC4'),4000);
}

//#endregion

//#region AR MODE
/* ============================================================
   AR MODE
============================================================ */
let arScene = null;
let arWatchId = null;
let arCurrentLoc = null;
let arPopupLoc = null;

function openAR() {
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    document.getElementById('ar-overlay').classList.add('active');
    document.getElementById('ar-nohttps').classList.add('show');
    return;
  }
  closeAll();
  closeModal();
  document.getElementById('ar-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  testAR();
  startARGPS();
}

function closeAR() {
  document.getElementById('ar-overlay').classList.remove('active');
  document.getElementById('ar-nohttps').classList.remove('show');
  document.body.style.overflow = '';
  closeArPopup();
  stopARGPS();
  document.getElementById('ar-scene-container').innerHTML = '';
  arScene = null;
}

function buildARScene() {
  const container = document.getElementById('ar-scene-container');
  container.innerHTML = '';

  const scene = document.createElement('a-scene');
  scene.setAttribute('embedded', '');
  scene.setAttribute('arjs', 'sourceType: webcam; videoTexture: true; debugUIEnabled: false;');
  scene.setAttribute('vr-mode-ui', 'enabled: false');
  scene.setAttribute('renderer', 'antialias: true; alpha: true');
  scene.style.cssText = 'width:100%;height:100%;position:absolute;top:0;left:0;';

  const cam = document.createElement('a-camera');
  cam.setAttribute('gps-camera', 'minDistance: 1');
  cam.setAttribute('rotation-reader', '');
  scene.appendChild(cam);

  getAllLocs().forEach(loc => {
    const entity = document.createElement('a-entity');
    entity.setAttribute('gps-entity-place', `latitude: ${loc.coords[1]}; longitude: ${loc.coords[0]}`);
    entity.setAttribute('gltf-model', `url(${loc.model3d || '3D/little_ghost_boooo.glb'})`);
    entity.setAttribute('scale', '5 5 5');
    entity.setAttribute('class', 'clickable');

    const nameText = document.createElement('a-text');
    nameText.setAttribute('value', loc.name);
    nameText.setAttribute('align', 'center');
    nameText.setAttribute('position', '0 3 0');
    nameText.setAttribute('width', '16');
    nameText.setAttribute('color', 'white');
    nameText.setAttribute('look-at', '[gps-camera]');
    entity.appendChild(nameText);

    const distText = document.createElement('a-text');
    distText.setAttribute('value', '...');
    distText.setAttribute('align', 'center');
    distText.setAttribute('position', '0 2.2 0');
    distText.setAttribute('width', '12');
    distText.setAttribute('color', 'rgba(255,255,255,0.8)');
    distText.setAttribute('look-at', '[gps-camera]');
    distText.setAttribute('id', 'ar-dist-' + loc.id);
    entity.appendChild(distText);

    if (S.found.includes(loc.id)) {
      const badge = document.createElement('a-text');
      badge.setAttribute('value', '✓ Descoberto!');
      badge.setAttribute('align', 'center');
      badge.setAttribute('position', '0 1.5 0');
      badge.setAttribute('width', '10');
      badge.setAttribute('color', '#6BCB77');
      badge.setAttribute('look-at', '[gps-camera]');
      entity.appendChild(badge);
    }

    entity.addEventListener('click', () => showArPopup(loc));
    scene.appendChild(entity);
  });

  const cursor = document.createElement('a-entity');
  cursor.setAttribute('cursor', 'fuse: false; rayOrigin: mouse;');
  cursor.setAttribute('raycaster', 'objects: .clickable');
  scene.appendChild(cursor);

  container.appendChild(scene);
  arScene = scene;
}

function testAR() {
  document.getElementById('ar-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';

  const container = document.getElementById('ar-scene-container');
  container.innerHTML = '';

  const demoLoc = getAllLocs().find(l => l.id.includes('verdinho')) || getAllLocs().find(l => l.id.includes('sabidino')) || getAllLocs()[0] || {
    id: 'demo', name: 'Verdinho', full: 'Verdinho (Preview)', loc: 'Parque de Teste', xp: 30, color: '#4FB85C', img: 'imgs/verde.png', model3d: 'Verde3D.glb'
  };

  const scene = document.createElement('a-scene');
  scene.setAttribute('embedded', '');
  scene.setAttribute('vr-mode-ui', 'enabled: false');
  scene.setAttribute('background', 'color: #1a1a2e');
  scene.style.cssText = 'width:100%;height:100%;position:absolute;top:0;left:0;';

  const light1 = document.createElement('a-light');
  light1.setAttribute('type', 'ambient');
  light1.setAttribute('intensity', '1');
  scene.appendChild(light1);

  const light2 = document.createElement('a-light');
  light2.setAttribute('type', 'directional');
  light2.setAttribute('position', '2 4 3');
  light2.setAttribute('intensity', '1.5');
  scene.appendChild(light2);

  const model = document.createElement('a-entity');
  model.setAttribute('gltf-model', `url(${demoLoc.model3d || 'Verde3D.glb'})`);
  model.setAttribute('scale', '2 2 2');
  model.setAttribute('position', '0 0 -3');
  model.setAttribute('animation', 'property: rotation; to: 0 360 0; loop: true; dur: 4000; easing: linear');
  model.setAttribute('class', 'clickable');

  model.addEventListener('click', () => {
    showArPopup(demoLoc);
  });

  scene.appendChild(model);

  const cam = document.createElement('a-camera');
  cam.setAttribute('position', '0 1 0');
  cam.setAttribute('look-controls', 'enabled: true');
  scene.appendChild(cam);

  container.appendChild(scene);

  document.getElementById('ar-gps-txt').textContent = '🧪 Modo preview';
  document.getElementById('ar-status-text').textContent = 'Arraste para girar a câmera · modelo girando automaticamente';
}

function startARGPS() {
  if (!navigator.geolocation) {
    document.getElementById('ar-gps-txt').textContent = 'GPS não disponível';
    return;
  }
  arWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      arCurrentLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      const acc = Math.round(pos.coords.accuracy);
      document.getElementById('ar-gps-dot').classList.add('ok');
      document.getElementById('ar-gps-txt').textContent = `GPS ativo · ±${acc}m`;

      getAllLocs().forEach(loc => {
        const dist = haversine(arCurrentLoc.lat, arCurrentLoc.lng, loc.coords[1], loc.coords[0]);
        const el = document.getElementById('ar-dist-' + loc.id);
        if (el) {
          el.setAttribute('value', dist < 1000
            ? Math.round(dist) + 'm de distância'
            : (dist / 1000).toFixed(1) + 'km de distância'
          );
        }
      });
    },
    (err) => {
      document.getElementById('ar-gps-txt').textContent = 'Erro de GPS: ' + err.message;
    },
    { enableHighAccuracy: true, maximumAge: 3000, timeout: 15000 }
  );
}

function stopARGPS() {
  if (arWatchId !== null) {
    navigator.geolocation.clearWatch(arWatchId);
    arWatchId = null;
  }
  arCurrentLoc = null;
}

function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2
    + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function showArPopup(loc) {
  console.log('Mostrar pop-up para', loc.name);
  arPopupLoc = loc;
  
  document.getElementById('ar-popup-emoji').innerHTML = 
    `<img src="${loc.avatar || loc.marker || loc.img}" alt="${loc.name}" style="width:74px; height:74px; border-radius:50%; object-fit:cover; border:3px solid ${loc.color}; box-shadow:0 4px 10px rgba(0,0,0,0.15);">`;
  
  document.getElementById('ar-popup-name').textContent = loc.full;
  document.getElementById('ar-popup-loc').textContent = '📍 ' + loc.loc;
  const found = S.found.includes(loc.id);
  const btn = document.getElementById('ar-popup-explore');
  btn.textContent = found ? '✅ Já explorado!' : '🗺️ Explorar! (+' + loc.xp + ' XP)';
  btn.disabled = found;
  document.getElementById('ar-popup').classList.add('show');
}

function closeArPopup() {
  document.getElementById('ar-popup').classList.remove('show');
  arPopupLoc = null;
}

function arExplore() {
  if (!arPopupLoc) return;
  const loc = arPopupLoc;
  closeAR();
  setTimeout(() => openLocModal(loc), 350);
}
//#endregion