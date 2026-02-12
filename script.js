const button = document.getElementById('valentineButton');
const response = document.getElementById('response');

// Button click
button.addEventListener('click', () => {
    response.classList.remove('hidden');
    response.style.animation = "fadeIn 2s forwards";
    button.style.display = 'none';
});

// Automatic floating hearts with random colors & sizes
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';

    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.fontSize = (15 + Math.random() * 35) + 'px';
    const colors = ['#ff2d95', '#ff69b4', '#ffb6c1', '#ff6f91', '#ff1493'];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create hearts every 250ms
setInterval(createHeart, 250);

// Fade in images and button after page load
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = 1;
        }, index * 500);
    });
});