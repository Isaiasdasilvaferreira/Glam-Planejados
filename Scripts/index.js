const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
    navLinks.style.padding = '20px';
    navLinks.style.gap = '15px';
    navLinks.style.borderTop = '1px solid rgba(212, 175, 55, 0.1)';
});

// Formulários
const forms = document.querySelectorAll('.contact-form');

forms.forEach(form => {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nome = form.querySelector('[name="nome"]')?.value.trim() || '';
        const whatsapp = form.querySelector('[name="whatsapp"]')?.value.trim() || '';
        const email = form.querySelector('[name="email"]')?.value.trim() || '';
        const cidade = form.querySelector('[name="cidade"]')?.value.trim() || '';
        const ambiente = form.querySelector('[name="ambiente"]')?.value || '';
        const projeto = form.querySelector('[name="projeto"]')?.value.trim() || '';

        const mensagem =
            `*Novo contato pelo site*%0A` +
            `Nome: ${encodeURIComponent(nome)}%0A` +
            `WhatsApp: ${encodeURIComponent(whatsapp)}%0A` +
            `Email: ${encodeURIComponent(email)}%0A` +
            `Cidade: ${encodeURIComponent(cidade)}%0A` +
            `Ambiente: ${encodeURIComponent(ambiente)}%0A` +
            `Projeto: ${encodeURIComponent(projeto)}`;

        const url = `https://wa.me/5511980488299?text=${mensagem}`;

        window.open(url, '_blank');

        form.reset();
    });
});

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Navbar com scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
        navbar.style.backdropFilter = 'blur(15px)';
    } else {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Máscara para telefone
const phoneInputs = document.querySelectorAll('input[type="tel"]');

phoneInputs.forEach(input => {
    input.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 11) {
            value = value.substring(0, 11);
        }

        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        } else if (value.length > 6) {
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length > 0) {
            value = value.replace(/^(\d*)/, '($1');
        }

        e.target.value = value;
    });
});

// Animações ao scroll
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

document.querySelectorAll('.feature-card, .step, .galeria-item, .avaliacao-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});