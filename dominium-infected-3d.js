import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';

const SAVE_KEY = 'dominium-infected-exploration-v1';
const LOST_POWER_SEQUENCE = [2, 1, 3];

export function mount({ root, onOpenCell, onLocation } = {}) {
  if (!root) throw new Error('The 3D exploration root is missing.');

  const canvas = root.querySelector('#infection-3d-canvas');
  const world = root.querySelector('#infection-3d-world');
  const gate = root.querySelector('#infection-3d-start-gate');
  const message = root.querySelector('#infection-3d-message');
  const objective = root.querySelector('#infection-3d-objective');
  const recordCount = root.querySelector('#infection-3d-record-count');
  const keyStatus = root.querySelector('#infection-3d-key-status');
  const targetLabel = root.querySelector('#infection-3d-target-label');
  const interactButton = root.querySelector('[data-3d-interact]');
  const casebook = root.querySelector('#infection-3d-casebook');
  const status = root.querySelector('#infection-3d-status');
  const t = key => window.DoomsdayI18n?.t(key) || key;

  if (!canvas || !world) throw new Error('The 3D exploration canvas is unavailable.');

  const saved = readSave();
  const state = {
    started: false,
    paused: true,
    pointerLocked: false,
    diaryFound: Boolean(saved.diaryFound),
    terminalRead: Boolean(saved.terminalRead),
    keyFound: Boolean(saved.keyFound),
    cell01DoorOpen: Boolean(saved.cell01DoorOpen),
    lostWingOpen: Boolean(saved.lostWingOpen),
    lostSwitchStep: Math.min(3, Math.max(0, Number(saved.lostSwitchStep) || 0)),
    lostSignalRestored: Boolean(saved.lostSignalRestored),
    lostRecordFound: Boolean(saved.lostRecordFound),
    specimenStage: Math.min(4, Math.max(1, Number(saved.specimenStage) || 1)),
    visitedZones: new Set(['hub', ...(Array.isArray(saved.visitedZones) ? saved.visitedZones.filter(zone => ['corridor', 'cells', 'cell01', 'morgue', 'lost'].includes(zone)) : [])]),
    currentZone: '',
    target: null,
    selectedMessage: null,
    statusTimer: 0
  };

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: window.innerWidth > 760,
    alpha: false,
    powerPreference: 'low-power'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.25 : 1.6));
  renderer.setSize(canvas.clientWidth || root.clientWidth, canvas.clientHeight || root.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1416);
  scene.fog = new THREE.FogExp2(0x0c1416, 0.018);
  scene.add(new THREE.HemisphereLight(0xb8d2d0, 0x202728, 1.45));
  scene.add(new THREE.AmbientLight(0xabc8ca, 0.58));
  const architecturalFill = new THREE.DirectionalLight(0xb9d0ce, 1.05);
  architecturalFill.position.set(-4, 8, 5);
  scene.add(architecturalFill);

  const camera = new THREE.PerspectiveCamera(73, 1, 0.08, 72);
  camera.position.set(0, 1.66, 11.8);
  camera.rotation.order = 'YXZ';
  let yaw = 0;
  let pitch = -0.035;
  const clock = new THREE.Clock();
  const raycaster = new THREE.Raycaster();
  const center = new THREE.Vector2(0, 0);
  const interactables = [];
  const movingLights = [];
  const dustMotes = [];
  let lostDoorGroup = null;
  let lostDoorHinge = null;
  let cell01DoorHinge = null;
  let lostPowerScreen = null;
  let lostArchiveScreen = null;
  const lostSwitchLevers = [];
  let specimenTexture = null;
  let specimenStageOneTexture = null;
  let specimenMaterial = null;
  let cell01SpecimenMaterial = null;
  const pressed = new Set();
  const touchMove = new Set();
  const scratchForward = new THREE.Vector3();
  const scratchRight = new THREE.Vector3();
  const nextPosition = new THREE.Vector3();
  let activePointer = null;
  let previousPointer = null;
  let pointerLockFailed = false;
  let animationFrame = 0;
  let lastStatus = '';
  let targetPickElapsed = 0;

  function createSurfaceTexture({ base = '#20292b', seam = 'rgba(163,197,197,.16)', stain = 'rgba(0,0,0,.26)', stripe = null, seed = 1, repeat = [1, 1] } = {}) {
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 256;
    textureCanvas.height = 256;
    const context = textureCanvas.getContext('2d');
    let randomState = seed >>> 0;
    const random = () => {
      randomState = (randomState * 1664525 + 1013904223) >>> 0;
      return randomState / 4294967296;
    };

    context.fillStyle = base;
    context.fillRect(0, 0, 256, 256);
    context.globalAlpha = 0.42;
    for (let index = 0; index < 520; index += 1) {
      const size = 1 + random() * 5;
      context.fillStyle = random() > 0.72 ? seam : stain;
      context.fillRect(random() * 256, random() * 256, size, size * (0.35 + random()));
    }
    context.globalAlpha = 0.58;
    context.strokeStyle = seam;
    context.lineWidth = 1;
    for (let offset = 0; offset <= 256; offset += 32 + Math.round(random() * 18)) {
      context.beginPath();
      context.moveTo(0, offset + random() * 5);
      context.lineTo(256, offset + random() * 5);
      context.stroke();
    }
    if (stripe) {
      context.globalAlpha = 0.72;
      context.save();
      context.rotate(-Math.PI / 4);
      context.fillStyle = stripe;
      for (let offset = -360; offset < 520; offset += 30) context.fillRect(offset, -20, 12, 380);
      context.restore();
    }
    context.globalAlpha = 1;

    const texture = new THREE.CanvasTexture(textureCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeat[0], repeat[1]);
    texture.anisotropy = 2;
    return texture;
  }

  const surfaceTextures = {
    floor: createSurfaceTexture({ base: '#20292b', seam: 'rgba(160,190,190,.2)', stain: 'rgba(0,0,0,.27)', seed: 13, repeat: [2.2, 7] }),
    concrete: createSurfaceTexture({ base: '#364143', seam: 'rgba(190,211,207,.2)', stain: 'rgba(4,8,9,.23)', seed: 27, repeat: [2, 1.3] }),
    darkConcrete: createSurfaceTexture({ base: '#1d2729', seam: 'rgba(125,155,157,.18)', stain: 'rgba(0,0,0,.34)', seed: 41, repeat: [2.4, 1.5] }),
    panel: createSurfaceTexture({ base: '#465254', seam: 'rgba(210,226,220,.24)', stain: 'rgba(4,8,9,.24)', seed: 61, repeat: [2.4, 1.2] }),
    steel: createSurfaceTexture({ base: '#788486', seam: 'rgba(239,245,235,.22)', stain: 'rgba(11,19,20,.25)', seed: 79, repeat: [3.2, 1] }),
    cold: createSurfaceTexture({ base: '#1e363a', seam: 'rgba(184,229,232,.28)', stain: 'rgba(95,181,191,.14)', seed: 113, repeat: [3, 2] }),
    restricted: createSurfaceTexture({ base: '#351619', seam: 'rgba(156,64,69,.2)', stain: 'rgba(0,0,0,.38)', seed: 131, repeat: [2.2, 1.6] }),
    danger: createSurfaceTexture({ base: '#311417', seam: 'rgba(210,61,68,.2)', stain: 'rgba(0,0,0,.38)', stripe: 'rgba(218,154,58,.66)', seed: 97, repeat: [2, 1] })
  };

  const materials = {
    floor: new THREE.MeshStandardMaterial({ map: surfaceTextures.floor, color: 0xffffff, metalness: 0.06, roughness: 0.92 }),
    wall: new THREE.MeshStandardMaterial({ map: surfaceTextures.concrete, color: 0xffffff, metalness: 0.04, roughness: 0.95 }),
    wallDark: new THREE.MeshStandardMaterial({ map: surfaceTextures.darkConcrete, color: 0xffffff, metalness: 0.08, roughness: 0.92 }),
    panel: new THREE.MeshStandardMaterial({ map: surfaceTextures.panel, color: 0xffffff, metalness: 0.26, roughness: 0.7 }),
    steel: new THREE.MeshStandardMaterial({ map: surfaceTextures.steel, color: 0xffffff, metalness: 0.44, roughness: 0.52 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x36545a, metalness: 0.3, roughness: 0.15, transparent: true, opacity: 0.32 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x17333a, emissive: 0x2a9dad, emissiveIntensity: 1.7, metalness: 0.22, roughness: 0.35 }),
    ice: new THREE.MeshStandardMaterial({ color: 0x8bbec3, emissive: 0x347985, emissiveIntensity: 0.48, metalness: 0.58, roughness: 0.3 }),
    red: new THREE.MeshStandardMaterial({ color: 0x761820, emissive: 0xc51d2c, emissiveIntensity: 1.2, metalness: 0.3, roughness: 0.3 }),
    darkRed: new THREE.MeshStandardMaterial({ map: surfaceTextures.restricted, color: 0xffffff, emissive: 0x5c1018, emissiveIntensity: 0.48, metalness: 0.54, roughness: 0.52 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xb7ad96, roughness: 0.95, metalness: 0 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb68a4a, emissive: 0x4c2b0a, emissiveIntensity: 0.35, metalness: 0.85, roughness: 0.28 })
  };

  const zoneMaterials = {
    hazardFloor: new THREE.MeshBasicMaterial({ map: surfaceTextures.danger, color: 0xffffff, transparent: true, opacity: 0.78, side: THREE.DoubleSide, toneMapped: false }),
    coldFloor: new THREE.MeshBasicMaterial({ map: surfaceTextures.cold, color: 0xffffff, transparent: true, opacity: 0.56, side: THREE.DoubleSide, toneMapped: false }),
    restrictedFloor: new THREE.MeshBasicMaterial({ map: surfaceTextures.restricted, color: 0xb75a60, transparent: true, opacity: 0.38, side: THREE.DoubleSide, toneMapped: false }),
    cleanFloor: new THREE.MeshBasicMaterial({ map: surfaceTextures.panel, color: 0xb9d7d4, transparent: true, opacity: 0.3, side: THREE.DoubleSide, toneMapped: false })
  };

  const geometry = {
    box: new THREE.BoxGeometry(1, 1, 1),
    plane: new THREE.PlaneGeometry(1, 1),
    cylinder: new THREE.CylinderGeometry(1, 1, 1, 12),
    sphere: new THREE.SphereGeometry(1, 12, 8)
  };

  function readSave() {
    try {
      return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    } catch (error) {
      return {};
    }
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        diaryFound: state.diaryFound,
        terminalRead: state.terminalRead,
        keyFound: state.keyFound,
        cell01DoorOpen: state.cell01DoorOpen,
        lostWingOpen: state.lostWingOpen,
        lostSwitchStep: state.lostSwitchStep,
        lostSignalRestored: state.lostSignalRestored,
        lostRecordFound: state.lostRecordFound,
        specimenStage: state.specimenStage,
        visitedZones: [...state.visitedZones]
      }));
    } catch (error) {}
  }

  function setSpecimenStage(stage, persist = true) {
    state.specimenStage = Math.min(4, Math.max(1, Number(stage) || 1));
    if (state.specimenStage === 1 && specimenStageOneTexture && specimenMaterial) {
      specimenMaterial.map = specimenStageOneTexture;
      specimenMaterial.needsUpdate = true;
    } else if (state.specimenStage >= 2 && specimenTexture) {
      specimenTexture.offset.x = (state.specimenStage - 2) / 3;
      specimenTexture.needsUpdate = true;
      if (specimenMaterial) {
        specimenMaterial.map = specimenTexture;
        specimenMaterial.needsUpdate = true;
      }
    }
    const cellTexture = state.specimenStage === 1 ? specimenStageOneTexture : specimenTexture;
    if (cell01SpecimenMaterial && cellTexture) {
      cell01SpecimenMaterial.map = cellTexture;
      cell01SpecimenMaterial.needsUpdate = true;
      cell01SpecimenMaterial.visible = true;
    }
    world.classList.toggle('is-specimen-stage-four', state.specimenStage === 4);
    movingLights.forEach(item => {
      if (!item.specimenAlarm) return;
      item.active = state.specimenStage === 4;
      item.light.intensity = item.active ? item.base : 0;
      item.lensMaterial.color.setHex(item.active ? 0xb5222d : 0x241719);
      item.lensMaterial.emissive.setHex(item.active ? 0xc51d2c : 0x120507);
      item.lensMaterial.emissiveIntensity = item.active ? 1.6 : 0.08;
    });
    if (persist) save();
  }

  function box(parent, size, position, material, options = {}) {
    const mesh = new THREE.Mesh(geometry.box, material);
    mesh.scale.set(size[0], size[1], size[2]);
    mesh.position.set(position[0], position[1], position[2]);
    if (options.rotation) mesh.rotation.set(...options.rotation);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (options.name) mesh.name = options.name;
    parent.add(mesh);
    return mesh;
  }

  function plane(parent, width, height, position, material, rotation = [0, 0, 0]) {
    const mesh = new THREE.Mesh(geometry.plane, material);
    mesh.scale.set(width, height, 1);
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    parent.add(mesh);
    return mesh;
  }

  function createSign(text, color = '#b8dce0', width = 2.1, height = 0.44) {
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 768;
    signCanvas.height = 160;
    const context = signCanvas.getContext('2d');
    context.fillStyle = 'rgba(3,8,9,.96)';
    context.fillRect(0, 0, signCanvas.width, signCanvas.height);
    context.strokeStyle = 'rgba(142,202,207,.76)';
    context.lineWidth = 5;
    context.strokeRect(4, 4, signCanvas.width - 8, signCanvas.height - 8);
    context.fillStyle = color;
    context.font = 'bold 52px monospace';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text.toUpperCase(), signCanvas.width / 2, signCanvas.height / 2, signCanvas.width - 34);
    const texture = new THREE.CanvasTexture(signCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const signMaterial = new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide, toneMapped: false });
    return new THREE.Mesh(new THREE.PlaneGeometry(width, height), signMaterial);
  }

  function attachSign(parent, text, position, rotation = [0, 0, 0], size) {
    const sign = createSign(text, '#b7dce0', size?.[0] || 2.1, size?.[1] || 0.44);
    sign.position.set(...position);
    sign.rotation.set(...rotation);
    parent.add(sign);
    return sign;
  }

  function makeInteractive(group, id, labelKey, radius = 3.1) {
    group.userData.interaction = { id, labelKey, radius };
    group.traverse(child => {
      if (!child.isMesh) return;
      child.userData.interaction = group.userData.interaction;
      interactables.push(child);
    });
    scene.add(group);
    return group;
  }

  function addFloor(width, depth, x, z) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), materials.floor);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0, z);
    scene.add(mesh);
  }

  function addFloorOverlay(width, depth, x, z, material, y = 0.024, rotation = 0) {
    const overlay = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), material);
    overlay.rotation.set(-Math.PI / 2, 0, rotation);
    overlay.position.set(x, y, z);
    scene.add(overlay);
    return overlay;
  }

  function addWallTrim(x, y, z, width, height, material = materials.panel, rotation = [0, 0, 0]) {
    return box(scene, [width, height, 0.055], [x, y, z], material, { rotation });
  }

  function addCeilingLight(x, y, z, color = 0x9bd8df, intensity = 4.4, range = 8) {
    box(scene, [1.8, 0.06, 0.36], [x, y, z], materials.ice);
    const light = new THREE.PointLight(color, intensity, range, 2);
    light.position.set(x, y - 0.15, z);
    scene.add(light);
    movingLights.push({ light, phase: (x * 4 + z * 3) % 6, base: intensity, danger: false });
  }

  function addRedAlarm(x, y, z, phase = 0) {
    box(scene, [0.26, 0.17, 0.26], [x, y, z], materials.red);
    const light = new THREE.PointLight(0xd91f2d, 1.45, 6, 2);
    light.position.set(x, y - 0.15, z);
    scene.add(light);
    movingLights.push({ light, phase, base: 1.45, danger: true });
  }

  function addAuxiliaryLight(x, y, z, phase = 0) {
    box(scene, [1.15, 0.08, 0.26], [x, y, z], materials.panel);
    const lensMaterial = new THREE.MeshStandardMaterial({
      color: 0x203234,
      emissive: 0x173d42,
      emissiveIntensity: 0.04,
      metalness: 0.08,
      roughness: 0.44
    });
    box(scene, [0.92, 0.045, 0.16], [x, y - 0.052, z], lensMaterial);
    const light = new THREE.PointLight(0x83d4db, 0, 5, 2);
    light.position.set(x, y - 0.16, z);
    scene.add(light);
    movingLights.push({ light, phase, base: 1.8, requiresLostPower: true, lensMaterial });
  }

  function addSpecimenAlertBeacon(x, y, z, phase = 0) {
    box(scene, [0.52, 0.1, 0.25], [x, y, z], materials.darkRed);
    const lensMaterial = new THREE.MeshStandardMaterial({
      color: 0x241719,
      emissive: 0x120507,
      emissiveIntensity: 0.08,
      metalness: 0.12,
      roughness: 0.3
    });
    box(scene, [0.32, 0.045, 0.16], [x, y - 0.064, z], lensMaterial);
    const light = new THREE.PointLight(0xd91f2d, 0, 5.5, 2);
    light.position.set(x, y - 0.12, z);
    scene.add(light);
    movingLights.push({ light, phase, base: 1.35, danger: true, specimenAlarm: true, active: false, lensMaterial });
  }

  function addCorridorWalls() {
    const height = 4.2;
    // The central runner keeps the corridor readable, while the amber thresholds
    // make the cell block feel like an active containment line.
    addFloorOverlay(1.55, 22, 0, -6, zoneMaterials.cleanFloor, 0.024);
    addFloorOverlay(7.4, 0.42, 0, -8.15, zoneMaterials.hazardFloor, 0.026);
    addFloorOverlay(7.4, 0.42, 0, -16.45, zoneMaterials.hazardFloor, 0.026);
    // The openings between these panels connect the main hall to the morgue and sealed wing.
    [-1, 1].forEach(side => {
      const x = side * 4;
      box(scene, [0.34, height, 10], [x, height / 2, -13], materials.wall);
      box(scene, [0.34, height, 7], [x, height / 2, 2.5], materials.wall);
      for (let z = -17; z <= 4; z += 2) {
        const inPortal = z > -8 && z < -1;
        if (!inPortal) {
          box(scene, [0.08, 3.2, 0.035], [x + side * 0.19, 1.95, z], materials.steel);
        }
      }
      [-10.25, -13, -15.75].forEach((z, index) => {
        const panelX = side * 3.79;
        box(scene, [0.045, 1.5, 1.48], [panelX, 1.95, z], materials.panel);
        box(scene, [0.025, 0.5, 0.86], [side * 3.755, 2.1, z], materials.screen);
        box(scene, [0.03, 0.07, 1.05], [side * 3.75, 2.83, z], materials.ice);
        [0, 1, 2].forEach(lightIndex => {
          box(scene, [0.035, 0.075, 0.075], [side * 3.75, 1.54 + lightIndex * 0.18, z + 0.51], lightIndex === 2 ? materials.red : materials.ice);
        });
        const wallLabel = createSign(`HADES // ${String(index + 1).padStart(2, '0')}`, '#b7dce0', 1.2, 0.22);
        wallLabel.position.set(side * 3.72, 3.16, z);
        wallLabel.rotation.set(0, -side * Math.PI / 2, 0);
        scene.add(wallLabel);
      });
      addWallTrim(side * 3.81, 0.84, -6.6, 0.055, 1.25, materials.panel);
      addWallTrim(side * 3.81, 2.7, -6.6, 0.055, 0.78, materials.steel);
    });
    // Leave a real opening only for Cell 01; the other two cells remain sealed.
    box(scene, [0.5, height, 0.35], [-3.85, height / 2, -18], materials.wall);
    box(scene, [5.55, height, 0.35], [1.325, height / 2, -18], materials.wall);
    box(scene, [2.15, 1, 0.35], [-2.55, 3.7, -18], materials.wall);
    box(scene, [8.2, 0.35, 24], [0, height, -6], materials.wallDark);

    for (let index = 0; index < 3; index += 1) {
      const x = -2.55 + index * 2.55;
      const code = String(index + 1).padStart(2, '0');
      const group = new THREE.Group();
      if (code === '01') {
        box(group, [0.18, 3.18, 0.24], [x - 1.02, 1.65, -17.72], materials.darkRed);
        box(group, [0.18, 3.18, 0.24], [x + 1.02, 1.65, -17.72], materials.darkRed);
        box(group, [2.22, 0.18, 0.24], [x, 3.24, -17.72], materials.darkRed);
        box(group, [0.055, 3.02, 0.055], [x - 0.91, 1.62, -17.55], materials.steel);
        box(group, [0.055, 3.02, 0.055], [x + 0.91, 1.62, -17.55], materials.steel);
        box(group, [2.05, 0.055, 0.055], [x, 3.11, -17.55], materials.steel);

        cell01DoorHinge = new THREE.Group();
        cell01DoorHinge.position.set(x - 1.02, 0, -17.72);
        box(cell01DoorHinge, [1.95, 3.02, 0.09], [0.975, 1.62, 0], materials.panel);
        box(cell01DoorHinge, [1.7, 0.1, 0.06], [0.975, 2.94, 0.055], materials.steel);
        box(cell01DoorHinge, [1.7, 0.1, 0.06], [0.975, 0.3, 0.055], materials.steel);
        box(cell01DoorHinge, [1.42, 0.055, 0.04], [0.92, 1.1, 0.06], materials.darkRed);
        box(cell01DoorHinge, [0.86, 0.34, 0.035], [0.88, 2.35, 0.064], materials.glass);
        box(cell01DoorHinge, [0.13, 0.34, 0.07], [1.68, 1.7, 0.08], materials.brass);
        group.add(cell01DoorHinge);
        addFloorOverlay(1.62, 0.46, x, -16.78, zoneMaterials.hazardFloor, 0.027);
        const lamp = new THREE.Mesh(geometry.sphere, materials.red);
        lamp.scale.setScalar(0.12);
        lamp.position.set(x, 3.62, -17.5);
        group.add(lamp);
        attachSign(group, `CELA ${code}`, [x, 3.18, -17.5], [0, 0, 0], [1.35, 0.28]);
        makeInteractive(group, 'cell01-door', 'dominium.infected.3d.target.cell01.door', 3.8);
      } else {
        box(group, [2.05, 3.18, 0.22], [x, 1.65, -17.72], materials.darkRed);
        box(group, [1.68, 2.86, 0.035], [x, 1.68, -17.58], materials.panel);
        box(group, [0.055, 2.56, 0.04], [x + 0.64, 1.68, -17.54], materials.steel);
        box(group, [0.86, 0.62, 0.045], [x - 0.25, 2.28, -17.525], materials.glass);
        box(group, [0.78, 0.055, 0.05], [x - 0.25, 1.945, -17.515], materials.steel);
        box(group, [0.78, 0.055, 0.05], [x - 0.25, 2.615, -17.515], materials.steel);
        addFloorOverlay(1.62, 0.46, x, -16.78, zoneMaterials.hazardFloor, 0.027);
        const lamp = new THREE.Mesh(geometry.sphere, materials.red);
        lamp.scale.setScalar(0.12);
        lamp.position.set(x, 3.62, -17.5);
        group.add(lamp);
        attachSign(group, `CELA ${code}`, [x, 3.18, -17.5], [0, 0, 0], [1.35, 0.28]);
        makeInteractive(group, `cell-${code}`, 'dominium.infected.3d.target.cell', 3.8);
      }
    }

    addCell01Room();

    // The same anonymous specimen can be followed from the baseline through stage 4.
    addSpecimenAlertBeacon(-3.45, 3.96, -9.45, 0.4);
    addSpecimenAlertBeacon(3.45, 3.96, -14.35, 2.1);
    const specimenFeed = new THREE.Group();
    box(specimenFeed, [0.16, 1.48, 2.18], [3.75, 2.28, -11.55], materials.panel);
    const feedBackground = new THREE.MeshBasicMaterial({ color: 0x05090a, toneMapped: false });
    plane(specimenFeed, 1.92, 1.08, [3.655, 2.29, -11.55], feedBackground, [0, -Math.PI / 2, 0]);
    specimenMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    specimenTexture = new THREE.TextureLoader().load('img-dominus/cobaia-001-progressao.png', texture => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.repeat.set(1 / 3, 1);
      specimenTexture = texture;
      setSpecimenStage(state.specimenStage, false);
    });
    specimenStageOneTexture = new THREE.TextureLoader().load('img-dominus/cobaia-001-estagio-1.png', texture => {
      texture.colorSpace = THREE.SRGBColorSpace;
      specimenStageOneTexture = texture;
      setSpecimenStage(state.specimenStage, false);
    });
    specimenMaterial.map = specimenTexture;
    plane(specimenFeed, 1.08, 1.08, [3.64, 2.29, -11.55], specimenMaterial, [0, -Math.PI / 2, 0]);
    attachSign(specimenFeed, 'CAM 04 // AMOSTRA 01', [3.65, 3.16, -11.55], [0, -Math.PI / 2, 0], [1.9, 0.27]);
    const feedGlow = new THREE.PointLight(0x73b8c0, 0.35, 2.7, 2);
    feedGlow.position.set(3.42, 2.27, -11.55);
    specimenFeed.add(feedGlow);
    makeInteractive(specimenFeed, 'specimen-feed', 'dominium.infected.3d.target.specimen.observe', 3.8);
  }

  function addHub() {
    addFloor(16, 10, 0, 10);
    addFloorOverlay(11.8, 5.4, 0, 10.5, zoneMaterials.cleanFloor, 0.024);
    addFloorOverlay(14.2, 0.38, 0, 5.24, zoneMaterials.hazardFloor, 0.026);
    box(scene, [0.34, 4.2, 10], [-8, 2.1, 10], materials.wall);
    box(scene, [0.34, 4.2, 10], [8, 2.1, 10], materials.wall);
    box(scene, [16, 4.2, 0.34], [0, 2.1, 15], materials.wall);
    box(scene, [16, 0.34, 10], [0, 4.2, 10], materials.wallDark);
    [-1, 1].forEach(side => {
      const panelX = side * 7.77;
      box(scene, [0.08, 2, 2.45], [panelX, 2.05, 8.65], materials.panel);
      box(scene, [0.025, 0.74, 1.34], [side * 7.72, 2.16, 8.65], materials.screen);
      box(scene, [0.035, 0.08, 1.66], [side * 7.715, 3.22, 8.65], materials.ice);
      [0, 1, 2].forEach(index => {
        box(scene, [0.035, 0.08, 0.08], [side * 7.715, 1.56, 9.2 + index * 0.2], index === 2 ? materials.red : materials.ice);
      });
      const hubLabel = createSign(side < 0 ? 'OBSERVAÇÃO' : 'HADES // −04', '#b7dce0', 1.9, 0.28);
      hubLabel.position.set(side * 7.7, 3.58, 8.65);
      hubLabel.rotation.set(0, -side * Math.PI / 2, 0);
      scene.add(hubLabel);
    });
    [6.6, 10, 13.4].forEach(z => {
      box(scene, [15.5, 0.1, 0.28], [0, 3.82, z], materials.panel);
      box(scene, [10.8, 0.035, 0.08], [0, 3.75, z], materials.ice);
    });
    [-6.7, -5.75, 5.75, 6.7].forEach(x => {
      addWallTrim(x, 2.05, 14.72, 0.08, 2.2, materials.steel, [0, 0, 0]);
    });
    box(scene, [0.08, 1.2, 2.4], [-7.7, 1.35, 11.8], materials.panel);
    box(scene, [0.08, 1.2, 2.4], [7.7, 1.35, 11.8], materials.panel);
    addCeilingLight(-4.8, 4, 11.1, 0xa9e1e5, 4.2, 10);
    addCeilingLight(4.8, 4, 11.1, 0xa9e1e5, 4.2, 10);
    addCeilingLight(0, 4, 7.1, 0x8fc1c8, 3.1, 8);
    attachSign(scene, 'POSTO DE OBSERVAÇÃO // HADES −04', [0, 3.25, 14.77], [0, 0, 0], [5.7, 0.6]);

    const terminal = new THREE.Group();
    box(terminal, [1.55, 1.14, 0.9], [0, 0.72, 7.9], materials.panel);
    box(terminal, [1.68, 0.14, 0.98], [0, 1.34, 7.9], materials.steel);
    box(terminal, [1.18, 0.66, 0.08], [0, 1.92, 7.49], materials.screen);
    const corridorFeed = new THREE.TextureLoader().load('img-dominus/intro/video-keyframes/intro-video-frame-02-hades-corridor.png');
    corridorFeed.colorSpace = THREE.SRGBColorSpace;
    const feedScreen = new THREE.MeshBasicMaterial({ map: corridorFeed, color: 0xb7cccc, toneMapped: false });
    plane(terminal, 1.08, 0.61, [0, 1.92, 7.535], feedScreen);
    box(terminal, [0.07, 0.05, 0.05], [-0.49, 1.93, 7.42], materials.red);
    box(terminal, [0.07, 0.05, 0.05], [-0.3, 1.93, 7.42], materials.ice);
    attachSign(terminal, 'TERMINAL CENTRAL', [0, 2.48, 7.46], [0, 0, 0], [1.8, 0.32]);
    makeInteractive(terminal, 'terminal', 'dominium.infected.3d.target.terminal', 3.6);

    const desk = new THREE.Group();
    box(desk, [2.3, 0.18, 1.05], [-5.2, 1.05, 10.4], materials.steel);
    [-6.15, -4.25].forEach(x => box(desk, [0.12, 1.03, 0.12], [x, 0.51, 10.4], materials.panel));
    const page = box(desk, [0.8, 0.025, 0.55], [-5.2, 1.16, 10.35], materials.paper);
    page.rotation.y = -0.16;
    const pageMark = box(desk, [0.28, 0.012, 0.025], [-5.3, 1.18, 10.28], materials.darkRed);
    const pen = new THREE.Mesh(geometry.cylinder, materials.brass);
    pen.scale.set(0.025, 0.42, 0.025);
    pen.position.set(-4.7, 1.18, 10.4);
    pen.rotation.z = Math.PI / 2;
    desk.add(pen);
    attachSign(desk, 'FOLHA RECUPERADA', [-5.2, 1.57, 9.86], [-0.25, 0, 0], [1.8, 0.3]);
    makeInteractive(desk, 'diary', 'dominium.infected.3d.target.diary', 2.8);

    // A narrow observation window gives the hub depth without requiring external image assets.
    box(scene, [5.4, 1.58, 0.09], [0, 2.1, 14.77], materials.glass);
    box(scene, [5.7, 0.08, 0.16], [0, 1.28, 14.69], materials.steel);
    box(scene, [5.7, 0.08, 0.16], [0, 2.91, 14.69], materials.steel);
  }

  function addCell01Room() {
    const centerX = -2.55;
    const centerZ = -22.1;
    addFloor(6.6, 8.3, centerX, centerZ);
    addFloorOverlay(6.1, 7.8, centerX, centerZ, zoneMaterials.restrictedFloor, 0.026);
    box(scene, [0.34, 4.2, 8.3], [-5.85, 2.1, centerZ], materials.wallDark);
    box(scene, [0.34, 4.2, 8.3], [0.75, 2.1, centerZ], materials.wallDark);
    box(scene, [6.6, 4.2, 0.34], [centerX, 2.1, -26.25], materials.wall);
    box(scene, [6.6, 0.34, 8.3], [centerX, 4.2, centerZ], materials.wallDark);

    // Observation glass and a small ceiling fixture give the first cell a distinct interior silhouette.
    box(scene, [0.065, 1.45, 2.15], [-5.64, 2.16, -22.3], materials.glass);
    box(scene, [0.08, 0.07, 2.3], [-5.59, 2.94, -22.3], materials.steel);
    box(scene, [0.08, 0.07, 2.3], [-5.59, 1.38, -22.3], materials.steel);
    addCeilingLight(-2.55, 4.02, -21.2, 0x9fcbd0, 2.7, 6.5);
    addCeilingLight(-2.55, 4.02, -24.15, 0xc26d68, 1.35, 4.8);

    // A preserved transparent cutout places the anonymous subject in the cell.
    // Its visible progression is shared with the existing specimen observation feed.
    const subjectX = -4.3;
    const subjectZ = -24.18;
    const specimenPod = new THREE.Group();
    box(specimenPod, [1.9, 0.2, 1.3], [subjectX, 0.12, subjectZ], materials.steel);
    box(specimenPod, [1.78, 2.36, 0.1], [subjectX, 1.3, subjectZ - 0.53], materials.darkRed);
    box(specimenPod, [0.1, 2.32, 0.12], [subjectX - 0.9, 1.32, subjectZ], materials.steel);
    box(specimenPod, [0.1, 2.32, 0.12], [subjectX + 0.9, 1.32, subjectZ], materials.steel);
    box(specimenPod, [1.9, 0.11, 0.13], [subjectX, 2.49, subjectZ], materials.steel);
    box(specimenPod, [1.9, 0.11, 0.13], [subjectX, 0.25, subjectZ], materials.steel);
    box(specimenPod, [0.055, 1.75, 0.055], [subjectX - 0.66, 1.35, subjectZ + 0.09], materials.ice);
    box(specimenPod, [0.055, 1.75, 0.055], [subjectX + 0.66, 1.35, subjectZ + 0.09], materials.ice);
    const specimenLampMaterial = new THREE.MeshStandardMaterial({ color: 0x531218, emissive: 0xa31924, emissiveIntensity: 0.85 });
    box(specimenPod, [0.26, 0.055, 0.08], [subjectX, 2.58, subjectZ + 0.08], specimenLampMaterial);
    cell01SpecimenMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      alphaTest: 0.025,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
      visible: false
    });
    plane(specimenPod, 2.08, 2.08, [subjectX, 1.17, subjectZ + 0.2], cell01SpecimenMaterial);
    attachSign(specimenPod, t('dominium.infected.3d.specimen.cell01.label'), [subjectX, 2.85, subjectZ + 0.15], [0, 0, 0], [2.9, 0.3]);
    const specimenPodLight = new THREE.PointLight(0x9f343b, 0.85, 3.6, 2);
    specimenPodLight.position.set(subjectX, 2.15, subjectZ + 0.55);
    specimenPod.add(specimenPodLight);
    makeInteractive(specimenPod, 'cell01-subject', 'dominium.infected.3d.target.specimen.observe', 4.5);

    const examinationBed = new THREE.Group();
    box(examinationBed, [1.5, 0.18, 2.75], [-2.55, 0.88, -22.65], materials.steel);
    box(examinationBed, [1.42, 0.2, 2.62], [-2.55, 1.06, -22.65], materials.panel);
    [-3.12, -1.98].forEach(x => [-23.72, -21.58].forEach(z => {
      box(examinationBed, [0.1, 0.82, 0.1], [x, 0.43, z], materials.steel);
    }));
    box(examinationBed, [1.1, 0.08, 0.16], [-2.55, 1.2, -21.25], materials.steel);
    makeInteractive(examinationBed, 'cell01-table', 'dominium.infected.3d.target.cell01.table', 3.3);

    const terminal = new THREE.Group();
    box(terminal, [2.45, 1.48, 0.38], [-2.55, 0.78, -25.76], materials.panel);
    box(terminal, [1.72, 0.94, 0.08], [-2.55, 2.22, -25.72], materials.darkRed);
    box(terminal, [1.52, 0.74, 0.035], [-2.55, 2.23, -25.66], materials.screen);
    box(terminal, [1.6, 0.075, 0.05], [-2.55, 1.62, -25.64], materials.steel);
    [-3.34, -3.08, -2.82, -2.56].forEach((x, index) => {
      box(terminal, [0.11, 0.07, 0.06], [x, 1.49, -25.62], index === 0 ? materials.red : materials.ice);
    });
    attachSign(terminal, 'C-01 // ARQUIVO VISUAL', [-2.55, 3.05, -25.69], [0, 0, 0], [2.6, 0.34]);
    const terminalGlow = new THREE.PointLight(0x5bc4ce, 0.7, 3.2, 2);
    terminalGlow.position.set(-2.55, 2.2, -25.24);
    terminal.add(terminalGlow);
    makeInteractive(terminal, 'cell01-console', 'dominium.infected.3d.target.cell01.console', 4.1);
  }

  function addSideRooms() {
    // Morgue: walls deliberately leave a doorway facing the main corridor.
    addFloor(8, 8, -8, -4);
    addFloorOverlay(6.9, 6.9, -8, -4, zoneMaterials.coldFloor, 0.024);
    addFloorOverlay(0.45, 6.15, -4.12, -4, zoneMaterials.hazardFloor, 0.026);
    box(scene, [0.34, 4.2, 8.2], [-12, 2.1, -4], materials.wallDark);
    box(scene, [8.2, 4.2, 0.34], [-8, 2.1, 0], materials.wall);
    box(scene, [8.2, 4.2, 0.34], [-8, 2.1, -8], materials.wall);
    box(scene, [0.34, 4.2, 2.1], [-4, 2.1, -0.95], materials.wall);
    box(scene, [0.34, 4.2, 2.1], [-4, 2.1, -7.05], materials.wall);
    box(scene, [8, 0.34, 8], [-8, 4.2, -4], materials.wallDark);
    [-6.1, -4, -1.9].forEach(z => {
      box(scene, [0.08, 2.55, 1.55], [-11.78, 1.52, z], materials.panel);
      box(scene, [0.045, 0.07, 1.3], [-11.72, 2.35, z], materials.ice);
    });
    addCeilingLight(-8.2, 3.96, -4.2, 0xb2d1d3, 2.7, 7);
    const morgueFrame = new THREE.Group();
    box(morgueFrame, [0.24, 3.45, 0.24], [-4, 1.72, -5.7], materials.steel);
    box(morgueFrame, [0.24, 3.45, 0.24], [-4, 1.72, -2.3], materials.steel);
    box(morgueFrame, [0.24, 0.24, 3.6], [-4, 3.38, -4], materials.steel);
    attachSign(morgueFrame, 'NECROTÉRIO', [-3.8, 2.9, -4], [0, Math.PI / 2, 0], [1.55, 0.32]);
    makeInteractive(morgueFrame, 'morgue', 'dominium.infected.3d.target.morgue', 3.4);

    const gurney = new THREE.Group();
    box(gurney, [2.65, 0.2, 1.05], [-8.5, 1.05, -4.4], materials.steel);
    box(gurney, [2.46, 0.11, 0.9], [-8.5, 1.22, -4.4], materials.wallDark);
    [-9.55, -7.45].forEach(x => {
      box(gurney, [0.08, 0.86, 0.08], [x, 0.52, -4.4], materials.panel);
      const wheel = new THREE.Mesh(geometry.cylinder, materials.darkRed);
      wheel.scale.set(0.12, 0.055, 0.12);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.16, -4.4);
      gurney.add(wheel);
    });
    box(gurney, [1.7, 0.06, 0.9], [-8.45, 1.31, -4.4], materials.paper);
    scene.add(gurney);

    const cabinet = new THREE.Group();
    box(cabinet, [1.7, 2.4, 0.8], [-10.5, 1.2, -1.5], materials.panel);
    [0.5, 1.2, 1.9].forEach(y => {
      box(cabinet, [1.5, 0.035, 0.04], [-10.5, y, -1.05], materials.steel);
      box(cabinet, [0.08, 0.08, 0.035], [-9.95, y + 0.1, -1.015], materials.brass);
    });
    scene.add(cabinet);

    const keyGroup = new THREE.Group();
    const keyRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 20), materials.brass);
    keyRing.position.set(-8.05, 1.64, -3.2);
    keyGroup.add(keyRing);
    const keyStem = box(keyGroup, [0.58, 0.07, 0.06], [-7.7, 1.64, -3.2], materials.brass);
    keyStem.rotation.z = 0.04;
    box(keyGroup, [0.09, 0.17, 0.06], [-7.48, 1.54, -3.2], materials.brass);
    box(keyGroup, [0.09, 0.15, 0.06], [-7.32, 1.56, -3.2], materials.brass);
    const keyGlow = new THREE.PointLight(0xdf9a49, 0.52, 2.8);
    keyGlow.position.set(-7.68, 1.85, -3.2);
    keyGroup.add(keyGlow);
    attachSign(keyGroup, 'CHAVE', [-7.7, 2.03, -3.15], [0, 0, 0], [0.8, 0.2]);
    makeInteractive(keyGroup, 'key', 'dominium.infected.3d.target.key', 2.5);

    // The lost wing remains visually sealed until the morgue key is found.
    addFloor(8, 8, 8, -4);
    addFloorOverlay(6.9, 6.9, 8, -4, zoneMaterials.restrictedFloor, 0.024);
    addFloorOverlay(0.45, 6.15, 4.12, -4, zoneMaterials.hazardFloor, 0.026);
    box(scene, [0.34, 4.2, 8.2], [12, 2.1, -4], materials.wallDark);
    box(scene, [8.2, 4.2, 0.34], [8, 2.1, 0], materials.wall);
    box(scene, [2.4, 4.2, 0.34], [5.2, 2.1, -8], materials.wall);
    box(scene, [2.4, 4.2, 0.34], [10.8, 2.1, -8], materials.wall);
    box(scene, [0.34, 4.2, 2.1], [4, 2.1, -0.95], materials.wall);
    box(scene, [0.34, 4.2, 2.1], [4, 2.1, -7.05], materials.wall);
    box(scene, [8, 0.34, 8], [8, 4.2, -4], materials.wallDark);
    [-6.1, -4, -1.9].forEach(z => {
      box(scene, [0.08, 2.5, 1.55], [11.78, 1.5, z], materials.darkRed);
      box(scene, [0.05, 0.07, 1.3], [11.72, 2.34, z], materials.red);
    });
    addCeilingLight(8.2, 3.96, -4.2, 0x42626a, 1.45, 6);
    attachSign(scene, 'ALA PERDIDA // ACESSO RESTRITO', [3.78, 2.95, -4], [0, -Math.PI / 2, 0], [2.5, 0.4]);

    lostDoorHinge = new THREE.Group();
    lostDoorHinge.position.set(4.02, 0, -5.675);
    lostDoorGroup = new THREE.Group();
    lostDoorGroup.add(lostDoorHinge);
    box(lostDoorHinge, [0.22, 3.45, 3.35], [0, 1.73, 1.675], materials.darkRed);
    box(lostDoorHinge, [0.12, 0.12, 0.12], [-0.13, 1.75, 2.85], materials.brass);
    box(lostDoorHinge, [0.1, 2.65, 0.09], [-0.14, 1.75, 1.675], materials.red);
    attachSign(lostDoorHinge, 'CONTENÇÃO', [-0.13, 3.05, 1.675], [0, -Math.PI / 2, 0], [1.6, 0.3]);
    lostDoorHinge.rotation.y = state.lostWingOpen ? 1.32 : 0;
    makeInteractive(lostDoorGroup, 'lost-door', 'dominium.infected.3d.target.lost', 3.4);

    // The lost wing's service corridor hosts a compact auxiliary-power puzzle.
    addFloor(8, 8, 8, -12);
    addFloorOverlay(6.9, 6.9, 8, -12, zoneMaterials.restrictedFloor, 0.024);
    box(scene, [0.32, 4.2, 6.4], [12, 2.1, -12.2], materials.wallDark);
    box(scene, [8.2, 4.2, 0.32], [8, 2.1, -16], materials.wallDark);
    box(scene, [8.2, 0.32, 8.2], [8, 4.1, -12], materials.wallDark);
    for (let z = -7; z >= -15; z -= 4) addRedAlarm(7.7, 3.8, z, Math.abs(z));
    addAuxiliaryLight(7.1, 3.86, -9.8, 0.3);
    addAuxiliaryLight(8.9, 3.86, -13.7, 1.4);
    attachSign(scene, 'CANAL AUXILIAR // HADES −04', [8, 3.22, -15.78], [0, Math.PI, 0], [3.7, 0.42]);

    box(scene, [0.12, 1.62, 2.75], [11.75, 1.82, -12.4], materials.panel);
    lostPowerScreen = box(scene, [0.035, 0.52, 1.65], [11.66, 2.14, -12.4], materials.darkRed);
    attachSign(scene, 'REARME AUX // 02 • 01 • 03', [11.64, 3.08, -12.4], [0, -Math.PI / 2, 0], [2.45, 0.34]);
    [-12.98, -12.4, -11.82].forEach((z, index) => {
      const number = index + 1;
      const switchGroup = new THREE.Group();
      const lever = box(switchGroup, [0.1, 0.34, 0.13], [11.55, 1.48, z], materials.brass);
      lever.rotation.x = -0.48;
      lostSwitchLevers[index] = lever;
      box(switchGroup, [0.045, 0.09, 0.12], [11.55, 1.96, z], materials.red);
      makeInteractive(switchGroup, `lost-switch-${number}`, `dominium.infected.3d.target.lost.switch${number}`, 3.2);
      attachSign(scene, `AUX 0${number}`, [11.63, 1.15, z], [0, -Math.PI / 2, 0], [0.68, 0.18]);
    });

    const lostArchive = new THREE.Group();
    box(lostArchive, [1.55, 0.82, 0.92], [8, 0.42, -15.05], materials.panel);
    box(lostArchive, [1.18, 0.58, 0.08], [8, 1.04, -14.55], materials.wallDark);
    lostArchiveScreen = plane(lostArchive, 1.02, 0.42, [8, 1.04, -14.495], materials.darkRed);
    box(lostArchive, [1.65, 0.1, 1], [8, 0.88, -15.05], materials.steel);
    attachSign(lostArchive, 'BUFFER // DADOS 03', [8, 1.52, -14.54], [0, 0, 0], [1.9, 0.28]);
    makeInteractive(lostArchive, 'lost-record', 'dominium.infected.3d.target.lost.record', 3.4);
  }

  function addArchitecture() {
    addFloor(8, 24, 0, -6);
    addCorridorWalls();
    addHub();
    addSideRooms();
    for (let z = 3; z >= -16; z -= 4) addCeilingLight(0, 4.08, z, 0x9ed1d4, 3.2, 9);
    for (let x = -3; x <= 3; x += 2) {
      const pipe = new THREE.Mesh(geometry.cylinder, materials.steel);
      pipe.scale.set(0.1, 24, 0.1);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(x, 3.78, -6);
      scene.add(pipe);
    }
    const dust = new THREE.Group();
    for (let index = 0; index < 36; index += 1) {
      const mote = new THREE.Mesh(geometry.sphere, new THREE.MeshBasicMaterial({ color: 0x90c8cb, transparent: true, opacity: 0.16 }));
      mote.scale.setScalar(0.018 + (index % 3) * 0.009);
      mote.position.set(((index * 17) % 70) / 10 - 3.5, 0.8 + ((index * 13) % 28) / 10, -17 + ((index * 19) % 230) / 10);
      mote.userData.origin = { x: mote.position.x, y: mote.position.y, phase: index * 0.73 };
      dustMotes.push(mote);
      dust.add(mote);
    }
    scene.add(dust);
    dust.userData.dust = true;
  }

  addArchitecture();
  if (cell01DoorHinge) cell01DoorHinge.rotation.y = state.cell01DoorOpen ? 1.32 : 0;
  updateLostWingVisuals();
  setSpecimenStage(state.specimenStage, false);

  function updateLostWingVisuals() {
    const activatedSwitches = new Set(LOST_POWER_SEQUENCE.slice(0, state.lostSwitchStep));
    lostSwitchLevers.forEach((lever, index) => {
      if (lever) lever.rotation.x = activatedSwitches.has(index + 1) ? 0.48 : -0.48;
    });
    if (lostPowerScreen) lostPowerScreen.material = state.lostSignalRestored ? materials.screen : materials.darkRed;
    if (lostArchiveScreen) lostArchiveScreen.material = state.lostSignalRestored ? materials.screen : materials.darkRed;
    movingLights.forEach(item => {
      if (!item.requiresLostPower) return;
      item.light.intensity = state.lostSignalRestored ? item.base : 0;
      item.lensMaterial.emissiveIntensity = state.lostSignalRestored ? 1.5 : 0.04;
    });
  }

  function updateObjective() {
    if (!objective) return;
    let key = 'dominium.infected.3d.objective.start';
    if (!state.terminalRead) key = 'dominium.infected.3d.objective.start';
    else if (!state.diaryFound) key = 'dominium.infected.3d.objective.diary';
    else if (!state.keyFound) key = 'dominium.infected.3d.objective.key';
    else if (!state.lostWingOpen) key = 'dominium.infected.3d.objective.lost';
    else if (!state.lostSignalRestored) key = 'dominium.infected.3d.objective.lost.power';
    else if (!state.lostRecordFound) key = 'dominium.infected.3d.objective.lost.record';
    else key = 'dominium.infected.3d.objective.lost.complete';
    objective.textContent = t(key);
    if (recordCount) recordCount.textContent = `${String(Number(state.terminalRead) + Number(state.diaryFound) + Number(state.lostRecordFound)).padStart(2, '0')} / 03`;
    if (keyStatus) {
      keyStatus.textContent = t(state.keyFound ? 'dominium.infected.3d.key.found' : 'dominium.infected.3d.key.missing');
      keyStatus.classList.toggle('is-found', state.keyFound);
    }
    if (lostDoorGroup?.userData.interaction) {
      lostDoorGroup.userData.interaction.labelKey = state.lostWingOpen ? 'dominium.infected.3d.target.lost.open' : 'dominium.infected.3d.target.lost';
      lostDoorGroup.traverse(child => {
        if (child.isMesh && child.userData.interaction) child.userData.interaction.labelKey = lostDoorGroup.userData.interaction.labelKey;
      });
    }
    updateMap();
    renderCasebook();
  }

  function renderCasebook() {
    const list = root.querySelector('#infection-3d-record-list');
    if (!list) return;
    const records = [
      { key: 'dominium.infected.3d.record.terminal', found: state.terminalRead },
      { key: 'dominium.infected.3d.record.diary', found: state.diaryFound },
      { key: 'dominium.infected.3d.record.lost', found: state.lostRecordFound }
    ];
    list.replaceChildren(...records.map(record => {
      const item = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = t(record.key);
      const detail = document.createElement('small');
      detail.textContent = t(record.found ? 'dominium.infected.3d.record.found' : 'dominium.infected.3d.record.pending');
      item.append(name, detail);
      return item;
    }));
  }

  function updateMap() {
    root.querySelectorAll('[data-3d-map-zone]').forEach(node => {
      const zone = node.dataset['3dMapZone'];
      const nearCells = zone === 'cells' && state.currentZone === 'corridor' && camera.position.z < -12;
      if (nearCells && !state.visitedZones.has('cells')) {
        state.visitedZones.add('cells');
        save();
      }
      const active = zone === state.currentZone || nearCells;
      node.classList.toggle('is-active', active);
      node.classList.toggle('is-visited', state.visitedZones.has(zone) || nearCells);
      if (active) node.setAttribute('aria-current', 'location');
      else node.removeAttribute('aria-current');
      if (zone === 'lost') {
        node.dataset.state = state.lostWingOpen ? 'open' : 'locked';
        node.textContent = t(state.lostWingOpen ? 'dominium.infected.3d.map.lost.open' : 'dominium.infected.3d.map.lost');
      }
    });
  }

  function animateCell01Door() {
    if (!cell01DoorHinge) return;
    const initial = cell01DoorHinge.rotation.y;
    const destination = 1.32;
    const startedAt = performance.now();
    const duration = 760;
    function step(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      cell01DoorHinge.rotation.y = initial + (destination - initial) * eased;
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  function showStatus(key) {
    if (!status) return;
    const messageText = t(key);
    if (lastStatus === messageText) return;
    lastStatus = messageText;
    window.clearTimeout(state.statusTimer);
    status.textContent = messageText;
    status.classList.add('is-visible');
    state.statusTimer = window.setTimeout(() => {
      status.classList.remove('is-visible');
      lastStatus = '';
    }, 3600);
  }

  function openMessage(titleKey, copyKey) {
    root.querySelector('#infection-3d-message-title').textContent = t(titleKey);
    root.querySelector('#infection-3d-message-copy').textContent = t(copyKey);
    message.hidden = false;
    state.selectedMessage = { titleKey, copyKey };
    state.paused = true;
    pressed.clear();
    touchMove.clear();
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  }

  function animateLostDoor() {
    if (!lostDoorHinge) return;
    const initial = lostDoorHinge.rotation.y;
    const destination = 1.32;
    const startedAt = performance.now();
    const duration = 780;
    function step(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      lostDoorHinge.rotation.y = initial + (destination - initial) * eased;
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  function closeMessage() {
    message.hidden = true;
    state.selectedMessage = null;
    state.paused = !state.started || !casebook.hidden;
    if (!state.paused) canvas.focus({ preventScroll: true });
  }

  function setZone() {
    const position = camera.position;
    let nextZone = 'corridor';
    if (position.z < -18.45 && position.x >= -5.65 && position.x <= 0.55) nextZone = 'cell01';
    else if (position.z > 5) nextZone = 'hub';
    else if (position.x < -4.1 && position.z > -8 && position.z < 0) nextZone = 'morgue';
    else if (state.lostWingOpen && position.x > 4.1 && position.z > -16 && position.z < 0) nextZone = 'lost';
    if (nextZone === state.currentZone) return;
    state.currentZone = nextZone;
    state.visitedZones.add(nextZone);
    save();
    updateMap();
    const locationKey = nextZone === 'hub'
      ? 'dominium.infected.3d.location.hub'
      : nextZone === 'cell01'
        ? 'dominium.infected.3d.location.cell01'
      : nextZone === 'morgue'
        ? 'dominium.infected.3d.location.morgue'
        : nextZone === 'lost'
          ? 'dominium.infected.3d.location.lost'
          : 'dominium.infected.3d.location.corridor';
    onLocation?.(locationKey);
    if (nextZone === 'morgue' && !state.keyFound) updateObjective();
  }

  function activateLostSwitch(targetId) {
    if (state.lostSignalRestored) {
      openMessage('dominium.infected.3d.message.lost.power.title', 'dominium.infected.3d.message.lost.power.copy');
      return;
    }
    const switchNumber = Number(targetId.slice(-1));
    const expectedNumber = LOST_POWER_SEQUENCE[state.lostSwitchStep];
    if (switchNumber !== expectedNumber) {
      state.lostSwitchStep = 0;
      updateLostWingVisuals();
      save();
      showStatus('dominium.infected.3d.status.lost.power.reset');
      return;
    }
    state.lostSwitchStep += 1;
    if (state.lostSwitchStep >= LOST_POWER_SEQUENCE.length) {
      state.lostSignalRestored = true;
      state.lostSwitchStep = LOST_POWER_SEQUENCE.length;
      updateLostWingVisuals();
      save();
      updateObjective();
      showStatus('dominium.infected.3d.status.lost.power.restored');
      openMessage('dominium.infected.3d.message.lost.power.title', 'dominium.infected.3d.message.lost.power.copy');
      return;
    }
    updateLostWingVisuals();
    save();
    showStatus(`dominium.infected.3d.status.lost.power.step${state.lostSwitchStep}`);
  }

  function canWalk(x, z) {
    const inHall = Math.abs(x) <= 3.58 && z >= -17.72 && z <= 5.28;
    const inHub = Math.abs(x) <= 7.55 && z >= 5 && z <= 14.55;
    const inMorgue = x >= -11.55 && x <= -3.44 && z >= -7.55 && z <= -0.45;
    const inLostWing = state.lostWingOpen && x >= 3.44 && x <= 11.55 && z >= -7.55 && z <= -0.45;
    const inLostHall = state.lostWingOpen && x >= 4.4 && x <= 11.55 && z >= -15.55 && z <= -7;
    const inCell01 = state.cell01DoorOpen && x >= -5.5 && x <= 0.4 && z >= -25.65 && z <= -18.35;
    const inCell01Threshold = state.cell01DoorOpen && x >= -3.52 && x <= -1.58 && z >= -18.5 && z <= -17.6;
    return inHall || inHub || inMorgue || inLostWing || inLostHall || inCell01 || inCell01Threshold;
  }

  function interact(target = state.target) {
    if (!target || !state.started || message?.hidden === false) return;
    switch (target.id) {
      case 'terminal':
        state.terminalRead = true;
        save();
        updateObjective();
        openMessage('dominium.infected.3d.message.terminal.title', 'dominium.infected.3d.message.terminal.copy');
        break;
      case 'diary':
        if (!state.diaryFound) {
          state.diaryFound = true;
          save();
          updateObjective();
          showStatus('dominium.infected.3d.status.diary');
        }
        openMessage('dominium.infected.3d.message.diary.title', 'dominium.infected.3d.message.diary.copy');
        break;
      case 'key':
        if (!state.keyFound) {
          state.keyFound = true;
          save();
          updateObjective();
          showStatus('dominium.infected.3d.status.key');
        }
        openMessage('dominium.infected.3d.message.key.title', 'dominium.infected.3d.message.key.copy');
        break;
      case 'lost-door':
        if (!state.keyFound) {
          openMessage('dominium.infected.3d.message.locked.title', 'dominium.infected.3d.message.locked.copy');
          break;
        }
        state.lostWingOpen = true;
        save();
        updateObjective();
        world.classList.add('is-danger');
        animateLostDoor();
        showStatus('dominium.infected.3d.status.lost.open');
        break;
      case 'lost-record':
        if (!state.lostSignalRestored) {
          openMessage('dominium.infected.3d.message.lost.unpowered.title', 'dominium.infected.3d.message.lost.unpowered.copy');
          break;
        }
        if (!state.lostRecordFound) {
          state.lostRecordFound = true;
          save();
          updateObjective();
          showStatus('dominium.infected.3d.status.lost.record');
        }
        openMessage('dominium.infected.3d.message.lost.record.title', 'dominium.infected.3d.message.lost.record.copy');
        break;
      case 'cell01-door':
        if (!state.cell01DoorOpen) {
          state.cell01DoorOpen = true;
          save();
          animateCell01Door();
          showStatus('dominium.infected.3d.status.cell01.open');
        }
        break;
      case 'cell01-console':
        onOpenCell?.('01');
        break;
      case 'cell01-table':
        openMessage('dominium.infected.3d.message.cell01.table.title', 'dominium.infected.3d.message.cell01.table.copy');
        break;
      case 'morgue':
        openMessage('dominium.infected.3d.message.morgue.title', 'dominium.infected.3d.message.morgue.copy');
        break;
      case 'specimen-feed':
      case 'cell01-subject': {
        const nextStage = state.specimenStage >= 4 ? 1 : state.specimenStage + 1;
        setSpecimenStage(nextStage);
        world.classList.add('is-specimen-transfer');
        window.setTimeout(() => world.classList.remove('is-specimen-transfer'), 480);
        const statusKey = nextStage === 1
          ? 'dominium.infected.3d.status.specimen.reset'
          : `dominium.infected.3d.status.specimen.stage${nextStage}`;
        showStatus(statusKey);
        break;
      }
      default:
        if (target.id.startsWith('cell-')) {
          onOpenCell?.(target.id.slice(-2));
        } else if (target.id.startsWith('lost-switch-')) activateLostSwitch(target.id);
    }
  }

  function pickTarget() {
    if (!state.started || message?.hidden === false || casebook?.hidden === false) {
      state.target = null;
      if (interactButton) interactButton.disabled = true;
      if (targetLabel) targetLabel.textContent = t('dominium.infected.3d.target.none');
      return;
    }
    raycaster.setFromCamera(center, camera);
    // Raycast through the whole scene so walls, doors and furniture occlude
    // objects naturally instead of allowing interactions through geometry.
    const hit = raycaster.intersectObjects(scene.children, true)[0];
    const interaction = hit?.object.userData.interaction;
    const rawTarget = interaction && hit.distance <= interaction.radius ? interaction : null;
    const target = rawTarget?.id === 'cell01-door' && state.cell01DoorOpen ? null : rawTarget;
    state.target = target;
    if (interactButton) interactButton.disabled = !target;
    const specimenTarget = target?.id === 'specimen-feed' || target?.id === 'cell01-subject';
    const targetKey = specimenTarget
      ? state.specimenStage >= 4
        ? 'dominium.infected.3d.target.specimen.reset'
        : `dominium.infected.3d.target.specimen.stage${state.specimenStage}`
      : target?.labelKey || 'dominium.infected.3d.target.none';
    if (targetLabel) targetLabel.textContent = t(targetKey);
    if (interactButton) {
      interactButton.textContent = t(specimenTarget
        ? state.specimenStage >= 4
          ? 'dominium.infected.3d.button.specimen.reset'
          : 'dominium.infected.3d.button.specimen.advance'
        : 'dominium.infected.3d.interact');
    }
  }

  function keyDown(event) {
    if (root.hidden || root.getAttribute('aria-hidden') === 'true') return;
    if (state.selectedMessage) {
      if (event.key === 'Escape' || event.key === 'Enter') {
        event.preventDefault();
        closeMessage();
      }
      return;
    }
    if (!casebook.hidden && event.key === 'Escape') {
      event.preventDefault();
      toggleCasebook(false);
      return;
    }
    const focusedElement = event.target instanceof HTMLElement ? event.target : null;
    if (focusedElement?.closest('input, textarea, select, button, a, [contenteditable="true"]')) return;
    const key = event.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright'].includes(key)) {
      event.preventDefault();
      pressed.add(key);
    }
    if ((event.code === 'Space' || key === 'enter') && state.started) {
      event.preventDefault();
      interact();
    }
    if (key === 'j') toggleCasebook();
    if (key === 'escape' && document.pointerLockElement === canvas) document.exitPointerLock();
  }

  function keyUp(event) {
    pressed.delete(event.key.toLowerCase());
  }

  function clearMovement() {
    pressed.clear();
    touchMove.clear();
  }

  function handleVisibilityChange() {
    if (document.hidden) clearMovement();
  }

  function toggleCasebook(force) {
    const open = typeof force === 'boolean' ? force : casebook.hidden;
    casebook.hidden = !open;
    root.querySelector('[data-3d-casebook]')?.setAttribute('aria-expanded', String(open));
    state.paused = open;
    if (open) {
      pressed.clear();
      touchMove.clear();
    }
    if (open && document.pointerLockElement === canvas) document.exitPointerLock();
    if (!open) canvas.focus({ preventScroll: true });
  }

  function begin() {
    if (state.started) return;
    state.started = true;
    state.paused = false;
    clearMovement();
    gate.hidden = true;
    canvas.tabIndex = 0;
    canvas.focus({ preventScroll: true });
    if (window.matchMedia('(pointer:fine)').matches) requestMouseLock();
  }

  function handlePointerMove(event) {
    if (!state.started || state.paused) return;
    const locked = document.pointerLockElement === canvas;
    if (locked && event.type === 'mousemove') {
      yaw -= event.movementX * 0.0022;
      pitch = THREE.MathUtils.clamp(pitch - event.movementY * 0.0018, -1.08, 0.92);
      return;
    }
    if (locked) return;
    if (activePointer === null || event.pointerId !== activePointer || !previousPointer) return;
    yaw -= (event.clientX - previousPointer.x) * 0.004;
    pitch = THREE.MathUtils.clamp(pitch - (event.clientY - previousPointer.y) * 0.0034, -1.08, 0.92);
    previousPointer = { x: event.clientX, y: event.clientY };
  }

  function handlePointerDown(event) {
    if (!state.started || state.paused) return;
    if (event.pointerType === 'mouse' && !pointerLockFailed) return;
    if (event.pointerType !== 'mouse' && event.clientX < window.innerWidth * 0.37) return;
    activePointer = event.pointerId;
    previousPointer = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture?.(event.pointerId);
  }

  function handlePointerUp(event) {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    previousPointer = null;
  }

  function bindTouchMovement() {
    root.querySelectorAll('[data-3d-move]').forEach(button => {
      const direction = button.dataset['3dMove'];
      const down = event => {
        event.preventDefault();
        button.setPointerCapture?.(event.pointerId);
        touchMove.add(direction);
      };
      const up = () => touchMove.delete(direction);
      button.addEventListener('pointerdown', down);
      button.addEventListener('pointerup', up);
      button.addEventListener('pointercancel', up);
      button.addEventListener('lostpointercapture', up);
    });
  }

  function movePlayer(delta) {
    if (state.paused || !state.started) return;
    const forward = pressed.has('w') || pressed.has('arrowup') || touchMove.has('forward');
    const back = pressed.has('s') || pressed.has('arrowdown') || touchMove.has('back');
    const left = pressed.has('a') || pressed.has('arrowleft') || touchMove.has('left');
    const right = pressed.has('d') || pressed.has('arrowright') || touchMove.has('right');
    let f = Number(forward) - Number(back);
    let r = Number(right) - Number(left);
    const length = Math.hypot(f, r);
    if (!length) return;
    f /= length;
    r /= length;
    const speed = (window.innerWidth < 760 ? 2.35 : 3.15) * Math.min(delta, 0.04);
    scratchForward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    scratchRight.set(Math.cos(yaw), 0, -Math.sin(yaw));
    nextPosition.copy(camera.position);
    nextPosition.addScaledVector(scratchForward, f * speed);
    nextPosition.addScaledVector(scratchRight, r * speed);
    if (canWalk(nextPosition.x, camera.position.z)) camera.position.x = nextPosition.x;
    if (canWalk(camera.position.x, nextPosition.z)) camera.position.z = nextPosition.z;
    setZone();
    updateMap();
  }

  function resetExploration() {
    if (!window.confirm(t('dominium.infected.3d.reset.confirm'))) return;
    state.diaryFound = false;
    state.terminalRead = false;
    state.keyFound = false;
    state.cell01DoorOpen = false;
    state.lostWingOpen = false;
    state.lostSwitchStep = 0;
    state.lostSignalRestored = false;
    state.lostRecordFound = false;
    state.specimenStage = 1;
    state.visitedZones = new Set(['hub']);
    camera.position.set(0, 1.66, 11.8);
    yaw = 0;
    pitch = -0.035;
    if (lostDoorHinge) lostDoorHinge.rotation.y = 0;
    if (cell01DoorHinge) cell01DoorHinge.rotation.y = 0;
    world.classList.remove('is-danger');
    updateLostWingVisuals();
    setSpecimenStage(1, false);
    save();
    updateObjective();
    setZone();
    toggleCasebook(false);
    showStatus('dominium.infected.3d.status.reset');
  }

  function resize() {
    const width = Math.max(1, canvas.clientWidth || root.clientWidth);
    const height = Math.max(1, canvas.clientHeight || root.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.25 : 1.6));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function render() {
    if (root.dataset.gameView === 'explore3d' && !root.hidden) {
      const delta = clock.getDelta();
      movePlayer(delta);
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;
      movingLights.forEach(item => {
        const pulse = item.danger ? (Math.sin(clock.elapsedTime * 3.4 + item.phase) > 0.55 ? 0.12 : 1) : (Math.sin(clock.elapsedTime * 2.1 + item.phase) > 0.993 ? 0.38 : 1);
        const alarmInactive = item.specimenAlarm && !item.active;
        const powerUnavailable = item.requiresLostPower && !state.lostSignalRestored;
        item.light.intensity = alarmInactive || powerUnavailable ? 0 : item.base * pulse;
        if (item.specimenAlarm) item.lensMaterial.emissiveIntensity = item.active ? 1.6 * pulse : 0.08;
        if (item.requiresLostPower) item.lensMaterial.emissiveIntensity = state.lostSignalRestored ? 1.5 * pulse : 0.04;
      });
      dustMotes.forEach(mote => {
        const { x, y, phase } = mote.userData.origin;
        mote.position.x = x + Math.sin(clock.elapsedTime * 0.28 + phase) * 0.1;
        mote.position.y = y + Math.sin(clock.elapsedTime * 0.46 + phase) * 0.12;
      });
      targetPickElapsed += delta;
      if (targetPickElapsed >= 0.08) {
        pickTarget();
        targetPickElapsed = 0;
      }
      renderer.render(scene, camera);
    } else {
      clock.getDelta();
    }
    animationFrame = window.requestAnimationFrame(render);
  }

  function pause() {
    state.paused = true;
    pressed.clear();
    touchMove.clear();
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  }

  function resume() {
    state.paused = !state.started || !casebook.hidden || !message.hidden;
    resize();
    if (state.currentZone) {
      onLocation?.(state.currentZone === 'hub'
        ? 'dominium.infected.3d.location.hub'
        : state.currentZone === 'cell01'
          ? 'dominium.infected.3d.location.cell01'
        : state.currentZone === 'morgue'
          ? 'dominium.infected.3d.location.morgue'
          : state.currentZone === 'lost'
            ? 'dominium.infected.3d.location.lost'
            : 'dominium.infected.3d.location.corridor');
    }
  }

  function onPointerLockChange() {
    state.pointerLocked = document.pointerLockElement === canvas;
    world.classList.toggle('is-locked', state.pointerLocked);
    if (state.pointerLocked) canvas.focus({ preventScroll: true });
  }

  function onPointerLockError() {
    pointerLockFailed = true;
    showStatus('dominium.infected.3d.status.mouse-fallback');
  }

  function requestMouseLock() {
    if (!canvas.requestPointerLock) {
      pointerLockFailed = true;
      return;
    }
    try {
      const result = canvas.requestPointerLock();
      result?.catch?.(() => { pointerLockFailed = true; });
    } catch (error) {
      pointerLockFailed = true;
    }
  }

  root.querySelector('[data-3d-interact]')?.addEventListener('click', () => interact());
  root.querySelector('[data-3d-casebook]')?.addEventListener('click', () => toggleCasebook());
  root.querySelector('[data-3d-casebook-close]')?.addEventListener('click', () => toggleCasebook(false));
  root.querySelector('[data-3d-reset]')?.addEventListener('click', resetExploration);
  root.querySelector('[data-3d-message-close]')?.addEventListener('click', closeMessage);
  root.querySelector('[data-3d-begin]')?.addEventListener('click', begin);
  canvas.addEventListener('pointerdown', handlePointerDown);
  canvas.addEventListener('pointermove', handlePointerMove);
  canvas.addEventListener('pointerup', handlePointerUp);
  canvas.addEventListener('pointercancel', handlePointerUp);
  canvas.addEventListener('click', () => {
    if (state.started && window.matchMedia('(pointer:fine)').matches && !state.pointerLocked) {
      requestMouseLock();
    }
  });
  document.addEventListener('mousemove', handlePointerMove);
  document.addEventListener('pointerlockchange', onPointerLockChange);
  document.addEventListener('pointerlockerror', onPointerLockError);
  window.addEventListener('keydown', keyDown, { capture: true });
  window.addEventListener('keyup', keyUp, { capture: true });
  window.addEventListener('blur', clearMovement);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('resize', resize);
  bindTouchMovement();

  updateObjective();
  setZone();
  resize();
  animationFrame = window.requestAnimationFrame(render);

  return {
    begin,
    pause,
    resume,
    dispose() {
      pause();
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(state.statusTimer);
      document.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      document.removeEventListener('pointerlockerror', onPointerLockError);
       window.removeEventListener('keydown', keyDown, { capture: true });
       window.removeEventListener('keyup', keyUp, { capture: true });
       window.removeEventListener('blur', clearMovement);
       document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
      renderer.dispose();
    }
  };
}
