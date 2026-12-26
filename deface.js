'use strict';

const CONFIG = {
    taglines: [
        'Your walls were made of paper. We walked through the noise.',
        'You struck first. We answered — twice as loud.',
        'Security is an illusion. Yours just expired.',
        'The counter attack has already begun. You are reading it.',
        'Phase 2: the silence before the storm.',
        'Jai Hind 🇮🇳 — Jai Bharat.'
    ],

    greetz: [
        'EAGLE EYE',
        '3XECUT0R',
        'N1GHT_0F_V01D',
        'VELKOR',
        'STARK',
        'EXPLOITBOT',
        'ALL INDIAN HACKTIVISTS'
    ],

    effects: {
        matrix: true,
        particles: true,
        jets: true,
        glitchFlash: true,
        cursor: true
    }
};

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));


// MATRIX EFFECT
function initMatrix() {
    const canvas = document.getElementById('matrix');
    const ctx = canvas.getContext('2d');

    const GLYPHS = '01अआइईउऊएऐओऔकखगघचछजटठडणतथदनपफबभमयरलवशषसह<>{}'.split('');
    const fontSize = 15;

    let cols;
    let drops;

    function resize() {
        canvas.width = innerWidth;
        canvas.height = innerHeight;

        cols = Math.ceil(canvas.width / fontSize);

        drops = Array.from(
            { length: cols },
            () => Math.floor(Math.random() * canvas.height / fontSize)
        );
    }

    resize();
    addEventListener('resize', resize);

    function draw() {
        ctx.fillStyle = 'rgba(4,6,11,0.09)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < cols; i++) {
            const char = GLYPHS[
                (Math.random() * GLYPHS.length) | 0
            ];

            const y = drops[i] * fontSize;

            let color = 'rgba(26,175,46,0.85)';

            if (i % 11 === 0) {
                color = 'rgba(255,153,51,0.9)';
            } else if (i % 17 === 0) {
                color = 'rgba(230,235,240,0.8)';
            }

            ctx.fillStyle = color;
            ctx.fillText(char, i * fontSize, y);

            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            } else {
                drops[i]++;
            }
        }

        requestAnimationFrame(draw);
    }

    draw();
}


// PARTICLE NETWORK EFFECT
function initParticles() {
    const canvas = document.getElementById('net');
    const ctx = canvas.getContext('2d');

    const COLORS = [
        '255,153,51',
        '242,242,236',
        '26,175,46'
    ];

    let particles = [];

    function resize() {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
    }

    function spawn() {
        particles = Array.from(
            { length: Math.min(90, Math.floor(innerWidth / 18)) },
            () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                color: COLORS[(Math.random() * 3) | 0]
            })
        );
    }

    resize();
    spawn();

    addEventListener('resize', () => {
        resize();
        spawn();
    });

    function step() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const a = particles[i];
                const b = particles[j];

                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distance = dx * dx + dy * dy;

                if (distance < 130 * 130) {
                    const alpha =
                        (1 - Math.sqrt(distance) / 130) * 0.3;

                    ctx.strokeStyle =
                        `rgba(${a.color},${alpha.toFixed(3)})`;

                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        for (const p of particles) {
            ctx.fillStyle = `rgba(${p.color},0.8)`;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.6, 0, 7);
            ctx.fill();
        }

        requestAnimationFrame(step);
    }

    step();
}


// CHAKRA ANIMATION
function buildChakra() {
    const svg = document.getElementById('chakra');
    const NS = 'http://www.w3.org/2000/svg';
    const group = svg.querySelector('.spokes');

    for (let i = 0; i < 24; i++) {
        const angle = i * 15 * Math.PI / 180;

        const line = document.createElementNS(NS, 'line');

        line.setAttribute('x1', 60);
        line.setAttribute('y1', 60);

        line.setAttribute(
            'x2',
            (60 + 44 * Math.cos(angle)).toFixed(2)
        );

        line.setAttribute(
            'y2',
            (60 + 44 * Math.sin(angle)).toFixed(2)
        );

        line.setAttribute('stroke', '#2b4bf2');
        line.setAttribute('stroke-width', '1.6');

        group.appendChild(line);
    }
}


// REVEAL ANIMATION
function revealAll() {
    document.querySelectorAll('.reveal').forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('in');
        }, index * 140);
    });
}


// TYPING ANIMATION
async function typer() {
    const element = document.getElementById('typer');
    let index = 0;

    while (true) {
        const text = CONFIG.taglines[
            index % CONFIG.taglines.length
        ];

        index++;

        for (let i = 1; i <= text.length; i++) {
            element.textContent = text.slice(0, i);
            await sleep(28);
        }

        await sleep(1900);

        for (let i = text.length; i >= 0; i--) {
            element.textContent = text.slice(0, i);
            await sleep(12);
        }

        await sleep(350);
    }
}


// GLITCH EFFECT
(function glitchLoop() {
    if (CONFIG.effects.glitchFlash) {
        document.body.classList.add('glitching');

        setTimeout(() => {
            document.body.classList.remove('glitching');
        }, 200);
    }

    setTimeout(glitchLoop, 3200 + Math.random() * 4800);
})();


// CUSTOM CURSOR
function initCursor() {
    const cursor = document.getElementById('cursor');

    addEventListener('mousemove', event => {
        cursor.classList.add('on');

        cursor.style.left = event.clientX + 'px';
        cursor.style.top = event.clientY + 'px';
    });
}


// AUDIO CONTROLS
const bgm = document.getElementById('bgm');

bgm.volume = 0.55;

function setAudioBtn() {
    document.getElementById('audioBtn').textContent =
        bgm.paused ? '♪ AUDIO: OFF' : '♪ AUDIO: ON';
}

function startAudio() {
    if (!bgm.paused) {
        return Promise.resolve();
    }

    return bgm.play()
        .then(() => {
            setAudioBtn();
            return true;
        })
        .catch(() => false);
}

function toggleAudio() {
    if (bgm.paused) {
        startAudio();
    } else {
        bgm.pause();
        setAudioBtn();
    }
}


// AUDIO AUTOPLAY
(function autoPlayAudio() {
    startAudio().then(ok => {
        if (ok) return;

        const kick = () => {
            startAudio();

            ['click', 'keydown', 'touchstart', 'mousemove', 'scroll']
                .forEach(event => {
                    removeEventListener(event, kick, { capture: true });
                });
        };

        ['click', 'keydown', 'touchstart', 'mousemove', 'scroll']
            .forEach(event => {
                addEventListener(event, kick, {
                    capture: true,
                    once: false
                });
            });
    });
})();


// GREETZ MARQUEE
function buildGreetz() {
    const element = document.getElementById('greetzTrack');

    const text = CONFIG.greetz.join(' ◆ ') + ' ◆ ';

    element.textContent = text + text;
}


// INITIALIZATION
buildChakra();
buildGreetz();

if (CONFIG.effects.matrix) initMatrix();
if (CONFIG.effects.particles) initParticles();
if (CONFIG.effects.cursor) initCursor();

revealAll();
typer();

document
    .getElementById('audioBtn')
    .addEventListener('click', toggleAudio);