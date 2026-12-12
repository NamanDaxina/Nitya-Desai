
// Automatically update the footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll('nav a').forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});
