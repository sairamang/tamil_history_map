import * as THREE from 'three';
import './style.css';

const events = [
  {
    start: 1000,
    end: 1009,
    date: 'c. 1000 CE',
    title: 'Rajaraja’s Chola<br /><em>realm</em>',
    description: 'By 1000, the Cholas were already a major power. Under Rajaraja I (r. c. 985–1014), the Kaveri heartland supported an expanding realm, with temple building and campaigns across southern India.',
    place: 'Thanjavur',
    detail: 'Kaveri delta · Chola heartland',
    sites: ['thanjavur', 'gangaikonda', 'nagapattinam', 'madurai'],
  },
  {
    start: 1010,
    end: 1024,
    date: 'c. 1010 CE',
    title: 'Brihadisvara<br />at <em>Thanjavur</em>',
    description: 'Rajaraja I’s Brihadisvara Temple was built between 1003 and 1010. Its monumental tower and inscriptions record both royal devotion and the resources of the Chola state.',
    place: 'Thanjavur',
    detail: 'Brihadisvara Temple · consecrated c. 1010',
    sites: ['thanjavur', 'gangaikonda', 'nagapattinam', 'madurai'],
  },
  {
    start: 1025,
    end: 1070,
    date: 'c. 1025 CE',
    title: 'A new capital<br />rises <em>east</em>',
    description: 'After a northern campaign reaching the Ganges around 1022, Rajendra I established Gangaikonda Cholapuram as a new Chola capital around 1025. It remained an important royal centre for centuries.',
    place: 'Gangaikonda Cholapuram',
    detail: 'New Chola capital · founded c. 1025',
    sites: ['gangaikonda', 'thanjavur', 'nagapattinam', 'madurai'],
  },
  {
    start: 1071,
    end: 1200,
    date: '11th–12th centuries',
    title: 'A Chola order<br />in <em>change</em>',
    description: 'Chola power continued under successors including Kulottunga I (r. 1070–1122), while alliances and regional influence shifted. Temple patronage and coastal trade remained central to life in the Kaveri region.',
    place: 'Nagapattinam',
    detail: 'Coastal port · Bay of Bengal',
    sites: ['nagapattinam', 'thanjavur', 'gangaikonda', 'madurai'],
  },
  {
    start: 1201,
    end: 1250,
    date: 'early 13th century',
    title: 'The Pandyas<br />return to <em>power</em>',
    description: 'As Chola authority weakened, Pandya rulers based at Madurai reasserted power. This was a gradual, contested shift through the 13th century—not a single change of rulers.',
    place: 'Madurai',
    detail: 'Pandya centre · southern Tamilakam',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda'],
  },
  {
    start: 1251,
    end: 1300,
    date: 'mid-to-late 13th century',
    title: 'A southern<br /><em>ascendancy</em>',
    description: 'Under rulers including Jatavarman Sundara Pandya I (r. c. 1251–1268), Pandya power reached a high point across the south. Chola rule is conventionally dated to its end around 1279, amid continuing regional rivalries.',
    place: 'Madurai',
    detail: 'Pandya capital · peak of 13th-century power',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda'],
  },
  {
    start: 1301,
    end: 1370,
    date: '1311–c. 1335',
    title: 'Madurai in<br /><em>transition</em>',
    description: 'A Delhi Sultanate campaign reached the far south in 1311 amid Pandya succession struggles. Around 1335, Jalal al-Din Ahsan Khan declared the Sultanate of Ma’bar independent at Madurai; accounts differ on its exact founding date.',
    place: 'Madurai',
    detail: 'Sultanate of Ma’bar · founded c. 1335',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda'],
  },
  {
    start: 1371,
    end: 1500,
    date: '1370s onward',
    title: 'Vijayanagara<br /><em>moves south</em>',
    description: 'Kumara Kampana’s campaigns brought the Madurai Sultanate to an end in the late 1370s. The exact date of Madurai’s capture is debated, but Vijayanagara authority expanded into the Tamil country while local institutions continued under a new political order.',
    place: 'Madurai',
    detail: 'Vijayanagara campaigns · late 14th century',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda'],
  },
];

const sites = [
  { id: 'thanjavur', name: 'Thanjavur', lon: 79.1378, lat: 10.7867, color: '#f0b765' },
  { id: 'gangaikonda', name: 'Gangaikonda Cholapuram', lon: 79.452, lat: 11.203, color: '#e5c27b' },
  { id: 'nagapattinam', name: 'Nagapattinam', lon: 79.844, lat: 10.767, color: '#d9a85e' },
  { id: 'madurai', name: 'Madurai', lon: 78.1198, lat: 9.9252, color: '#ca9472' },
];

const slider = document.querySelector('#year-slider');
const mapElement = document.querySelector('#map');
const markerMeshes = new Map();
let activeEvent = events[0];
let activeSiteId = 'thanjavur';
let playing = false;
let playTimer;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#101b20');
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera.position.set(0, 0.5, 10.2);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
mapElement.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffe6c6, 2.2));
const keyLight = new THREE.DirectionalLight(0xffdba8, 3.2);
keyLight.position.set(-3, 5, 8);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x49b8aa, 15, 11);
rimLight.position.set(4, -2, 4);
scene.add(rimLight);

const mapGroup = new THREE.Group();
scene.add(mapGroup);

const historicalDistrictMeshes = new Map();
const northWestDistricts = [
  'Chengalpattu', 'Chennai', 'Coimbatore', 'Dharmapuri', 'Erode', 'Kallakurichi',
  'Kanchipuram', 'Krishnagiri', 'Namakkal', 'Ranipet', 'Salem', 'The Nilgiris',
  'Tiruppur', 'Tirupathur', 'Thiruvallur', 'Tiruvannamalai', 'Vellore', 'Villupuram',
];
const kaveriDistricts = [
  'Ariyalur', 'Cuddalore', 'Karur', 'Mayiladuthurai', 'Nagapattinam', 'Perambalur',
  'Pudukkottai', 'Thanjavur', 'Thiruvarur', 'Tiruchirappalli',
];
const southernDistricts = [
  'Dindigul', 'Kanniyakumari', 'Madurai', 'Ramanathapuram', 'Sivaganga', 'Theni',
  'Tenkasi', 'Tirunelveli', 'Thoothukudi', 'Virudhunagar',
];
const cholaColor = '#e8a44e';
const pandyaColor = '#48aa9a';
const maduraiColor = '#a17bc6';
const vijayanagaraColor = '#cf7675';
const contestedColor = '#9b9b8a';
const northernCholaArea = northWestDistricts.concat(kaveriDistricts);
const southernPandyaArea = southernDistricts;
const transitionPandyaArea = southernDistricts.concat(['Pudukkottai', 'Thanjavur', 'Thiruvarur']);
const centralPandyaArea = southernDistricts.concat(kaveriDistricts);
const historyStages = [
  {
    start: 1000,
    end: 1199,
    zones: [
      { label: 'Chola realm · core and northern reach', color: cholaColor, districts: northernCholaArea },
      { label: 'Pandya heartland · subordinate/contested', color: pandyaColor, districts: southernPandyaArea },
    ],
    note: 'Approximate influence within today’s district map.',
  },
  {
    start: 1200,
    end: 1250,
    zones: [
      { label: 'Chola realm · north and central', color: cholaColor, districts: northWestDistricts.concat(['Ariyalur', 'Karur', 'Perambalur', 'Tiruchirappalli', 'Cuddalore', 'Mayiladuthurai', 'Nagapattinam']) },
      { label: 'Pandya resurgence · south and delta', color: pandyaColor, districts: transitionPandyaArea },
    ],
    note: 'The Chola–Pandya transition was gradual and contested.',
  },
  {
    start: 1251,
    end: 1278,
    zones: [
      { label: 'Pandya expansion · south and Kaveri region', color: pandyaColor, districts: centralPandyaArea },
      { label: 'Chola remnant / contested north', color: cholaColor, districts: northWestDistricts },
    ],
    note: 'Schematic reach; the Chola line ends c. 1279.',
  },
  {
    start: 1279,
    end: 1300,
    zones: [
      { label: 'Pandya ascendancy', color: pandyaColor, districts: northWestDistricts.concat(kaveriDistricts, southernDistricts) },
    ],
    note: 'Pandya power reached its 13th-century high point.',
  },
  {
    start: 1301,
    end: 1334,
    zones: [
      { label: 'Contested Pandya successor states', color: contestedColor, districts: northernCholaArea.concat(southernDistricts) },
    ],
    note: 'Succession conflicts; borders are especially uncertain.',
  },
  {
    start: 1335,
    end: 1377,
    zones: [
      { label: 'Ma’bar / Madurai Sultanate · approximate sphere', color: maduraiColor, districts: centralPandyaArea },
      { label: 'Other regional powers', color: contestedColor, districts: northWestDistricts },
    ],
    note: 'Extent and dates vary across historical accounts.',
  },
  {
    start: 1378,
    end: 1500,
    zones: [
      { label: 'Vijayanagara authority · broad regional reach', color: vijayanagaraColor, districts: northernCholaArea.concat(southernDistricts) },
    ],
    note: 'A broad sphere of authority, not a surveyed border.',
  },
];

function getDistrictRings(geometry) {
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  throw new Error(`Unsupported district geometry: ${geometry.type}`);
}

const districtMeshes = [];
let districtBoundaryMesh;
let selectedDistrictName = null;
let hoveredDistrictName = null;

async function initializeDistrictMap() {
  const districtResponse = await fetch(`${import.meta.env.BASE_URL}data/tamil-nadu-districts.geojson`);
  if (!districtResponse.ok) {
    throw new Error(`Could not load Tamil Nadu district boundaries (${districtResponse.status}).`);
  }
  const districtCollection = await districtResponse.json();
  const districtFeatures = districtCollection.features;
  if (!Array.isArray(districtFeatures) || districtFeatures.length !== 38) {
    throw new Error(`Expected 38 Tamil Nadu districts; received ${districtFeatures?.length ?? 0}.`);
  }

  const districtCoordinates = districtFeatures.flatMap((feature) => getDistrictRings(feature.geometry).flat());
  const bounds = districtCoordinates.reduce((value, [longitude, latitude]) => ({
    minLongitude: Math.min(value.minLongitude, longitude),
    maxLongitude: Math.max(value.maxLongitude, longitude),
    minLatitude: Math.min(value.minLatitude, latitude),
    maxLatitude: Math.max(value.maxLatitude, latitude),
  }), { minLongitude: Infinity, maxLongitude: -Infinity, minLatitude: Infinity, maxLatitude: -Infinity });
  const centerLongitude = (bounds.minLongitude + bounds.maxLongitude) / 2;
  const centerLatitude = (bounds.minLatitude + bounds.maxLatitude) / 2;
  const mapScale = 0.86;
  const longitudeScale = Math.cos(THREE.MathUtils.degToRad(centerLatitude));
  const projectCoordinate = ([longitude, latitude]) => new THREE.Vector2(
    (longitude - centerLongitude) * mapScale * longitudeScale,
    (latitude - centerLatitude) * mapScale,
  );
  const districtColors = ['#d3b982', '#b9bd8f', '#d9a77d', '#a9beb1', '#ccb1a7', '#b2b9cb', '#d0c28d', '#b9a789'];
  const boundaryPositions = [];

  function addDistrictBoundary(ring) {
    const points = ring.map((coordinate) => projectCoordinate(coordinate));
    const halfWidth = 0.007;
    for (let index = 0; index < points.length; index += 1) {
      const start = points[index];
      const end = points[(index + 1) % points.length];
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const length = Math.hypot(dx, dy);
      if (length < 0.000001) continue;
      const nx = (-dy / length) * halfWidth;
      const ny = (dx / length) * halfWidth;
      const z = 0.025;
      boundaryPositions.push(
        start.x + nx, start.y + ny, z,
        start.x - nx, start.y - ny, z,
        end.x + nx, end.y + ny, z,
        end.x + nx, end.y + ny, z,
        start.x - nx, start.y - ny, z,
        end.x - nx, end.y - ny, z,
      );
    }
  }

  function makeDistrictShape(rings) {
    const shape = new THREE.Shape();
    rings[0].forEach((coordinate, index) => {
      const point = projectCoordinate(coordinate);
      if (index === 0) shape.moveTo(point.x, point.y);
      else shape.lineTo(point.x, point.y);
    });
    shape.closePath();
    shape.holes = rings.slice(1).map((ring) => {
      const hole = new THREE.Path();
      ring.forEach((coordinate, index) => {
        const point = projectCoordinate(coordinate);
        if (index === 0) hole.moveTo(point.x, point.y);
        else hole.lineTo(point.x, point.y);
      });
      hole.closePath();
      return hole;
    });
    return shape;
  }

  for (const [index, feature] of districtFeatures.entries()) {
    const ringsByPolygon = feature.geometry.type === 'Polygon'
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;
    const shapes = ringsByPolygon.map(makeDistrictShape);
    const district = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shapes, { depth: 0.14, bevelEnabled: false }),
      new THREE.MeshStandardMaterial({ color: districtColors[index % districtColors.length], roughness: 0.92, side: THREE.DoubleSide }),
    );
    district.position.z = -0.15;
    district.userData.districtName = feature.properties.district;
    district.userData.baseColor = districtColors[index % districtColors.length];
    mapGroup.add(district);
    districtMeshes.push(district);

    const historicalDistrict = new THREE.Mesh(
      district.geometry,
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide }),
    );
    historicalDistrict.position.z = -0.125;
    historicalDistrict.visible = false;
    historicalDistrict.renderOrder = 1;
    historicalDistrict.userData.districtName = feature.properties.district;
    mapGroup.add(historicalDistrict);
    historicalDistrictMeshes.set(feature.properties.district, historicalDistrict);

    for (const ring of getDistrictRings(feature.geometry)) {
      addDistrictBoundary(ring);
    }
  }

  const boundaryGeometry = new THREE.BufferGeometry();
  boundaryGeometry.setAttribute('position', new THREE.Float32BufferAttribute(boundaryPositions, 3));
  boundaryGeometry.computeVertexNormals();
  districtBoundaryMesh = new THREE.Mesh(
    boundaryGeometry,
    new THREE.MeshBasicMaterial({ color: '#263c35', side: THREE.DoubleSide }),
  );
  districtBoundaryMesh.renderOrder = 3;
  mapGroup.add(districtBoundaryMesh);

  for (const site of sites) {
    const point = projectCoordinate([site.lon, site.lat]);
    site.x = point.x;
    site.y = point.y;
  }

  const markerMaterial = new THREE.MeshStandardMaterial({ color: '#f1ba6d', emissive: '#9f5525', emissiveIntensity: 0.45, roughness: 0.38 });
  const markerGeometry = new THREE.SphereGeometry(0.075, 18, 14);
  for (const site of sites) {
    const pin = new THREE.Mesh(markerGeometry, markerMaterial.clone());
    pin.position.set(site.x, site.y, 0.18);
    pin.userData.siteId = site.id;
    pin.userData.baseScale = 1;
    pin.material.color.set(site.color);
    mapGroup.add(pin);
    markerMeshes.set(site.id, pin);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.095, 0.12, 32),
      new THREE.MeshBasicMaterial({ color: site.color, transparent: true, opacity: 0.6, side: THREE.DoubleSide }),
    );
    halo.position.set(site.x, site.y, 0.17);
    halo.userData.siteId = site.id;
    halo.userData.isHalo = true;
    mapGroup.add(halo);
    markerMeshes.set(`${site.id}-halo`, halo);

    const label = makeLabel(site.name);
    label.position.set(site.x + 0.14, site.y + 0.12, 0.2);
    label.userData.siteId = site.id;
    mapGroup.add(label);
  }

  setYear(1000);
  animate();
}

function makeLabel(text) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const width = Math.ceil(text.length * 8 + 20);
  canvas.width = width;
  canvas.height = 36;
  context.font = '600 13px Arial, sans-serif';
  context.fillStyle = 'rgba(18, 29, 31, 0.78)';
  context.beginPath();
  context.roundRect(0, 2, width, 32, 8);
  context.fill();
  context.fillStyle = '#f2e6cf';
  context.fillText(text, 10, 23);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
  sprite.scale.set(width / 170, 0.22, 1);
  sprite.userData.baseScale = sprite.scale.clone();
  return sprite;
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hoveredSiteId = null;
let isDragging = false;
let previousPointer = { x: 0, y: 0 };
const defaultCamera = new THREE.Vector3(0, 0.5, 10.2);
const defaultRotation = 0;

function resize() {
  const { width, height } = mapElement.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(mapElement);
resize();

function setYear(year) {
  const selected = events.find((event) => year >= event.start && year <= event.end) ?? events[events.length - 1];
  if (selected !== activeEvent) {
    activeEvent = selected;
    activeSiteId = sites.find((site) => site.name === selected.place)?.id ?? 'madurai';
    renderStory();
  }
  document.querySelector('#current-year').textContent = year;
  updateHistoricalTerritories(year);
  const progress = ((year - 1000) / 500) * 100;
  slider.style.setProperty('--progress', `${progress}%`);
  document.querySelector('#event-count').textContent = activeEvent.sites.length;
  for (const site of sites) {
    const active = activeEvent.sites.includes(site.id);
    const pin = markerMeshes.get(site.id);
    const halo = markerMeshes.get(`${site.id}-halo`);
    pin.visible = active;
    halo.visible = active;
    mapGroup.children.filter((child) => child.isSprite && child.userData.siteId === site.id).forEach((label) => {
      label.visible = active;
    });
  }
}

function updateHistoricalTerritories(year) {
  const stage = historyStages.find((item) => year >= item.start && year <= item.end) ?? historyStages[historyStages.length - 1];
  const districtZones = new Map();
  for (const zone of stage.zones) {
    for (const districtName of zone.districts) districtZones.set(districtName, zone);
  }
  for (const [districtName, mesh] of historicalDistrictMeshes) {
    const zone = districtZones.get(districtName);
    mesh.visible = Boolean(zone);
    if (zone) mesh.material.color.set(zone.color);
  }

  const legend = document.querySelector('#history-legend-items');
  legend.replaceChildren();
  for (const zone of stage.zones) {
    const item = document.createElement('span');
    item.className = 'history-legend-item';
    const swatch = document.createElement('i');
    swatch.style.backgroundColor = zone.color;
    const label = document.createElement('span');
    label.textContent = zone.label;
    item.append(swatch, label);
    legend.append(item);
  }
  document.querySelector('#history-period-note').textContent = stage.note;
}

function renderStory() {
  document.querySelector('#story-date').textContent = activeEvent.date;
  document.querySelector('#story-title').innerHTML = activeEvent.title;
  document.querySelector('#story-description').textContent = activeEvent.description;
  document.querySelector('#story-place-name').textContent = activeEvent.place;
  document.querySelector('#story-place-detail').textContent = activeEvent.detail;
  document.querySelector('#focus-place').setAttribute('aria-label', `Focus map on ${activeEvent.place}`);
}

slider.addEventListener('input', () => setYear(Number(slider.value)));

const playButton = document.querySelector('#play-button');
playButton.addEventListener('click', () => {
  playing = !playing;
  playButton.innerHTML = playing ? '<span>Ⅱ</span>' : '<span>▶</span>';
  playButton.setAttribute('aria-label', playing ? 'Pause timeline' : 'Play timeline');
  if (playing) {
    if (Number(slider.value) >= 1500) slider.value = 1000;
    playTimer = window.setInterval(() => {
      const year = Number(slider.value) + 1;
      slider.value = year > 1500 ? 1000 : year;
      setYear(Number(slider.value));
    }, 90);
  } else {
    window.clearInterval(playTimer);
  }
});

function stopPlayback() {
  playing = false;
  window.clearInterval(playTimer);
  playButton.innerHTML = '<span>▶</span>';
  playButton.setAttribute('aria-label', 'Play timeline');
}
slider.addEventListener('pointerdown', stopPlayback);
slider.addEventListener('keydown', stopPlayback);

document.querySelector('#focus-place').addEventListener('click', () => {
  const site = sites.find((item) => item.id === activeSiteId);
  if (!site) return;
  mapGroup.position.x = -site.x * 0.34;
  mapGroup.position.y = -site.y * 0.28;
  const toast = document.querySelector('#toast');
  toast.textContent = `Centered on ${site.name}`;
  toast.classList.add('visible');
  window.setTimeout(() => toast.classList.remove('visible'), 1800);
});

const districtToggle = document.querySelector('#district-toggle');
districtToggle.addEventListener('click', () => {
  const visible = districtToggle.getAttribute('aria-pressed') !== 'true';
  districtToggle.setAttribute('aria-pressed', String(visible));
  districtToggle.setAttribute('aria-label', `${visible ? 'Hide' : 'Show'} district boundaries`);
  if (districtBoundaryMesh) districtBoundaryMesh.visible = visible;
});

const districtTooltip = document.querySelector('#district-tooltip');
const districtTooltipName = document.querySelector('#district-tooltip-name');
function showDistrictTooltip(name, event) {
  const bounds = mapElement.getBoundingClientRect();
  districtTooltipName.textContent = name;
  districtTooltip.classList.toggle('selected', name === selectedDistrictName);
  districtTooltip.classList.add('visible');
  districtTooltip.style.left = `${Math.min(event.clientX - bounds.left + 12, bounds.width - districtTooltip.offsetWidth - 12)}px`;
  districtTooltip.style.top = `${Math.min(event.clientY - bounds.top + 12, bounds.height - districtTooltip.offsetHeight - 12)}px`;
}

function hideDistrictTooltip() {
  districtTooltip.classList.remove('visible');
}

function selectDistrict(name, event) {
  selectedDistrictName = name;
  districtMeshes.forEach((district) => {
    const selected = district.userData.districtName === name;
    district.material.emissive.set(selected ? '#256b58' : '#000000');
    district.material.emissiveIntensity = selected ? 0.38 : 0;
  });
  showDistrictTooltip(name, event);
}

document.querySelector('#zoom-in').addEventListener('click', () => { camera.position.z = Math.max(6.6, camera.position.z - 0.8); });
document.querySelector('#zoom-out').addEventListener('click', () => { camera.position.z = Math.min(13, camera.position.z + 0.8); });
document.querySelector('#reset-view').addEventListener('click', () => {
  camera.position.copy(defaultCamera);
  mapGroup.rotation.z = defaultRotation;
  mapGroup.position.set(0, 0, 0);
});

const dialog = document.querySelector('#about-dialog');
document.querySelector('#about-button').addEventListener('click', () => dialog.showModal());

renderer.domElement.addEventListener('pointerdown', (event) => {
  isDragging = true;
  previousPointer = { x: event.clientX, y: event.clientY };
  renderer.domElement.setPointerCapture(event.pointerId);
});
renderer.domElement.addEventListener('pointermove', (event) => {
  if (isDragging) {
    const dx = event.clientX - previousPointer.x;
    const dy = event.clientY - previousPointer.y;
    mapGroup.rotation.z += dx * 0.003;
    mapGroup.position.y = THREE.MathUtils.clamp(mapGroup.position.y - dy * 0.006, -0.7, 0.7);
    previousPointer = { x: event.clientX, y: event.clientY };
    return;
  }
  const bounds = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects([...markerMeshes.values()], false).find((intersection) => intersection.object.visible);
  hoveredSiteId = hit?.object.userData.siteId ?? null;
  if (hoveredSiteId) {
    hoveredDistrictName = null;
    hideDistrictTooltip();
  } else {
    const districtHit = raycaster.intersectObjects(districtMeshes, false)[0];
    hoveredDistrictName = districtHit?.object.userData.districtName ?? null;
    if (hoveredDistrictName) showDistrictTooltip(hoveredDistrictName, event);
    else hideDistrictTooltip();
  }
  renderer.domElement.style.cursor = hoveredSiteId || hoveredDistrictName ? 'pointer' : 'grab';
});
renderer.domElement.addEventListener('pointerup', (event) => {
  isDragging = false;
  if (renderer.domElement.hasPointerCapture(event.pointerId)) renderer.domElement.releasePointerCapture(event.pointerId);
});
renderer.domElement.addEventListener('pointercancel', () => { isDragging = false; });
renderer.domElement.addEventListener('pointerleave', () => {
  hoveredSiteId = null;
  hoveredDistrictName = null;
  hideDistrictTooltip();
});
renderer.domElement.addEventListener('click', (event) => {
  const bounds = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects([...markerMeshes.values()], false).find((intersection) => intersection.object.visible);
  if (hit) {
    activeSiteId = hit.object.userData.siteId;
    const site = sites.find((item) => item.id === activeSiteId);
    document.querySelector('#story-place-name').textContent = site.name;
    document.querySelector('#story-place-detail').textContent = activeEvent.place === site.name ? activeEvent.detail : 'A place in the medieval Tamil world';
    document.querySelector('#focus-place').setAttribute('aria-label', `Focus map on ${site.name}`);
    return;
  }
  const districtHit = raycaster.intersectObjects(districtMeshes, false)[0];
  if (districtHit) selectDistrict(districtHit.object.userData.districtName, event);
});
renderer.domElement.addEventListener('wheel', (event) => {
  camera.position.z = THREE.MathUtils.clamp(camera.position.z + Math.sign(event.deltaY) * 0.3, 6.6, 13);
}, { passive: true });

function animate() {
  requestAnimationFrame(animate);
  const time = performance.now() * 0.001;
  for (const site of sites) {
    const pin = markerMeshes.get(site.id);
    const halo = markerMeshes.get(`${site.id}-halo`);
    if (!pin.visible) continue;
    const selected = site.id === activeSiteId || site.id === hoveredSiteId;
    const pulse = selected ? 1 + Math.sin(time * 2.4) * 0.1 : 1;
    pin.scale.setScalar(selected ? 1.25 * pulse : 0.9);
    halo.scale.setScalar(selected ? 1.25 * pulse : 0.92);
    halo.material.opacity = selected ? 0.85 : 0.38;
  }
  renderer.render(scene, camera);
}

initializeDistrictMap().catch((error) => {
  const toast = document.querySelector('#toast');
  toast.textContent = error instanceof Error ? error.message : 'Unable to load district boundaries.';
  toast.classList.add('visible');
  console.error(error);
});
