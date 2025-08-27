// Init AOS
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({ duration: 700, easing: 'ease-out', once: true, offset: 80 });
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('.nav__menu');
if (toggle && menu) {
    toggle.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav__link').forEach(a => {
        a.addEventListener('click', () => menu.classList.remove('open'));
    });
}

// Active link on scroll
const sections = [...document.querySelectorAll('section')];
const links = [...document.querySelectorAll('.nav__link')];
const setActive = () => {
    const y = window.scrollY + 140;
    let id = 'home';
    sections.forEach(s => { if (y >= s.offsetTop) id = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
};
window.addEventListener('scroll', setActive);
setActive();

// Parallax hero glow
const bg = document.querySelector('.hero__bg.parallax');
window.addEventListener('scroll', () => {
    if (!bg) return;
    bg.style.transform = `translateY(${window.scrollY * 0.18}px)`;
});

// Typing effect
(function typingEffect() {
    const el = document.querySelector('.typing');
    if (!el) return;
    const words = JSON.parse(el.getAttribute('data-words') || '[]');
    let i = 0, j = 0, del = false;
    const tick = () => {
        const word = words[i % words.length] || '';
        el.textContent = del ? word.substring(0, j--) : word.substring(0, j++);
        if (!del && j === word.length + 3) del = true;
        if (del && j === 0) { del = false; i++; }
        setTimeout(tick, del ? 60 : 110);
    };
    tick();
})();

// Skill meters animation
const meters = document.querySelectorAll('.meter');
const revealMeters = () => {
    meters.forEach(m => {
        const rect = m.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60 && !m.dataset.animated) {
            const val = +m.dataset.value || 0;
            const fill = document.createElement('span');
            fill.style.cssText = `position:absolute;left:0;top:0;height:100%;width:0;background:linear-gradient(90deg,#4F46E5,#4ECDC4);display:block;border-radius:999px`;
            m.appendChild(fill);
            gsap.to(fill, { width: val + '%', duration: 1.2, ease: 'power2.out' });
            m.dataset.animated = '1';
        }
    });
};
window.addEventListener('scroll', revealMeters);
window.addEventListener('load', revealMeters);

// Project filters
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    const key = f.dataset.filter;
    cards.forEach(c => {
        const tags = (c.dataset.tags || '').split(' ');
        c.style.display = (key === 'all' || tags.includes(key)) ? '' : 'none';
    });
}));

// EmailJS (configure when ready)
(function () { try { emailjs.init('Z6p0wp-I0hgDudSmF'); } catch (e) { } })();

const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const sendBtn = document.getElementById('sendBtn');

const validate = () => {
    let valid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const setErr = (el, msg) => { el.nextElementSibling.textContent = msg; valid = false; };
    [name, email, message].forEach(f => f.nextElementSibling.textContent = '');

    if (!name.value.trim()) setErr(name, 'Name is required.');
    const emailVal = email.value.trim();
    if (!emailVal) setErr(email, 'Email is required.');
    else if (!/^\S+@\S+\.\S+$/.test(emailVal)) setErr(email, 'Enter a valid email.');
    if (!message.value.trim()) setErr(message, 'Message is required.');
    return valid;
};

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validate()) return;
        sendBtn.disabled = true; sendBtn.textContent = 'Sending...';
        statusEl.textContent = '';

        try {
            const payload = {
                from_name: form.name.value,
                from_email: form.email.value,
                subject: form.subject.value || '(No subject)',
                message: form.message.value
            };
            // Set target mailbox in EmailJS template to: achal.interface@gmail.com
            await emailjs.send('service_rc74l2r', 'template_giuy5pp', payload);
            statusEl.textContent = 'Message sent! Thank you.';
            form.reset();
        } catch (err) {
            statusEl.textContent = 'Failed to send. Please try again.';
            console.error(err);
        } finally {
            sendBtn.disabled = false; sendBtn.textContent = 'Send Message';
        }
    });
}

// Simple skill bar animation
const bars = document.querySelectorAll('.skillbar');
const animateBars = () => {
    bars.forEach(b => {
        const rect = b.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60 && !b.dataset.animated) {
            const val = +b.dataset.value || 0;
            const fill = document.createElement('span');
            fill.className = 'fill';
            b.appendChild(fill);
            gsap.to(fill, { width: val + '%', duration: 1.2, ease: 'power2.out' });
            b.dataset.animated = '1';
        }
    });
};
window.addEventListener('scroll', animateBars);
window.addEventListener('load', animateBars);
