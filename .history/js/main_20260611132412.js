document.addEventListener('DOMContentLoaded', () => {
    // 1. Responsive Toggle Menu
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 2. Image Slider / Carousel
    let slideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    function showSlide(index) {
        if (!slides.length) return;
        
        slides.forEach(slide => slide.classList.remove('active'));
        
        if (index >= slides.length) {
            slideIndex = 0;
        } else if (index < 0) {
            slideIndex = slides.length - 1;
        } else {
            slideIndex = index;
        }
        
        slides[slideIndex].classList.add('active');
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(slideIndex - 1);
        });

        nextBtn.addEventListener('click', () => {
            showSlide(slideIndex + 1);
        });

        // Auto slide every 5 seconds
        setInterval(() => {
            showSlide(slideIndex + 1);
        }, 5000);
    }

    // 3. Form Validation
    const bookingForm = document.getElementById('bookingForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const dateInput = document.getElementById('date');
    const successMsg = document.getElementById('form-success');

    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorElement = formGroup.querySelector('.error-msg');
        input.classList.remove('success');
        input.classList.add('error');
        errorElement.innerText = message;
    }

    function showSuccess(input) {
        const formGroup = input.parentElement;
        const errorElement = formGroup.querySelector('.error-msg');
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.innerText = '';
    }

    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    function validateForm() {
        let isValid = true;

        // Validate Name
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'الاسم مطلوب');
            isValid = false;
        } else {
            showSuccess(nameInput);
        }

        // Validate Email
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'البريد الإلكتروني مطلوب');
            isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, 'صيغة البريد الإلكتروني غير صحيحة');
            isValid = false;
        } else {
            showSuccess(emailInput);
        }

        // Validate Date
        if (dateInput.value === '') {
            showError(dateInput, 'تاريخ الرحلة مطلوب');
            isValid = false;
        } else {
            const selectedDate = new Date(dateInput.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                showError(dateInput, 'تاريخ الرحلة يجب أن يكون في المستقبل');
                isValid = false;
            } else {
                showSuccess(dateInput);
            }
        }

        return isValid;
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm()) {
                // Show success message
                successMsg.classList.remove('hidden');
                
                // Reset form after a delay
                setTimeout(() => {
                    bookingForm.reset();
                    [nameInput, emailInput, dateInput].forEach(input => {
                        input.classList.remove('success');
                    });
                    successMsg.classList.add('hidden');
                }, 3000);
            }
        });

        // Real-time validation when user types/changes
        nameInput.addEventListener('input', () => {
            if (nameInput.value.trim() !== '') showSuccess(nameInput);
        });
        
        emailInput.addEventListener('input', () => {
            if (isValidEmail(emailInput.value.trim())) showSuccess(emailInput);
        });
        
        dateInput.addEventListener('change', () => {
            if (dateInput.value !== '') {
                const selectedDate = new Date(dateInput.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (selectedDate >= today) showSuccess(dateInput);
            }
        });
    }
});
