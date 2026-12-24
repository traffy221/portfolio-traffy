import * as THREE from 'three';
import { PAINT, paintBeam, paintFront, paintHub, paintSide, paintSign } from './paint';

const matte = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...extra });

const box = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    return mesh;
};

/* Profil vu de côté, avant vers +x. Le changement de couleur se fait à SPLIT. */
const SPLIT = 1.76;
const profile = () => {
    const s = new THREE.Shape();
    s.moveTo(-2.45, 0.55);
    s.lineTo(2.5, 0.55);
    s.quadraticCurveTo(2.62, 0.55, 2.62, 0.68);
    s.lineTo(2.62, SPLIT - 0.005);
    s.lineTo(2.62, SPLIT + 0.005);
    s.lineTo(2.42, 2.62);
    s.quadraticCurveTo(2.36, 2.85, 2.08, 2.87);
    s.lineTo(-2.3, 2.87);
    s.quadraticCurveTo(-2.6, 2.87, -2.6, 2.6);
    s.lineTo(-2.6, SPLIT + 0.005);
    s.lineTo(-2.6, SPLIT - 0.005);
    s.lineTo(-2.6, 0.7);
    s.quadraticCurveTo(-2.6, 0.55, -2.45, 0.55);
    return s;
};

const DEPTH = 1.76;
const BEVEL = 0.12;
const HALF = DEPTH / 2 + BEVEL;

export interface Bus {
    group: THREE.Group;
    body: THREE.Group;
    wheels: THREE.Object3D[];
    beams: THREE.MeshBasicMaterial;
    lamps: THREE.MeshStandardMaterial;
}

export const createBus = (font: string): Bus => {
    const group = new THREE.Group();
    const body = new THREE.Group();
    group.add(body);

    // Coque arrondie, deux teintes
    const shell = new THREE.ExtrudeGeometry(profile(), {
        depth: DEPTH, bevelEnabled: true, bevelSize: 0.1, bevelThickness: BEVEL, bevelSegments: 5, curveSegments: 10,
    });
    shell.translate(0, 0, -DEPTH / 2);
    const position = shell.attributes.position;
    const colors = new Float32Array(position.count * 3);
    const blue = new THREE.Color(PAINT.blue);
    const yellow = new THREE.Color(PAINT.yellow);
    for (let i = 0; i < position.count; i++) (position.getY(i) < SPLIT ? blue : yellow).toArray(colors, i * 3);
    shell.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const shellMesh = new THREE.Mesh(shell, matte('#fff', { vertexColors: true }));
    shellMesh.castShadow = true;
    body.add(shellMesh);

    // Flancs peints, découpés sur le même profil
    const side = new THREE.ShapeGeometry(profile(), 10);
    const uv = side.attributes.uv;
    const points = side.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (points.getX(i) + 2.6) / 5.22, (points.getY(i) - 0.55) / 2.32);
    const sideMaterial = matte('#fff', { map: paintSide(font), side: THREE.DoubleSide, roughness: 0.4 });
    [HALF + 0.004, -HALF - 0.004].forEach((z) => {
        const mesh = new THREE.Mesh(side, sideMaterial);
        mesh.position.z = z;
        body.add(mesh);
    });

    // Face avant
    const face = (w: number, h: number, material: THREE.Material, x: number, y: number, tilt = 0) => {
        const holder = new THREE.Group();
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
        mesh.rotation.y = Math.PI / 2;
        holder.add(mesh);
        holder.position.set(x, y, 0);
        holder.rotation.z = tilt;
        body.add(holder);
        return holder;
    };
    face(1.76, 1.07, matte('#fff', { map: paintFront(font) }), 2.727, 1.2);
    face(1.72, 0.62, matte(PAINT.glass, { roughness: 0.12 }), 2.65, 2.1, 0.229);
    face(1.7, 0.26, matte('#fff', { map: paintSign(font) }), 2.55, 2.57, 0.235);
    body.add(box(0.03, 0.66, 0.06, matte(PAINT.white), 2.665, 2.1, 0));

    // Phares, pare-chocs, rétroviseurs
    const lamps = matte('#FFF6D8', { emissive: '#FFE9A0', emissiveIntensity: 0.2 });
    const chrome = matte('#F4F4F2', { roughness: 0.25, metalness: 0.2 });
    [0.66, -0.66].forEach((z) => {
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.08, 32), chrome);
        rim.rotation.z = Math.PI / 2;
        rim.position.set(2.76, 1.2, z);
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), lamps);
        lamp.scale.x = 0.5;
        lamp.position.set(2.8, 1.2, z);
        body.add(rim, lamp);
        body.add(box(0.05, 0.36, 0.2, matte(PAINT.ink), 2.62, 2.15, z > 0 ? 1.2 : -1.2));
        body.add(box(0.05, 0.05, 0.24, chrome, 2.6, 2.3, z > 0 ? 1.06 : -1.06));
    });
    body.add(box(0.16, 0.2, 2.1, chrome, 2.82, 0.62, 0), box(0.16, 0.2, 2.1, chrome, -2.76, 0.62, 0));

    // Galerie et bagages
    const rail = matte(PAINT.red);
    [0.88, -0.88].forEach((z) => {
        body.add(box(3.9, 0.06, 0.06, rail, -0.3, 3.22, z));
        for (let x = -2.2; x <= 1.7; x += 0.78) body.add(box(0.05, 0.28, 0.05, rail, x, 3.08, z));
    });
    [-2.22, 1.62].forEach((x) => body.add(box(0.06, 0.06, 1.8, rail, x, 3.22, 0)));

    const load: [number, number, number, string, number, number, number][] = [
        [0.95, 0.62, 1.1, PAINT.green, -1.6, 3.3, 0.1],
        [0.8, 0.44, 0.9, '#FF9BC0', -0.62, 3.21, 0.25],
        [0.62, 0.36, 0.7, PAINT.white, -0.62, 3.61, 0.2],
        [0.7, 0.8, 0.55, PAINT.red, 0.24, 3.39, -0.3],
    ];
    load.forEach(([w, h, d, color, x, y, z], i) => {
        const parcel = box(w, h, d, matte(color), x, y, z);
        parcel.rotation.y = (i - 1.5) * 0.09;
        parcel.add(box(w + 0.01, 0.07, d + 0.01, matte(PAINT.ink), 0, 0, 0));
        body.add(parcel);
    });
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.14, 14, 28), matte(PAINT.ink));
    tyre.rotation.x = Math.PI / 2;
    tyre.position.set(0.3, 3.14, 0.42);
    tyre.castShadow = true;
    body.add(tyre);

    // Le mouton voyage toujours sur le toit
    const sheep = new THREE.Group();
    const wool = matte('#FFF9EF', { roughness: 1 });
    ([[0, 0, 0, 0.27], [0.2, 0.06, 0.08, 0.2], [-0.2, 0.05, 0.05, 0.22], [0.05, 0.13, -0.1, 0.22], [0.02, 0.1, 0.14, 0.2]] as const).forEach(([x, y, z, r]) => {
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), wool);
        puff.position.set(x, y, z);
        puff.castShadow = true;
        sheep.add(puff);
    });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), matte(PAINT.ink));
    head.scale.set(1.25, 1, 0.85);
    head.position.set(0.42, 0.16, 0.06);
    sheep.add(head);
    [0.13, -0.13].forEach((z) => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), matte(PAINT.ink));
        ear.scale.set(0.6, 0.5, 1.5);
        ear.position.set(0.36, 0.22, 0.06 + z);
        sheep.add(ear);
        [0.14, -0.14].forEach((x) => sheep.add(box(0.06, 0.3, 0.06, matte(PAINT.ink), x, -0.28, z)));
    });
    sheep.position.set(1.1, 3.36, 0.1);
    sheep.rotation.y = -0.5;
    body.add(sheep);

    // Roues
    const rubber = matte('#1E1A18', { roughness: 0.9 });
    const hub = matte('#fff', { map: paintHub() });
    const wheels = [1.633, -1.633].flatMap((x) => [0.86, -0.86].map((z) => {
        const wheel = new THREE.Group();
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.34, 36), rubber);
        tire.rotation.x = Math.PI / 2;
        tire.castShadow = true;
        const cap = new THREE.Mesh(new THREE.CircleGeometry(0.31, 32), hub);
        cap.position.z = z > 0 ? 0.175 : -0.175;
        if (z < 0) cap.rotation.y = Math.PI;
        wheel.add(tire, cap);
        wheel.position.set(x, 0.5, z);
        group.add(wheel);
        return wheel;
    }));

    // Faisceaux des phares, visibles la nuit
    const beams = new THREE.MeshBasicMaterial({ color: '#FFE48A', transparent: true, opacity: 0, alphaMap: paintBeam(), depthWrite: false, side: THREE.DoubleSide, fog: false });
    [0.66, -0.66].forEach((z) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 6, 40, 1, true), beams);
        cone.rotation.z = Math.PI / 2 - 0.04;
        cone.position.set(5.8, 1.1, z);
        body.add(cone);
    });

    return { group, body, wheels, beams, lamps };
};
