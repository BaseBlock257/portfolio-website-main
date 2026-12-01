// /**
//  * Portfolio Website - Simplified JavaScript for Hosted Deployment
//  * Features:
//  * - Smooth scrolling for navigation links
//  * - Mobile menu toggle
//  * - Active section highlighting
//  * - Current year in footer
//  * - Scroll animations
//  * - Simple certificate modal system
//  * - 3D tilt effects for project cards
//  * 
//  * Certificate System:
//  * - Manual data attributes (data-file, data-type)
//  * - Simple modal display for images and PDFs
//  * - Works reliably on hosted sites
//  * 
//  * Customization:
//  * - Eye background: Place eyes.png at assets/images/eyes.png
//  * - Certificate files: Update data-file attributes in HTML
//  * - GitHub links: Update href attributes in project-link anchors
//  * 
//  * Certificate Button Structure:
//  * <button class="view-cert" data-file="path/to/file.jpg" data-type="image">View Certificate</button>
//  */



/**
 * Portfolio Website - Simplified JavaScript for Hosted Deployment
 */

document.addEventListener('DOMContentLoaded', function () {

    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            hamburger.classList.toggle('toggle');

            navLinksItems.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });
        });
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation highlight
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    function highlightNavigation() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation();

    // Fade in animations
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeInOnScroll = () => {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < window.innerHeight - 150) {
                element.classList.add('fade-in-visible');
            }
        });
    };

    fadeInOnScroll();
    window.addEventListener('scroll', fadeInOnScroll);

    // Skill bar animation
    const skillBars = document.querySelectorAll('.skill-level');

    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const barPosition = bar.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (barPosition < screenPosition) {
                bar.style.width = bar.style.width;
            }
        });
    };

    animateSkillBars();
    window.addEventListener('scroll', animateSkillBars);

    // 3D tilt effect
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    });

    // ================= CERTIFICATE FIX (ONLY THIS PART MODIFIED) =================

    const modal = document.getElementById('certificateModal');
    const modalTitle = document.getElementById('modalTitle');
    const imageViewer = document.getElementById('imageViewer');
    const pdfViewer = document.getElementById('pdfViewer');
    const modalImage = document.getElementById('modalImage');
    const modalPdf = document.getElementById('modalPdf');
    const closeBtn = document.querySelector('.close-modal');

    document.querySelectorAll('.view-cert').forEach(button => {
        button.addEventListener('click', function () {

            const filePath = this.getAttribute('data-file');
            const title = this.closest('.certificate-card')
                .querySelector('h3').textContent;

            modalTitle.textContent = title;

            imageViewer.style.display = 'none';
            pdfViewer.style.display = 'none';

            if (filePath.toLowerCase().endsWith('.pdf')) {
                pdfViewer.style.display = 'flex';
                modalPdf.src = filePath;
            } else {
                imageViewer.style.display = 'flex';
                modalImage.src = filePath;
            }

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        modalPdf.src = '';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            modalPdf.src = '';
            document.body.style.overflow = 'auto';
        }
    });

});
