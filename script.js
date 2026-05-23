document.addEventListener("DOMContentLoaded", () => {
    const layers = document.querySelectorAll('.parallax-layer');
    
    if (layers.length > 0) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            
            layers.forEach((layer, index) => {
                // Different speed and direction for each layer
                const speed = (index + 1) * 0.15;
                const direction = index % 2 === 0 ? -1 : 1;
                
                // Translate X based on scroll position
                const xPos = scrollY * speed * direction;
                layer.style.transform = `translateX(${xPos}px)`;
            });
        });
    }
});
