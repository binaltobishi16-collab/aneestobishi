/* ==========================================================================
   ANIS TUBAISHI - PORTFOLIO INTERACTION ENGINE (JS)
   Features: Bilingual Toggle, AI Nodes Background, 3D Canvas Skills Sphere, 
             Stats Counter, Card 3D Tilt, Testimonial Carousel, Portfolio Filters, Lightbox.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ---------------------------------------------------------
       1. GLOBAL LANGUAGE SWITCHER
       --------------------------------------------------------- */
    const langToggleBtn = document.getElementById('lang-toggle');
    const htmlElem = document.documentElement;
    const pageTitle = document.getElementById('page-title');

    const translations = {
        ar: {
            title: "أنيس طبيشي | مختص نمو واستراتيجيات تسويق بالذكاء الاصطناعي",
            desc: "الموقع الشخصي لأنيس طبيشي - مختص تسويق، استراتيجيات نمو، وإدارة حملات إعلانية مدفوعة بالذكاء الاصطناعي."
        },
        en: {
            title: "Anis Tubaishi | Growth Strategist & AI Marketing Consultant",
            desc: "Anis Tubaishi's Portfolio - Marketing Strategy, E-Commerce Growth, and AI Systems Consultant."
        }
    };

    // Check saved language preference or default to Arabic
    let currentLang = localStorage.getItem('anis_portfolio_lang') || 'ar';
    setLanguage(currentLang);

    langToggleBtn.addEventListener('click', () => {
        currentLang = (currentLang === 'ar') ? 'en' : 'ar';
        setLanguage(currentLang);
    });

    function setLanguage(lang) {
        localStorage.setItem('anis_portfolio_lang', lang);
        currentLang = lang;

        if (lang === 'en') {
            htmlElem.setAttribute('lang', 'en');
            htmlElem.setAttribute('dir', 'ltr');
            pageTitle.textContent = translations.en.title;
            // Update Meta Description
            document.querySelector('meta[name="description"]').setAttribute('content', translations.en.desc);
        } else {
            htmlElem.setAttribute('lang', 'ar');
            htmlElem.setAttribute('dir', 'rtl');
            pageTitle.textContent = translations.ar.title;
            document.querySelector('meta[name="description"]').setAttribute('content', translations.ar.desc);
        }

        // Re-align elements if necessary and broadcast event
        window.dispatchEvent(new Event('resize'));
    }


    /* ---------------------------------------------------------
       2. CUSTOM LUXURY CURSOR
       --------------------------------------------------------- */
    const cursorDot = document.getElementById('custom-cursor');
    const cursorGlow = document.getElementById('custom-cursor-glow');

    let mouseX = 0, mouseY = 0; // Target coordinates
    let glowX = 0, glowY = 0;   // Trailing coordinates with delay
    const delay = 0.12;          // Delay coefficient for the trailing glow (latency)

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instant position for the center dot
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    // Animate trailing glow using requestAnimationFrame
    function animateCursor() {
        // Calculate distance and interpolate position
        const dx = mouseX - glowX;
        const dy = mouseY - glowY;
        
        glowX += dx * delay;
        glowY += dy * delay;
        
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover states for interactive elements
    const interactiveSelectors = 'a, button, [data-tilt], .project-card, .service-card, .stat-card, .gallery-item, .filter-btn, .mobile-link';
    
    function addCursorHoverListeners() {
        document.querySelectorAll(interactiveSelectors).forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('cursor-hover');
                cursorGlow.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('cursor-hover');
                cursorGlow.classList.remove('cursor-hover');
            });
        });
    }
    addCursorHoverListeners();


    /* ---------------------------------------------------------
       3. AI CONNECTIVITY BACKGROUND CANVAS
       --------------------------------------------------------- */
    const bgCanvas = document.getElementById('bg-canvas');
    const bgCtx = bgCanvas.getContext('2d');

    let particles = [];
    const particleCount = 45;
    let maxDistance = 140;

    function resizeBgCanvas() {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
    }
    resizeBgCanvas();
    window.addEventListener('resize', resizeBgCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * bgCanvas.width;
            this.y = Math.random() * bgCanvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce back from boundaries
            if (this.x < 0 || this.x > bgCanvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > bgCanvas.height) this.vy = -this.vy;
            
            // Mouse repeller interaction
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 120) {
                const force = (120 - dist) / 120;
                this.x -= (dx / dist) * force * 0.6;
                this.y -= (dy / dist) * force * 0.6;
            }
        }

        draw() {
            bgCtx.beginPath();
            bgCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            bgCtx.fillStyle = 'rgba(16, 185, 129, 0.4)';
            bgCtx.fill();
        }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animateBg() {
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        
        // Draw background grid lines pattern (futuristic agency detail)
        bgCtx.strokeStyle = 'rgba(255, 255, 255, 0.005)';
        bgCtx.lineWidth = 1;
        const gridSize = 80;
        for (let x = 0; x < bgCanvas.width; x += gridSize) {
            bgCtx.beginPath();
            bgCtx.moveTo(x, 0);
            bgCtx.lineTo(x, bgCanvas.height);
            bgCtx.stroke();
        }
        for (let y = 0; y < bgCanvas.height; y += gridSize) {
            bgCtx.beginPath();
            bgCtx.moveTo(0, y);
            bgCtx.lineTo(bgCanvas.width, y);
            bgCtx.stroke();
        }

        // Update and draw particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connections (neural network AI graph)
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx*dx + dy*dy);

                if (distance < maxDistance) {
                    const alpha = (maxDistance - distance) / maxDistance * 0.12;
                    bgCtx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
                    bgCtx.lineWidth = 0.8;
                    bgCtx.beginPath();
                    bgCtx.moveTo(particles[i].x, particles[i].y);
                    bgCtx.lineTo(particles[j].x, particles[j].y);
                    bgCtx.stroke();
                }
            }
        }

        requestAnimationFrame(animateBg);
    }
    animateBg();


    /* ---------------------------------------------------------
       4. DYNAMIC 3D CANVAS SKILLS SPHERE (WORD CLOUD)
       --------------------------------------------------------- */
    const skillsCanvas = document.getElementById('skills-canvas');
    const skillsCtx = skillsCanvas.getContext('2d');

    const skillsList = [
        "Marketing Strategy", "Growth Marketing", "Performance Marketing", 
        "Meta Ads", "Facebook Ads", "Instagram Ads", "Snapchat Ads", 
        "Lead Generation", "Conversion Optimization", "Brand Building", 
        "Content Marketing", "Personal Branding", "Marketing Analytics", 
        "Customer Journey Mapping", "AI Marketing", "Prompt Engineering", 
        "AI Content Creation", "Marketing Automation", "Landing Pages", 
        "Sales Funnels", "Vibe Coding", "Website Creation", "Graphic Design", 
        "Video Editing", "Creative Direction", "Business Development"
    ];

    let skills = [];
    let skillsRadius = 150;
    let sphereRotationX = 0.003;
    let sphereRotationY = 0.003;

    function resizeSkillsCanvas() {
        const rect = skillsCanvas.parentElement.getBoundingClientRect();
        skillsCanvas.width = rect.width;
        skillsCanvas.height = Math.max(380, rect.height);
        skillsRadius = Math.min(skillsCanvas.width, skillsCanvas.height) * 0.35;
    }
    resizeSkillsCanvas();
    window.addEventListener('resize', resizeSkillsCanvas);

    class SkillTag {
        constructor(text, x, y, z) {
            this.text = text;
            this.x = x;
            this.y = y;
            this.z = z;
        }

        rotate(rx, ry) {
            // Rotation on X-axis
            const cosX = Math.cos(rx);
            const sinX = Math.sin(rx);
            const y1 = this.y * cosX - this.z * sinX;
            const z1 = this.z * cosX + this.y * sinX;

            // Rotation on Y-axis
            const cosY = Math.cos(ry);
            const sinY = Math.sin(ry);
            const x2 = this.x * cosY - z1 * sinY;
            const z2 = z1 * cosY + this.x * sinY;

            this.x = x2;
            this.y = y1;
            this.z = z2;
        }

        draw() {
            // Projection from 3D coords onto 2D canvas
            const scale = (skillsRadius * 2) / (skillsRadius * 2 + this.z);
            const projX = this.x * scale + skillsCanvas.width / 2;
            const projY = this.y * scale + skillsCanvas.height / 2;

            // Calculate colors and opacity based on depth (z-index)
            // Closer tags: Bright Emerald Green. Farther tags: Translucent Silver
            const alpha = (skillsRadius - this.z) / (skillsRadius * 2) + 0.3;
            
            // Adjust styles
            skillsCtx.save();
            skillsCtx.translate(projX, projY);
            skillsCtx.scale(scale * 0.95, scale * 0.95);
            
            // Interpolate color between silver (#cbd5e1) and emerald (#10b981) based on Z depth
            const zRatio = (this.z + skillsRadius) / (skillsRadius * 2); // 0 (front) to 1 (back)
            let colorStr;
            if (zRatio < 0.5) {
                // Front tags: Green glow
                const localAlpha = (1 - zRatio * 2) * alpha;
                colorStr = `rgba(16, 185, 129, ${alpha})`;
                skillsCtx.font = `bold ${Math.max(10, 15)}px var(--font-en)`;
                skillsCtx.shadowColor = 'rgba(16, 185, 129, 0.4)';
                skillsCtx.shadowBlur = 8;
            } else {
                // Back tags: Dimmer Silver
                colorStr = `rgba(148, 163, 184, ${alpha * 0.6})`;
                skillsCtx.font = `500 ${Math.max(9, 13)}px var(--font-en)`;
            }

            skillsCtx.fillStyle = colorStr;
            skillsCtx.textAlign = 'center';
            skillsCtx.textBaseline = 'middle';
            skillsCtx.fillText(this.text, 0, 0);
            skillsCtx.restore();
        }
    }

    // Distribute tags uniformly on a sphere using Fibonacci lattice
    function initSkillsSphere() {
        skills = [];
        const count = skillsList.length;
        const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

        for (let i = 0; i < count; i++) {
            const y = 1 - (i / (count - 1)) * 2; // y goes from 1 to -1
            const radiusAtY = Math.sqrt(1 - y * y); // radius at y

            const theta = phi * i; // Golden angle increment

            const x = Math.cos(theta) * radiusAtY;
            const z = Math.sin(theta) * radiusAtY;

            skills.push(new SkillTag(
                skillsList[i],
                x * skillsRadius,
                y * skillsRadius,
                z * skillsRadius
            ));
        }
    }
    initSkillsSphere();
    window.addEventListener('resize', initSkillsSphere);

    // Track mouse dragging inside canvas for manual rotation control
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let rotationSpeedX = 0.003;
    let rotationSpeedY = 0.003;

    skillsCanvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - lastMouseX;
        const deltaY = e.clientY - lastMouseY;

        rotationSpeedY = deltaX * 0.004;
        rotationSpeedX = -deltaY * 0.004;

        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });

    // Touch support for mobile devices
    skillsCanvas.addEventListener('touchstart', (e) => {
        isDragging = true;
        lastMouseX = e.touches[0].clientX;
        lastMouseY = e.touches[0].clientY;
    });

    document.addEventListener('touchend', () => {
        isDragging = false;
    });

    skillsCanvas.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const deltaX = e.touches[0].clientX - lastMouseX;
        const deltaY = e.touches[0].clientY - lastMouseY;

        rotationSpeedY = deltaX * 0.006;
        rotationSpeedX = -deltaY * 0.006;

        lastMouseX = e.touches[0].clientX;
        lastMouseY = e.touches[0].clientY;
    });

    function animateSkillsSphere() {
        skillsCtx.clearRect(0, 0, skillsCanvas.width, skillsCanvas.height);
        
        // Decaying drag speed back to default gentle spin
        if (!isDragging) {
            rotationSpeedX += (0.002 - rotationSpeedX) * 0.05;
            rotationSpeedY += (0.002 - rotationSpeedY) * 0.05;
        }

        // Draw connections first (back tags connection lines for 3D grid feeling)
        skillsCtx.strokeStyle = 'rgba(16, 185, 129, 0.015)';
        skillsCtx.lineWidth = 0.5;
        
        // Rotate and sort skills by depth (so far tags render behind near tags)
        skills.forEach(s => {
            s.rotate(rotationSpeedX, rotationSpeedY);
        });

        // Sort tags in-place by Z coordinate (descending order so larger Z/further elements draw first)
        skills.sort((a, b) => b.z - a.z);

        // Draw tags
        skills.forEach(s => {
            s.draw();
        });

        requestAnimationFrame(animateSkillsSphere);
    }
    animateSkillsSphere();


    /* ---------------------------------------------------------
       5. INFINITE RUNNING MARQUEE (INDUSTRIES)
       --------------------------------------------------------- */
    const marqueeTrack = document.getElementById('marquee-track');

    const industriesList = {
        ar: [
            { name: "المطاعم", icon: "utensils" },
            { name: "الصيدليات", icon: "pill" },
            { name: "العيادات الطبية", icon: "stethoscope" },
            { name: "الملاعب الرياضية", icon: "trophy" },
            { name: "التجارة الإلكترونية", icon: "shopping-bag" },
            { name: "الخدمات اللوجستية", icon: "truck" },
            { name: "براندات التجميل", icon: "sparkles" },
            { name: "فساتين الزفاف", icon: "heart" },
            { name: "المتاجر الرقمية", icon: "tablet" },
            { name: "الأطفال والإلكترونيات", icon: "gamepad-2" },
            { name: "الشركات الخدمية", icon: "briefcase" }
        ],
        en: [
            { name: "Restaurants", icon: "utensils" },
            { name: "Pharmacies", icon: "pill" },
            { name: "Clinics", icon: "stethoscope" },
            { name: "Sports Fields", icon: "trophy" },
            { name: "E-Commerce", icon: "shopping-bag" },
            { name: "Logistics", icon: "truck" },
            { name: "Cosmetics", icon: "sparkles" },
            { name: "Bridal Wear", icon: "heart" },
            { name: "Digital Stores", icon: "tablet" },
            { name: "Electronics", icon: "gamepad-2" },
            { name: "Service Companies", icon: "briefcase" }
        ]
    };

    function populateMarquee() {
        marqueeTrack.innerHTML = '';
        const list = (currentLang === 'en') ? industriesList.en : industriesList.ar;
        
        // Populate and double the list to guarantee infinite looping transitions
        const items = [...list, ...list, ...list]; // Triple duplicate to prevent gaps on wide displays
        
        items.forEach(ind => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'marquee-item';
            
            const iconI = document.createElement('i');
            iconI.setAttribute('data-lucide', ind.icon);
            
            const textSpan = document.createElement('span');
            textSpan.textContent = ind.name;
            
            itemDiv.appendChild(iconI);
            itemDiv.appendChild(textSpan);
            marqueeTrack.appendChild(itemDiv);
        });

        // Reinitialize newly added Lucide icons in the marquee
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    populateMarquee();

    // Re-populate marquee whenever language is switched
    langToggleBtn.addEventListener('click', () => {
        populateMarquee();
        addCursorHoverListeners();
    });


    /* ---------------------------------------------------------
       6. INTERSECTION OBSERVER FOR STATS COUNTERS
       --------------------------------------------------------- */
    const statsSection = document.getElementById('achievements');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    function countUp(el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000; // Animation duration in milliseconds
        const frameRate = 1000 / 60; // 60 FPS
        const totalFrames = Math.round(duration / frameRate);
        
        let frame = 0;

        function easeOutQuad(t) {
            return t * (2 - t);
        }

        const counterInterval = setInterval(() => {
            frame++;
            const progress = easeOutQuad(frame / totalFrames);
            const currentValue = Math.floor(progress * target);
            
            // Format numbers with commas (e.g., 2,300,000) if large
            let formattedValue = currentValue;
            if (target > 999) {
                formattedValue = currentValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }

            el.textContent = `${prefix}${formattedValue}${suffix}`;

            if (frame >= totalFrames) {
                clearInterval(counterInterval);
                // Hardcode target to guarantee no rounding gaps
                let finalFormatted = target.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                el.textContent = `${prefix}${finalFormatted}${suffix}`;
            }
        }, frameRate);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedStats) {
                animatedStats = true;
                statNumbers.forEach(num => countUp(num));
            }
        });
    }, { threshold: 0.15 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    /* ---------------------------------------------------------
       7. INTERACTIVE PORTFOLIO FILTER & LIGHTBOX (REMOVED)
       --------------------------------------------------------- */


    /* ---------------------------------------------------------
       8. TESTIMONIALS CAROUSEL
       --------------------------------------------------------- */
    const testimonialsTrack = document.getElementById('testimonials-track');
    const carouselPrev = document.getElementById('carousel-prev');
    const carouselNext = document.getElementById('carousel-next');

    let currentSlide = 0;
    
    function getSlideWidth() {
        const cards = document.querySelectorAll('.testimonial-card');
        if (cards.length === 0) return 0;
        return cards[0].clientWidth + 30; // slide width + gap margin
    }

    if (carouselPrev && carouselNext && testimonialsTrack) {
        const totalSlides = document.querySelectorAll('.testimonial-card').length;

        carouselNext.addEventListener('click', () => {
            currentSlide++;
            if (currentSlide >= totalSlides) {
                currentSlide = 0; // Loop back to start
            }
            updateCarouselPosition();
        });

        carouselPrev.addEventListener('click', () => {
            currentSlide--;
            if (currentSlide < 0) {
                currentSlide = totalSlides - 1; // Loop back to end
            }
            updateCarouselPosition();
        });

        function updateCarouselPosition() {
            const width = getSlideWidth();
            const offset = currentSlide * width;
            
            // Adjust offset sign based on LTR vs RTL
            if (htmlElem.getAttribute('dir') === 'rtl') {
                testimonialsTrack.scrollTo({
                    left: -offset,
                    behavior: 'smooth'
                });
            } else {
                testimonialsTrack.scrollTo({
                    left: offset,
                    behavior: 'smooth'
                });
            }
        }

        // Recenter scroll position on viewport resizing
        window.addEventListener('resize', updateCarouselPosition);
    }


    /* ---------------------------------------------------------
       9. ADVANCED 3D TILT EFFECT ON CARDS
       --------------------------------------------------------- */
    const tiltCards = document.querySelectorAll('[data-tilt], .project-card, .service-card, .stat-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Position mouse relative to card width/height (from -0.5 to 0.5)
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const px = (x / rect.width) - 0.5;
            const py = (y / rect.height) - 0.5;

            // Apply rotation matrices to simulate realistic tilt
            const maxTilt = 12; // Maximum rotation angle
            const rotateX = -py * maxTilt;
            const rotateY = px * maxTilt;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            // Smoothly snap back to original status
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });


    /* ---------------------------------------------------------
       10. HERO PORTRAIT 3D MOUSE PARALLAX EFFECT
       --------------------------------------------------------- */
    const portraitCard = document.getElementById('portrait-card');
    
    if (portraitCard) {
        document.addEventListener('mousemove', (e) => {
            const rect = portraitCard.getBoundingClientRect();
            const px = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
            const py = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
            
            // Rotate card slightly based on absolute cursor position
            portraitCard.style.transform = `rotateX(${-py * 25}deg) rotateY(${px * 25}deg)`;
            
            // Offset floating badges inside card with unique speeds (parallax depth)
            const badges = portraitCard.querySelectorAll('.floating-badge');
            badges.forEach(badge => {
                const speed = parseFloat(badge.getAttribute('data-speed')) || 1.0;
                const offsetOffsetX = px * 60 * speed;
                const offsetOffsetY = py * 60 * speed;
                badge.style.transform = `translate3d(${offsetOffsetX}px, ${offsetOffsetY}px, 35px)`;
            });
        });

        portraitCard.addEventListener('mouseleave', () => {
            portraitCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
            portraitCard.querySelectorAll('.floating-badge').forEach(b => {
                b.style.transform = 'translate3d(0, 0, 35px)';
            });
        });
    }


    /* ---------------------------------------------------------
       11. MOBILE HAMBURGER MENU & SCROLL EFFECTS
       --------------------------------------------------------- */
    const hamburgerBtn = document.getElementById('hamburger-menu');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    // Toggle Mobile menu overlay
    if (hamburgerBtn && mobileOverlay) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                mobileOverlay.classList.remove('active');
            });
        });
    }

    // Scroll trigger events
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Navbar blur addition
        if (scrollY > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }

        // Active page navigation highlighting
        const scrollPosition = scrollY + 120;
        document.querySelectorAll('section[id]').forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

            if (navLink && scrollPosition >= top && scrollPosition < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    });

    // Back to top button event
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* ---------------------------------------------------------
       12. CONTACT FORM FEEDBACK LOOPS
       --------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btnSubmit = document.getElementById('btn-submit');
            btnSubmit.disabled = true;
            
            // Set sending feedback
            if (currentLang === 'en') {
                formStatus.className = 'form-status';
                formStatus.textContent = 'Sending your inquiry...';
            } else {
                formStatus.className = 'form-status';
                formStatus.textContent = 'جاري إرسال استفسارك...';
            }

            // Mock sending email details (2 seconds delay)
            setTimeout(() => {
                btnSubmit.disabled = false;
                contactForm.reset();
                
                if (currentLang === 'en') {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'Thank you! Your message has been sent successfully. Anis will contact you shortly.';
                } else {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'شكراً لك! تم إرسال رسالتك بنجاح. سيتواصل معك أنيس في أقرب وقت.';
                }

                // Fade away message after 6 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = 'form-status';
                }, 6000);

            }, 2000);
        });
    }

});
