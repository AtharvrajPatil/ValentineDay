const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const thankYouContainer = document.getElementById('thankYouContainer');

// Make the No button run away when hovered
noBtn.addEventListener('mouseenter', () => {
    const card = noBtn.closest('.card');
    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate random position within the card
    const maxX = cardRect.width - btnRect.width - 100;
    const maxY = cardRect.height - btnRect.height - 100;
    
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

// Reset position when mouse leaves
noBtn.addEventListener('mouseleave', () => {
    setTimeout(() => {
        noBtn.style.transform = 'translate(0, 0)';
    }, 500);
});

// Handle Yes button click
yesBtn.addEventListener('click', () => {
    // Add fade out animation
    questionContainer.style.animation = 'fadeOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        questionContainer.classList.add('hidden');
        thankYouContainer.classList.remove('hidden');
        
        // Create confetti effect
        createConfetti();
    }, 500);
});

// Optional: Make No button harder to click on mobile
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const card = noBtn.closest('.card');
    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    const maxX = cardRect.width - btnRect.width - 100;
    const maxY = cardRect.height - btnRect.height - 100;
    
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

function createConfetti() {
    const colors = ['#ff0000', '#ff69b4', '#ff1493', '#ff69b4', '#ffc0cb'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 3 + 2;
        const endX = (Math.random() - 0.5) * 200;
        
        confetti.animate([
            { transform: 'translateY(0px) translateX(0px) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) translateX(${endX}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Add fade out keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
`;
document.head.appendChild(style);
