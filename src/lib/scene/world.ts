import * as THREE from 'three';
import { momentAt } from '@/lib/journey-stops';
import { projectsData } from '@/lib/projects-data';
import { createBus } from './bus';

const GAP = 44;             // distance entre deux arrêts
const SPAN = 96;            // le décor se répète sur cette longueur

interface Shot { azimuth: number; distance: number; height: number; look: number }

const hero: Shot = { azimuth: 0.62, distance: 16, height: 2.9, look: 2.2 };
const billboard: Shot = { azimuth: 0.36, distance: 21, height: 3, look: 4.1 };
const shots: Shot[] = [
    hero,
    billboard,
    { ...billboard, azimuth: 0.5 },
    { ...billboard, azimuth: 0.26 },
    { ...billboard, azimuth: 0.44 },
    { ...billboard, azimuth: 0.3 },
    { ...billboard, azimuth: 0.48 },
    { azimuth: 0.9, distance: 19.5, height: 2.2, look: 2.1 },
];

const lerp = THREE.MathUtils.lerp;

/* Suite pseudo-aléatoire fixe : le décor est le même à chaque visite */
const createRandom = (seed: number) => () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
};

export interface World {
    resize: (width: number, height: number) => void;
    /** target : position dans le trajet (0 = accueil, 7 = contact). Renvoie la hauteur de l'horizon à l'écran, de 0 à 1. */
    render: (target: number, pointer: { x: number; y: number }, delta: number) => number;
    honk: () => void;
    hits: (x: number, y: number) => boolean;
    dispose: () => void;
}

export const createWorld = (canvas: HTMLCanvasElement, font: string, still: boolean): World => {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = true;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const fog = new THREE.Fog('#fff', 26, 62);
    scene.fog = fog;
    const camera = new THREE.PerspectiveCamera(28, 1, 0.5, 120);

    const ambient = new THREE.HemisphereLight('#ffffff', '#ffffff', 2.1);
    const sun = new THREE.DirectionalLight('#fff4e0', 2.3);
    sun.position.set(7, 14, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 14, bottom: -10, near: 1, far: 50 });
    scene.add(ambient, sun);

    /* ── Décor : ses couleurs suivent l'heure du jour ── */
    const ground = new THREE.MeshBasicMaterial();
    const road = new THREE.MeshBasicMaterial();
    const line = new THREE.MeshBasicMaterial();
    const shade = new THREE.ShadowMaterial({ opacity: 0.26, fog: true });
    const trunks = new THREE.MeshLambertMaterial();
    const foliage = new THREE.MeshLambertMaterial();
    const walls = new THREE.MeshLambertMaterial();
    const openings = new THREE.MeshBasicMaterial();
    const hillsNear = new THREE.MeshBasicMaterial({ fog: false });
    const hillsFar = new THREE.MeshBasicMaterial({ fog: false });

    const flat = (w: number, d: number, material: THREE.Material, y: number, z: number) => {
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(0, y, z);
        scene.add(mesh);
        return mesh;
    };
    flat(260, 200, ground, -0.02, 0);
    flat(260, 6.4, road, 0, 0.6);
    flat(60, 40, shade, 0.02, 0).receiveShadow = true;

    const moving: { object: THREE.Object3D; x: number; scale?: THREE.Vector3 }[] = [];
    const place = (object: THREE.Object3D, x: number, z: number, grows = false) => {
        object.position.z = z;
        scene.add(object);
        moving.push({ object, x, scale: grows ? object.scale.clone() : undefined });
    };

    for (let x = 0; x < SPAN; x += 4) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.16), line);
        dash.rotation.x = -Math.PI / 2;
        dash.position.y = 0.01;
        place(dash, x, 2.3);
    }

    const random = createRandom(221);
    const trunk = new THREE.LatheGeometry([[1, 0], [0.78, 0.5], [0.72, 1.6], [0.8, 2.7], [0.5, 3.3], [0, 3.4]].map(([x, y]) => new THREE.Vector2(x, y)), 14);
    const limb = new THREE.CylinderGeometry(0.1, 0.24, 1.9, 8);
    const leaves = new THREE.IcosahedronGeometry(0.85, 1);
    const baobab = () => {
        const tree = new THREE.Group();
        const add = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.castShadow = true;
            tree.add(mesh);
            return mesh;
        };
        add(trunk, trunks);
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2 + random();
            const reach = 1.3 + random() * 0.7;
            const branch = add(limb, trunks);
            branch.position.set(Math.cos(angle) * 0.75, 3.7, Math.sin(angle) * 0.75);
            branch.rotation.set(Math.sin(angle) * 0.9, 0, -Math.cos(angle) * 0.9);
            const crown = add(leaves, foliage);
            crown.scale.set(1.15, 0.5, 1.15);
            crown.position.set(Math.cos(angle) * reach, 4.35 + random() * 0.5, Math.sin(angle) * reach);
        }
        return tree;
    };
    const house = () => {
        const group = new THREE.Group();
        const w = 3 + random() * 3;
        const h = 2 + random() * 2.6;
        const add = (bw: number, bh: number, bd: number, x: number, y: number, z: number, m: THREE.Material = walls) => {
            const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m);
            mesh.position.set(x, y, z);
            mesh.castShadow = true;
            group.add(mesh);
        };
        add(w, h, 3, 0, h / 2, 0);
        add(w + 0.3, 0.22, 3.3, 0, h, 0);
        add(0.9, 1.7, 0.1, -w / 4, 0.85, 1.5, openings);
        add(0.8, 0.8, 0.1, w / 4, 1.5, 1.5, openings);
        if (random() > 0.5) add(w * 0.45, 1.5, 2, w / 5, h + 0.75, -0.3);
        return group;
    };
    for (let i = 0; i < 9; i++) {
        const near = baobab();
        near.scale.setScalar(0.85 + random() * 0.45);
        near.rotation.y = random() * 6;
        place(near, i * (SPAN / 9) + random() * 4, -11 - random() * 5, true);
        place(house(), i * (SPAN / 9) + 4 + random() * 4, -22 - random() * 9, true);
    }
    const stone = new THREE.IcosahedronGeometry(0.4, 0);
    for (let i = 0; i < 22; i++) {
        const mesh = new THREE.Mesh(stone, trunks);
        mesh.scale.set(0.6 + random(), 0.4 + random() * 0.4, 0.6 + random());
        mesh.rotation.y = random() * 6;
        place(mesh, random() * SPAN, random() > 0.45 ? -5 - random() * 6 : 5 + random() * 3);
    }

    // Relief lointain : il défile plus lentement que la route
    const hill = new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2);
    const hills: { object: THREE.Object3D; x: number; pace: number }[] = [];
    for (let i = 0; i < 14; i++) {
        const isFar = i % 2 === 0;
        const mesh = new THREE.Mesh(hill, isFar ? hillsFar : hillsNear);
        mesh.scale.set(14 + random() * 12, isFar ? 5 + random() * 4 : 2.5 + random() * 2.5, 6);
        mesh.position.set(0, -0.3, isFar ? -86 : -68);
        scene.add(mesh);
        hills.push({ object: mesh, x: i * 18 + random() * 8, pace: isFar ? 0.12 : 0.2 });
    }

    /* ── Panneaux des projets ── */
    const loader = new THREE.TextureLoader();
    const frame = new THREE.MeshStandardMaterial({ color: '#17120F', roughness: 0.8 });
    const boards = projectsData.map((project, i) => {
        const group = new THREE.Group();
        const screen = new THREE.MeshBasicMaterial({ color: '#17120F', fog: false });
        if (project.poster) {
            loader.load(project.poster, (texture) => {
                texture.colorSpace = THREE.SRGBColorSpace;
                texture.anisotropy = 8;
                screen.map = texture;
                screen.color.set('#fff');
                screen.needsUpdate = true;
            });
        }
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 5.25), screen);
        panel.position.set(0, 6.3, 0.16);
        const back = new THREE.Mesh(new THREE.BoxGeometry(8.8, 5.65, 0.28), frame);
        back.position.y = 6.3;
        back.castShadow = true;
        group.add(panel, back);
        [-2.7, 2.7].forEach((x) => {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 0.28), frame);
            post.position.set(x, 1.8, -0.05);
            post.castShadow = true;
            group.add(post);
        });
        group.position.z = -3.6;
        scene.add(group);
        return { group, distance: (i + 1) * GAP, azimuth: shots[i + 1].azimuth };
    });

    const bus = createBus(font);
    scene.add(bus.group);

    /* ── État ── */
    const horizonColor = new THREE.Color();
    const lampGlow = new THREE.Color('#FFD36B');
    const white = new THREE.Color('#fff');
    const farPoint = new THREE.Vector3();
    const paint = (material: { color: THREE.Color }, [red, green, blue]: [number, number, number]) => material.color.setRGB(red, green, blue, THREE.SRGBColorSpace);

    let ratio = 1;
    let isNarrow = false;
    let size = { width: 1, height: 1 };
    let current = -1;
    let previous = 0;
    let time = 0;
    let hop = 0;
    const view = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();

    return {
        resize(width, height) {
            size = { width, height };
            ratio = width / height;
            isNarrow = width < 900;
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, isNarrow ? 1.75 : 1.5));
            renderer.setSize(width, height, false);
        },

        render(target, pointer, delta) {
            time += still ? 0 : delta;
            if (current < 0 || still) current = target;
            else current += (target - current) * (1 - Math.exp(-delta * 5.5));

            const travelled = current * GAP;
            const speed = (travelled - previous) / Math.max(delta, 0.001);
            previous = travelled;

            const from = Math.min(Math.floor(current), shots.length - 2);
            const t = THREE.MathUtils.clamp(current - from, 0, 1);
            const a = shots[from];
            const b = shots[from + 1];
            const travel = Math.sin(t * Math.PI);

            // Lumière et couleurs de l'heure
            const moment = momentAt(current);
            const { night } = moment;
            horizonColor.setRGB(...moment.horizon, THREE.SRGBColorSpace);
            fog.color.copy(horizonColor);
            paint(ground, moment.ground);
            paint(road, moment.road);
            line.color.copy(road.color).lerp(white, 0.6);
            paint(trunks, moment.trunk);
            paint(foliage, moment.leaves);
            // Aux arrêts des projets, le décor s'efface dans la brume pour laisser lire le texte
            const haze = THREE.MathUtils.smoothstep(Math.min(current, shots.length - 1 - current), 0.3, 1) * 0.6;
            trunks.color.lerp(horizonColor, haze);
            foliage.color.lerp(horizonColor, haze);
            walls.color.copy(ground.color).lerp(horizonColor, 0.35);
            openings.color.copy(road.color).lerp(lampGlow, THREE.MathUtils.smoothstep(night, 0.15, 0.7) * 0.35).lerp(walls.color, haze * 1.4);
            hillsNear.color.copy(ground.color).lerp(horizonColor, 0.55);
            hillsFar.color.copy(ground.color).lerp(horizonColor, 0.78);
            paint(sun, moment.light);
            sun.intensity = lerp(2.4, 1, night);
            // Le soleil passe de gauche à droite : les ombres tournent avec lui
            sun.position.set(lerp(-9, 9, moment.sunX), lerp(9, 16, Math.max(moment.sunHeight, 0)), 10);
            ambient.intensity = lerp(2.1, 1.3, night);
            const beam = THREE.MathUtils.smoothstep(night, 0.1, 1);
            bus.beams.opacity = beam * 0.5;
            bus.lamps.emissiveIntensity = lerp(0.2, 3, beam);

            // Le monde défile, le car reste au centre
            // À l'accueil le décor reste bas pour laisser lire le nom, puis il pousse au départ
            const growth = 0.4 + 0.6 * THREE.MathUtils.smoothstep(current, 0.15, 0.7);
            moving.forEach(({ object, x, scale }) => {
                if (scale) object.scale.copy(scale).multiplyScalar(growth);
                object.position.x = THREE.MathUtils.euclideanModulo(x - travelled + SPAN / 2, SPAN) - SPAN / 2;
            });
            hills.forEach(({ object, x, pace }) => {
                object.position.x = THREE.MathUtils.euclideanModulo(x - travelled * pace + 126, 252) - 126;
            });
            boards.forEach(({ group, distance, azimuth }) => {
                group.position.x = distance - travelled;
                group.visible = Math.abs(group.position.x) < 40;
                group.rotation.y = azimuth * 0.55;
            });

            // Vie du car : moteur, cahots, inclinaison à l'accélération
            const pace = Math.min(Math.abs(speed) / 26, 1);
            hop = Math.max(0, hop - delta * 2.4);
            const jump = Math.sin((1 - hop) * Math.PI) * (hop > 0 ? 0.55 : 0);
            if (!still) {
                bus.body.position.y = Math.sin(time * 26) * 0.007 + Math.sin(travelled * 1.7) * 0.05 * pace + jump;
                bus.body.rotation.z = lerp(bus.body.rotation.z, THREE.MathUtils.clamp(speed / 26, -1, 1) * 0.045, 0.12);
                bus.body.rotation.x = Math.sin(travelled * 0.9) * 0.018 * pace;
            }
            bus.group.position.y = jump * 0.5;
            bus.wheels.forEach((wheel) => { wheel.rotation.z = -travelled / 0.5; });

            // Caméra
            view.x += (pointer.x - view.x) * 0.06;
            view.y += (pointer.y - view.y) * 0.06;
            const azimuth = lerp(a.azimuth, b.azimuth, t) + view.x * 0.12;
            const fit = isNarrow ? THREE.MathUtils.clamp(0.98 / ratio, 1.6, 2.3) : THREE.MathUtils.clamp(1.6 / ratio, 1, 1.35);
            const distance = (lerp(a.distance, b.distance, t) - travel * 2.5) * fit;
            fog.near = 26 * fit;
            fog.far = 62 * fit;
            const look = lerp(a.look, b.look, t);
            camera.position.set(
                Math.sin(azimuth) * distance,
                lerp(a.height, b.height, t) + view.y * 0.6 + (isNarrow ? 1.2 : 0),
                Math.cos(azimuth) * distance,
            );
            camera.lookAt(0, look, 0);
            camera.aspect = ratio;

            // Le car se décale pour laisser la place au texte
            const sideOf = (index: number) => (isNarrow ? (index > 0 && index < 7 ? 0.09 : 0) : index === 0 ? -0.17 : index === 7 ? 0.3 : index % 2 ? -0.185 : 0.23);
            const eased = THREE.MathUtils.smoothstep(t, 0, 1);
            const offsetX = lerp(sideOf(from), sideOf(from + 1), eased) * size.width;
            const liftOf = (index: number) => (isNarrow ? (index === 0 ? (size.width >= 640 ? -0.05 : 0.02) : index === 7 ? 0.17 : 0.19) : index === 0 ? -0.1 : 0);
            const offsetY = lerp(liftOf(from), liftOf(from + 1), eased) * size.height;
            camera.setViewOffset(size.width, size.height, offsetX, offsetY, size.width, size.height);

            camera.updateMatrixWorld();
            renderer.render(scene, camera);
            camera.getWorldDirection(farPoint).setY(0).normalize().multiplyScalar(5000).add(camera.position).project(camera);
            return (1 - farPoint.y) / 2;
        },

        honk() { hop = 1; },

        hits(x, y) {
            raycaster.setFromCamera(new THREE.Vector2(x, y), camera);
            return raycaster.intersectObject(bus.group, true).some(({ object }) => (object as THREE.Mesh).material !== bus.beams);
        },

        dispose() {
            scene.traverse((object) => {
                if (!(object instanceof THREE.Mesh)) return;
                object.geometry.dispose();
                [object.material].flat().forEach((material) => {
                    material.map?.dispose();
                    material.dispose();
                });
            });
            renderer.dispose();
        },
    };
};
