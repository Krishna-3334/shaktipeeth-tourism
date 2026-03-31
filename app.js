// =========================================
// SHAKTIPEETH DARSHAN — Main Application
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavigation();
    initHeroStats();
    initShaktipeethGrid();
    initFilters();
    initTimeline();
    initMap();
    initContactForm();
    initScrollReveal();
    initBackToTop();
});

// =========================================
// PARTICLE BACKGROUND
// =========================================
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = document.createElement('canvas').getContext('2d');
    const particleCanvas = ctx.canvas;
    particleCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;';
    canvas.appendChild(particleCanvas);

    let particles = [];
    const particleCount = 60;

    function resize() {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * particleCanvas.width;
            this.y = Math.random() * particleCanvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.hue = Math.random() > 0.5 ? 30 : 45; // Gold or saffron hue
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 85%, 60%, ${this.opacity})`;
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = Array.from({ length: particleCount }, () => new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 215, 0, ${0.05 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    init();
    animate();
    window.addEventListener('resize', () => {
        resize();
    });
}

// =========================================
// NAVIGATION
// =========================================
function initNavigation() {
    const navbar = document.getElementById('main-nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// =========================================
// HERO COUNTER ANIMATION
// =========================================
function initHeroStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => observer.observe(num));
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(timestamp) {
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.floor(eased * target);
        
        el.textContent = current.toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target.toLocaleString();
            if (target >= 1000) {
                el.textContent = target.toLocaleString() + '+';
            }
        }
    }
    requestAnimationFrame(update);
}

// =========================================
// SHAKTIPEETH GRID
// =========================================
let displayedCount = 0;
const ITEMS_PER_PAGE = 9;
let filteredData = [...shaktipeethData];

function initShaktipeethGrid() {
    displayedCount = 0;
    renderCards(ITEMS_PER_PAGE);
    updateLoadMoreButton();
}

function renderCards(count) {
    const grid = document.getElementById('peeths-grid');
    const startIndex = displayedCount;
    const endIndex = Math.min(displayedCount + count, filteredData.length);

    for (let i = startIndex; i < endIndex; i++) {
        const peeth = filteredData[i];
        const card = createPeethCard(peeth, i);
        grid.appendChild(card);
    }

    displayedCount = endIndex;
    updateLoadMoreButton();
}

// Temple icon SVGs for card decoration
const templeIcons = [
    // Temple Shikhara
    `<svg viewBox="0 0 100 100" class="card-deco-svg"><path d="M50 10 L65 35 L70 35 L55 60 L60 60 L50 80 L40 60 L45 60 L30 35 L35 35 Z" fill="currentColor" opacity="0.15"/><rect x="42" y="75" width="16" height="15" rx="2" fill="currentColor" opacity="0.12"/></svg>`,
    // Om Symbol
    `<svg viewBox="0 0 100 100" class="card-deco-svg"><text x="50" y="62" text-anchor="middle" font-size="50" fill="currentColor" opacity="0.12" font-family="serif">ॐ</text></svg>`,
    // Lotus
    `<svg viewBox="0 0 100 100" class="card-deco-svg"><ellipse cx="50" cy="55" rx="8" ry="20" fill="currentColor" opacity="0.1"/><ellipse cx="50" cy="55" rx="8" ry="20" fill="currentColor" opacity="0.08" transform="rotate(30,50,55)"/><ellipse cx="50" cy="55" rx="8" ry="20" fill="currentColor" opacity="0.08" transform="rotate(60,50,55)"/><ellipse cx="50" cy="55" rx="8" ry="20" fill="currentColor" opacity="0.08" transform="rotate(90,50,55)"/><ellipse cx="50" cy="55" rx="8" ry="20" fill="currentColor" opacity="0.08" transform="rotate(120,50,55)"/><ellipse cx="50" cy="55" rx="8" ry="20" fill="currentColor" opacity="0.08" transform="rotate(150,50,55)"/></svg>`,
    // Trishul
    `<svg viewBox="0 0 100 100" class="card-deco-svg"><line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" stroke-width="3" opacity="0.12"/><path d="M50 15 Q45 25 50 35 Q55 25 50 15" fill="currentColor" opacity="0.12"/><path d="M35 25 Q40 30 50 35" fill="none" stroke="currentColor" stroke-width="2.5" opacity="0.12"/><path d="M65 25 Q60 30 50 35" fill="none" stroke="currentColor" stroke-width="2.5" opacity="0.12"/><circle cx="35" cy="22" r="3" fill="currentColor" opacity="0.1"/><circle cx="65" cy="22" r="3" fill="currentColor" opacity="0.1"/></svg>`,
    // Diya Lamp
    `<svg viewBox="0 0 100 100" class="card-deco-svg"><ellipse cx="50" cy="65" rx="18" ry="8" fill="currentColor" opacity="0.1"/><path d="M42 65 Q42 50 50 35 Q58 50 58 65" fill="currentColor" opacity="0.08"/><circle cx="50" cy="30" r="5" fill="currentColor" opacity="0.12"/><line x1="50" y1="25" x2="50" y2="18" stroke="currentColor" stroke-width="2" opacity="0.1"/></svg>`,
];

function createPeethCard(peeth, index) {
    const card = document.createElement('div');
    card.className = 'peeth-card';
    card.style.animationDelay = `${(index % ITEMS_PER_PAGE) * 0.08}s`;
    card.dataset.id = peeth.id;

    const countryLabel = peeth.country === 'india' ? '' : peeth.country.charAt(0).toUpperCase() + peeth.country.slice(1);
    const iconIndex = (peeth.id - 1) % templeIcons.length;
    const iconSvg = templeIcons[iconIndex];

    // Generate a unique gradient angle based on id
    const angle = 135 + ((peeth.id * 17) % 90);
    const secondColor = adjustColor(peeth.color, 40);

    // Use the temple image as a background (with a subtle gradient overlay). If image is missing, gradient remains.
    const bgImage = peeth.image ? `, url('${peeth.image}')` : '';
    card.innerHTML = `
        <div class="peeth-card-image" style="background: linear-gradient(${angle}deg, ${peeth.color}dd 0%, ${secondColor}bb 50%, ${peeth.color}44 100% )${bgImage};">
            <div class="card-pattern-overlay">
                ${iconSvg}
                <div class="card-shimmer"></div>
            </div>
            <span class="peeth-number">#${peeth.id}</span>
            ${countryLabel ? `<span class="peeth-country-badge">${countryLabel}</span>` : ''}
            <div class="card-peeth-emoji">🛕</div>
        </div>
        <div class="peeth-card-body">
            <h3 class="peeth-card-title">${peeth.name}</h3>
            <div class="peeth-card-location">${peeth.location}</div>
            <div class="peeth-card-detail">
                <div class="peeth-detail-item">
                    <div class="peeth-detail-label">Body Part</div>
                    <div class="peeth-detail-value">${peeth.bodyPart}</div>
                </div>
                <div class="peeth-detail-item">
                    <div class="peeth-detail-label">Shakti</div>
                    <div class="peeth-detail-value">${peeth.shakti}</div>
                </div>
            </div>
            <p class="peeth-card-desc">${peeth.description}</p>
            <div class="peeth-card-footer">
                <span class="peeth-read-more">View Details →</span>
                <span class="peeth-color-indicator" style="color: ${peeth.color}; background: ${peeth.color}"></span>
            </div>
        </div>
    `;

    card.addEventListener('click', () => openModal(peeth));
    return card;
}

// Helper: Lighten/darken a hex color
function adjustColor(hex, amount) {
    hex = hex.replace('#', '');
    const num = parseInt(hex, 16);
    let r = Math.min(255, Math.max(0, (num >> 16) + amount));
    let g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
    let b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
    return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
}

function updateLoadMoreButton() {
    const container = document.getElementById('load-more-container');
    const btn = document.getElementById('load-more-btn');
    
    if (displayedCount >= filteredData.length) {
        container.style.display = 'none';
    } else {
        container.style.display = 'block';
        btn.querySelector('span').textContent = `Show More (${filteredData.length - displayedCount} remaining)`;
    }
}

// Load more button
document.getElementById('load-more-btn').addEventListener('click', () => {
    renderCards(ITEMS_PER_PAGE);
});

// =========================================
// FILTERS
// =========================================
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-input');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyFilters();
        });
    });

    searchInput.addEventListener('input', debounce(() => {
        applyFilters();
    }, 300));
}

function applyFilters() {
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();

    filteredData = shaktipeethData.filter(peeth => {
        const matchesFilter = activeFilter === 'all' || peeth.country === activeFilter;
        const matchesSearch = !searchTerm || 
            peeth.name.toLowerCase().includes(searchTerm) ||
            peeth.location.toLowerCase().includes(searchTerm) ||
            peeth.bodyPart.toLowerCase().includes(searchTerm) ||
            peeth.shakti.toLowerCase().includes(searchTerm) ||
            peeth.description.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });

    // Reset and re-render
    const grid = document.getElementById('peeths-grid');
    grid.innerHTML = '';
    displayedCount = 0;
    renderCards(ITEMS_PER_PAGE);
}

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// =========================================
// MODAL
// =========================================
function openModal(peeth) {
    const overlay = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');

    const secondColor = adjustColor(peeth.color, 60);
    const modalImageStyle = peeth.image ? `style="background-image: linear-gradient(180deg, rgba(10,10,18,0.15), rgba(10,10,18,0.25)), url('${peeth.image}');"` : '';
    body.innerHTML = `
        <div class="modal-image" ${modalImageStyle}></div>
        <div class="modal-color-bar" style="background: linear-gradient(90deg, ${peeth.color}, ${secondColor}, ${peeth.color}40);"></div>
        <div class="modal-header">
            <div class="modal-peeth-number">SHAKTIPEETH #${peeth.id}</div>
            <h2 class="modal-title">${peeth.name}</h2>
            <div class="modal-location">📍 ${peeth.location}</div>
        </div>
        <div class="modal-divider"></div>
        <div class="modal-info-grid">
            <div class="modal-info-item">
                <div class="modal-info-label">Body Part of Sati</div>
                <div class="modal-info-value">${peeth.bodyPart}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Shakti Name</div>
                <div class="modal-info-value">${peeth.shakti}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Bhairava</div>
                <div class="modal-info-value">${peeth.bhairava}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Country</div>
                <div class="modal-info-value">${peeth.country.charAt(0).toUpperCase() + peeth.country.slice(1)}</div>
            </div>
        </div>
        <h4 class="modal-section-title">📖 About This Shaktipeeth</h4>
        <p class="modal-text">${peeth.description}</p>
        <h4 class="modal-section-title">🙏 Spiritual Significance</h4>
        <p class="modal-text">${peeth.significance}</p>
        <div class="modal-travel-info">
            <div class="modal-travel-item">
                <div class="modal-travel-label">🗓️ Best Time to Visit</div>
                <div class="modal-travel-value">${peeth.bestTime}</div>
            </div>
            <div class="modal-travel-item">
                <div class="modal-travel-label">🚂 How to Reach</div>
                <div class="modal-travel-value">${peeth.howToReach}</div>
            </div>
        </div>
    `;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

// =========================================
// TIMELINE ANIMATION
// =========================================
function initTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    items.forEach(item => observer.observe(item));
}

// =========================================
// INTERACTIVE MAP
// =========================================
function initMap() {
    const svg = document.getElementById('india-map-svg');
    if (!svg || typeof mapPins === 'undefined') return;

    // Add tooltip element
    const mapContainer = document.getElementById('india-map');
    const tooltip = document.createElement('div');
    tooltip.className = 'map-tooltip';
    mapContainer.appendChild(tooltip);

    // Create map dots
    mapPins.forEach(pin => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.classList.add('map-dot');

        // Glow circle
        const glow = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        glow.setAttribute('cx', pin.x);
        glow.setAttribute('cy', pin.y);
        glow.setAttribute('r', '6');
        glow.classList.add('dot-glow');
        
        const color = pin.type === 'adi' ? '#FFD700' : pin.type === 'siddha' ? '#7C3AED' : '#FF6B35';
        glow.setAttribute('fill', color);
        glow.setAttribute('opacity', '0.3');
        glow.style.animationDelay = `${Math.random() * 2}s`;

        // Main dot
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', pin.x);
        dot.setAttribute('cy', pin.y);
        dot.setAttribute('r', '3');
        dot.setAttribute('fill', color);
        dot.setAttribute('stroke', '#0A0A12');
        dot.setAttribute('stroke-width', '1');

        group.appendChild(glow);
        group.appendChild(dot);

        // Hover events
        group.addEventListener('mouseenter', (e) => {
            tooltip.textContent = `${pin.name}`;
            tooltip.classList.add('visible');
            
            const svgRect = svg.getBoundingClientRect();
            const containerRect = mapContainer.getBoundingClientRect();
            
            const relX = (pin.x / 800) * svgRect.width + svgRect.left - containerRect.left;
            const relY = (pin.y / 700) * svgRect.height + svgRect.top - containerRect.top;
            
            tooltip.style.left = `${relX}px`;
            tooltip.style.top = `${relY - 40}px`;
        });

        group.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
        });

        group.addEventListener('click', () => {
            const peeth = shaktipeethData.find(p => p.id === pin.id);
            if (peeth) openModal(peeth);
        });

        svg.appendChild(group);
    });
}

// =========================================
// CONTACT FORM
// =========================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('user-name').value;
        const email = document.getElementById('user-email').value;

        if (name && email) {
            showToast(`🙏 Namaste ${name}! You've subscribed successfully.`);
            form.reset();
        }
    });
}

function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('visible');
    });

    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// =========================================
// SCROLL REVEAL
// =========================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.about-card, .travel-card, .section-header, .contact-wrapper, .map-container'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));
}

// =========================================
// SMOOTH SCROLL UTILITY
// =========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// =========================================
// BACK TO TOP BUTTON
// =========================================
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

