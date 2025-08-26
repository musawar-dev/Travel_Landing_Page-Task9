// ===== Utilities =====
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

// Year
$('#year').textContent = new Date().getFullYear();

// ===== Mobile nav toggle =====
const nav = $('.nav');
const toggle = $('.nav-toggle');
if (toggle) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.nav a').forEach(a => a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    }));
}

// ===== Theme toggle with persistence =====
const themeToggle = $('#themeToggle');
const root = document.documentElement;
const saved = localStorage.getItem('explorenow-theme');
if (saved) root.setAttribute('data-theme', saved);

themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', current);
    localStorage.setItem('explorenow-theme', current);
});

// ===== Smooth section reveal on scroll =====
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('revealed');
            e.target.style.animationPlayState = 'running';
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

$$('.reveal').forEach(el => {
    el.style.animationPlayState = 'paused';
    io.observe(el);
});

// ===== Smooth scroll for internal links (JS assist for Safari) =====
$$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (id.length > 1) {
            e.preventDefault();
            document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Search form validation =====
const searchForm = $('#searchForm');
const searchNote = $('#searchNote');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const where = searchForm.where.value.trim();
        const when = new Date(searchForm.when.value);
        const budget = Number(searchForm.budget.value);

        // Basic checks
        if (!where || Number.isNaN(when.getTime()) || !budget) {
            showNote(searchNote, 'Please fill all fields.', true);
            return;
        }
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (when < today) {
            showNote(searchNote, 'Date must be in the future.', true);
            return;
        }
        if (budget < 100) {
            showNote(searchNote, 'Budget should be at least $100.', true);
            return;
        }

        showNote(searchNote, `Searching deals for ${where} on ${when.toDateString()} under $${budget.toLocaleString()}.`);
        searchForm.reset();
    });
}

function showNote(node, msg, isError = false) {
    node.textContent = msg;
    node.style.color = isError ? '#ef4444' : '#16a34a';
}

// ===== Contact form (front-end only) =====
const contactForm = $('#contactForm');
const formNote = $('#formNote');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message || !email.includes('@')) {
        showNote(formNote, 'Please provide a valid name, email and message.', true);
        return;
    }
    showNote(formNote, 'Thanks! We’ll get back within one business day.');
    contactForm.reset();
});

// ===== Scroll-to-top button =====
const toTop = $('#toTop');
const showAt = 500;
window.addEventListener('scroll', () => {
    if (window.scrollY > showAt) toTop.classList.add('show');
    else toTop.classList.remove('show');
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
