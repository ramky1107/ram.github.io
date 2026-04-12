/* =============================================================
   Portfolio Script — Ramakoti Reddy (scroll-based SPA)
============================================================= */

/* ── TYPEWRITER ─────────────────────────────────────────── */
const ROLES = [
    'Product Manager',
    'Fintech Specialist',
    'B2B SaaS Builder',
    'Strategy & Growth',
    'Ex-Zoho · Ex-Amazon',
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typeEl = document.getElementById('typewriter');

function runTypewriter() {
    const current = ROLES[roleIdx];
    if (!deleting) {
        typeEl.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
            deleting = true;
            setTimeout(runTypewriter, 1600);
            return;
        }
    } else {
        typeEl.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % ROLES.length;
        }
    }
    setTimeout(runTypewriter, deleting ? 45 : 80);
}
runTypewriter();

/* ── SCROLL PROGRESS LINE ───────────────────────────────── */
const scrollFill = document.getElementById('scroll-fill');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = Math.min(100, (scrollTop / docH) * 100);
    if (scrollFill) scrollFill.style.height = pct + '%';
}, { passive: true });

/* ── NAV SCROLL STYLE ───────────────────────────────────── */
const topnav = document.getElementById('topnav');
window.addEventListener('scroll', () => {
    topnav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── ACTIVE NAV LINK ON SCROLL ──────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.tn-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(l => {
                const href = l.getAttribute('href').replace('#', '');
                l.classList.toggle('active', href === id);
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── HAMBURGER ──────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

// Close on link click
mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
    });
});

/* ── REVEAL ON SCROLL ───────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // stagger siblings
            const siblings = entry.target.parentElement.querySelectorAll('.reveal');
            siblings.forEach((el, i) => {
                el.style.transitionDelay = (i * 0.1) + 's';
            });
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── CONTACT MODAL ──────────────────────────────────────── */
const overlay = document.getElementById('modal-overlay');
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('modal-submit');

function openModal() { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal() { overlay.classList.remove('open'); document.body.style.overflow = ''; }

document.getElementById('open-contact').addEventListener('click', openModal);
document.getElementById('open-contact-hero').addEventListener('click', openModal);
document.getElementById('open-contact-mobile').addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    openModal();
});
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === overlay) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

form.addEventListener('submit', e => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    setTimeout(() => {
        closeModal();
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        showToast('Message sent! I\'ll get back to you soon 👋');
    }, 1200);
});

/* ── TOAST ──────────────────────────────────────────────── */
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ── SMOOTH HERO CTA SCROLL ─────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ── GREEK BAR ENTRANCE ANIMATION ───────────────────────── */
const greekObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.greek-bar div').forEach(bar => {
                const w = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => { bar.style.width = w; }, 200);
            });
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.proj-mockup-2').forEach(el => greekObserver.observe(el));
