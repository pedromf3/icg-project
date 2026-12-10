import * as THREE from "three";

function criarTrapezio(p1, p2, p3, p4) {
	const thickness = 0.45;
	const v1 = new THREE.Vector3(p1[0], p1[1], p1[2]);
	const v2 = new THREE.Vector3(p2[0], p2[1], p2[2]);
	const v3 = new THREE.Vector3(p3[0], p3[1], p3[2]);
	const v4 = new THREE.Vector3(p4[0], p4[1], p4[2]);

	const normal = new THREE.Vector3()
		.subVectors(v2, v1)
		.cross(new THREE.Vector3().subVectors(v3, v1))
		.normalize();
	const offset = normal.multiplyScalar(thickness * 0.5);

	const front1 = v1.clone().add(offset);
	const front2 = v2.clone().add(offset);
	const front3 = v3.clone().add(offset);
	const front4 = v4.clone().add(offset);

	const back1 = v1.clone().sub(offset);
	const back2 = v2.clone().sub(offset);
	const back3 = v3.clone().sub(offset);
	const back4 = v4.clone().sub(offset);

	const vertices = new Float32Array([
		front1.x, front1.y, front1.z,
		front2.x, front2.y, front2.z,
		front3.x, front3.y, front3.z,
		front4.x, front4.y, front4.z,
		back1.x, back1.y, back1.z,
		back2.x, back2.y, back2.z,
		back3.x, back3.y, back3.z,
		back4.x, back4.y, back4.z
	]);

	const indices = [
		0, 1, 2, 0, 2, 3,
		6, 5, 4, 7, 6, 4,
		0, 4, 5, 0, 5, 1,
		1, 5, 6, 1, 6, 2,
		2, 6, 7, 2, 7, 3,
		3, 7, 4, 3, 4, 0
	];

	const geo = new THREE.BufferGeometry();
	geo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
	geo.setIndex(indices);
	geo.computeVertexNormals();
	return geo;
}

function createWingGlowTexture() {
	const canvas = document.createElement("canvas");
	canvas.width = 64;
	canvas.height = 64;
	const ctx = canvas.getContext("2d");
	const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
	grad.addColorStop(0, "rgba(255, 255, 255, 1)");
	grad.addColorStop(0.25, "rgba(255, 255, 255, 0.7)");
	grad.addColorStop(0.6, "rgba(255, 255, 255, 0.2)");
	grad.addColorStop(1, "rgba(255, 255, 255, 0)");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, 64, 64);
	return new THREE.CanvasTexture(canvas);
}

function createF22Assets() {
	const wingGlowTexture = createWingGlowTexture();
	return {
		wingGlowTexture,
		darkMaterial: new THREE.MeshStandardMaterial({ color: 0x222222 }),
		asaMaterial: new THREE.MeshStandardMaterial({
			color: 0x333333,
			flatShading: true
		}),
		cockpitMaterial: new THREE.MeshStandardMaterial({ color: 0x555555, transparent: true, opacity: 0.7 }),
		rodaPousoMaterial: new THREE.MeshStandardMaterial({ color: 0x111111 }),
		eixoRodaMaterial: new THREE.MeshStandardMaterial({ color: 0x333333 }),
		rightWingTipMaterial: new THREE.MeshStandardMaterial({
			color: 0xff3333,
			emissive: 0xff1111,
			emissiveIntensity: 0.25,
			transparent: true,
			opacity: 1.0
		}),
		leftWingTipMaterial: new THREE.MeshStandardMaterial({
			color: 0x33ff33,
			emissive: 0x11ff11,
			emissiveIntensity: 0.25,
			transparent: true,
			opacity: 1.0
		}),
		rightWingGlowMaterial: new THREE.SpriteMaterial({
			map: wingGlowTexture,
			color: 0xff2222,
			blending: THREE.AdditiveBlending,
			transparent: true,
			depthWrite: false,
			opacity: 0
		}),
		leftWingGlowMaterial: new THREE.SpriteMaterial({
			map: wingGlowTexture,
			color: 0x22ff44,
			blending: THREE.AdditiveBlending,
			transparent: true,
			depthWrite: false,
			opacity: 0
		}),
		boxGeometry: new THREE.CylinderGeometry(6, 3, 48, 4),
		cabinetGeometry: new THREE.ConeGeometry(7, 28, 5),
		invertcabinetGeometry: new THREE.ConeGeometry(7, 22, 5),
		motorGeometry: new THREE.BoxGeometry(18, 5, 44),
		asaprincipaldireitaGeo: criarTrapezio(
			[0, 0, 17],
			[0, 0, -24],
			[30, 0, -10],
			[30, 0, -5]
		),
		asaprincipalEsquerdaGeo: criarTrapezio(
			[0, 0, 17],
			[0, 0, -24],
			[-30, 0, -10],
			[-30, 0, -5]
		),
		wingTipLightGeometry: new THREE.SphereGeometry(0.55, 8, 8),
		canardDireitoGeo: criarTrapezio(
			[0, 0, 17],
			[0, 0, 0],
			[10, 0, -10],
			[10, 0, 4]
		),
		canardEsquerdoGeo: criarTrapezio(
			[0, 0, 17],
			[0, 0, 0],
			[-10, 0, -10],
			[-10, 0, 4]
		),
		verticalStabilizerEsquerdaGeo: criarTrapezio(
			[0, 0, -22],
			[0, 0, -39],
			[8, 9, -34],
			[8, 9, -26]
		),
		verticalStabilizerDireitaGeo: criarTrapezio(
			[0, 0, -22],
			[0, 0, -39],
			[-8, 9, -34],
			[-8, 9, -26]
		),
		horizontalStabilizerEsquerdaGeo: criarTrapezio(
			[0, 0, -25],
			[0, 0, -46],
			[6, 0, -48],
			[12, 0, -40]
		),
		horizontalStabilizerDireitaGeo: criarTrapezio(
			[0, 0, -25],
			[0, 0, -46],
			[-6, 0, -48],
			[-12, 0, -40]
		),
		turbinaGeo: new THREE.CylinderGeometry(2, 3, 16, 12),
		cockpitGeo: new THREE.CapsuleGeometry(4, 4.5, 3, 8),
		rodaPousoGeo: new THREE.CylinderGeometry(2, 2, 2, 16),
		eixoRodaGeo: new THREE.CylinderGeometry(0.5, 0.5, 8, 12)
	};
}

let sharedF22Assets = null;

export function buildF22Model(options = {}) {
	const { shareAssets = false, enablePointLights = true } = options;
	const assets = shareAssets
		? (sharedF22Assets || (sharedF22Assets = createF22Assets()))
		: createF22Assets();

	const airplaneGroup = new THREE.Group();

	const {
		darkMaterial,
		asaMaterial,
		cockpitMaterial,
		rodaPousoMaterial,
		eixoRodaMaterial,
		rightWingTipMaterial,
		leftWingTipMaterial,
		rightWingGlowMaterial,
		leftWingGlowMaterial,
		boxGeometry,
		cabinetGeometry,
		invertcabinetGeometry,
		motorGeometry,
		asaprincipaldireitaGeo,
		asaprincipalEsquerdaGeo,
		wingTipLightGeometry,
		canardDireitoGeo,
		canardEsquerdoGeo,
		verticalStabilizerEsquerdaGeo,
		verticalStabilizerDireitaGeo,
		horizontalStabilizerEsquerdaGeo,
		horizontalStabilizerDireitaGeo,
		turbinaGeo,
		cockpitGeo,
		rodaPousoGeo,
		eixoRodaGeo
	} = assets;

	const box = new THREE.Mesh(boxGeometry, darkMaterial);
	box.position.x = 0;
	box.position.y = 13;
	box.position.z = 0;
	box.rotation.x = Math.PI / 2;
	box.rotation.y = Math.PI / 4;
	airplaneGroup.add(box);

	const cabinet = new THREE.Mesh(cabinetGeometry, darkMaterial);
	cabinet.position.x = 0;
	cabinet.position.y = 13;
	cabinet.position.z = 39;
	cabinet.rotation.x = Math.PI / 2;
	airplaneGroup.add(cabinet);

	const invertcabinet = new THREE.Mesh(invertcabinetGeometry, darkMaterial);
	invertcabinet.position.x = 0;
	invertcabinet.position.y = 13;
	invertcabinet.position.z = 14;
	invertcabinet.rotation.x = Math.PI + Math.PI / 2;
	invertcabinet.rotation.y = Math.PI / 5;
	airplaneGroup.add(invertcabinet);

	const motor = new THREE.Mesh(motorGeometry, darkMaterial);
	motor.position.x = 0;
	motor.position.y = 12.4;
	motor.position.z = -2;
	airplaneGroup.add(motor);

	const asaDireita = new THREE.Mesh(asaprincipaldireitaGeo, asaMaterial);
	asaDireita.position.set(0, 15, 0);
	airplaneGroup.add(asaDireita);

	const asaEsquerda = new THREE.Mesh(asaprincipalEsquerdaGeo, asaMaterial);
	asaEsquerda.position.set(0, 15, 0);
	airplaneGroup.add(asaEsquerda);

	const rightWingTipMesh = new THREE.Mesh(wingTipLightGeometry, rightWingTipMaterial);
	rightWingTipMesh.position.set(28, 15, -7.5);
	airplaneGroup.add(rightWingTipMesh);

	const leftWingTipMesh = new THREE.Mesh(wingTipLightGeometry, leftWingTipMaterial);
	leftWingTipMesh.position.set(-28, 15, -7.5);
	airplaneGroup.add(leftWingTipMesh);

	const rightWingGlowSprite = new THREE.Sprite(rightWingGlowMaterial);
	rightWingGlowSprite.position.set(28, 15, -7.5);
	rightWingGlowSprite.scale.set(5.5, 5.5, 1);
	airplaneGroup.add(rightWingGlowSprite);

	const leftWingGlowSprite = new THREE.Sprite(leftWingGlowMaterial);
	leftWingGlowSprite.position.set(-28, 15, -7.5);
	leftWingGlowSprite.scale.set(5.5, 5.5, 1);
	airplaneGroup.add(leftWingGlowSprite);

	let rightWingTipLight = null;
	let leftWingTipLight = null;
	if (enablePointLights) {
		rightWingTipLight = new THREE.PointLight(0xff0000, 35, 40);
		rightWingTipLight.position.set(28, 15, -7.5);
		airplaneGroup.add(rightWingTipLight);

		leftWingTipLight = new THREE.PointLight(0x00ff00, 35, 40);
		leftWingTipLight.position.set(-28, 15, -7.5);
		airplaneGroup.add(leftWingTipLight);
	}

	const canardDireito = new THREE.Mesh(canardDireitoGeo, asaMaterial);
	canardDireito.position.set(0, 15, 15);
	airplaneGroup.add(canardDireito);

	const canardEsquerdo = new THREE.Mesh(canardEsquerdoGeo, asaMaterial);
	canardEsquerdo.position.set(0, 15, 15);
	airplaneGroup.add(canardEsquerdo);

	const verticalStabilizerEsquerda = new THREE.Mesh(verticalStabilizerEsquerdaGeo, asaMaterial);
	verticalStabilizerEsquerda.position.set(6, 15, 15);
	airplaneGroup.add(verticalStabilizerEsquerda);

	const verticalStabilizerDireita = new THREE.Mesh(verticalStabilizerDireitaGeo, asaMaterial);
	verticalStabilizerDireita.position.set(-6, 15, 15);
	airplaneGroup.add(verticalStabilizerDireita);

	const horizontalStabilizerEsquerda = new THREE.Mesh(horizontalStabilizerEsquerdaGeo, asaMaterial);
	horizontalStabilizerEsquerda.position.set(2, 15, 15);
	airplaneGroup.add(horizontalStabilizerEsquerda);

	const horizontalStabilizerDireita = new THREE.Mesh(horizontalStabilizerDireitaGeo, asaMaterial);
	horizontalStabilizerDireita.position.set(-2, 15, 15);
	airplaneGroup.add(horizontalStabilizerDireita);

	const turbina = new THREE.Mesh(turbinaGeo, darkMaterial);
	turbina.position.x = 4;
	turbina.position.y = 12;
	turbina.position.z = -20;
	turbina.rotation.x = Math.PI / 2;
	airplaneGroup.add(turbina);

	const turbinaDireita = new THREE.Mesh(turbinaGeo, darkMaterial);
	turbinaDireita.position.x = -4;
	turbinaDireita.position.y = 12;
	turbinaDireita.position.z = -20;
	turbinaDireita.rotation.x = Math.PI / 2;
	airplaneGroup.add(turbinaDireita);

	const cockpit = new THREE.Mesh(cockpitGeo, cockpitMaterial);
	cockpit.position.x = 0;
	cockpit.position.y = 15;
	cockpit.position.z = 29.8;
	cockpit.rotation.x = Math.PI / 2 + Math.PI / 10;
	airplaneGroup.add(cockpit);

	const frontGearPivot = new THREE.Group();
	frontGearPivot.position.set(0, 10, 15);
	const eixoFrente = new THREE.Mesh(eixoRodaGeo, eixoRodaMaterial);
	eixoFrente.position.set(0, -4, 0);
	const rodaFrente = new THREE.Mesh(rodaPousoGeo, rodaPousoMaterial);
	rodaFrente.position.set(0, -8, 0);
	rodaFrente.rotation.z = Math.PI / 2;
	frontGearPivot.add(eixoFrente);
	frontGearPivot.add(rodaFrente);
	airplaneGroup.add(frontGearPivot);

	const rightGearPivot = new THREE.Group();
	rightGearPivot.position.set(-8, 10, -10);
	const eixoDireita = new THREE.Mesh(eixoRodaGeo, eixoRodaMaterial);
	eixoDireita.position.set(1, -4, 0);
	const rodaDireita = new THREE.Mesh(rodaPousoGeo, rodaPousoMaterial);
	rodaDireita.position.set(0, -8, 0);
	rodaDireita.rotation.z = Math.PI / 2;
	rightGearPivot.add(eixoDireita);
	rightGearPivot.add(rodaDireita);
	airplaneGroup.add(rightGearPivot);

	const leftGearPivot = new THREE.Group();
	leftGearPivot.position.set(8, 10, -10);
	const eixoEsquerda = new THREE.Mesh(eixoRodaGeo, eixoRodaMaterial);
	eixoEsquerda.position.set(-1, -4, 0);
	const rodaEsquerda = new THREE.Mesh(rodaPousoGeo, rodaPousoMaterial);
	rodaEsquerda.position.set(0, -8, 0);
	rodaEsquerda.rotation.z = Math.PI / 2;
	leftGearPivot.add(eixoEsquerda);
	leftGearPivot.add(rodaEsquerda);
	airplaneGroup.add(leftGearPivot);

	const gearPivots = [frontGearPivot, rightGearPivot, leftGearPivot];
	const gearBase = gearPivots.map((pivot) => ({
		pivot,
		position: pivot.position.clone(),
		rotation: pivot.rotation.clone()
	}));

	function setGearDeployFactor(factor) {
		const t = THREE.MathUtils.clamp(factor, 0, 1);
		const retractOffset = 6;
		const retractRotation = -1.15;
		for (const gear of gearBase) {
			gear.pivot.position.copy(gear.position);
			gear.pivot.position.y += (1 - t) * retractOffset;
			gear.pivot.rotation.x = gear.rotation.x + (1 - t) * retractRotation;
		}
	}

	airplaneGroup.traverse((object) => {
		if (object.isMesh) {
			if (object === rightWingTipMesh || object === leftWingTipMesh) {
				object.castShadow = false;
				object.receiveShadow = false;
			} else if (object === cockpit) {
				object.castShadow = false;
				object.receiveShadow = true;
			} else {
				object.castShadow = true;
				object.receiveShadow = true;
			}
		}
	});

	function setFighterLightState(activeFactor) {
		const af = THREE.MathUtils.clamp(activeFactor, 0, 1);

		if (rightWingTipLight) {
			rightWingTipLight.intensity = 35 * af;
		}
		if (leftWingTipLight) {
			leftWingTipLight.intensity = 35 * af;
		}

		if (rightWingTipMesh && rightWingTipMesh.material && "emissiveIntensity" in rightWingTipMesh.material) {
			rightWingTipMesh.material.emissiveIntensity = 6.0 * af;
		}
		if (leftWingTipMesh && leftWingTipMesh.material && "emissiveIntensity" in leftWingTipMesh.material) {
			leftWingTipMesh.material.emissiveIntensity = 6.0 * af;
		}
		if (rightWingGlowSprite && rightWingGlowSprite.material) {
			rightWingGlowSprite.material.opacity = 0.95 * af;
		}
		if (leftWingGlowSprite && leftWingGlowSprite.material) {
			leftWingGlowSprite.material.opacity = 0.95 * af;
		}
	}

	setGearDeployFactor(1);

	return { airplaneGroup, setFighterLightState, setGearDeployFactor };
}
