//Home page
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.physicallyCorrectLights = true;


//stars
const starsGeometry = new THREE.BufferGeometry();
const starsCount = window.innerWidth < 400 ? 1200 : 3000;
const positions = [];

for (let i = 0; i < starsCount; i++) {
  positions.push(
  (Math.random() - 0.5) * 100,
  (Math.random() - 0.5) * 100,
  (Math.random() - 0.5) * 100 
);
}

starsGeometry.setAttribute(
  'position',
  new THREE.Float32BufferAttribute(positions, 3)
);

const starsMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.05
});
  const stars = new THREE.Points(starsGeometry, starsMaterial);
  scene.add(stars);

  // Add lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 3); 
  // Adjust ambient light intensity
  scene.add(ambientLight);
  
  // Load GLTF model
let model;

const loader = new THREE.GLTFLoader();
loader.load('models/metro.glb', function (gltf) {
  model = gltf.scene;
  scene.add(model);

  applyResponsiveSettings();
});

// Orbit Controls for camera movement
const controls = new THREE.OrbitControls(camera, renderer.domElement);
camera.near = 0.1;
camera.updateProjectionMatrix();
controls.maxDistance = 5;
camera.position.set(0, 0.4, 2.5); // Zoom in by adjusting the camera position closer to the model
applyResponsiveSettings();
function applyResponsiveSettings() {
  const w = window.innerWidth;

  // Desktop
  if (w > 768) {
    camera.position.set(0, 0.4, 2.5);
    controls.maxDistance = 5;

    if (model) {
      model.scale.set(0.14, 0.14, 0.14);
      model.position.y = -0.9;
    }
  }

  // Tablet
  else if (w <= 768 && w > 440) {
    camera.position.set(0, 0.35, 3.2);
    controls.maxDistance = 6;

    if (model) {
      model.scale.set(0.12, 0.12, 0.12);
      model.position.y = -1.0;
    }
  }

  // Mobile
  else {
    camera.position.set(0, 0.2, 4);
    controls.maxDistance = 7;

    if (model) {
      model.scale.set(0.1, 0.1, 0.1);
      model.position.y = -0.4;
    }
  }

  camera.updateProjectionMatrix();
}

// Animation loop 
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
  const positions = stars.geometry.attributes.position.array;
  
for (let i = 2; i < positions.length; i += 3) {
  positions[i] += 0.02;
  if (positions[i] > 50) {
     positions[i] = -50;
}
}

stars.geometry.attributes.position.needsUpdate = true;
}
animate();
// Handle window resize
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  applyResponsiveSettings();
});

//End of Home page