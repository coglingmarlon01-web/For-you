const nameInput = document.getElementById('name-input');
const submitBtn = document.getElementById('submit-btn');
const letterElement = document.getElementById('letter');

// Add hearts to the page
for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 5}s`;
    document.body.appendChild(heart);
}

submitBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
        const letterText =  `My dearest ${name},\n\n
I just wanted to tell you how much you mean to me 😊. 
You are the love of my life, and I am so grateful to have you by my side 💕. 
You make every day brighter, and every moment with you is a gift. 
I cherish every laugh, every smile, and every kiss we share 😘. 
You are the reason I wake up with a smile on my face, and the reason I fall asleep with a heart full of joy. 
I love the way you make me feel, like I'm home, like I'm exactly where I'm meant to be. 
I love our adventures together, our quiet moments, and our crazy moments. 
I love everything about you, and I'm so lucky to have you in my life 😊.\n\n
Yours always, Marlon 💌`;
        typeLetter(letterText);
    }
});

function typeLetter(text) {
    let i = 0;
    letterElement.textContent = '';
    const intervalId = setInterval(() => {
        if (i < text.length) {
            letterElement.textContent += text[i];
            i++;
        } else {
            clearInterval(intervalId);
        }
    }, 50);
}