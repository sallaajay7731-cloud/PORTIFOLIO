document.addEventListener('DOMContentLoaded', () => {

    // --- DARK / LIGHT THEME TOGGLE ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved local theme or fallback to system preference
    const savedTheme = localStorage.getItem('theme') || 
                       (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }


    // --- MOBILE HAMBURGER MENU ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));


    // --- TYPING ANIMATION ---
    const words = ["Python Full Stack Developer.", "Software Engineer.", "Machine Learning Enthusiast."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingDelay = 150;
    const erasingDelay = 75;
    const newWordDelay = 2000; 
    const typingTextSpan = document.querySelector(".typing-text");

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typingTextSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingTextSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = typingDelay;
        if (isDeleting) typeSpeed = erasingDelay;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = newWordDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    
    if (words.length && typingTextSpan) setTimeout(type, newWordDelay);


    // --- INTERSECTION OBSERVER FOR SCROLL REVEAL & SKILLS ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillCards = document.querySelectorAll('.skill-card');

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it is a skill card item, trigger progress bar mapping
                if (entry.target.classList.contains('skill-card')) {
                    const barFill = entry.target.querySelector('.progress-fill');
                    const targetProgress = entry.target.getAttribute('data-progress');
                    barFill.style.width = targetProgress;
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => revealObserver.observe(element));


    // --- ACTIVE NAVIGATION ACCORDING TO WINDOW VIEWPORT ---
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 120) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });

        // --- BACK TO TOP BUTTON MANIFESTATION ---
        const backToTopBtn = document.getElementById('back-to-top');
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // --- CONTACT FORM SUBMISSION HANDLING (STUB) ---
    const contactForm = document.getElementById('portfolio-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Dynamic success alert mock up implementation
        alert("Thank you for reaching out! Your message was mock-sent successfully. To make this operational, integrate a free service like Formspree or EmailJS.");
        contactForm.reset();
    });
});