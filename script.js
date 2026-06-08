/* ==========================================
   RnR Luxury Hotel & Resort - Core JS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    initDateRestrictions();
    initFormSubmission();
    initScrollSpy();
});

/**
 * 1. Smart Date Restrictions for the Booking Form
 */
function initDateRestrictions() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');

    if (!checkinInput || !checkoutInput) return;

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    // Prevent selecting past dates for Check-In
    checkinInput.min = today;

    // Update Check-Out minimum date dynamically when Check-In changes
    checkinInput.addEventListener('change', (e) => {
        const selectedCheckin = e.target.value;
        checkoutInput.min = selectedCheckin;

        // If checkout date is now before the new check-in date, reset it
        if (checkoutInput.value && checkoutInput.value < selectedCheckin) {
            checkoutInput.value = selectedCheckin;
        }
    });
}

/**
 * 2. Elegant Form Interception (Luxury Concierge Simulation)
 */
function initFormSubmission() {
    const form = document.querySelector('#inquiry form');
    
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page reload

        // Gather data strings for a polished confirmation
        const guestName = document.getElementById('name').value;
        const roomType = document.getElementById('room-type').options[document.getElementById('room-type').selectedIndex].text;

        // Fade out current form contents and display a luxurious confirmation message
        form.style.transition = 'opacity 0.5s ease';
        form.style.opacity = '0';

        setTimeout(() => {
            form.innerHTML = `
                <div style="text-align: center; padding: 40px 10px; animation: fadeIn 1s ease forwards;">
                    <h3 style="font-family: 'Playfair Display', serif; color: #D4AF37; font-size: 2rem; margin-bottom: 20px;">
                        Thank You, ${guestName}
                    </h3>
                    <p style="color: #ffffff; font-size: 1.1rem; margin-bottom: 15px;">
                        Your reservation inquiry for the <strong>${roomType}</strong> has been received.
                    </p>
                    <p style="color: #a0a0a0; font-size: 0.95rem; line-height: 1.8;">
                        Our elite concierge team in Sanga-Sanga, Tawi-Tawi is reviewing availability. A dedicated host will contact you within 24 hours to finalize your itinerary.
                    </p>
                </div>
            `;
            form.style.opacity = '1';
        }, 500);
    });
}

/**
 * 3. ScrollSpy: Highlight active navigation items elegantly on scroll
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Checks if the window scroll position is currently inside the section
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            // If the link href matches the current section in view, highlight it
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}