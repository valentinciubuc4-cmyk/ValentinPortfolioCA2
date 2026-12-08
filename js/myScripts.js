

document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.project-item');
    const searchBox = document.getElementById('projectSearch');
    const buttons = document.querySelectorAll('[data-filter]');
    const resultCount = document.getElementById('resultCount');

    let category = 'all';

    function updateCards() {

        const query = searchBox.value.trim().toLowerCase();
        let shown = 0;

        cards.forEach(function (card) {

            const matchesQuery =
                card.textContent.toLowerCase().includes(query);

            const matchesCategory =
                category === 'all' ||
                card.dataset.category === category;

            const visible = matchesQuery && matchesCategory;

            card.classList.toggle('d-none', !visible);

            if (visible) {
                shown++;
            }

        });

        resultCount.textContent =
            `Showing ${shown} of ${cards.length} projects`;
    }

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            category = button.getAttribute('data-filter');
            updateCards();
        });
    });

    searchBox.addEventListener('input', updateCards);
    updateCards();

    // Dynamic project details modal

    // Dynamic project details modal
    const projectModal = document.getElementById('projectDetailsModal');

    projectModal.addEventListener('show.bs.modal', function (event) {

        const button = event.relatedTarget;

        const title = button.dataset.title;
        const description = button.dataset.description;
        const technologies = button.dataset.technologies;
        const duration = button.dataset.duration;

        document.getElementById('projectTitle').textContent =
            title;

        document.getElementById('projectDescription').textContent =
            description;

        document.getElementById('projectTechnologies').textContent =
            technologies;

        document.getElementById('projectDuration').textContent =
            duration;

    });

    // Contact form validation
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }

        // Simple email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // If validation passes, you can submit the form or perform other actions
        alert('Form submitted successfully!');
        contactForm.reset();
    });

    
    // Close the mobile navigation after selecting a section
    const navLinks = document.querySelectorAll("#navbarNav .nav-link");
    const navbarMenu = document.getElementById("navbarNav");
    
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navbarMenu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
            }
        });
    });

});






