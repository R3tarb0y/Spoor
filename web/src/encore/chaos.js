import * as THREE from 'three';
export function mountAtmosphere(getAnalyser){
 const enabled=()=>document.body.classList.contains('chaos-mode');
    // Sleek Audio-Reactive Three.js 3D Wireframe Soundwave + Orbital Rings + Embers
    const c3d = document.getElementById("spoor3dLayer");
    if (!c3d) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.innerWidth < 760;
    let renderer3d;
    try {
      renderer3d = new THREE.WebGLRenderer({
        canvas: c3d,
        antialias: !mobile,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch (err) {
      return;
    }
    renderer3d.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5));

    const scene3d = new THREE.Scene();
    const cam3d = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120,
    );
    cam3d.position.set(0, 3.2, 12);

    const waveGeo = new THREE.PlaneGeometry(46, 26, mobile ? 20 : 32, mobile ? 12 : 18);
    waveGeo.rotateX(-Math.PI / 2.25);
    const wavePosAttr = waveGeo.attributes.position;
    const baseY = new Float32Array(wavePosAttr.count);
    for (let i = 0; i < wavePosAttr.count; i++) baseY[i] = wavePosAttr.getY(i);

    const waveMat = new THREE.MeshBasicMaterial({
      color: 0xd1342c,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.position.set(0, -4.4, -8);
    scene3d.add(waveMesh);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(6.2, 0.028, 6, mobile ? 48 : 80),
      new THREE.MeshBasicMaterial({
        color: 0xd1342c,
        transparent: true,
        opacity: 0.16,
      }),
    );
    ring1.position.set(4.5, 0.5, -9);
    ring1.rotation.set(1.1, 0.4, 0);
    scene3d.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.022, 6, mobile ? 48 : 72),
      new THREE.MeshBasicMaterial({
        color: 0x2b6cb0,
        transparent: true,
        opacity: 0.14,
      }),
    );
    ring2.position.set(-5.2, 1.2, -11);
    ring2.rotation.set(0.8, -0.5, 0.3);
    scene3d.add(ring2);

    const pCount = mobile ? 90 : 180;
    const pArr = new Float32Array(pCount * 3);
    const pCols = new Float32Array(pCount * 3);
    const cAmber = new THREE.Color(0xe2a33e);
    const cRed = new THREE.Color(0xd1342c);
    const cIce = new THREE.Color(0xf2efe9);
    for (let i = 0; i < pCount; i++) {
      pArr[i * 3] = (Math.random() - 0.5) * 34;
      pArr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pArr[i * 3 + 2] = (Math.random() - 0.5) * 26 - 6;
      const col = i % 3 === 0 ? cAmber : i % 3 === 1 ? cRed : cIce;
      pCols[i * 3] = col.r;
      pCols[i * 3 + 1] = col.g;
      pCols[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pCols, 3));
    const pMesh = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.075,
        vertexColors: true,
        transparent: true,
        opacity: 0.38,
      }),
    );
    scene3d.add(pMesh);

    let mx = 0,
      my = 0,
      smx = 0,
      smy = 0;
    window.addEventListener(
      "mousemove",
      (e) => {
        mx = (e.clientX / window.innerWidth) * 2 - 1;
        my = -(e.clientY / window.innerHeight) * 2 + 1;
      },
      { passive: true },
    );

    let frame = null, lost = false, dirty = true;
    let last = null, t = 0, audioBoost = 0;
    const freqData3d = new Uint8Array(16);
    const runnable = () => enabled() && !document.hidden && !motion.matches && !lost;
    function sync() {
      if (!runnable()) {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = last = null;
      } else if (frame === null) {
        frame = requestAnimationFrame(render3dLoop);
      }
    }
    function render3dLoop(now) {
      frame = null;
      sync();
      if (frame === null) return;
      const elapsed = last === null ? 0 : now - last;
      if (last !== null && elapsed < 1000 / (mobile ? 30 : 60) - 0.5) return;
      last = now;
      const dt = Math.min(elapsed, 64) / 1000;
      t += dt;
      if (dirty) {
        dirty = false;
        cam3d.aspect = window.innerWidth / Math.max(1, window.innerHeight);
        cam3d.updateProjectionMatrix();
        renderer3d.setSize(window.innerWidth, window.innerHeight);
      }
      const scrollNorm = Math.min(1, Math.max(0, window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - window.innerHeight)));
      const ease = 1 - Math.exp(-4 * dt);
      smx += (mx - smx) * ease;
      smy += (my - smy) * ease;
      cam3d.position.x = smx * 0.85;
      cam3d.position.y = 3.2 - scrollNorm * 1.4 + smy * 0.45;
      cam3d.lookAt(0, -0.6 - scrollNorm * 0.8, -10);

      const analyser = getAnalyser();
      let sum = 0;
      if (analyser) {
        analyser.getByteFrequencyData(freqData3d);
        for (const bin of freqData3d) sum += bin;
      }
      audioBoost += (sum / (16 * 255) - audioBoost) * (1 - Math.exp(-8 * dt));
      const amp = 0.38 + audioBoost * 0.65;
      const speed = 0.85;
      for (let i = 0; i < wavePosAttr.count; i++) {
        const vx = wavePosAttr.getX(i);
        const vz = wavePosAttr.getZ(i);
        const yOff =
          Math.sin(vx * 0.28 + t * speed) *
          Math.cos(vz * 0.25 + t * speed * 0.8) *
          amp;
        wavePosAttr.setY(i, baseY[i] + yOff);
      }
      wavePosAttr.needsUpdate = true;
      waveMat.opacity = 0.105 + audioBoost * 0.045;
      ring1.rotation.x = 1.1 + Math.sin(t * 0.22) * 0.12 + scrollNorm * 0.3;
      ring2.rotation.y = -0.5 + Math.sin(t * 0.18) * 0.15 + smx * 0.15;
      pMesh.rotation.y = t * 0.014 + smx * 0.06;
      pMesh.position.y = scrollNorm * 2;
      renderer3d.render(scene3d, cam3d);
    }
    c3d.dataset.engine = 'three';
    window.addEventListener('resize', () => { dirty = true; });
    document.addEventListener('chaoschange', sync);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    c3d.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      lost = true;
      delete c3d.dataset.engine;
      sync();
    });
    c3d.addEventListener('webglcontextrestored', () => {
      lost = false;
      dirty = true;
      c3d.dataset.engine = 'three';
      sync();
    });
    sync();
}
