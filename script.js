window.addEventListener('click', (e) => {
    // Only spawn hearts if the modal isn't open to avoid cluttering the text
    if (modal.classList.contains('open')) return;

    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.innerHTML = ['❤️', '✨', '🌸', '💖'][Math.floor(Math.random() * 4)];
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1500);
});