// =========================================================
// NAYRA PROPERTIES - MAIN JAVASCRIPT
// =========================================================

// ---------- 1. MOBILE HAMBURGER MENU ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

// Open / close the menu when the hamburger is clicked
navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');

    // Tells screen readers whether the menu is open
    const isOpen = navLinks.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu automatically after a link is tapped
const allNavLinks = document.querySelectorAll('.nav-links a');

allNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// ---------- 2. AUTOMATIC YEAR IN THE FOOTER ----------
const yearSpan = document.getElementById('year');

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ---------- 3. PROPERTY FILTER (listings page only) ----------
const filterButtons = document.querySelectorAll('.filter-btn');
const listingRows = document.querySelectorAll('.listing');
const filterCount = document.getElementById('filterCount');

// Only run this part if the page actually has filter buttons
if (filterButtons.length > 0) {

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {

            // 1. Which filter was chosen? "all", "sale" or "rent"
            const chosenFilter = button.dataset.filter;

            // 2. Move the "active" look to the clicked button
            filterButtons.forEach(function (btn) {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            // 3. Show or hide each property, and count the ones shown
            let shown = 0;

            listingRows.forEach(function (row) {
                const matches = chosenFilter === 'all' || row.dataset.type === chosenFilter;
                row.hidden = !matches;

                if (matches) {
                    shown++;
                }
            });

            // 4. Update the "Showing X properties" text
            filterCount.textContent = 'Showing ' + shown + (shown === 1 ? ' property' : ' properties');
        });
    });
}

// ---------- 4. CONTACT FORM (contact page only) ----------
const contactForm = document.getElementById('contactForm');

// Only run this part if the page has the contact form
if (contactForm) {

    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('formStatus');

    // Show an error message under a field
    const showError = function (input, message) {
        document.getElementById(input.id + 'Error').textContent = message;
        input.setAttribute('aria-invalid', 'true');
    };

    // Remove the error message from a field
    const clearError = function (input) {
        document.getElementById(input.id + 'Error').textContent = '';
        input.removeAttribute('aria-invalid');
    };

    // Clear a field's error as soon as the person starts typing again
    [nameInput, phoneInput, messageInput].forEach(function (input) {
        input.addEventListener('input', function () {
            clearError(input);
        });
    });

    contactForm.addEventListener('submit', function (event) {

        // Stop the browser from reloading the page
        event.preventDefault();

        formStatus.textContent = '';

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const message = messageInput.value.trim();
        let isValid = true;

        // Start fresh
        clearError(nameInput);
        clearError(phoneInput);
        clearError(messageInput);

        // Check the name
        if (name.length < 2) {
            showError(nameInput, 'Please enter your name.');
            isValid = false;
        }

        // Check the phone: only digits, spaces, +, - and brackets, with at least 9 digits
        const digitCount = phone.replace(/\D/g, '').length;
        if (!/^[+\d\s()-]+$/.test(phone) || digitCount < 9) {
            showError(phoneInput, 'Please enter a valid phone number, for example 0712 345 678.');
            isValid = false;
        }

        // Check the message
        if (message.length < 10) {
            showError(messageInput, 'Please write a short message (at least 10 characters).');
            isValid = false;
        }

        // If anything is wrong, jump to the first problem and stop
        if (!isValid) {
            contactForm.querySelector('[aria-invalid="true"]').focus();
            return;
        }

        // Everything is fine: build the WhatsApp message
        const text =
            'Hello Nayra Properties,\n' +
            'My name is ' + name + '.\n' +
            'My phone number is ' + phone + '.\n\n' +
            message;

        const whatsappUrl = 'https://wa.me/254795280204?text=' + encodeURIComponent(text);

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank', 'noopener');

        // Tell the person what happened, then clear the form
        formStatus.textContent = 'Thank you, ' + name + '. WhatsApp is opening with your message. Just press send there.';
        contactForm.reset();
    });
}