// gsap.js
document.addEventListener('DOMContentLoaded', function() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Set initial states for better animation control
    gsap.set([".hero-title", ".hero-subtitle", ".hero-buttons", ".hero-avatar", ".course-card"], { 
        opacity: 1,
        visibility: "visible"
    });

    // Hero section animation - Enhanced with parallax and glow effects
    const heroTl = gsap.timeline();
    heroTl.from(".hero-title", {
        duration: 1.2,
        y: 30,
        opacity: 0,
        ease: "back.out(1.7)"
    })
    .from(".hero-subtitle", {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power2.out"
    }, "-=0.8")
    .from(".hero-buttons", {
        duration: 0.8,
        y: 20,
        opacity: 0,
        ease: "power2.out"
    }, "-=0.5")
    .from(".hero-avatar", {
        duration: 1.5,
        scale: 0.8,
        opacity: 0,
        ease: "elastic.out(1, 0.5)",
        onComplete: function() {
            animateScrollIndicator();
            // Add continuous subtle pulse to avatar
            gsap.to(".hero-avatar img", {
                duration: 3,
                scale: 1.02,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
            // Add glow effect
            gsap.to(".hero-avatar", {
                duration: 3,
                boxShadow: "0 0 30px rgba(78, 205, 196, 0.5)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }
    });

    // Scroll down indicator animation
    function animateScrollIndicator() {
        gsap.from(".scroll-down span", {
            duration: 1.5,
            y: -20,
            opacity: 0,
            stagger: 0.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    // About section animation - Enhanced image effects
    gsap.from(".about-image", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        duration: 1.2,
        x: -80,
        opacity: 0,
        ease: "power3.out",
        onComplete: function() {
            // Add hover effect to about image
            const aboutImg = document.querySelector(".about-image img");
            aboutImg.addEventListener("mouseenter", () => {
                gsap.to(".about-image .glow", {
                    duration: 0.5,
                    opacity: 0.8,
                    scale: 1.05,
                    ease: "power2.out"
                });
                gsap.to(aboutImg, {
                    duration: 0.5,
                    scale: 1.03,
                    ease: "power2.out"
                });
            });
            aboutImg.addEventListener("mouseleave", () => {
                gsap.to(".about-image .glow", {
                    duration: 0.5,
                    opacity: 0.5,
                    scale: 1,
                    ease: "power2.out"
                });
                gsap.to(aboutImg, {
                    duration: 0.5,
                    scale: 1,
                    ease: "power2.out"
                });
            });
        }
    });

    gsap.from(".about-text", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        duration: 1,
        y: 40,
        opacity: 0,
        stagger: 0.15,
        ease: "power2.out",
        delay: 0.3
    });

    // Skills section animation - Enhanced with floating effect
    gsap.from(".skill-category", {
        scrollTrigger: {
            trigger: "#skills",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        duration: 1,
        y: 80,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Animate progress bars with color changes and floating effect
    gsap.utils.toArray(".skill-progress").forEach(bar => {
        gsap.from(bar, {
            scrollTrigger: {
                trigger: "#skills",
                start: "top 80%",
                toggleActions: "play none none none"
            },
            duration: 1.8,
            width: "0%",
            ease: "power2.out",
            delay: 0.5,
            onStart: function() {
                // Add color animation
                gsap.to(bar, {
                    backgroundColor: getRandomColor(),
                    duration: 2,
                    ease: "sine.inOut"
                });
                
                // Add floating effect to skill items
                gsap.to(bar.closest(".skill-item"), {
                    duration: 3,
                    y: -5,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            }
        });
    });

    // Enhanced radial skills animation with floating effect
    gsap.utils.toArray(".radial-skill").forEach((skill, i) => {
        // Add floating animation to radial skills
        gsap.to(skill, {
            duration: 3 + (i * 0.3),
            y: -10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
        
        // Animate radial progress with color
        gsap.from(skill.querySelector(".radial-fill"), {
            scrollTrigger: {
                trigger: "#skills",
                start: "top 80%",
                toggleActions: "play none none none"
            },
            duration: 2,
            strokeDashoffset: 283,
            ease: "elastic.out(1, 0.5)",
            delay: 0.3 + (i * 0.1),
            onStart: function() {
                const fill = skill.querySelector(".radial-fill");
                gsap.to(fill, {
                    stroke: getRandomColor(),
                    duration: 2,
                    ease: "sine.inOut"
                });
            }
        });
    });

    // Projects section animation with enhanced card effects
    gsap.from(".project-card", {
        scrollTrigger: {
            trigger: "#projects",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        duration: 1.2,
        y: 80,
        opacity: 0,
        stagger: 0.15,
        ease: "back.out(1.2)",
        onComplete: function() {
            gsap.set(".project-card", { opacity: 1 });
            
            // Add subtle floating effect to all project cards
            gsap.utils.toArray(".project-card").forEach((card, i) => {
                gsap.to(card, {
                    duration: 4 + (i * 0.5),
                    y: -10,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            });
        }
    });

    // Enhanced project card hover effects with image zoom
    document.querySelectorAll('.project-card').forEach(card => {
        const img = card.querySelector('img');
        
        // Set initial state for image
        gsap.set(img, {
            scale: 1,
            transformOrigin: "center center"
        });
        
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.3,
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                ease: "power2.out"
            });
            gsap.to(card.querySelector('.project-overlay'), {
                duration: 0.3,
                opacity: 1,
                backgroundColor: "rgba(0,0,0,0.7)",
                ease: "power2.out"
            });
            // Image zoom effect
            gsap.to(img, {
                duration: 0.5,
                scale: 1.1,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.3,
                scale: 1,
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                ease: "power2.out"
            });
            gsap.to(card.querySelector('.project-overlay'), {
                duration: 0.3,
                opacity: 0.8,
                backgroundColor: "rgba(0,0,0,0.5)",
                ease: "power2.out"
            });
            // Reset image zoom
            gsap.to(img, {
                duration: 0.3,
                scale: 1,
                ease: "power2.out"
            });
        });
    });

    // Experience timeline animation with enhanced effects
    gsap.from(".timeline-item", {
        scrollTrigger: {
            trigger: "#experience",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        duration: 1,
        x: -80,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Courses section animation with enhanced 3D effect
    gsap.from(".course-card", {
        scrollTrigger: {
            trigger: "#courses",
            start: "top 80%",
            toggleActions: "play none none none",
            onEnter: () => {
                gsap.set(".course-card", { 
                    opacity: 1,
                    visibility: "visible"
                });
            }
        },
        duration: 1,
        y: 100,
        opacity: 0,
        rotationX: 15,
        stagger: 0.1,
        ease: "back.out(1.2)",
        onComplete: function() {
            // Add subtle floating effect to all course cards
            gsap.utils.toArray(".course-card").forEach((card, i) => {
                gsap.to(card, {
                    duration: 5 + (i * 0.5),
                    y: -15,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            });
        }
    });

    // Enhanced course card hover effects with image tilt
    document.querySelectorAll('.course-card').forEach(card => {
        const img = card.querySelector('.course-image');
        
        card.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 15;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 15;
            gsap.to(card, {
                duration: 0.5,
                rotationY: xAxis,
                rotationX: yAxis,
                ease: "power1.out"
            });
            // Image parallax effect
            gsap.to(img, {
                duration: 0.5,
                y: -yAxis * 2,
                x: -xAxis * 2,
                ease: "power1.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.7,
                rotationY: 0,
                rotationX: 0,
                ease: "elastic.out(1, 0.5)"
            });
            // Reset image position
            gsap.to(img, {
                duration: 0.7,
                y: 0,
                x: 0,
                ease: "elastic.out(1, 0.5)"
            });
        });
    });

    // Contact section animation
    const contactTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#contact",
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
    contactTl.from(".contact-info", {
        duration: 1,
        x: -80,
        opacity: 0,
        ease: "power2.out"
    })
    .from(".contact-form", {
        duration: 1,
        x: 80,
        opacity: 0,
        ease: "power2.out"
    }, "-=0.5");

    // Footer animation
    gsap.from(".footer-about, .footer-links, .footer-newsletter", {
        scrollTrigger: {
            trigger: "footer",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Section title animations with enhanced effects
    document.querySelectorAll('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 90%",
                toggleActions: "play none none none"
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: "power2.out"
        });
    });

    // Back to top button animation with enhanced effects
    const backToTop = document.getElementById('back-to-top');
    gsap.from(backToTop, {
        duration: 0.8,
        scale: 0,
        opacity: 0,
        delay: 1.5,
        ease: "back.out(1.7)"
    });

    // Add hover effect to back to top button
    backToTop.addEventListener('mouseenter', () => {
        gsap.to(backToTop, {
            duration: 0.3,
            scale: 1.1,
            backgroundColor: "rgba(78, 205, 196, 0.8)",
            ease: "power2.out"
        });
    });
    
    backToTop.addEventListener('mouseleave', () => {
        gsap.to(backToTop, {
            duration: 0.3,
            scale: 1,
            backgroundColor: "rgba(78, 205, 196, 0.5)",
            ease: "power2.out"
        });
    });

    // Navbar animation on scroll with enhanced effects
    const navbar = document.querySelector('.navbar');
    ScrollTrigger.create({
        start: "top -100",
        end: 99999,
        onUpdate: (self) => {
            if (self.direction === -1 && self.scroll() > 100) {
                navbar.classList.add('scrolled');
                gsap.to(navbar, {
                    backgroundColor: "rgba(20, 20, 30, 0.95)",
                    duration: 0.3,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    backdropFilter: "blur(10px)"
                });
            } else {
                navbar.classList.remove('scrolled');
                gsap.to(navbar, {
                    backgroundColor: "transparent",
                    duration: 0.3,
                    boxShadow: "none",
                    backdropFilter: "blur(0px)"
                });
            }
        }
    });

    // Helper function for random colors
    function getRandomColor() {
        const colors = [
            "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFBE0B", 
            "#FB5607", "#8338EC", "#3A86FF", "#FF006E",
            "#A0E7E5", "#B4F8C8", "#FBE7C6", "#6A4C93"
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
});

// Add CSS for new elements
const style = document.createElement('style');
style.textContent = `
    .hero-avatar {
        position: relative;
        overflow: hidden;
        border-radius: 50%;
        box-shadow: 0 0 0 rgba(78, 205, 196, 0);
        transition: box-shadow 0.3s ease;
    }
    
    .hero-avatar img {
        transition: transform 0.5s ease;
    }
    
    .about-image .glow {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at center, rgba(78, 205, 196, 0.5) 0%, transparent 70%);
        opacity: 0.5;
        transition: all 0.5s ease;
        z-index: -1;
    }
    
    .project-card img {
        transition: transform 0.5s ease;
    }
    
    .course-card .course-image {
        transition: transform 0.5s ease;
    }
    
    .back-to-top {
        background-color: rgba(78, 205, 196, 0.5);
        transition: all 0.3s ease;
    }
    
    .navbar {
        transition: all 0.3s ease;
    }
    
    /* Ensure courses section is visible */
    #courses {
        visibility: visible !important;
        opacity: 1 !important;
    }
    
    .course-card {
        visibility: visible !important;
        opacity: 1 !important;
    }
`;
document.head.appendChild(style);

function getRandomColor() {
    const colors = [
        "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFBE0B", 
        "#FB5607", "#8338EC", "#3A86FF", "#FF006E",
        "#A0E7E5", "#B4F8C8", "#FBE7C6", "#6A4C93"
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}