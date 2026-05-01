 // ==========================================
//  📂 YOUR CONTENT DATABASE
//  Edit this list to add new posts.
//  type: 'finance' OR 'geopolitics'
// ==========================================
const blogPosts = [
    {
        id: 1,
        type: 'finance',
        title: "Quantum Computing & Market Volatility",
        date: "2024.01.15",
        excerpt: "How quantum decryption capabilities may reshape high-frequency trading algorithms within the next decade.",
        content: `
            <p>The intersection of quantum computing and financial markets is no longer theoretical. As processing power increases exponentially, traditional encryption methods securing transactions are at risk.</p>
            <h2>The Algorithmic Shift</h2>
            <p>High-frequency trading firms are already positioning themselves for post-quantum cryptography. This shift will likely create a temporary period of extreme volatility as legacy systems are patched.</p>
            <p>Investors should monitor companies specializing in quantum-resistant security protocols.</p>
        `
    },
    {
        id: 2,
        type: 'geopolitics',
        title: "The Arctic Trade Route Expansion",
        date: "2024.01.10",
        excerpt: "Melting ice caps open new shipping lanes, altering global supply chain dynamics and national security postures.",
        content: `
            <p>The Northern Sea Route is becoming increasingly viable for commercial shipping. This reduces transit time between Asia and Europe by up to 40%.</p>
            <h2>Strategic Implications</h2>
            <p>Nations with Arctic coastlines are rapidly militarizing the region to protect these emerging economic assets. This creates a new frontier for international tension.</p>
        `
    },
    {
        id: 3,
        type: 'finance',
        title: "Central Bank Digital Currencies (CBDC)",
        date: "2024.01.05",
        excerpt: "Analyzing the rollout of state-backed digital currencies and their impact on commercial banking liquidity.",
        content: `
            <p>CBDCs represent the biggest shift in monetary policy since the end of the gold standard. They allow for programmable money and direct transmission of monetary policy.</p>
            <h2>Liquidity Risks</h2>
            <p>In times of crisis, CBDCs could facilitate bank runs instantly, as users can move funds to the central bank with a click. Commercial banks must adapt their liquidity models.</p>
        `
    }
    // TO ADD NEW POST: Copy a block above, paste it here, and change the details.
];

// ==========================================
//  ⚙️ SYSTEM LOGIC
// ==========================================

const landingOverlay = document.getElementById('landing-overlay');
const mainDashboard = document.getElementById('main-dashboard');
const postFeed = document.getElementById('post-feed');
const dashTitle = document.getElementById('dash-title');
const postViewer = document.getElementById('post-viewer');

// Viewer Elements
const viewerTitle = document.getElementById('viewer-title');
const viewerTag = document.getElementById('viewer-tag');
const viewerDate = document.getElementById('viewer-date');
const viewerBody = document.getElementById('viewer-body');

// Select Dashboard (Finance or Geopolitics)
function selectDashboard(type) {
    // Hide Landing
    landingOverlay.style.opacity = '0';
    setTimeout(() => {
        landingOverlay.classList.add('hidden');
        mainDashboard.classList.remove('hidden');
        // Trigger reflow for animation
        void mainDashboard.offsetWidth; 
        mainDashboard.classList.add('visible');
    }, 800);

    // Filter Posts
    const filteredPosts = blogPosts.filter(post => post.type === type);
    renderFeed(filteredPosts, type);
}

// Render the Feed
function renderFeed(posts, type) {
    postFeed.innerHTML = '';
    dashTitle.innerText = type.toUpperCase() + " DATABASE";
    dashTitle.style.color = type === 'finance' ? 'var(--finance)' : 'var(--geo)';

    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.onclick = () => openPost(post);
        card.innerHTML = `
            <div class="card-date">// ${post.date}</div>
            <h3 class="card-title">${post.title}</h3>
            <p class="card-excerpt">${post.excerpt}</p>
        `;
        postFeed.appendChild(card);
    });
}

// Open Single Post
function openPost(post) {
    viewerTitle.innerText = post.title;
    viewerTag.innerText = post.type.toUpperCase();
    viewerDate.innerText = post.date;
    viewerBody.innerHTML = post.content;
    
    postViewer.classList.add('active');
}

// Close Post
function closePost() {
    postViewer.classList.remove('active');
}

// Return to Landing
function goHome() {
    mainDashboard.classList.remove('visible');
    setTimeout(() => {
        mainDashboard.classList.add('hidden');
        landingOverlay.classList.remove('hidden');
        setTimeout(() => {
            landingOverlay.style.opacity = '1';
        }, 50);
    }, 800);
}

// ==========================================
//  🎨 BACKGROUND PARTICLE ANIMATION
// ==========================================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
        ctx.fillStyle = 'rgba(0, 240, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    // Draw connections
    particles.forEach((a, index) => {
        particles.slice(index + 1).forEach(b => {
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.1 - dist/1000})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }
        });
    });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
initParticles();
animate();
