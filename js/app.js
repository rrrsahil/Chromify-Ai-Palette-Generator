// app.js - Initialization and dark mode logic

document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    // Check system preference or localStorage
    const savedTheme = localStorage.getItem('chromify-theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function(e) {
            addRippleEffect(this);
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', targetTheme);
            localStorage.setItem('chromify-theme', targetTheme);

            if (targetTheme === 'dark') {
                sunIcon.style.display = 'none';
                moonIcon.style.display = 'block';
            } else {
                sunIcon.style.display = 'block';
                moonIcon.style.display = 'none';
            }
        });
    }

    // Helper: Material Ripple Effect attached to buttons dynamically
    function addRippleEffect(button) {
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${button.clientWidth/2 - radius}px`;
        circle.style.top = `${button.clientHeight/2 - radius}px`;
        circle.classList.add('ripple-span');

        const existingRipple = button.querySelector('.ripple-span');
        if (existingRipple) {
            existingRipple.remove();
        }

        button.appendChild(circle);
    }

    // Attach ripple to all buttons with .ripple class
    document.querySelectorAll('.ripple').forEach(btn => {
        btn.addEventListener('mousedown', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const circle = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${x - radius}px`;
            circle.style.top = `${y - radius}px`;
            circle.classList.add('ripple-span');

            const existingRipple = this.querySelector('.ripple-span');
            if (existingRipple) {
                existingRipple.remove();
            }

            this.appendChild(circle);
        });
    });
});
