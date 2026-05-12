// Add AOS data attributes to service cards dynamically
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index * 100).toString());
});

// Initialize AOS (Animate on Scroll) AFTER setting attributes
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Initialize Vanilla Tilt for 3D Cards
VanillaTilt.init(document.querySelectorAll(".service-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
});

// Typing Effect for Hero Subtitle
const texts = [
    "نحن محترفون في البرمجة...",
    "نقدم حلولاً برمجية من الأنظمة المعقدة إلى التطبيقات السلسة.",
    "نبني مستقبلك الرقمي بأعلى معايير الجودة.",
    "نصمم واجهات مذهلة وتطبيقات متطورة."
];

let count = 0;
let index = 0;
let currentText = '';
let letter = '';
const typewriterElement = document.getElementById('typewriter');

(function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    
    // Arabic typing fix (slice works well for Arabic text too if RTL is set)
    letter = currentText.slice(0, ++index);

    typewriterElement.textContent = letter;
    if (letter.length === currentText.length) {
        setTimeout(() => {
            index = 0;
            count++;
            type();
        }, 2000); // Wait 2 seconds before next text
    } else {
        setTimeout(type, 50); // Typing speed
    }
}());

// Custom Cursor
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', e => {
    cursor.setAttribute("style", "top: "+(e.pageY - 10)+"px; left: "+(e.pageX - 10)+"px;")
});

document.addEventListener('click', () => {
    cursor.classList.add("expand");
    setTimeout(() => {
        cursor.classList.remove("expand");
    }, 500);
});

// Add hover effect to links for cursor
document.querySelectorAll('a, .btn, .service-card').forEach(link => {
    link.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    link.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});


// Initialize Particles.js
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 60,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": ["#00e5ff", "#b400ff"]
        },
        "shape": {
            "type": "circle",
        },
        "opacity": {
            "value": 0.5,
            "random": false,
        },
        "size": {
            "value": 3,
            "random": true,
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#00e5ff",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 1
                }
            },
            "push": {
                "particles_nb": 4
            }
        }
    },
    "retina_detect": true
});
