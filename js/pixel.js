document.addEventListener('DOMContentLoaded', function() {
    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none'; // Prevent blocking clicks
    document.body.appendChild(canvas);

    // Set dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');

    // Configuration
    const config = {
        pixelSize: 18,
        circleCount: 12,
        flowerCount: 6,
        leafCount: 10,
        starCount: 30,
        bubbleCount: 20,
        maxRadius: 80,
        minRadius: 20,
        animationSpeed: 0.02,
        pixelDensity: 0.6,
        mouseReactionDistance: 150,
        colorsLight: {
            circles: ['rgba(100, 210, 255, 0.4)', 'rgba(150, 220, 255, 0.4)'],
            flowers: ['rgba(255, 180, 220, 0.6)', 'rgba(255, 200, 240, 0.6)'],
            leaves: ['rgba(180, 255, 200, 0.5)', 'rgba(200, 255, 220, 0.5)'],
            bubbles: ['rgba(200, 240, 255, 0.7)', 'rgba(220, 250, 255, 0.7)'],
            pixels: 'rgba(200, 220, 255, 0.1)',
            bg: 'rgba(245, 250, 255, 0.1)'
        },
        colorsDark: {
            circles: ['rgba(70, 120, 180, 0.4)', 'rgba(90, 140, 200, 0.4)'],
            flowers: ['rgba(200, 100, 150, 0.6)', 'rgba(220, 120, 170, 0.6)'],
            leaves: ['rgba(100, 200, 120, 0.5)', 'rgba(120, 220, 140, 0.5)'],
            stars: ['rgba(255, 255, 255, 0.8)', 'rgba(220, 240, 255, 0.9)'],
            pixels: 'rgba(100, 120, 150, 0.1)',
            bg: 'rgba(10, 15, 20, 0.1)'
        }
    };

    // State
    let currentColors = window.matchMedia('(prefers-color-scheme: dark)').matches 
        ? config.colorsDark 
        : config.colorsLight;
    
    let circles = [];
    let flowers = [];
    let leaves = [];
    let stars = [];
    let bubbles = [];
    let pixels = [];
    let mouseX = null, mouseY = null;

    // Initialize elements
    function init() {
        // Clear previous elements
        circles = []; flowers = []; leaves = []; stars = []; bubbles = []; pixels = [];

        // Create circles
        for (let i = 0; i < config.circleCount; i++) {
            circles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: config.minRadius + Math.random() * (config.maxRadius - config.minRadius),
                color: currentColors.circles[Math.floor(Math.random() * currentColors.circles.length)],
                angle: Math.random() * Math.PI * 2,
                speed: 0.2 + Math.random() * 0.3,
                direction: Math.random() > 0.5 ? 1 : -1
            });
        }

        // Create flowers (light mode only)
        if (!document.body.getAttribute('data-theme') || document.body.getAttribute('data-theme') === 'light') {
            for (let i = 0; i < config.flowerCount; i++) {
                flowers.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: config.minRadius / 2 + Math.random() * (config.maxRadius / 2),
                    color: currentColors.flowers[Math.floor(Math.random() * currentColors.flowers.length)],
                    petals: 5 + Math.floor(Math.random() * 4),
                    angle: Math.random() * Math.PI * 2,
                    rotationSpeed: 0.1 + Math.random() * 0.2,
                    direction: Math.random() > 0.5 ? 1 : -1
                });
            }
        }

        // Create leaves (light mode only)
        if (!document.body.getAttribute('data-theme') || document.body.getAttribute('data-theme') === 'light') {
            for (let i = 0; i < config.leafCount; i++) {
                leaves.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: 15 + Math.random() * 25,
                    color: currentColors.leaves[Math.floor(Math.random() * currentColors.leaves.length)],
                    angle: Math.random() * Math.PI * 2,
                    rotationSpeed: 0.05 + Math.random() * 0.1,
                    direction: Math.random() > 0.5 ? 1 : -1,
                    points: []
                });

                // Generate leaf shape
                for (let j = 0; j < 10; j++) {
                    leaves[i].points.push({
                        x: Math.cos(j / 10 * Math.PI * 2) * (0.5 + Math.random() * 0.5),
                        y: Math.sin(j / 10 * Math.PI * 2) * (0.3 + Math.random() * 0.3)
                    });
                }
            }
        }

        // Create stars (dark mode only)
        if (document.body.getAttribute('data-theme') === 'dark') {
            for (let i = 0; i < config.starCount; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: 1 + Math.random() * 3,
                    color: currentColors.stars[Math.floor(Math.random() * currentColors.stars.length)],
                    twinkleSpeed: 0.5 + Math.random() * 2,
                    alpha: 0.3 + Math.random() * 0.7
                });
            }
        }

        // Create bubbles (light mode only)
        if (!document.body.getAttribute('data-theme') || document.body.getAttribute('data-theme') === 'light') {
            for (let i = 0; i < config.bubbleCount; i++) {
                bubbles.push({
                    x: Math.random() * canvas.width,
                    y: canvas.height + Math.random() * 100,
                    radius: 5 + Math.random() * 15,
                    color: currentColors.bubbles[Math.floor(Math.random() * currentColors.bubbles.length)],
                    speed: 0.5 + Math.random() * 1.5
                });
            }
        }

        // Create pixel grid
        createPixelGrid();
    }

    // Generate pixel grid
    function createPixelGrid() {
        const cols = Math.ceil(canvas.width / config.pixelSize);
        const rows = Math.ceil(canvas.height / config.pixelSize);

        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                if (Math.random() < config.pixelDensity) {
                    pixels.push({
                        x: x * config.pixelSize,
                        y: y * config.pixelSize,
                        size: config.pixelSize,
                        alpha: 0.1 + Math.random() * 0.2,
                        baseAlpha: 0.1 + Math.random() * 0.2,
                        speed: 0.1 + Math.random() * 0.3,
                        offset: Math.random() * Math.PI * 2
                    });
                }
            }
        }
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background overlay
        ctx.fillStyle = currentColors.bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Update and draw circles
        circles.forEach(circle => {
            circle.angle += config.animationSpeed * circle.speed * circle.direction;
            circle.x += Math.cos(circle.angle) * 0.5;
            circle.y += Math.sin(circle.angle) * 0.5;

            // Wrap around edges
            if (circle.x < -circle.radius) circle.x = canvas.width + circle.radius;
            if (circle.x > canvas.width + circle.radius) circle.x = -circle.radius;
            if (circle.y < -circle.radius) circle.y = canvas.height + circle.radius;
            if (circle.y > canvas.height + circle.radius) circle.y = -circle.radius;

            drawCircle(circle);
        });

        // Update and draw flowers
        flowers.forEach(flower => {
            flower.angle += config.animationSpeed * flower.rotationSpeed * flower.direction;
            drawFlower(flower);
        });

        // Update and draw leaves
        leaves.forEach(leaf => {
            leaf.angle += config.animationSpeed * leaf.rotationSpeed * leaf.direction;
            drawLeaf(leaf);
        });

        // Update and draw stars (dark mode)
        stars.forEach(star => {
            star.alpha = 0.3 + Math.sin(Date.now() * 0.001 * star.twinkleSpeed) * 0.5;
            drawStar(star);
        });

        // Update and draw bubbles (light mode)
        bubbles.forEach(bubble => {
            bubble.y -= bubble.speed * 0.5;
            if (bubble.y < -bubble.radius) {
                bubble.y = canvas.height + bubble.radius;
                bubble.x = Math.random() * canvas.width;
            }
            drawBubble(bubble);
        });

        // Draw pixel grid
        drawPixels();

        requestAnimationFrame(animate);
    }

    // Drawing functions
    function drawCircle(circle) {
        ctx.beginPath();
        ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
        ctx.fillStyle = circle.color;
        ctx.fill();
    }

    function drawFlower(flower) {
        const petalLength = flower.radius * 0.6;
        const centerRadius = flower.radius * 0.3;

        // Draw petals
        for (let i = 0; i < flower.petals; i++) {
            const angle = (i / flower.petals) * Math.PI * 2 + flower.angle;
            const petalX = flower.x + Math.cos(angle) * petalLength;
            const petalY = flower.y + Math.sin(angle) * petalLength;

            ctx.beginPath();
            ctx.ellipse(petalX, petalY, flower.radius * 0.4, flower.radius * 0.2, angle, 0, Math.PI * 2);
            ctx.fillStyle = flower.color;
            ctx.fill();
        }

        // Draw center
        ctx.beginPath();
        ctx.arc(flower.x, flower.y, centerRadius, 0, Math.PI * 2);
        ctx.fillStyle = document.body.getAttribute('data-theme') === 'dark' 
            ? 'rgba(255, 220, 100, 0.6)' 
            : 'rgba(255, 240, 150, 0.6)';
        ctx.fill();
    }

    function drawLeaf(leaf) {
        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.angle);
        ctx.scale(leaf.size, leaf.size);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let i = 0; i < leaf.points.length; i++) {
            const point = leaf.points[i];
            ctx.lineTo(point.x, point.y);
        }
        ctx.closePath();
        ctx.fillStyle = leaf.color;
        ctx.fill();

        // Draw vein
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -0.8);
        ctx.strokeStyle = document.body.getAttribute('data-theme') === 'dark' 
            ? 'rgba(80, 160, 80, 0.7)' 
            : 'rgba(100, 200, 100, 0.7)';
        ctx.lineWidth = 0.1;
        ctx.stroke();

        ctx.restore();
    }

    function drawStar(star) {
        ctx.fillStyle = star.color.replace('0.8', star.alpha.toFixed(2));
        ctx.fillRect(star.x, star.y, star.size, star.size);
    }

    function drawBubble(bubble) {
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fillStyle = bubble.color;
        ctx.fill();

        // Bubble highlight
        ctx.beginPath();
        ctx.arc(bubble.x - bubble.radius * 0.3, bubble.y - bubble.radius * 0.3, bubble.radius * 0.1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fill();
    }

    function drawPixels() {
        const time = Date.now() * 0.001;
        const baseColor = currentColors.pixels;

        pixels.forEach(pixel => {
            const distanceToMouse = mouseX !== null && mouseY !== null 
                ? Math.sqrt(Math.pow(pixel.x - mouseX, 2) + Math.pow(pixel.y - mouseY, 2)) 
                : Infinity;
            
            const pulse = Math.sin(time * pixel.speed + pixel.offset) * 0.1;
            const mouseEffect = Math.max(0, 1 - distanceToMouse / config.mouseReactionDistance);
            
            ctx.fillStyle = baseColor.replace('0.1', (pixel.baseAlpha + pulse + mouseEffect * 0.2).toFixed(2));
            ctx.fillRect(pixel.x, pixel.y, pixel.size, pixel.size);
        });
    }

    // Update colors on theme change
    function updateThemeColors() {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        currentColors = isDark ? config.colorsDark : config.colorsLight;
        init(); // Reinitialize elements
    }

    // Mouse interaction
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mouseX = null;
        mouseY = null;
    });

    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });

    // Observe theme changes
    const observer = new MutationObserver(updateThemeColors);
    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['data-theme']
    });

    // Auto-detect system theme
    const systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    systemThemeQuery.addEventListener('change', (e) => {
        if (e.matches) document.body.setAttribute('data-theme', 'dark');
        else document.body.removeAttribute('data-theme');
    });

    // Start animation
    init();
    animate();
});