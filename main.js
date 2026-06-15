document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       SPLIT TEXT REVEAL ANIMATION (Framer Motion Replica)
       ========================================================================== */
    const splitElements = document.querySelectorAll('.reveal-text');
    
    splitElements.forEach(element => {
        let newHTML = '';
        
        // Loop over child nodes to preserve child span markup (like .text-gradient)
        element.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                // Split text node into words
                const words = node.textContent.split(/(\s+)/);
                words.forEach(word => {
                    if (word.trim() === '') {
                        newHTML += word; // Preserve whitespace
                    } else {
                        newHTML += `<span class="word-wrapper"><span class="word-reveal">${word}</span></span>`;
                    }
                });
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                // Preserving child tags (e.g. <span class="text-gradient">) but splitting their inner text
                const tagName = node.tagName.toLowerCase();
                const classAttr = node.getAttribute('class') || '';
                const nodeText = node.textContent;
                
                let innerHTML = '';
                const words = nodeText.split(/(\s+)/);
                words.forEach(word => {
                    if (word.trim() === '') {
                        innerHTML += word;
                    } else {
                        innerHTML += `<span class="word-wrapper"><span class="word-reveal">${word}</span></span>`;
                    }
                });
                
                newHTML += `<${tagName} class="${classAttr}">${innerHTML}</${tagName}>`;
            }
        });
        
        element.innerHTML = newHTML;
    });

    // Trigger staggered reveal of split words after a micro delay
    setTimeout(() => {
        const wordReveals = document.querySelectorAll('.word-reveal');
        wordReveals.forEach((word, index) => {
            word.style.transitionDelay = `${index * 0.05}s`;
            requestAnimationFrame(() => {
                word.classList.add('active');
            });
        });
    }, 100);

    /* ==========================================================================
       SPOTLIGHT HOVER EFFECT
       ========================================================================== */
    const spotlightCards = document.querySelectorAll('.project-card, .skill-card, .timeline-content, .testimonial-card, .contact-box');

    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    /* ==========================================================================
       MOBILE NAVIGATION MENU
       ========================================================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scrolling when nav is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle && navMenu) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    /* ==========================================================================
       MOUSE GLOW TRACKER (INTERACTIVE MOUSE TRAIL)
       ========================================================================== */
    const glowEl = document.getElementById('cursor-glow');
    
    if (glowEl) {
        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            glowEl.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            glowEl.style.opacity = '0';
        });
        
        const updateGlowPosition = () => {
            // Smooth lerp lag logic
            currentX += (mouseX - currentX) * 0.08;
            currentY += (mouseY - currentY) * 0.08;
            
            glowEl.style.left = `${currentX}px`;
            glowEl.style.top = `${currentY}px`;
            
            requestAnimationFrame(updateGlowPosition);
        };
        
        updateGlowPosition();
    }

    /* ==========================================================================
       ACTIVE LINK ON SCROLL (ROBUST SCROLL POSITION CHECK)
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        let current = '';
        const scrollPosition = window.scrollY || window.pageYOffset;
        
        // Find which section is currently active in the viewport
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150; // Offset for floating header + padding
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Handle bottom of page edge case (force highlight contact)
        if ((window.innerHeight + scrollPosition) >= document.documentElement.scrollHeight - 20) {
            current = 'contact';
        }
        
        navLinks.forEach(link => {
            link.classList.remove('active-nav');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active-nav');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink(); // Run on initial load

    /* ==========================================================================
       INTERACTIVE SCROLL REVEALS
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-fade, .reveal-fade-up, .reveal-init');
    
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.08
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       CONTACT FORM SUBMIT HANDLER (MOCKUP INTERACTION)
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalContent = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.innerHTML = `
                <span>Sending...</span>
                <svg viewBox="0 0 24 24" width="18" height="18" class="spin-icon"><path fill="currentColor" d="M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z"/></svg>
            `;
            
            setTimeout(() => {
                submitBtn.style.backgroundColor = 'var(--primary)';
                submitBtn.style.borderColor = 'var(--primary)';
                submitBtn.style.color = '#ffffff';
                submitBtn.style.opacity = '1';
                submitBtn.innerHTML = `
                    <span>Message Sent!</span>
                    <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/></svg>
                `;
                
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalContent;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.borderColor = '';
                    submitBtn.style.color = '';
                }, 3000);
                
            }, 1500);
        });
    }
});
