// 1. Preloader dismissal
window.addEventListener('load', () => {
    const loader = document.getElementById('preloader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.visibility = 'hidden', 500);
});

// 2. Light / Dark Theme Syncing via Local Storage Engine
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.className = 'fa-solid fa-sun';
}

themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.className = 'fa-solid fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fa-solid fa-sun';
        localStorage.setItem('theme', 'dark');
    }
});

// 3. Responsive Navigation Toggle System
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('active'));
});

// 4. Custom Pure JS Typist Engine (Typing Effect)
const strings = ["Frontend Developer", "UI Developer", "BCA Graduate"];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const targetEl = document.getElementById('typingElement');

function typeLoop() {
    const currentWord = strings[wordIndex];
    if (isDeleting) {
        targetEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        targetEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 120;
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500; // Pause at full word length
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % strings.length;
        typeSpeed = 400; // Pause before starting next word
    }
    setTimeout(typeLoop, typeSpeed);
}
typeLoop();

// 5. Active Scrolling Intersection Highlighting Strategy
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) link.classList.add('active');
    });

    // Back to Top button logical appearance conditions
    const btt = document.getElementById('backToTop');
    if (window.scrollY > 400) btt.classList.add('show');
    else btt.classList.remove('show');
});
document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

// 6. Project Architecture Grid Filtering Engine
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// 7. Lightbox Framework Mapping Logic (Certificates Modal Viewer)
const modal = document.getElementById('certModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');

document.querySelectorAll('.open-cert').forEach(btn => {
    btn.addEventListener('click', () => {
        modalTitle.textContent = btn.getAttribute('data-cert');
        modal.classList.add('active');
    });
});
modalClose.addEventListener('click', () => modal.classList.remove('active'));
window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

// 8. Dual Communication Channel Handler (Email / WhatsApp Dynamic Setup)
let communicationMode = 'email'; // Default mode
const tabEmail = document.getElementById('switchToEmail');
const tabWhatsApp = document.getElementById('switchToWhatsApp');
const submitBtn = document.getElementById('submitFormBtn');
const contactForm = document.getElementById('portfolioContactForm');

tabEmail.addEventListener('click', () => {
    communicationMode = 'email';
    tabEmail.classList.add('active');
    tabWhatsApp.classList.remove('active');
    submitBtn.innerHTML = 'Send Message via Email <i class="fa-solid fa-paper-plane"></i>';
});

tabWhatsApp.addEventListener('click', () => {
    communicationMode = 'whatsapp';
    tabWhatsApp.classList.add('active');
    tabEmail.classList.remove('active');
    submitBtn.innerHTML = 'Send Message via WhatsApp <i class="fa-brands fa-whatsapp"></i>';
});

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const clientName = document.getElementById('name').value;
    const clientEmail = document.getElementById('email').value;
    const clientMessage = document.getElementById('message').value;
    
    // Replace the placeholders with your actual details
    const myEmail = "ritchagan04@gmail.com"; 
    const myPhoneNumber = "9344573332"; // Country code along with number without dynamic symbols
    
    if (communicationMode === 'email') {
        const mailtoLink = `mailto:${myEmail}?subject=Portfolio Contact from ${encodeURIComponent(clientName)}&body=Name: ${encodeURIComponent(clientName)}%0AEmail: ${encodeURIComponent(clientEmail)}%0AMessage: ${encodeURIComponent(clientMessage)}`;
        window.location.href = mailtoLink;
    } else if (communicationMode === 'whatsapp') {
        const textStructure = `Hi Ritchagan,%0AI am ${encodeURIComponent(clientName)} (${encodeURIComponent(clientEmail)}).%0A%0A${encodeURIComponent(clientMessage)}`;
        const whatsappUrl = `https://wa.me/${myPhoneNumber}?text=${textStructure}`;
        window.open(whatsappUrl, '_blank');
    }
});