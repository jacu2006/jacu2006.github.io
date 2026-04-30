document.addEventListener('DOMContentLoaded', () => {
    // ─── NAVBAR SCROLL EFFECT ───
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 21, 42, 0.05)';
        } else {
            navbar.style.background = 'rgba(250, 252, 255, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // ─── SCROLL REVEAL ANIMATIONS ───
    const revealElements = document.querySelectorAll('.reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(el => revealObserver.observe(el));


    // ─── SMOOTH SCROLLING FOR NAV LINKS ───
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = document.querySelector(link.getAttribute('href'));
            
            // Remove active class from all
            navLinks.forEach(item => item.classList.remove('active'));
            // Add active class to clicked
            link.classList.add('active');

            targetId.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Optional: Mobile navigation toggle listener
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            // Implementation for mobile menu mapping 
            // Depending on how you want the UX for mobile to behave.
            const navLinksContainer = document.querySelector('.nav-links');
            if (navLinksContainer.style.display === 'flex') {
                navLinksContainer.style.display = 'none';
            } else {
                navLinksContainer.style.display = 'flex';
                navLinksContainer.style.flexDirection = 'column';
                navLinksContainer.style.position = 'absolute';
                navLinksContainer.style.top = '80px';
                navLinksContainer.style.left = '0';
                navLinksContainer.style.right = '0';
                navLinksContainer.style.background = 'rgba(255, 255, 255, 0.95)';
                navLinksContainer.style.padding = '20px';
                navLinksContainer.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
            }
        });
    }
});
