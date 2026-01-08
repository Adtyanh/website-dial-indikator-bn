// Enhanced Script for Dial Indicator Website

// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced Simulation
const slider = document.getElementById('dial-slider');
const needle = document.getElementById('needle');
const display = document.getElementById('value-display');

if (slider && needle && display) {
    // Add scale markings to the dial
    const dialGauge = document.getElementById('dial-gauge');
    for (let i = 0; i < 36; i++) {
        const mark = document.createElement('div');
        mark.style.position = 'absolute';
        mark.style.width = i % 9 === 0 ? '3px' : '1px';
        mark.style.height = i % 9 === 0 ? '15px' : '10px';
        mark.style.background = 'var(--primary)';
        mark.style.left = '50%';
        mark.style.top = '10px';
        mark.style.transformOrigin = 'bottom center';
        mark.style.transform = `translateX(-50%) rotate(${i * 10}deg)`;
        dialGauge.appendChild(mark);
    }

    // Add numbers to the dial
    for (let i = 0; i < 10; i++) {
        const number = document.createElement('div');
        number.textContent = i;
        number.style.position = 'absolute';
        number.style.left = '50%';
        number.style.top = '25px';
        number.style.transform = `translateX(-50%) rotate(${i * 36}deg) translateY(-20px)`;
        number.style.fontSize = '12px';
        number.style.fontWeight = 'bold';
        number.style.color = 'var(--primary)';
        dialGauge.appendChild(number);
    }

    slider.addEventListener('input', function() {
        let val = this.value;
        // Smooth rotation of needle (360 degrees for full range)
        let rotation = val * 3.6;
        needle.style.transform = `rotate(${rotation}deg)`;

        // Update display with more precision
        let actualVal = (val / 100 * 2).toFixed(3); // Assuming 2mm range
        display.innerText = actualVal;
    });
}

// Enhanced Quiz System
function checkQuiz() {
    const form = document.getElementById('quizForm');
    let score = 0;
    let totalQuestions = 2;
    let feedback = '';

    // Question 1: Correct answer is 'b' (0,01 mm)
    const q1Answer = form.querySelector('input[name="q1"]:checked');
    if (q1Answer && q1Answer.value === 'b') {
        score++;
        feedback += '✅ Pertanyaan 1: Benar!\n';
    } else {
        feedback += '❌ Pertanyaan 1: Salah. Jawaban yang benar adalah 0,01 mm.\n';
    }

    // Question 2: Correct answer is 'c' (Outer Ring)
    const q2Answer = form.querySelector('input[name="q2"]:checked');
    if (q2Answer && q2Answer.value === 'c') {
        score++;
        feedback += '✅ Pertanyaan 2: Benar!\n';
    } else {
        feedback += '❌ Pertanyaan 2: Salah. Jawaban yang benar adalah Outer Ring.\n';
    }

    // Display results
    const percentage = Math.round((score / totalQuestions) * 100);
    let message = `Skor Anda: ${score}/${totalQuestions} (${percentage}%)\n\n${feedback}`;

    if (percentage === 100) {
        message += '\n🎉 Sempurna! Anda memahami materi dengan baik.';
    } else if (percentage >= 50) {
        message += '\n👍 Bagus! Tapi masih ada yang perlu dipelajari lagi.';
    } else {
        message += '\n📚 Jangan khawatir, pelajari lagi materinya ya!';
    }

    alert(message);
}

// Add some interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Animate sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});
const slider = document.getElementById('dial-slider');
const mainNeedle = document.getElementById('main-needle');
const smallNeedle = document.getElementById('small-needle');
const valueDisplay = document.getElementById('value-mm');

slider.addEventListener('input', function() {
    let val = parseFloat(this.value); // Nilai 0 - 500 (mewakili 0 - 5.00 mm)
    let mmValue = (val / 100).toFixed(2);
    
    // 1 putaran penuh jarum besar (360 deg) = 1.00 mm (100 unit slider)
    let mainRotation = (val / 100) * 360;
    
    // Jarum kecil bergerak 1 angka setiap 1 putaran jarum besar
    // Misal: 5mm total putaran, maka 5mm = 180 derajat pada dial kecil (tergantung skala dial kecil)
    let smallRotation = (val / 100) * 36; 

    mainNeedle.style.transform = `translateX(-50%) rotate(${mainRotation}deg)`;
    smallNeedle.style.transform = `translateX(-50%) rotate(${smallRotation}deg)`;
    valueDisplay.textContent = mmValue;
});

// Menambahkan garis-garis kecil (Ticks) secara otomatis via JS
const ticksContainer = document.getElementById('ticks');
for (let i = 0; i < 100; i++) {
    const tick = document.createElement('div');
    tick.style.position = 'absolute';
    tick.style.inset = '2px';
    tick.style.textAlign = 'center';
    tick.style.transform = `rotate(${i * 3.6}deg)`;
    
    const line = document.createElement('div');
    line.style.width = i % 10 === 0 ? '3px' : '1px';
    line.style.height = i % 10 === 0 ? '15px' : '8px';
    line.style.background = '#000';
    line.style.display = 'inline-block';
    
    tick.appendChild(line);
    ticksContainer.appendChild(tick);
}