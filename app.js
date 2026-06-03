const container = document.getElementById('password-container');
const button = document.getElementById('generate-btn');

function generateOTP() {
    container.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        const randomNumber = Math.floor(Math.random() * 10);
        const box = document.createElement('div');
        box.classList.add('password-box');
        box.textContent = randomNumber;
        container.appendChild(box);
    }
}

button.addEventListener('click', generateOTP);
window.addEventListener('DOMContentLoaded', generateOTP);