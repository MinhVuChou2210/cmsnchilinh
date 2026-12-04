const card = document.getElementById('birthdayCard');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const wishBtn = document.getElementById('wishBtn');

// Mở và đóng thiệp
openBtn.addEventListener('click', () => {
    card.classList.add('is-open');
    burstConfetti();
});

closeBtn.addEventListener('click', () => {
    card.classList.remove('is-open');
});

// Hiệu ứng cánh hoa hồng & kim tuyến rơi trên Canvas
const canvas = document.getElementById('petalCanvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const particles = [];
const colors = ['#ff85a6', '#ffb3c6', '#ff4d79', '#f0c96b', '#ffc2d4'];

class Particle {
    constructor(isBurst = false) {
        this.reset(isBurst);
    }

    reset(isBurst = false) {
        this.x = isBurst ? width / 2 : Math.random() * width;
        this.y = isBurst ? height / 2 : Math.random() * -height;
        this.size = Math.random() * 8 + 5;
        this.speedY = isBurst ? (Math.random() - 0.5) * 10 : Math.random() * 1.5 + 0.8;
        this.speedX = isBurst ? (Math.random() - 0.5) * 10 : Math.random() * 1.2 - 0.6;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 3 - 1.5;
        this.isHeart = Math.random() > 0.7;
        this.isBurst = isBurst;
        this.alpha = 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.isBurst) {
            this.speedY += 0.15; // Trọng lực nhẹ
            this.alpha -= 0.012;
        } else if (this.y > height + 20) {
            this.reset(false);
        }
    }

    draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;

        if (this.isHeart) {
            // Vẽ hình trái tim nhỏ
            const s = this.size * 0.6;
            ctx.beginPath();
            ctx.moveTo(0, s / 4);
            ctx.quadraticCurveTo(0, 0, -s / 2, 0);
            ctx.quadraticCurveTo(-s, 0, -s, s / 2);
            ctx.quadraticCurveTo(-s, s, 0, s * 1.4);
            ctx.quadraticCurveTo(s, s, s, s / 2);
            ctx.quadraticCurveTo(s, 0, s / 2, 0);
            ctx.quadraticCurveTo(0, 0, 0, s / 4);
            ctx.fill();
        } else {
            // Vẽ cánh hoa elip
            ctx.beginPath();
            ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// Khởi tạo 45 cánh hoa rơi nền
for (let i = 0; i < 45; i++) {
    particles.push(new Particle(false));
}

// Bắn pháo hoa cánh hoa & tim khi bấm nút
function burstConfetti() {
    for (let i = 0; i < 60; i++) {
        particles.push(new Particle(true));
    }
}

wishBtn.addEventListener('click', () => {
    burstConfetti();
    wishBtn.textContent = 'Chúc chị tuổi mới thật rực rỡ! 💖';
});

function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].isBurst && particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }
    requestAnimationFrame(animate);
}

animate();
