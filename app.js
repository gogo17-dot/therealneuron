import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PART_DESCRIPTIONS } from "./partDescriptions.js";

const PART_DESCRIPTIONS_AZ = {
  Soma: {
    name: "Soma",
    desc: "Neyronun idarəetmə mərkəzi — hüceyrə gövdəsi. Nüvəni və zülal istehsalı üçün lazım olan mexanizmi özündə saxlayır. Tək bir soma minlərlə qonşu neyrondan eyni anda siqnal qəbul edə bilər. Somanın zədələnməsi geri dönməzdir — əksər neyronlar bölünüb yenilənə bilmir.",
  },
  Nucleus: {
    name: "Nüvə",
    desc: "Neyronun arxivi — hüceyrənin istehsal edəcəyi hər zülal üçün tam genetik təlimatları saxlayan zar ilə örtülü sfera. Neyron nüvəsi olduqca davamlıdır — bu nüvə bütün ömrünüz boyu hüceyrə fəaliyyətini idarə etmiş, təcrübəyə cavab vermişdir.",
  },
  Dendrites: {
    name: "Dendritlər",
    desc: "Neyronun dinləmə şəbəkəsi — somadan ağac budaqları kimi uzanan şaxələr. Yunan dilindən dendron, yəni ağac mənasını verir. Hər dəfə yeni bir şey öyrəndikdə, yaddaş yaratdıqda dendritik tikanlər molekulyar səviyyədə yenidən qurulur. Dendritlər təcrübənin biologiyaya çevrildiyi yerdir.",
  },
  "Dendritic Spine": {
    name: "Dendritik Tikan",
    desc: "Neyronun ən kiçik, lakin ən mühüm strukturları. Hər biri 0.5–2 mikrometr uzunluğunda olan bu çıxıntılar sinaptik əlaqə nöqtələridir. Sinir fəaliyyətinə cavab olaraq böyüyür, kiçilir, yaranır və yox olurlar. Bu davamlı yenidənqurulma yaddaş və öyrənmənin hüceyrə əsasıdır.",
  },
  "Axon Hillock": {
    name: "Akson Təpəciyi",
    desc: "Bütün sinir sisteminin ən həlledici nöqtəsi — neyronun atəş açıb-açmamaq qərarını verdiyi kiçik konus şəkilli bölgə. Burada gərginliyə həssas natrium kanallarının sıxlığı ən yüksəkdir. Epilepsiyada bu hədd təhlükəli şəkildə qeyri-sabit olur.",
  },
  Axon: {
    name: "Akson",
    desc: "Neyronun ötürmə xətti — somatdan elektrik impulslarını uzaqlaşdıran tək uzantı. Milimetrin bir hissəsindən bir metrədən çoxa qədər uzana bilər. İnsan bədənindəki ən uzun aksonlar onurğa sütununun əsasından ayaq barmaqlarının ucuna qədər uzanır.",
  },
  "Myelin Sheath": {
    name: "Mielin Qılafı",
    desc: "Neyronun izolyasiyası — aksonu seqmentlər şəklində saran sıx lipid təbəqəsi. Onsuz siqnallar saniyədə 120 metr əvəzinə 1 metrdən az sürətlə hərəkət edərdi. Mielin Skleroz dünyanın ən yayılmış nevroloji xəstəliklərindən biridir — immunsistem bu qılafı məhv etdikdə siqnallar zəifləyir.",
  },
  "Node of Ranvier": {
    name: "Ranvye Düyünü",
    desc: "Mielin seqmentləri arasındakı boşluqlar — cəmi 1–2 mikrometr genişliyində. Hər düyündə sıx ion kanalları elektrik siqnalını tam gücündə yenidən yaradaraq növbəti düyünə sıçrayır. Bu — saltator keçiriciliyi adlanır, latın dilindən saltare, yəni sıçramaq mənasında.",
  },
  "Axon Terminal": {
    name: "Akson Terminası",
    desc: "Elektrik siqnalının kimyəvi mesaja çevrildiyi yer — neyronun sinapsı keçib növbəti hüceyrəyə danışa bildiyi nöqtə. Hər düşüncə, hərəkət, duyğu və hiss bu qovşaqdan keçmişdir. Sinir sisteminə təsir edən demək olar ki, hər dərman burada işləyir.",
  },
  "Synaptic Bouton": {
    name: "Sinaptik Düymə",
    desc: "Aksonun ucundakı terminal şişkinlik — fransız düymə sözündən adlanır. Hər düymə nörotransmitter molekulları ilə dolu yüzlərlə sinaptik vezikül saxlayır. Aktiv zona adlanan membran səthi qəbuledici hüceyrənin reseptorlarının tam qarşısına nanometr dəqiqliyi ilə düzülür.",
  },
  Mitochondria: {
    name: "Mitoxondriya",
    desc: "Neyronun enerji stansiyaları — hüceyrənin demək olar ki, hər prosesini gücləndirən ATP istehsal edən orqanoidlər. Beyin bədən kütləsinin yalnız 2%-ni təşkil etməsinə baxmayaraq ümumi enerjinin 20%-ni istehlak edir. Mitoxondriyanın disfunksiyası Parkinson və Əlzheimer xəstəliklərinin ən erkən səbəblərindən biri hesab olunur.",
  },
  "Nissl Body": {
    name: "Nissl Cisimciyi",
    desc: "Somada yerləşən kobud endoplazmatik retikulumun sıx klasterləri — neyronun əsas zülal istehsalı mərkəzləri. 1894-cü ildə alman nevroloqu Frans Nissl tərəfindən kəşf edilib. Akson zədələnməsi zamanı Nissl cisimcikləri xromatoliz adlanan proseslə əriyir — bu neyronun təhlükə altında olduğunun görünən işarəsidir.",
  },
  "Schwann Cell": {
    name: "Şvan Hüceyrəsi",
    desc: "Periferik sinir sistemindəki mielinin memarları — aksonu konsentrik təbəqələrlə saran xüsusi qliya hüceyrələri. Hər Şvan hüceyrəsi tək bir aksonun tək bir seqmentini mielinləşdirir. Periferik akson zədələndikdə Şvan hüceyrələri yenilənməyə rəhbərlik edən hüceyrə skeleti yaradır — mərkəzi sinir sistemi bu qabiliyyətdən məhrumdur.",
  },
};

const panel = document.getElementById("info-panel");
const panelName = document.getElementById("panel-name");
const panelDesc = document.getElementById("panel-desc");
const closeBtn = document.getElementById("panel-close");

if (closeBtn && panel) {
  closeBtn.addEventListener("click", () => {
    panel.style.right = "-320px";
  });
}

let currentLang = "en";

function setLang(lang) {
  currentLang = lang;

  const btnEn = document.getElementById("btn-en");
  const btnAz = document.getElementById("btn-az");
  if (btnEn) {
    btnEn.style.background = lang === "en" ? "rgba(255,255,255,0.12)" : "transparent";
    btnEn.style.color = lang === "en" ? "#ffffff" : "rgba(255,255,255,0.4)";
  }
  if (btnAz) {
    btnAz.style.background = lang === "az" ? "rgba(255,255,255,0.12)" : "transparent";
    btnAz.style.color = lang === "az" ? "#ffffff" : "rgba(255,255,255,0.4)";
  }

  const currentName = panelName ? panelName.textContent : "";
  if (currentName && panelName && panelDesc) {
    const descriptions = lang === "en" ? PART_DESCRIPTIONS : PART_DESCRIPTIONS_AZ;

    for (const key in PART_DESCRIPTIONS) {
      if (
        PART_DESCRIPTIONS[key].name === currentName ||
        PART_DESCRIPTIONS_AZ[key]?.name === currentName
      ) {
        const data = descriptions[key];
        if (data) {
          panelName.textContent = data.name;
          panelDesc.textContent = data.desc;
        }
        break;
      }
    }
  }
}

window.setLang = setLang;

const tooltipNames = {
  en: {
    Soma: "Soma",
    Nucleus: "Nucleus",
    Dendrites: "Dendrites",
    "Dendritic Spine": "Dendritic Spine",
    "Axon Hillock": "Axon Hillock",
    Axon: "Axon",
    "Myelin Sheath": "Myelin Sheath",
    "Node of Ranvier": "Node of Ranvier",
    "Axon Terminal": "Axon Terminal",
    "Synaptic Bouton": "Synaptic Bouton",
    Mitochondria: "Mitochondria",
    "Nissl Body": "Nissl Body",
    "Schwann Cell": "Schwann Cell",
  },
  az: {
    Soma: "Soma",
    Nucleus: "Nüvə",
    Dendrites: "Dendritlər",
    "Dendritic Spine": "Dendritik Tikan",
    "Axon Hillock": "Akson Təpəciyi",
    Axon: "Akson",
    "Myelin Sheath": "Mielin Qılafı",
    "Node of Ranvier": "Ranvye Düyünü",
    "Axon Terminal": "Akson Terminası",
    "Synaptic Bouton": "Sinaptik Düymə",
    Mitochondria: "Mitoxondriya",
    "Nissl Body": "Nissl Cisimciyi",
    "Schwann Cell": "Şvan Hüceyrəsi",
  },
};

function random(a, b) {
  return a + Math.random() * (b - a);
}

function lerpVec(a, b, t) {
  return a.clone().lerp(b, t);
}

/**
 * Tube along curve with radius linearly interpolated from r0 to r1 over arc length.
 * @param innerTubeSegments subdivisions along each short chord (higher = smoother joins)
 */
function createTaperedTubeGeometry(
  curve,
  tubularSegments,
  r0,
  r1,
  radialSegments,
  innerTubeSegments = 4
) {
  const geoms = [];
  for (let i = 0; i < tubularSegments; i++) {
    const u0 = i / tubularSegments;
    const u1 = (i + 1) / tubularSegments;
    const p0 = curve.getPointAt(u0);
    const p1 = curve.getPointAt(u1);
    const rad0 = r0 + (r1 - r0) * u0;
    const rad1 = r0 + (r1 - r0) * u1;
    const seg = new THREE.LineCurve3(p0, p1);
    const midR = (rad0 + rad1) * 0.5;
    const g = new THREE.TubeGeometry(seg, innerTubeSegments, midR, radialSegments, false);
    geoms.push(g);
  }
  return mergeGeometries(geoms);
}

function init() {
  const root = document.getElementById("root");
  if (!root) return;
  root.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "neuron-scene";
  root.appendChild(wrap);

  const tooltip = document.createElement("div");
  tooltip.style.cssText = `
    position: fixed;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.35);
    color: #ffffff;
    font-family: monospace;
    font-size: 11px;
    letter-spacing: 0.15em;
    padding: 5px 12px;
    border-radius: 4px;
    pointer-events: none;
    display: none;
    text-transform: uppercase;
    z-index: 200;
  `;
  document.body.appendChild(tooltip);

  const scene = new THREE.Scene();
  const bgColor = 0x000000;
  scene.background = new THREE.Color(bgColor);
  scene.fog = new THREE.FogExp2(bgColor, 0.008);

  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    500
  );
  camera.position.set(0, 2, 16);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  wrap.appendChild(renderer.domElement);

  renderer.domElement.addEventListener("click", (e) => {
    const mouse = new THREE.Vector2(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1
    );

    const clickRaycaster = new THREE.Raycaster();
    clickRaycaster.setFromCamera(mouse, camera);

    const allMeshes = [];
    scene.traverse((obj) => {
      if (obj.isMesh && obj.userData.label) {
        allMeshes.push(obj);
      }
    });

    const hits = clickRaycaster.intersectObjects(allMeshes, false);

    if (hits.length > 0) {
      const label = hits[0].object.userData.label;
      const descriptions = currentLang === "en" ? PART_DESCRIPTIONS : PART_DESCRIPTIONS_AZ;
      const data = descriptions[label];
      if (data && panel && panelName && panelDesc) {
        panelName.textContent = data.name;
        panelDesc.textContent = data.desc;
        panel.style.right = "0px";
      }
    }
  });

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.35;
  controls.mouseButtons = {
    LEFT: THREE.MOUSE.ROTATE,
    MIDDLE: THREE.MOUSE.DOLLY,
    RIGHT: THREE.MOUSE.PAN,
  };

  const neuronGroup = new THREE.Group();
  scene.add(neuronGroup);

  const rayMeshes = [];

  function registerLabel(mesh, label) {
    mesh.userData.label = label;
    rayMeshes.push(mesh);
  }

  // --- 1. SOMA ---
  const somaGeom = new THREE.SphereGeometry(1.2, 48, 48);
  const posAttr = somaGeom.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const noise = 1 + 0.07 * Math.sin(x * 4) * Math.cos(y * 3.7) * Math.sin(z * 5);
    posAttr.setXYZ(i, x * noise, y * noise, z * noise);
  }
  posAttr.needsUpdate = true;
  somaGeom.computeVertexNormals();

  const soma = new THREE.Mesh(somaGeom);
  soma.material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x2de89a),
    emissive: new THREE.Color(0x000000),
    emissiveIntensity: 0,
    roughness: 0.0,
    metalness: 0.0,
    transmission: 0.95,
    thickness: 0.3,
    ior: 1.2,
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
    depthWrite: false,
    clearcoat: 0.0,
  });
  soma.material.color.set(0x1a6b52);
  soma.material.emissive = new THREE.Color(0x3a1510);
  soma.material.transmission = 0.6;
  soma.material.opacity = 0.45;
  soma.material.depthWrite = false;
  soma.material.side = THREE.DoubleSide;
  neuronGroup.add(soma);
  registerLabel(soma, "Soma");

  const somaInteriorLight = new THREE.PointLight(0x7ecfb3, 1.5, 3);
  somaInteriorLight.position.set(0, 0, 0);
  neuronGroup.add(somaInteriorLight);

  // --- 2. NUCLEUS ---
  const nucleusGeom = new THREE.SphereGeometry(0.48, 24, 24);
  const nucleusMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x4466cc),
    emissive: new THREE.Color(0x111833),
    emissiveIntensity: 0.6,
    transparent: true,
    opacity: 0.85,
  });
  const nucleus = new THREE.Mesh(nucleusGeom, nucleusMat);
  nucleus.position.set(0.05, 0.05, 0);
  nucleus.renderOrder = 1;
  neuronGroup.add(nucleus);
  registerLabel(nucleus, "Nucleus");

  const mitoBodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xe05050),
    emissive: new THREE.Color(0x500000),
    emissiveIntensity: 0.4,
    roughness: 0.5,
  });
  const mitoCristaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xe05050),
    emissive: new THREE.Color(0x500000),
    emissiveIntensity: 0.3,
    roughness: 0.5,
  });

  function makeMitochondrionMesh() {
    const body = new THREE.SphereGeometry(0.12, 12, 12);
    body.scale(1, 0.5, 0.5);
    const numCristae = Math.random() < 0.5 ? 2 : 3;
    const cristaOffsets = [
      [0.065, 0.01, 0.025],
      [-0.055, 0.035, -0.02],
      [0.015, -0.045, 0.035],
    ];
    const parts = [body];
    for (let i = 0; i < numCristae; i++) {
      const cg = new THREE.SphereGeometry(0.04, 6, 6);
      cg.scale(0.85, 0.4, 1.1);
      cg.translate(cristaOffsets[i][0], cristaOffsets[i][1], cristaOffsets[i][2]);
      parts.push(cg);
    }
    const merged = mergeGeometries(parts, true);
    const mats = [mitoBodyMat];
    for (let i = 0; i < numCristae; i++) mats.push(mitoCristaMat);
    return new THREE.Mesh(merged, mats);
  }

  const mitoConfigs = [
    { pos: new THREE.Vector3(-0.5, 0.3, 0.2), scale: new THREE.Vector3(1.0, 0.45, 0.45) },
    { pos: new THREE.Vector3(0.4, -0.3, 0.4), scale: new THREE.Vector3(0.9, 0.4, 0.5) },
    { pos: new THREE.Vector3(-0.2, 0.5, -0.3), scale: new THREE.Vector3(1.1, 0.42, 0.42) },
  ];
  for (const cfg of mitoConfigs) {
    const mito = makeMitochondrionMesh();
    mito.position.copy(cfg.pos);
    mito.scale.copy(cfg.scale);
    mito.renderOrder = 1;
    registerLabel(mito, "Mitochondria");
    neuronGroup.add(mito);
  }

  const nisslMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x8855aa),
    emissive: new THREE.Color(0x220033),
    emissiveIntensity: 0.42,
    roughness: 0.7,
    transparent: true,
    opacity: 0.75,
  });
  const nisslPositions = [
    new THREE.Vector3(0.55, 0.4, 0.1),
    new THREE.Vector3(-0.55, 0.35, 0.2),
    new THREE.Vector3(0.3, -0.55, 0.3),
    new THREE.Vector3(-0.3, -0.5, -0.2),
    new THREE.Vector3(0.5, 0.1, -0.5),
    new THREE.Vector3(-0.4, 0.2, 0.55),
  ];
  for (const np of nisslPositions) {
    const ng = new THREE.SphereGeometry(0.08, 8, 8);
    const nPos = ng.attributes.position;
    for (let i = 0; i < nPos.count; i++) {
      const x = nPos.getX(i);
      const y = nPos.getY(i);
      const z = nPos.getZ(i);
      const s = 1 + 0.15 * Math.random();
      nPos.setXYZ(i, x * s, y * s, z * s);
    }
    nPos.needsUpdate = true;
    ng.computeVertexNormals();
    const nissl = new THREE.Mesh(ng, nisslMat);
    nissl.position.copy(np);
    nissl.renderOrder = 1;
    registerLabel(nissl, "Nissl Body");
    neuronGroup.add(nissl);
  }

  const dendriteMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x7ecfb3),
    emissive: new THREE.Color(0x0a2a1a),
    emissiveIntensity: 0.25,
    roughness: 0.5,
  });
  const spineMat = new THREE.MeshPhysicalMaterial({
    color: 0x5dcaa5,
    emissive: 0x0a2a1a,
    emissiveIntensity: 0.25,
    roughness: 0.5,
  });

  const spineGeomShared = new THREE.SphereGeometry(0.035, 10, 10);

  // --- 3. DENDRITES ---
  function makeDendrite(start, direction, radius, depth) {
    if (depth <= 0 || radius < 0.015) return;

    const dir = direction.clone().normalize();
    const len = random(1.0, 1.6) * (depth / 5);
    const end = start.clone().add(dir.clone().multiplyScalar(len));
    const mid = lerpVec(start, end, 0.5);
    mid.add(
      new THREE.Vector3(random(-0.1, 0.1), random(-0.1, 0.1), random(-0.1, 0.1))
    );
    const q1 = lerpVec(start, mid, 0.45);
    q1.add(new THREE.Vector3(random(-0.035, 0.035), random(-0.035, 0.035), random(-0.035, 0.035)));
    const q2 = lerpVec(mid, end, 0.55);
    q2.add(new THREE.Vector3(random(-0.035, 0.035), random(-0.035, 0.035), random(-0.035, 0.035)));

    const curve = new THREE.CatmullRomCurve3(
      [start.clone(), q1, mid, q2, end.clone()],
      false,
      "centripetal"
    );
    const tubeGeom = createTaperedTubeGeometry(curve, 28, radius, radius * 0.7, 12, 8);
    const branchMesh = new THREE.Mesh(tubeGeom, dendriteMat);
    neuronGroup.add(branchMesh);
    registerLabel(branchMesh, "Dendrites");

    const spineCount = Math.floor(random(3, 5));
    for (let s = 0; s < spineCount; s++) {
      const t = random(0.15, 0.85);
      const spinePos = curve.getPointAt(t);
      const spine = new THREE.Mesh(spineGeomShared, spineMat);
      spine.position.copy(spinePos);
      neuronGroup.add(spine);
      registerLabel(spine, "Dendritic Spine");
    }

    const spreadMin = 0.4;
    const spreadMax = 0.7;
    for (let c = 0; c < 2; c++) {
      const axis = new THREE.Vector3(random(-1, 1), random(-0.2, 1), random(-1, 1)).normalize();
      const angle = random(spreadMin, spreadMax);
      const q = new THREE.Quaternion().setFromAxisAngle(axis, angle);
      const childDir = dir.clone().applyQuaternion(q).normalize();
      makeDendrite(end.clone(), childDir, radius * 0.65, depth - 1);
    }
  }

  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const y = 0.2 + t * 0.75;
    const ringR = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * golden;
    const dir = new THREE.Vector3(
      Math.cos(theta) * ringR,
      y,
      Math.sin(theta) * ringR
    ).normalize();
    const start = dir.clone().multiplyScalar(1.15);
    makeDendrite(start, dir, 0.22, 6);
  }

  // --- 4. AXON HILLOCK (tapered tube from soma bottom to axon start) ---
  const hillockCurve = new THREE.LineCurve3(
    new THREE.Vector3(0, -1.2, 0),
    new THREE.Vector3(0, -1.8, 0)
  );
  const hillockGeom = createTaperedTubeGeometry(hillockCurve, 14, 0.28, 0.16, 8, 5);
  const hillockMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xe8c07a),
    emissive: 0x2a1000,
    emissiveIntensity: 0.3,
  });
  const hillock = new THREE.Mesh(hillockGeom, hillockMat);
  neuronGroup.add(hillock);
  registerLabel(hillock, "Axon Hillock");

  // --- 5. AXON ---
  const axonPoints = [new THREE.Vector3(0, -1.8, 0)];
  for (let i = 1; i < 20; i++) {
    const prev = axonPoints[axonPoints.length - 1];
    const dy = 0.55 + random(0, 0.1);
    axonPoints.push(
      new THREE.Vector3(
        prev.x + random(-0.06, 0.06),
        prev.y - dy,
        prev.z + random(-0.04, 0.04)
      )
    );
  }
  const axonCurve = new THREE.CatmullRomCurve3(axonPoints);
  const axonGeom = new THREE.TubeGeometry(axonCurve, 72, 0.09, 10, false);
  const axonMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x4a90d9),
    emissive: new THREE.Color(0x061828),
    emissiveIntensity: 0.4,
    roughness: 0.3,
    clearcoat: 0.8,
  });
  const axonMesh = new THREE.Mesh(axonGeom, axonMat);
  neuronGroup.add(axonMesh);
  registerLabel(axonMesh, "Axon");

  const myelinMat = new THREE.MeshPhysicalMaterial({
    color: 0xef9f27,
    emissive: 0x2a1800,
    emissiveIntensity: 0.25,
    roughness: 0.45,
    clearcoat: 0.5,
  });
  const nodeMat = new THREE.MeshPhysicalMaterial({
    color: 0x9a9a96,
    emissive: 0x353540,
    emissiveIntensity: 0.58,
    roughness: 0.32,
    metalness: 0.12,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
  });

  const upRef = new THREE.Vector3(0, 1, 0);

  const myelinGeomShared = new THREE.CylinderGeometry(0.155, 0.155, 0.55, 12);
  const schwannShellGeomShared = new THREE.SphereGeometry(1, 12, 12);
  const nodeGeomShared = new THREE.TorusGeometry(0.1, 0.018, 5, 12);

  const schwannMat = new THREE.MeshPhysicalMaterial({
    color: 0x9fe1cb,
    emissive: 0x0a2a1a,
    emissiveIntensity: 0.15,
    roughness: 0.6,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide,
  });

  // --- 6 & 7. MYELIN + NODES OF RANVIER ---
  const myelinTValues = [];
  for (let k = 0; k < 12; k++) {
    myelinTValues.push(0.06 + ((0.88 - 0.06) * (k + 0.5)) / 12);
  }

  for (let k = 0; k < 12; k++) {
    const t = myelinTValues[k];
    const pt = axonCurve.getPointAt(t);
    const tangent = axonCurve.getTangentAt(t).normalize();
    const myelin = new THREE.Mesh(myelinGeomShared, myelinMat);
    myelin.position.copy(pt);
    myelin.quaternion.setFromUnitVectors(upRef, tangent);
    neuronGroup.add(myelin);
    registerLabel(myelin, "Myelin Sheath");

    if (k % 2 === 0) {
      const schwann = new THREE.Mesh(schwannShellGeomShared, schwannMat);
      schwann.position.copy(pt);
      schwann.quaternion.copy(myelin.quaternion);
      schwann.scale.set(0.22, 0.38, 0.22);
      registerLabel(schwann, "Schwann Cell");
      neuronGroup.add(schwann);
    }

    if (k < 11) {
      const tNext = myelinTValues[k + 1];
      const tGap = (t + tNext) * 0.5;
      const pGap = axonCurve.getPointAt(tGap);
      const tanGap = axonCurve.getTangentAt(tGap).normalize();
      const nodeMesh = new THREE.Mesh(nodeGeomShared, nodeMat);
      nodeMesh.position.copy(pGap);
      nodeMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tanGap);
      neuronGroup.add(nodeMesh);
      registerLabel(nodeMesh, "Node of Ranvier");
    }
  }

  // --- 8. AXON TERMINALS ---
  const axonEnd = axonCurve.getPoint(1.0);
  const angles = [0, 1.05, 2.1, 3.14, 4.19, 5.24];
  const boutonMat = new THREE.MeshPhysicalMaterial({
    color: 0xd4537e,
    emissive: 0x440011,
    emissiveIntensity: 0.6,
    clearcoat: 1.0,
  });
  const boutonGeomShared = new THREE.SphereGeometry(0.13, 16, 16);

  for (const ang of angles) {
    const endPt = new THREE.Vector3(
      axonEnd.x + Math.cos(ang) * 0.7,
      axonEnd.y - random(0.3, 0.8),
      axonEnd.z + Math.sin(ang) * 0.7
    );
    const termCurve = new THREE.CatmullRomCurve3([axonEnd.clone(), endPt.clone()]);
    const termGeom = new THREE.TubeGeometry(termCurve, 10, 0.028, 6, false);
    const termMesh = new THREE.Mesh(termGeom, axonMat);
    neuronGroup.add(termMesh);
    registerLabel(termMesh, "Axon Terminal");

    const bouton = new THREE.Mesh(boutonGeomShared, boutonMat);
    bouton.position.copy(endPt);
    neuronGroup.add(bouton);
    registerLabel(bouton, "Synaptic Bouton");
  }

  // --- 9. ACTION POTENTIAL PULSE ---
  const pulseCoreGeom = new THREE.SphereGeometry(0.2, 16, 16);
  const pulseCoreMat = new THREE.MeshBasicMaterial({ color: 0x00ffcc });
  const pulseCore = new THREE.Mesh(pulseCoreGeom, pulseCoreMat);

  const pulseHaloGeom = new THREE.SphereGeometry(0.4, 16, 16);
  const pulseHaloMat = new THREE.MeshBasicMaterial({
    color: 0x00ffcc,
    transparent: true,
    opacity: 0.18,
    side: THREE.BackSide,
  });
  const pulseHalo = new THREE.Mesh(pulseHaloGeom, pulseHaloMat);

  const pulseLight = new THREE.PointLight(0x00ffcc, 5, 3);
  const pulseGroup = new THREE.Group();
  pulseGroup.add(pulseCore, pulseHalo, pulseLight);
  neuronGroup.add(pulseGroup);

  let pulseT = 0;

  neuronGroup.updateMatrixWorld(true);
  const neuronBounds = new THREE.Box3().setFromObject(neuronGroup);
  const neuronSphere = neuronBounds.getBoundingSphere(new THREE.Sphere());
  const neuronCenter = neuronSphere.center.clone();
  const neuronRadius = Math.max(neuronSphere.radius, 0.5);
  const fovRad = (camera.fov * Math.PI) / 180;
  const fitPadding = 1.22;
  const fitDist = (neuronRadius / Math.sin(fovRad / 2)) * fitPadding;
  const viewDir = new THREE.Vector3(0.42, 0.2, 1).normalize();
  camera.position.copy(neuronCenter.clone().add(viewDir.multiplyScalar(fitDist)));
  camera.near = Math.max(0.05, fitDist / 1000);
  camera.far = Math.max(500, fitDist * 15);
  camera.updateProjectionMatrix();
  controls.target.copy(neuronCenter);
  controls.update();

  // --- 10. LIGHTING ---
  scene.add(new THREE.AmbientLight(0x1a3050, 2.05));
  scene.add(new THREE.HemisphereLight(0x8eb4d4, 0x0c1828, 0.65));

  const somaGlow = new THREE.PointLight(0x7ecfb3, 4.2, 24);
  somaGlow.position.set(0, 0, 0);
  scene.add(somaGlow);

  const dirLight = new THREE.DirectionalLight(0x9ed0f0, 2.45);
  dirLight.position.set(-5, 4, -6);
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0xa8c8e8, 1.1);
  fillLight.position.set(6, 2, 8);
  scene.add(fillLight);

  const accentLight = new THREE.PointLight(0x00ffcc, 1.15, 35);
  accentLight.position.set(3, -3, 5);
  scene.add(accentLight);

  // --- 11. NEURAL NETWORK BACKGROUND ---
  const netGroup = new THREE.Group();
  scene.add(netGroup);
  const netRadius = 16;
  const netNodes = [];
  const netNodeMat = new THREE.MeshBasicMaterial({
    color: 0x00ffcc,
    transparent: true,
    opacity: 0.35,
  });

  for (let n = 0; n < 50; n++) {
    const theta = random(0, Math.PI * 2);
    const phi = Math.acos(random(-1, 1));
    const r = netRadius * Math.cbrt(Math.random());
    const p = new THREE.Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
    const ng = new THREE.SphereGeometry(0.05, 6, 6);
    const nm = new THREE.Mesh(ng, netNodeMat);
    nm.position.copy(p);
    netGroup.add(nm);
    netNodes.push({
      base: p.clone(),
      mesh: nm,
      phase: random(0, Math.PI * 2),
      freq: random(0.4, 1.2),
      amp: 0.35,
    });
  }

  const netEdges = [];
  const lineVerts = [];
  for (let i = 0; i < netNodes.length; i++) {
    for (let j = i + 1; j < netNodes.length; j++) {
      if (netNodes[i].base.distanceTo(netNodes[j].base) < 5) {
        netEdges.push(i, j);
        lineVerts.push(
          netNodes[i].base.x,
          netNodes[i].base.y,
          netNodes[i].base.z,
          netNodes[j].base.x,
          netNodes[j].base.y,
          netNodes[j].base.z
        );
      }
    }
  }
  const lineGeom = new THREE.BufferGeometry();
  const linePos = new Float32Array(lineVerts);
  lineGeom.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00ffcc,
    transparent: true,
    opacity: 0.06,
  });
  const netLines = new THREE.LineSegments(lineGeom, lineMat);
  netGroup.add(netLines);

  // --- 12. STAR FIELD ---
  const starPositions = new Float32Array(1000 * 3);
  for (let s = 0; s < 1000; s++) {
    const u = Math.random() * 2 - 1;
    const t = Math.random() * Math.PI * 2;
    const rr = 90 * Math.cbrt(Math.random());
    const sq = Math.sqrt(1 - u * u);
    starPositions[s * 3] = rr * sq * Math.cos(t);
    starPositions[s * 3 + 1] = rr * u;
    starPositions[s * 3 + 2] = rr * sq * Math.sin(t);
  }
  const starGeom = new THREE.BufferGeometry();
  starGeom.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xc8dcff,
    size: 0.055,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const stars = new THREE.Points(starGeom, starMat);
  scene.add(stars);

  scene.traverse((obj) => {
    if (obj.isMesh) {
      if (obj === soma) {
        obj.renderOrder = 999;
      } else {
        obj.renderOrder = 0;
      }
    }
  });

  // --- 13. HOVER LABELS ---
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(2, 2);
  let lastClientX = -1;
  let lastClientY = -1;

  function onPointerMove(event) {
    pointerNdc.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointerNdc.y = -(event.clientY / window.innerHeight) * 2 + 1;
    lastClientX = event.clientX;
    lastClientY = event.clientY;
  }
  window.addEventListener("mousemove", onPointerMove);

  renderer.domElement.addEventListener("pointerdown", () => {
    controls.autoRotate = false;
  });
  window.addEventListener("pointerup", () => {
    controls.autoRotate = true;
  });
  renderer.domElement.addEventListener("pointerleave", () => {
    controls.autoRotate = true;
    pointerNdc.set(2, 2);
    tooltip.style.display = "none";
  });

  const clock = new THREE.Clock();
  let netLineFrame = 0;

  function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    somaGlow.intensity = 3.6 + 1.1 * Math.sin(time * 1.4);

    pulseT += 0.003;
    if (pulseT >= 1.0) pulseT -= 1.0;
    const pulsePos = axonCurve.getPointAt(pulseT);
    pulseGroup.position.copy(pulsePos);

    for (const node of netNodes) {
      const o = node.amp * Math.sin(time * node.freq + node.phase);
      node.mesh.position.set(
        node.base.x + o * 0.3,
        node.base.y + o * 0.25,
        node.base.z + o * 0.28
      );
    }
    netLineFrame++;
    if (netLineFrame % 2 === 0) {
      const lp = lineGeom.attributes.position;
      let vi = 0;
      for (let e = 0; e < netEdges.length; e += 2) {
        const a = netNodes[netEdges[e]].mesh.position;
        const b = netNodes[netEdges[e + 1]].mesh.position;
        lp.setXYZ(vi++, a.x, a.y, a.z);
        lp.setXYZ(vi++, b.x, b.y, b.z);
      }
      lp.needsUpdate = true;
    }

    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(rayMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.label) {
      const label = hits[0].object.userData.label;
      const displayName = tooltipNames[currentLang][label] || label;
      tooltip.textContent = displayName;
      tooltip.style.display = "block";
      tooltip.style.left = `${lastClientX + 15}px`;
      tooltip.style.top = `${lastClientY + 15}px`;
    } else {
      tooltip.style.display = "none";
    }

    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

init();
