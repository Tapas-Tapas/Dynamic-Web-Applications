const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
themeToggle.addEventListener('change', function() {
    // Check if the toggle is checked
    if (this.checked) {
        // If it's checked, add the 'dark-theme' class to the body
        body.classList.add('dark-theme');
    } else {
        // If it's not checked, remove the 'dark-theme' class
        body.classList.remove('dark-theme');
    }
});
