// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('profileForm');
    const cardDisplayArea = document.getElementById('card-display-area');

    // Listen for the form submission event
    form.addEventListener('submit', (event) => {
        // Prevent the default form submission which reloads the page
        event.preventDefault();

        // 1. Get user input from the form fields
        const name = document.getElementById('name').value;
        const picLink = document.getElementById('picLink').value;
        const description = document.getElementById('description').value;

        // 2. Create the card element
        const card = document.createElement('div');
        card.classList.add('card'); // Add the 'card' class for styling

        // 3. Set the inner HTML of the card with the user's data
        card.innerHTML = `
            <img src="${picLink}" alt="Profile picture of ${name}">
            <h2>${name}</h2>
            <p>${description}</p>
        `;

        // 4. Add the new card to the display area
        cardDisplayArea.appendChild(card);

        // 5. Clear the form fields for the next entry
        form.reset();
    });
});
