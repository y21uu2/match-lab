import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/**
 * HumanoidRig - Advanced articulated 3D humanoid players for Match Lab
 * Optimized for Samsung Galaxy A06 (Mali-G57, low RAM, mobile 30fps target)
 * Egyptian Arabic comments & support.
 */

// Shared module-level cache for geometries to prevent memory bloat and garbage collection spikes
const CACHED_GEOMETRIES = {
    pelvis: new THREE.BoxGeometry(0.24, 0.12, 0.16),
    torso: new THREE.CylinderGeometry(0.25, 0.2, 0.45, 6),
    head: new THREE.SphereGeometry(0.2, 6, 6),
    upperArm: new THREE.CylinderGeometry(0.07, 0.05, 0.35, 5),
    lowerArm: new THREE.CylinderGeometry(0.05, 0.04, 0.3, 5),
    upperLeg: new THREE.CylinderGeometry(0.09, 0.07, 0.4, 5),
    lowerLeg: new THREE.CylinderGeometry(0.07, 0.05, 0.4, 5),
    boot: new THREE.BoxGeometry(0.1, 0.08, 0.22)
};

const SKIN_TONES = [0xf5d0b1, 0xe0ac69, 0xc68642, 0x8d5524, 0x3d2314];
const NUMBER_TEXTURE_CACHE = {};

// Allocation-free temporary vectors/objects for procedural math per frame
const _tempEuler = new THREE.Euler(0, 0, 0, 'YXZ');
const _tempVector = new THREE.Vector3();

/**
 * Creates a crisp canvas texture for shirt numbers (1-99), matching PlayerFactory style.
 */
function getNumberTexture(number, colorHex = '#ffffff') {
    const key = `${number}_${colorHex}`;
    if (NUMBER_TEXTURE_CACHE[key]) {
        return NUMBER_TEXTURE_CACHE[key];
    }
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.fillRect(0, 0, 128, 128);
    
    ctx.fillStyle = colorHex;
    ctx.font = 'bold 80px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(number), 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    NUMBER_TEXTURE_CACHE[key] = texture;
    return texture;
}

/**
 * Factory function creating an articulated humanoid player group with full gait engine.
 * API matching batch-3 conventions and requested specifications.
 * @param {Object} opts {kitColor, shortsColor, number, skinToneIndex, isGoalie, name}
 * @returns {Object} {group, setGait(name, speed), update(dt), setFacing(angle), dispose()}
 */
export function createHumanoid(opts = {}) {
    const kitColor = opts.kitColor !== undefined ? opts.kitColor : 0xd12323;
    const shortsColor = opts.shortsColor !== undefined ? opts.shortsColor : 0x112244;
    const number = opts.number !== undefined ? opts.number : Math.floor(Math.random() * 99) + 1;
    const skinTone = opts.skinToneIndex !== undefined ? 
        SKIN_TONES[opts.skinToneIndex % SKIN_TONES.length] : 
        SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)];
    const isGoalie = !!opts.isGoalie;

    const group = new THREE.Group();
    group.userData = {
        gait: 'idle',
        speed: 0.0,
        targetSpeed: 0.0,
        gaitTime: Math.random() * 10,
        facingAngle: 0,
        number: number,
        name: opts.name || 'لاعب'
    };

    // Materials
    const kitMat = new THREE.MeshLambertMaterial({ color: isGoalie ? 0xfcd34d : kitColor });
    const shortsMat = new THREE.MeshLambertMaterial({ color: isGoalie ? 0x1f2937 : shortsColor });
    const skinMat = new THREE.MeshLambertMaterial({ color: skinTone });
    const bootMat = new THREE.MeshLambertMaterial({ color: 0x111111 });

    const numTex = getNumberTexture(number, isGoalie ? '#000000' : '#ffffff');
    const shirtFrontMat = [
        kitMat, kitMat, kitMat, kitMat,
        new THREE.MeshLambertMaterial({ map: numTex, color: 0xffffff }),
        kitMat
    ];

    // Hierarchy construction: Pelvis as root container
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 0.45, 0);
    group.add(pelvis);

    // Pelvis mesh (hips)
    const pelvisMesh = new THREE.Mesh(CACHED_GEOMETRIES.pelvis, shortsMat);
    pelvis.add(pelvisMesh);

    // Torso / Spine connected to pelvis
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.1, 0);
    pelvis.add(torsoGroup);

    const torsoMesh = new THREE.Mesh(CACHED_GEOMETRIES.torso, shirtFrontMat);
    torsoMesh.position.set(0, 0.22, 0);
    torsoGroup.add(torsoMesh);

    // Neck & Head connected to torso
    const neckGroup = new THREE.Group();
    neckGroup.position.set(0, 0.48, 0);
    torsoGroup.add(neckGroup);

    const headMesh = new THREE.Mesh(CACHED_GEOMETRIES.head, skinMat);
    headMesh.position.set(0, 0.18, 0);
    neckGroup.add(headMesh);

    // Shoulders & Arms
    // Left Arm Hierarchy (Shoulder joint -> Upper Arm -> Elbow joint -> Lower Arm)
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(-0.3, 0.38, 0);
    torsoGroup.add(leftShoulder);

    const leftUpperArm = new THREE.Mesh(CACHED_GEOMETRIES.upperArm, kitMat);
    leftUpperArm.position.set(0, -0.17, 0);
    leftShoulder.add(leftUpperArm);

    const leftElbow = new THREE.Group();
    leftElbow.position.set(0, -0.35, 0);
    leftShoulder.add(leftElbow);

    const leftLowerArm = new THREE.Mesh(CACHED_GEOMETRIES.lowerArm, skinMat);
    leftLowerArm.position.set(0, -0.15, 0);
    leftElbow.add(leftLowerArm);

    // Right Arm Hierarchy
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.3, 0.38, 0);
    torsoGroup.add(rightShoulder);

    const rightUpperArm = new THREE.Mesh(CACHED_GEOMETRIES.upperArm, kitMat);
    rightUpperArm.position.set(0, -0.17, 0);
    rightShoulder.add(rightUpperArm);

    const rightElbow = new THREE.Group();
    rightElbow.position.set(0, -0.35, 0);
    rightShoulder.add(rightElbow);

    const rightLowerArm = new THREE.Mesh(CACHED_GEOMETRIES.lowerArm, skinMat);
    rightLowerArm.position.set(0, -0.15, 0);
    rightElbow.add(rightLowerArm);

    // Hips & Legs
    // Left Leg Hierarchy (Hip joint -> Upper Leg -> Knee joint -> Lower Leg -> Boot)
    const leftHip = new THREE.Group();
    leftHip.position.set(-0.11, -0.08, 0);
    pelvis.add(leftHip);

    const leftUpperLeg = new THREE.Mesh(CACHED_GEOMETRIES.upperLeg, shortsMat);
    leftUpperLeg.position.set(0, -0.2, 0);
    leftHip.add(leftUpperLeg);

    const leftKnee = new THREE.Group();
    leftKnee.position.set(0, -0.4, 0);
    leftHip.add(leftKnee);

    const leftLowerLeg = new THREE.Mesh(CACHED_GEOMETRIES.lowerLeg, skinMat);
    leftLowerLeg.position.set(0, -0.2, 0);
    leftKnee.add(leftLowerLeg);

    const leftBoot = new THREE.Mesh(CACHED_GEOMETRIES.boot, bootMat);
    leftBoot.position.set(0, -0.42, 0.05);
    leftKnee.add(leftBoot);

    // Right Leg Hierarchy
    const rightHip = new THREE.Group();
    rightHip.position.set(0.11, -0.08, 0);
    pelvis.add(rightHip);

    const rightUpperLeg = new THREE.Mesh(CACHED_GEOMETRIES.upperLeg, shortsMat);
    rightUpperLeg.position.set(0, -0.2, 0);
    rightHip.add(rightUpperLeg);

    const rightKnee = new THREE.Group();
    rightKnee.position.set(0, -0.4, 0);
    rightHip.add(rightKnee);

    const rightLowerLeg = new THREE.Mesh(CACHED_GEOMETRIES.lowerLeg, skinMat);
    rightLowerLeg.position.set(0, -0.2, 0);
    rightKnee.add(rightLowerLeg);

    const rightBoot = new THREE.Mesh(CACHED_GEOMETRIES.boot, bootMat);
    rightBoot.position.set(0, -0.42, 0.05);
    rightKnee.add(rightBoot);

    // Store skeleton joint references for animation updates
    const rig = {
        pelvis,
        torsoGroup,
        neckGroup,
        headMesh,
        leftShoulder,
        leftElbow,
        rightShoulder,
        rightElbow,
        leftHip,
        leftKnee,
        rightHip,
        rightKnee
    };

    // Public API methods attached to group or returned controller object
    const controller = {
        group,
        
        setGait(gaitName, speed = 0.0) {
            if (!group.userData) return;
            group.userData.gait = gaitName || 'idle';
            group.userData.targetSpeed = speed !== undefined ? speed : (
                gaitName === 'sprint' ? 7.0 :
                gaitName === 'jog' ? 4.5 :
                gaitName === 'walk' ? 2.0 : 0.0
            );
        },

        setFacing(angleRad) {
            if (!group.userData) return;
            group.userData.facingAngle = angleRad || 0;
            group.rotation.y = angleRad;
        },

        update(dt) {
            if (!group.userData) return;
            const ud = group.userData;

            // Smooth speed transition (lerp)
            ud.speed += (ud.targetSpeed - ud.speed) * Math.min(1.0, dt * 6.0);

            // Determine frequency and amplitude multipliers based on gait & speed
            let freq = 2.0;
            let legAmp = 0.2;
            let armAmp = 0.3;
            let bobAmp = 0.03;
            let leanForward = 0.0;

            const gait = ud.gait;
            if (gait === 'sprint') {
                freq = 14.0;
                legAmp = 1.0;
                armAmp = 0.9;
                bobAmp = 0.08;
                leanForward = 0.35;
            } else if (gait === 'jog') {
                freq = 10.0;
                legAmp = 0.75;
                armAmp = 0.7;
                bobAmp = 0.05;
                leanForward = 0.22;
            } else if (gait === 'walk') {
                freq = 6.0;
                legAmp = 0.45;
                armAmp = 0.4;
                bobAmp = 0.02;
                leanForward = 0.08;
            } else if (gait === 'celebrate') {
                freq = 8.0;
            } else if (gait === 'tackle' || gait === 'slide') {
                freq = 2.0;
            } else {
                // idle / breathing
                freq = 1.5;
                legAmp = 0.0;
                armAmp = 0.05;
                bobAmp = 0.015;
                leanForward = 0.0;
            }

            // Accumulate gait time based on active speed / frequency
            const timeStep = gait === 'idle' || gait === 'celebrate' || gait === 'slide' || gait === 'handball' || gait === 'fall' || gait === 'strike' || gait === 'jump' || gait === 'protest' || gait === 'dive' ? dt : dt * Math.max(0.5, ud.speed * 0.8);
            ud.gaitTime += timeStep * freq;
            const t = ud.gaitTime;

            // Reset base rotations / positions allocation-free
            pelvis.position.y = 0.45;
            torsoGroup.rotation.set(0, 0, 0);
            neckGroup.rotation.set(0, 0, 0);
            leftShoulder.rotation.set(0, 0, 0);
            rightShoulder.rotation.set(0, 0, 0);
            leftElbow.rotation.set(0, 0, 0);
            rightElbow.rotation.set(0, 0, 0);
            leftHip.rotation.set(0, 0, 0);
            rightHip.rotation.set(0, 0, 0);
            leftKnee.rotation.set(0, 0, 0);
            rightKnee.rotation.set(0, 0, 0);

            if (gait === 'celebrate') {
                // Arms up + vertical jumping bounce
                const jump = Math.abs(Math.sin(t * 1.5));
                pelvis.position.y = 0.45 + jump * 0.25;
                leftShoulder.rotation.z = Math.PI * 0.75 + Math.sin(t * 2) * 0.15;
                rightShoulder.rotation.z = -Math.PI * 0.75 - Math.sin(t * 2) * 0.15;
                leftElbow.rotation.x = -0.5;
                rightElbow.rotation.x = -0.5;
                headMesh.rotation.y = Math.sin(t) * 0.3;
            } else if (gait === 'handball') {
                // one arm out to the side (the real handball moment)
                rightShoulder.rotation.z = -1.35;
                rightElbow.rotation.x = -0.25;
                leftShoulder.rotation.x = 0.3;
                torsoGroup.rotation.z = 0.08;
                leftHip.rotation.x = 0.15; rightHip.rotation.x = -0.15;
            } else if (gait === 'protest') {
                // both arms out and shaking head: appeals to the referee/linesman
                leftShoulder.rotation.z = 1.1 + Math.sin(t * 3) * 0.1;
                rightShoulder.rotation.z = -1.1 - Math.sin(t * 3) * 0.1;
                leftElbow.rotation.x = -0.7; rightElbow.rotation.x = -0.7;
                headMesh.rotation.y = Math.sin(t * 2.5) * 0.4;
            } else if (gait === 'fall') {
                // fouled player going down
                pelvis.position.y = 0.2;
                torsoGroup.rotation.x = -1.35;
                leftHip.rotation.x = -0.5; rightHip.rotation.x = -0.9;
                leftKnee.rotation.x = 0.6; rightKnee.rotation.x = 0.4;
                leftShoulder.rotation.z = 0.9; rightShoulder.rotation.z = -0.9;
            } else if (gait === 'strike') {
                // shooting leg swung through the ball
                torsoGroup.rotation.x = -0.15;
                rightHip.rotation.x = 1.15; rightKnee.rotation.x = 0.1;
                leftHip.rotation.x = -0.35; leftKnee.rotation.x = 0.3;
                leftShoulder.rotation.z = 0.9; rightShoulder.rotation.z = -0.7;
            } else if (gait === 'jump') {
                // header: jump with arms out
                pelvis.position.y = 0.45 + Math.abs(Math.sin(t * 1.2)) * 0.5;
                torsoGroup.rotation.x = -0.25;
                leftShoulder.rotation.z = 0.7; rightShoulder.rotation.z = -0.7;
                leftHip.rotation.x = -0.4; rightHip.rotation.x = -0.2;
                leftKnee.rotation.x = 0.8; rightKnee.rotation.x = 0.6;
            } else if (gait === 'dive') {
                // keeper reaching: both arms stretched up and out, knees bent
                leftShoulder.rotation.z = 2.5; rightShoulder.rotation.z = -2.5;
                leftElbow.rotation.x = -0.1; rightElbow.rotation.x = -0.1;
                leftHip.rotation.x = -0.5; rightHip.rotation.x = 0.4;
                leftKnee.rotation.x = 0.6; rightKnee.rotation.x = 0.3;
                torsoGroup.rotation.x = 0.15;
            } else if (gait === 'slide' || gait === 'tackle') {
                // Slide tackle posture: torso leaned back/down, one leg extended forward
                pelvis.position.y = 0.25;
                torsoGroup.rotation.x = -0.6;
                leftHip.rotation.x = 0.8; // leg forward
                leftKnee.rotation.x = -0.2;
                rightHip.rotation.x = -0.4; // leg back
                rightKnee.rotation.x = 0.9;
                leftShoulder.rotation.x = 0.5;
                rightShoulder.rotation.x = 0.5;
            } else {
                // Standard locomotion & idle gait cycle
                torsoGroup.rotation.x = leanForward;

                const sinT = Math.sin(t);
                const cosT = Math.cos(t);

                // Leg swings (anti-phase)
                leftHip.rotation.x = sinT * legAmp;
                rightHip.rotation.x = -sinT * legAmp;

                // Knee bending during recovery phase
                leftKnee.rotation.x = Math.max(0, -sinT) * legAmp * 1.2;
                rightKnee.rotation.x = Math.max(0, sinT) * legAmp * 1.2;

                // Arm counter-swings (opposite to legs)
                leftShoulder.rotation.x = -sinT * armAmp;
                rightShoulder.rotation.x = sinT * armAmp;
                leftElbow.rotation.x = -0.3 - Math.abs(Math.sin(t)) * 0.3;
                rightElbow.rotation.x = -0.3 - Math.abs(Math.cos(t)) * 0.3;

                // Vertical body bobbing & subtle breathing sway
                pelvis.position.y = 0.45 + Math.abs(sinT) * bobAmp;
                torsoGroup.rotation.z = Math.sin(t * 0.5) * 0.03;
                headMesh.rotation.z = -Math.sin(t * 0.5) * 0.03;
            }
        },

        dispose() {
            // Group removal handled by parent scene dispose, textures/geometries shared in static cache
        }
    };

    return controller;
}
