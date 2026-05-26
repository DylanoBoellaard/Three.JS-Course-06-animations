import './style.css'
import * as THREE from 'three'
import gsap from 'gsap'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Sizes
const sizes = {
    width: 800,
    height: 600
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

let time = Date.now();

// Clock
const clock = new THREE.Clock();

gsap.to(mesh.position, { x: 2, duration: 1, delay: 1 });
gsap.to(mesh.position, { x: 0, duration: 1, delay: 2 });

// Animation
const tick = () => {
    // Time
    // Get the time since the last frame
    const currentTime = Date.now();
    // Calculate the difference between the currentTime and the last frame (time)
    const deltaTime = currentTime - time;
    // Set the old time as the new time so that the next frame can calculate the difference again
    time = currentTime;
    // console.log(deltaTime);

    // Clock
    const elapsedTime = clock.getElapsedTime();
    // console.log(elapsedTime);

    // Update objects
    // mesh.rotation.y += 0.001 * deltaTime;
    // elapsedTime * Math.PI * 2 = One full rotation per second
    // mesh.rotation.x = elapsedTime * Math.PI * 2;
    // camera.position.y = Math.sin(elapsedTime);
    // camera.position.x = Math.cos(elapsedTime);
    // camera.lookAt(mesh.position);

    // Render
    renderer.render(scene, camera)

    window.requestAnimationFrame(tick);
}

tick();