document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Responsive Mobile Menu ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Change icon between bars and times
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
        });
    });


    // --- 2. Interactive Image Slider (Carousel) ---
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides[currentSlide].classList.add('active');
    }

    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

    // Auto-slide every 5 seconds
    setInterval(() => showSlide(currentSlide + 1), 5000);


    // --- 3. Booking Form Validation ---
    const bookingForm = document.getElementById('bookingForm');
    const successMsg = document.getElementById('successMessage');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;

        // Name Validation
        const fullName = document.getElementById('fullName');
        const nameError = document.getElementById('nameError');
        if (fullName.value.trim().length < 3) {
            nameError.style.display = 'block';
            isValid = false;
        } else {
            nameError.style.display = 'none';
        }

        // Email Validation
        const email = document.getElementById('email');
        const emailError = document.getElementById('emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            emailError.style.display = 'block';
            isValid = false;
        } else {
            emailError.style.display = 'none';
        }

        // Date Validation (Must be in the future)
        const travelDate = document.getElementById('travelDate');
        const dateError = document.getElementById('dateError');
        const selectedDate = new Date(travelDate.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (!travelDate.value || selectedDate <= today) {
            dateError.style.display = 'block';
            isValid = false;
        } else {
            dateError.style.display = 'none';
        }

        // If all valid, show success
        if (isValid) {
            bookingForm.style.display = 'none';
            successMsg.style.display = 'block';
            
            // Log data (Simulation of submission)
            console.log('Booking Submitted:', {
                name: fullName.value,
                email: email.value,
                date: travelDate.value,
                destination: document.getElementById('destination').value
            });
        }
    });

    // Smooth Scrolling for navigation links

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});