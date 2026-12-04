document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-up');
    animatedElements.forEach(el => observer.observe(el));

    // 2. Navbar Background on Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(250, 247, 242, 0.97)';
            navbar.style.boxShadow = '0 4px 20px rgba(44, 36, 23, 0.08)';
        } else {
            navbar.style.background = 'rgba(250, 247, 242, 0.85)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 4. Mobile Menu Toggle (Basic implementation)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        // Simple toggle for demonstration. 
        // In a real app, we'd add a dedicated mobile menu class with transitions.
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(250, 247, 242, 0.98)';
            navLinks.style.padding = '2rem';
            navLinks.style.borderBottom = '1px solid var(--border)';
        }
    });

    // 5. Pop-up Ad Modal Logic
    const promoModal = document.getElementById('promoModal');
    const closeModal = document.getElementById('closeModal');
    const claimOfferBtn = document.getElementById('claimOfferBtn');

    if (promoModal && closeModal && claimOfferBtn) {
        // Show modal after 3 seconds
        setTimeout(() => {
            promoModal.classList.add('active');
        }, 3000);

        // Close modal on 'X' click
        closeModal.addEventListener('click', () => {
            promoModal.classList.remove('active');
        });

        // Close modal on 'Claim Offer' click
        claimOfferBtn.addEventListener('click', () => {
            promoModal.classList.remove('active');
        });

        // Close modal when clicking outside the content box
        promoModal.addEventListener('click', (e) => {
            if (e.target === promoModal) {
                promoModal.classList.remove('active');
            }
        });
    }
});
