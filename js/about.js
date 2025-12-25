//navigation bar
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-links");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(n =>
    n.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    })
  );
});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".info-box .reveal", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out",
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".info-box",
    start: "top 20%", // important
    toggleActions: "play none none reverse",
    //markers: true // TEMP: remove after debugging
  },
});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".skill-card", {
  scrollTrigger: {
    trigger: ".skills-section",
    start: "top 70%",
    toggleActions: "play none none none",
    //markers: true
  },
  y: 60,
  opacity: 0,
  scale: 0.95,
  stagger: 0.2,
  duration: 0.6,
  ease: "power2.out"
});


const stickers = document.querySelectorAll('.sticker');

stickers.forEach(sticker => {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  sticker.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    sticker.setPointerCapture(e.pointerId);

    const rect = sticker.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    sticker.style.cursor = 'grabbing';
    sticker.style.zIndex = 50;
  });

  sticker.addEventListener('pointermove', (e) => {
    if (!isDragging) return;

    const parentRect = sticker.offsetParent.getBoundingClientRect();

    sticker.style.left = `${e.clientX - parentRect.left - offsetX}px`;
    sticker.style.top  = `${e.clientY - parentRect.top - offsetY}px`;
  });

  sticker.addEventListener('pointerup', () => {
    isDragging = false;
    sticker.releasePointerCapture(e.pointerId);
    sticker.style.cursor = 'grab';
  });

  sticker.addEventListener('pointercancel', () => {
    isDragging = false;
    sticker.style.cursor = 'grab';
  });
});

