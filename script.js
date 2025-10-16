// Function to scroll to the shop section smoothly
function scrollToShop() {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// Function to handle the 'Buy Now' button click using WhatsApp
function order(productName) {
    // Replace with your actual WhatsApp number, including country code (e.g., 91 for India)
    const whatsappNumber = '919876543210'; 
    // Pre-filled message for the customer
    const message = encodeURIComponent(`Hello UNBRAND, I would like to order the: ${productName}. Please let me know the payment options.`);
    
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    // Open the WhatsApp link in a new tab/window
    window.open(whatsappLink, '_blank');
}

// --- Header Scroll Animation (Dynamic Header) ---
// Makes the header solid and shadowed once the user scrolls past the top
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        // Scrolled down: Opaque header with stronger shadow
        header.style.background = 'rgb(0, 72, 173)'; 
        header.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    } else {
        // At the top: Slightly transparent header
        header.style.background = 'rgba(0, 72, 173, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});


// --- ScrollReveal Animations ---

// Global configuration for ScrollReveal
ScrollReveal({ 
    reset: false, 
    distance: '40px', // Slide in from 40px away
    duration: 1200, // Faster, smoother animation time
    easing: 'cubic-bezier(.694,0,.335,1)' // Smooth easing curve
});

// 1. Animate product cards: Staggered entry from the bottom
ScrollReveal().reveal('.product-card', { 
    interval: 150, // 150ms delay between each card's animation
    origin: 'bottom' 
});

// 2. Animate Section Headers and Text:
ScrollReveal().reveal('.shop h2, .about h2, .contact h2', { origin: 'top', delay: 100 });
ScrollReveal().reveal('.about p, .contact p', { origin: 'left', delay: 400 });
