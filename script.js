document.addEventListener('DOMContentLoaded', () => {
    
    // Set Current Year in Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 1. Scroll Progress Bar Indicator
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        if (progressBar) progressBar.style.width = `${progress}%`;
    });

    // 2. Mouse Interactive Ambient Particle Canvas Background
    const canvas = document.getElementById('ambient-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        let mouseX = -1000;
        let mouseY = -1000;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        window.addEventListener('mouseleave', () => {
            mouseX = -1000;
            mouseY = -1000;
        });

        const particles = [];
        const particleCount = Math.min(Math.floor(window.innerWidth / 25), 50);

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                alpha: Math.random() * 0.4 + 0.1,
                baseX: Math.random() * width,
                baseY: Math.random() * height
            });
        }

        function renderCanvas() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                
                // Mouse Interaction Physics
                const dx = mouseX - p.x;
                const dy = mouseY - p.y;
                const distToMouse = Math.hypot(dx, dy);

                if (distToMouse < 140) {
                    const angle = Math.atan2(dy, dx);
                    const force = (140 - distToMouse) / 140;
                    p.x -= Math.cos(angle) * force * 3;
                    p.y -= Math.sin(angle) * force * 3;
                }

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Draw Particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = distToMouse < 140 ? 'rgba(6, 182, 212, 0.8)' : `rgba(16, 185, 129, ${p.alpha})`;
                ctx.fill();

                // Draw Mouse Connection Lines
                if (distToMouse < 160) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouseX, mouseY);
                    ctx.strokeStyle = `rgba(16, 185, 129, ${0.4 * (1 - distToMouse / 160)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }

                // Inter-particle Connection Lines
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(6, 182, 212, ${0.12 * (1 - dist / 110)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(renderCanvas);
        }

        renderCanvas();
    }

    // 3. Dynamic Typing Text Effect
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const phrases = [
            "Shopify Custom App Developer",
            "Custom Liquid Theme Architect",
            "6+ Years Field Experience",
            "40+ Stores Delivered",
            "Klaviyo & Zapier Automator"
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 80;

        function typeLoop() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 400;
            }

            setTimeout(typeLoop, typeSpeed);
        }

        typeLoop();
    }

    // 4. Scroll Reveal Animations (Intersection Observer)
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(el => revealObserver.observe(el));

    // 5. Interactive Automation Flow Tabs Switcher
    const flowTabs = document.querySelectorAll('.flow-tab-btn');
    const flowContents = document.querySelectorAll('.flow-content');

    flowTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            flowTabs.forEach(t => t.classList.remove('active'));
            flowContents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetFlowId = tab.getAttribute('data-flow');
            const targetContent = document.getElementById(targetFlowId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // 6. FAQ Accordion Click Interactions
    const faqCards = document.querySelectorAll('.faq-card');
    faqCards.forEach(card => {
        card.addEventListener('click', () => {
            const isOpen = card.classList.contains('open');
            faqCards.forEach(c => c.classList.remove('open'));
            if (!isOpen) {
                card.classList.add('open');
            }
        });
    });

    // 7. Mobile Navigation Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.className = navMenu.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // 8. Navbar Scroll Glass Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 9. Theme Toggle (Dark/Light Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('mann-portfolio-theme') || 'dark';
    if (savedTheme === 'light') {
        htmlEl.classList.remove('dark');
        htmlEl.classList.add('light');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (htmlEl.classList.contains('dark')) {
                htmlEl.classList.remove('dark');
                htmlEl.classList.add('light');
                themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
                localStorage.setItem('mann-portfolio-theme', 'light');
            } else {
                htmlEl.classList.remove('light');
                htmlEl.classList.add('dark');
                themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
                localStorage.setItem('mann-portfolio-theme', 'dark');
            }
        });
    }

    // 10. Project Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });

    // 11. Interactive Project Modal System
    const modalOverlay = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    const projectDataMap = {
        '1': {
            title: "Custom Shopify Inventory & Dynamic Bundle App",
            category: "Shopify Custom App Development",
            description: "Engineered a private custom Shopify backend app using Node.js, React, and Shopify GraphQL REST APIs. Built automated inventory synchronization logic to prevent stockouts across 40+ storefront SKUs.",
            highlights: [
                "Real-time Inventory Webhook Listeners",
                "Dynamic Bundle Discounts & Cart Transformations",
                "Custom Admin Dashboard built with Shopify Polaris UI",
                "Sub-100ms API response time handling bulk sync"
            ],
            tech: ["Shopify Admin API", "Node.js / Express", "React / Polaris", "GraphQL", "Liquid"]
        },
        '2': {
            title: "Sub-Second Shopify Liquid Storefront Engineering",
            category: "Custom Liquid Theme Development",
            description: "Developed a custom responsive Liquid theme from scratch. Focused on mobile-first user experience, instant slide-out cart upsells, and custom section schema blocks.",
            highlights: [
                "PageSpeed Insights Score: 98/100 Mobile & Desktop",
                "Custom Dynamic Section Builder for non-technical store managers",
                "Ajax Cart Drawer with In-Cart Tiered Free Shipping Bar",
                "Zero heavy jQuery or bloated third-party dependencies"
            ],
            tech: ["Shopify Liquid", "Vanilla JavaScript (ES6+)", "Tailwind CSS", "Shopify Theme CLI"]
        },
        '3': {
            title: "Automated Klaviyo & Zapier E-Commerce Funnel Architecture",
            category: "Email Marketing & Growth Automations",
            description: "Designed end-to-end customer retention and outreach automation workflows. Integrated Klaviyo for lifecycle emails and Zapier for syncing customer leads to HubSpot CRM.",
            highlights: [
                "High-converting 4-step Abandoned Cart Recovery Series",
                "Post-purchase cross-sell flows generating +28% repeat purchase rate",
                "Instantly & Brevo cold outreach engine for B2B brand partnerships",
                "Zapier webhooks linking Shopify orders directly to HubSpot CRM"
            ],
            tech: ["Klaviyo", "Zapier", "HubSpot CRM", "Instantly", "Brevo", "MailerLite"]
        },
        '4': {
            title: "Interactive Framer & Lovable No-Code Web Systems",
            category: "Framer & No-Code Applications",
            description: "Created interactive landing pages using Framer, Lovable, and Replit. Integrated custom email newsletter engines (Beehiiv & Substack) to drive audience subscriber growth.",
            highlights: [
                "Smooth scroll-driven animations & micro-interactions",
                "Seamless email capture integration with Beehiiv & Substack APIs",
                "Rapid prototyping and deployment within 48 hours",
                "Optimized responsive layouts across all mobile viewports"
            ],
            tech: ["Framer", "Lovable", "Replit", "Beehiiv", "Substack", "Notion"]
        }
    };

    document.querySelectorAll('.view-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            const projId = card.getAttribute('data-project');
            const data = projectDataMap[projId];

            if (data) {
                modalBody.innerHTML = `
                    <span class="section-subtitle">${data.category}</span>
                    <h2 class="section-title" style="font-size: 1.8rem; margin-bottom: 1rem;">${data.title}</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">${data.description}</p>
                    
                    <h4 style="margin-bottom: 0.75rem; color: var(--primary);">Key Architectural Achievements:</h4>
                    <ul style="list-style: none; margin-bottom: 1.75rem;">
                        ${data.highlights.map(h => `<li style="margin-bottom: 0.5rem; display: flex; gap: 8px; font-size: 0.92rem;"><i class="fa-solid fa-circle-check" style="color: #10b981; margin-top: 3px;"></i> ${h}</li>`).join('')}
                    </ul>

                    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 2rem;">
                        ${data.tech.map(t => `<span style="font-size: 0.8rem; padding: 0.3rem 0.75rem; background: rgba(255,255,255,0.06); border-radius: 4px; color: var(--text-secondary);">${t}</span>`).join('')}
                    </div>

                    <a href="https://www.linkedin.com/in/mann-thakur-81772b41a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" class="btn btn-primary" style="width: 100%; justify-content: center;">
                        <span>Discuss Similar Project with Mann</span>
                        <i class="fa-brands fa-linkedin"></i>
                    </a>
                `;
                modalOverlay.classList.add('active');
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) modalOverlay.classList.remove('active');
        });
    }

    // 12. Custom Sleek Dropdown Component & Calculator Logic
    let selectedProjectType = 'custom-app';
    let selectedStoreSize = 'small';

    const timeDisplay = document.getElementById('calc-result-time');
    const noteDisplay = document.getElementById('calc-result-note');

    function setupCustomSelect(wrapperId, triggerId, menuId, onChangeCallback) {
        const wrapper = document.getElementById(wrapperId);
        const trigger = document.getElementById(triggerId);
        const menu = document.getElementById(menuId);

        if (!wrapper || !trigger || !menu) return;

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.custom-select-wrapper').forEach(w => {
                if (w !== wrapper) w.classList.remove('open');
            });
            wrapper.classList.toggle('open');
        });

        menu.querySelectorAll('.custom-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                menu.querySelectorAll('.custom-option').forEach(o => o.classList.remove('active'));
                option.classList.add('active');

                const value = option.getAttribute('data-value');
                const icon = option.getAttribute('data-icon');
                const labelText = option.textContent.trim();

                trigger.querySelector('.trigger-text').innerHTML = `<i class="${icon}"></i> ${labelText}`;
                wrapper.classList.remove('open');

                onChangeCallback(value);
            });
        });
    }

    function updateCalculator() {
        if (!timeDisplay || !noteDisplay) return;

        let time = "4 - 7 Days";
        let note = "Includes custom liquid coding, mobile optimization, and speed testing.";

        if (selectedProjectType === 'custom-app') {
            time = selectedStoreSize === 'large' ? "12 - 18 Days" : "7 - 10 Days";
            note = "Includes Node.js/React backend, Shopify Webhooks, Polaris UI, and security setup.";
        } else if (selectedProjectType === 'custom-theme') {
            time = selectedStoreSize === 'large' ? "10 - 14 Days" : "5 - 8 Days";
            note = "Custom theme built from scratch with custom sections, speed 95+ guarantee, and schema blocks.";
        } else if (selectedProjectType === 'speed-opt') {
            time = "2 - 3 Days";
            note = "Eliminating unused apps, script deferral, image compression & Liquid optimization.";
        } else if (selectedProjectType === 'email-auto') {
            time = "3 - 5 Days";
            note = "Complete Klaviyo welcome series, cart abandonment, post-purchase, and Zapier CRM sync.";
        } else if (selectedProjectType === 'full-setup') {
            time = selectedStoreSize === 'large' ? "14 - 21 Days" : "8 - 12 Days";
            note = "Full store build + custom liquid theme + app integration + Klaviyo & Zapier workflows.";
        }

        timeDisplay.textContent = time;
        noteDisplay.textContent = note;
    }

    setupCustomSelect('custom-project-wrapper', 'custom-project-trigger', 'custom-project-menu', (val) => {
        selectedProjectType = val;
        updateCalculator();
    });

    setupCustomSelect('custom-size-wrapper', 'custom-size-trigger', 'custom-size-menu', (val) => {
        selectedStoreSize = val;
        updateCalculator();
    });

    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-select-wrapper').forEach(w => w.classList.remove('open'));
    });

    // 13. Copy Email Button Interaction (mann.work.05@gmail.com)
    const copyEmailBtn = document.getElementById('copy-email-btn');

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = "mann.work.05@gmail.com";
            navigator.clipboard.writeText(email).then(() => {
                const originalText = copyEmailBtn.innerHTML;
                copyEmailBtn.innerHTML = '<i class="fa-solid fa-check" style="color: #10b981;"></i> Email Copied!';
                copyEmailBtn.style.borderColor = '#10b981';
                
                setTimeout(() => {
                    copyEmailBtn.innerHTML = originalText;
                    copyEmailBtn.style.borderColor = '';
                }, 2500);
            }).catch(err => {
                console.error('Failed to copy email: ', err);
            });
        });
    }

    // 14. Animated Stats Counter (Counting to 6+)
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateStats() {
        const statsSection = document.querySelector('.stats-banner');
        if (!statsSection) return;

        const sectionPos = statsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.15;

        if (sectionPos < screenPos && !animated) {
            animated = true;
            statNumbers.forEach(stat => {
                const targetStr = stat.getAttribute('data-target');
                const target = parseInt(targetStr);
                let count = 0;
                const increment = Math.ceil(target / 35);
                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        count = target;
                        clearInterval(timer);
                    }
                    if (targetStr.includes('+')) {
                        stat.textContent = count + '+';
                    } else if (targetStr.includes('%')) {
                        stat.textContent = count + '%';
                    } else {
                        stat.textContent = count;
                    }
                }, 40);
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats();
});
