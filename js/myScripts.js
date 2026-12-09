
// JavaScript for filtering and searching projects, modal handling, and form validation
document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.project-item');
    const searchBox = document.getElementById('projectSearch');
    const buttons = document.querySelectorAll('[data-filter]');
    const resultCount = document.getElementById('resultCount');

    // Initialize category to 'all' to show all projects by default
    let category = 'all';

    // Update card visibility based on search query and selected category
    function updateCards() {

        // Get the search query and convert it to lowercase for case-insensitive matching
        const query = searchBox.value.trim().toLowerCase();
        let shown = 0;

        // Loop through each card and determine if it should be visible
        cards.forEach(function (card) {

            // Check if the card matches the search query and selected category
            const matchesQuery =
                card.textContent.toLowerCase().includes(query);

            // Check if the card matches the selected category or if 'all' is selected
            const matchesCategory =
                category === 'all' ||
                card.dataset.category === category;

            // Determine if the card should be visible based on both conditions
            const visible = matchesQuery && matchesCategory;

            // Toggle the 'd-none' class to show or hide the card
            card.classList.toggle('d-none', !visible);

            // Increment the shown count if the card is visible
            if (visible) {
                shown++;
            }

        });

        // Update the result count text to reflect the number of visible projects
        resultCount.textContent =
            `Showing ${shown} of ${cards.length} projects`;
    }

    // Filter buttons
    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            category = button.getAttribute('data-filter');
            updateCards();
        });
    });

    // Search box
    searchBox.addEventListener('input', updateCards);
    updateCards();


    // Dynamic project details modal
    const projectModal = document.getElementById('projectDetailsModal');

    // Event listener for when the modal is about to be shown
    projectModal.addEventListener('show.bs.modal', function (event) {
        // Button that triggered the modal
        const button = event.relatedTarget;

        // Extract info from data-* attributes
        const title = button.dataset.title;
        const description = button.dataset.description;
        const technologies = button.dataset.technologies;
        const duration = button.dataset.duration;

        // Update the modal's content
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

    // Add event listener for form submission
    contactForm.addEventListener('submit', function (event) {
        // Prevent default form submission
        event.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation to check if fields are filled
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
        alert('Demo completed successfully. No message was sent. Thank you for your interest!');
        contactForm.reset();
    });


    // Close the mobile navigation after selecting a section
    const navLinks = document.querySelectorAll("#navbarNav .nav-link");
    const navbarMenu = document.getElementById("navbarNav");

    // Add event listener to each nav link
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navbarMenu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
            }
        });
    });

});


