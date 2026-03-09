// Simple Tab Switching
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('.content-section');
    
    // Show About section by default
    const aboutSection = document.getElementById('about');
    const aboutTab = document.querySelector('[data-section="about"]');
    if (aboutSection && aboutTab) {
        aboutSection.classList.add('active');
        aboutTab.classList.add('active');
    }
    
    // Handle tab clicks
    tabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            const targetElement = document.getElementById(targetSection);
            
            if (targetElement) {
                // Remove active from all
                tabs.forEach(t => t.classList.remove('active'));
                sections.forEach(s => s.classList.remove('active'));
                
                // Add active to clicked
                this.classList.add('active');
                targetElement.classList.add('active');
                
                // Update URL
                window.location.hash = targetSection;
            }
        });
    });
    
    // Handle URL hash
    const hash = window.location.hash.substring(1);
    if (hash) {
        const targetTab = document.querySelector(`[data-section="${hash}"]`);
        const targetSection = document.getElementById(hash);
        
        if (targetTab && targetSection) {
            tabs.forEach(t => t.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            targetTab.classList.add('active');
            targetSection.classList.add('active');
        }
    }
});

// Static luminous effect that appears when mouse stops (like Brittany Chiang's site)
document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.createElement('div');
    cursor.className = 'mouse-cursor';
    cursor.style.opacity = '0'; // Initially hidden
    document.body.appendChild(cursor);
    
    let mouseX = 0;
    let mouseY = 0;
    let isMoving = false;
    let moveTimeout;
    
    // Track mouse position and movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Hide cursor when moving
        cursor.style.opacity = '0';
        
        // Clear existing timeout
        clearTimeout(moveTimeout);
        
        // Show cursor after mouse stops
        moveTimeout = setTimeout(() => {
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
            cursor.style.opacity = '1';
        }, 100); // Show after 100ms of no movement
    });
    
    // Hide cursor when mouse leaves the window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        clearTimeout(moveTimeout);
    });
    
    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .nav-tab, .experience-item, .project-item, .education-item, .cert-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            if (cursor.style.opacity === '1') {
                cursor.style.transform = 'scale(1.2)';
                cursor.style.background = 'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, transparent 60%)';
            }
        });
        
        element.addEventListener('mouseleave', () => {
            if (cursor.style.opacity === '1') {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 60%)';
            }
        });
    });
});
