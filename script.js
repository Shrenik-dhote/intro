document.addEventListener('DOMContentLoaded', function() {
    // Registration Modal
    const registrationModal = document.getElementById('registrationModal');
    const getStartedBtn = document.getElementById('getStartedBtn');
    const closeRegistrationModal = document.getElementById('closeRegistrationModal');
    const registrationForm = document.getElementById('registrationForm');
    
    // Open registration modal when Get Started button is clicked
    getStartedBtn.addEventListener('click', function(e) {
        e.preventDefault();
        registrationModal.style.display = 'block';
    });
    
    // Close registration modal when X is clicked
    closeRegistrationModal.addEventListener('click', function() {
        registrationModal.style.display = 'none';
    });
    
    // Close registration modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === registrationModal) {
            registrationModal.style.display = 'none';
        }
    });
    
    // Registration form submission
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const phone = document.getElementById('regPhone').value;
        const password = document.getElementById('regPassword').value;
        
        alert(`Thank you for registering, ${name}! We will contact you soon.`);
        registrationModal.style.display = 'none';
        registrationForm.reset();
    });

    // OTP Verification System
    const verificationModal = document.getElementById('verificationModal');
    const closeModalButton = document.getElementById('closeModal');
    const gmailStep = document.getElementById('gmailStep');
    const otpStep = document.getElementById('otpStep');
    const gmailForm = document.getElementById('gmailForm');
    const otpForm = document.getElementById('otpForm');
    const gmailInput = document.getElementById('gmailInput');
    const gmailError = document.getElementById('gmailError');
    const otpError = document.getElementById('otpError');
    const userEmailDisplay = document.getElementById('userEmailDisplay');
    const otpInputs = document.querySelectorAll('.otp-input');
    const resendButton = document.getElementById('resendButton');

    let currentOTP = '';
    let userEmail = '';

    // Check if user has already been verified (using localStorage)
    const isVerified = localStorage.getItem('gmailVerified');
    
    if (!isVerified) {
        // Show the modal if not verified
        verificationModal.style.display = 'block';
    } else {
        // If already verified, don't show modal
        verificationModal.style.display = 'none';
    }

    // Close modal when X is clicked
    closeModalButton.addEventListener('click', function() {
        verificationModal.style.display = 'none';
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === verificationModal) {
            verificationModal.style.display = 'none';
        }
    });

    // Validate Gmail address
    function isValidGmail(email) {
        const gmailRegex = /^[^\s@]+@gmail\.com$/i;
        return gmailRegex.test(email);
    }

    // Validate any valid email (fallback)
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Generate random 6-digit OTP
    function generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    // Real-time Gmail validation as user types
    gmailInput.addEventListener('input', function() {
        const email = this.value.trim();
        
        if (email === '') {
            gmailError.style.display = 'none';
            this.classList.remove('error', 'success');
            return;
        }

        if (!isValidEmail(email)) {
            gmailError.textContent = 'Please enter a valid email address';
            gmailError.style.display = 'block';
            gmailError.style.color = '#ff4444';
            this.classList.add('error');
            this.classList.remove('success');
        } else if (!isValidGmail(email)) {
            gmailError.textContent = 'We recommend using a Gmail address for best experience';
            gmailError.style.display = 'block';
            gmailError.style.color = '#F28C28';
            this.classList.remove('error');
            this.classList.add('success');
        } else {
            gmailError.style.display = 'none';
            this.classList.remove('error');
            this.classList.add('success');
        }
    });

    // Gmail Form Submission - Send OTP
    gmailForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = gmailInput.value.trim();
        
        if (!isValidEmail(email)) {
            gmailError.textContent = 'Please enter a valid email address';
            gmailError.style.display = 'block';
            gmailInput.classList.add('error');
            return;
        }

        // Generate OTP
        currentOTP = generateOTP();
        userEmail = email;
        
        // Show OTP has been sent (simulation)
        alert(`OTP sent to ${email}! (Demo OTP: ${currentOTP})`);
        
        // Display user email in OTP step
        userEmailDisplay.textContent = email;
        
        // Switch to OTP step
        gmailStep.style.display = 'none';
        otpStep.style.display = 'block';
        
        // Focus first OTP input
        otpInputs[0].focus();
    });

    // OTP Input Handling - Auto move to next input
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', function(e) {
            const value = e.target.value;
            
            // Only allow numbers
            if (!/^\d*$/.test(value)) {
                e.target.value = '';
                return;
            }

            // If value entered, move to next input
            if (value.length === 1 && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }

            // Clear error when user starts typing
            otpError.style.display = 'none';
            otpInputs.forEach(inp => inp.classList.remove('error'));
        });

        // Handle backspace
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value === '' && index > 0) {
                otpInputs[index - 1].focus();
            }
        });

        // Handle paste
        input.addEventListener('paste', function(e) {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text');
            
            // Only paste if it's 6 digits
            if (/^\d{6}$/.test(pastedData)) {
                otpInputs.forEach((inp, i) => {
                    inp.value = pastedData[i];
                });
            }
        });
    });

    // OTP Form Submission - Verify OTP
    otpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect OTP from inputs
        let enteredOTP = '';
        otpInputs.forEach(input => {
            enteredOTP += input.value;
        });

        if (enteredOTP.length !== 6) {
            otpError.textContent = 'Please enter complete 6-digit OTP';
            otpError.style.display = 'block';
            otpInputs.forEach(inp => inp.classList.add('error'));
            return;
        }

        if (enteredOTP === currentOTP) {
            // OTP Verified!
            localStorage.setItem('gmailVerified', 'true');
            localStorage.setItem('userEmail', userEmail);
            
            alert('Email verified successfully! Welcome to Elite Fitness Hub!');
            
            // Close the modal
            verificationModal.style.display = 'none';
        } else {
            // Invalid OTP
            otpError.textContent = 'Invalid OTP. Please try again.';
            otpError.style.display = 'block';
            otpInputs.forEach(inp => inp.classList.add('error'));
            
            // Clear inputs
            otpInputs.forEach(input => {
                input.value = '';
            });
            otpInputs[0].focus();
        }
    });

    // Resend OTP
    resendButton.addEventListener('click', function() {
        // Generate new OTP
        currentOTP = generateOTP();
        
        alert(`New OTP sent! (Demo OTP: ${currentOTP})`);
        
        // Clear inputs
        otpInputs.forEach(input => {
            input.value = '';
        });
        otpInputs[0].focus();
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Fade in animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // Testimonial carousel
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const carouselDots = document.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds

    function showSlide(index) {
        // Hide all slides
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        // Remove active from all dots
        carouselDots.forEach(dot => dot.classList.remove('active'));
        
        // Show current slide
        testimonialSlides[index].classList.add('active');
        carouselDots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(currentSlide);
    }

    // Auto slide
    let autoSlide = setInterval(nextSlide, slideInterval);

    // Dot click handlers
    carouselDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentSlide = index;
            showSlide(currentSlide);
            // Reset auto slide
            clearInterval(autoSlide);
            autoSlide = setInterval(nextSlide, slideInterval);
        });
    });

    // Email validation function
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Check for Gmail specifically (optional verification)
    function isGmail(email) {
        return email.toLowerCase().endsWith('@gmail.com');
    }

    // Show error message
    function showError(input, errorElement, message) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    // Hide error and show success
    function showSuccess(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.style.display = 'none';
    }

    // Contact form with email verification
    const contactForm = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');

    if (contactForm && emailInput) {
        // Real-time email validation as user types
        emailInput.addEventListener('input', function() {
            const email = this.value.trim();
            
            if (email === '') {
                emailError.style.display = 'none';
                this.classList.remove('error', 'success');
                return;
            }

            if (!validateEmail(email)) {
                showError(this, emailError, 'Please enter a valid email address');
            } else {
                showSuccess(this, emailError);
            }
        });

        // Form submission with complete validation
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            let isValid = true;

            // Validate name
            if (name === '') {
                nameInput.classList.add('error');
                isValid = false;
            } else {
                nameInput.classList.remove('error');
                nameInput.classList.add('success');
            }

            // Validate email
            if (!validateEmail(email)) {
                showError(emailInput, emailError, 'Please enter a valid email address');
                isValid = false;
            } else {
                showSuccess(emailInput, emailError);
                
                // Optional: Check if it's a Gmail address
                if (isGmail(email)) {
                    console.log('Gmail address detected!');
                }
            }

            // Validate message
            if (message === '') {
                messageInput.classList.add('error');
                isValid = false;
            } else {
                messageInput.classList.remove('error');
                messageInput.classList.add('success');
            }

            if (isValid) {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                
                // Remove success states
                nameInput.classList.remove('success');
                emailInput.classList.remove('success');
                messageInput.classList.remove('success');
            }
        });
    }
});
