// --- 0. Theme Toggle (Light/Dark Mode) ---
const themeBtn = document.getElementById('theme-btn');
const icon = themeBtn.querySelector('i');

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-theme');
    icon.classList.replace('fa-sun', 'fa-moon');
}

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    if (document.body.classList.contains('light-theme')) {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

// --- 1. Dynamic Typing Effect ---
const roles = [
    "Full Stack Developer", 
    "UI/UX Designer", 
    "App Developer", 
    "AI/ML Enthusiast", 
    "Data Analyst",
    "CyberSec Researcher",
    "Rapid Prototyper" 
];
let roleIndex = 0; let charIndex = 0; let isDeleting = false;
const typingTextElement = document.getElementById("typing-text");

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 30 : 70;
    if (!isDeleting && charIndex === currentRole.length) { speed = 2000; isDeleting = true; } 
    else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; speed = 500; }
    setTimeout(typeEffect, speed);
}

// --- 2. Mobile Menu Toggle ---
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const menuIcon = menuBtn.querySelector('i');
    if(navLinks.classList.contains('active')) { menuIcon.classList.replace('fa-bars', 'fa-times'); } 
    else { menuIcon.classList.replace('fa-times', 'fa-bars'); }
});

document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});

// --- 3. Scroll Reveal Animations ---
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('show'); observer.unobserve(entry.target); }
    });
}, observerOptions);

// --- 4. Scroll to Top Button Logic ---
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.onscroll = function() { scrollFunction() };

function scrollFunction() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
}

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
});

// --- 5. THREE.JS Interactive Neon Background ---
function initThreeJS() {
    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    camera.position.z = 30;

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);
    const colorsArray = new Float32Array(particlesCount * 3);

    const colors = [new THREE.Color('#00f0ff'), new THREE.Color('#b52bfa'), new THREE.Color('#39ff14')];

    for(let i = 0; i < particlesCount * 3; i+=3) {
        posArray[i] = (Math.random() - 0.5) * 100;     
        posArray[i+1] = (Math.random() - 0.5) * 100;   
        posArray[i+2] = (Math.random() - 0.5) * 50;    
        const color = colors[Math.floor(Math.random() * colors.length)];
        colorsArray[i] = color.r; colorsArray[i+1] = color.g; colorsArray[i+2] = color.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.25, vertexColors: true, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending 
    });

    const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleMesh);

    let mouseX = 0; let mouseY = 0; let targetX = 0; let targetY = 0;
    const windowHalfX = window.innerWidth / 2; const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => { mouseX = (event.clientX - windowHalfX); mouseY = (event.clientY - windowHalfY); });

    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        particleMesh.rotation.y = elapsedTime * 0.03; particleMesh.rotation.x = elapsedTime * 0.015;
        targetX = mouseX * 0.001; targetY = mouseY * 0.001;
        particleMesh.rotation.y += 0.05 * (targetX - particleMesh.rotation.y);
        particleMesh.rotation.x += 0.05 * (targetY - particleMesh.rotation.x);
        renderer.render(scene, camera);
    }

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
    if(roles.length) setTimeout(typeEffect, 1000);
    document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));
    initThreeJS();
});