console.log("Welcome to Sanjay Deshmukh's Portfolio!");

document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log("Navigating to: " + this.textContent);
    });
});