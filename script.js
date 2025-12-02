const decisions = [
    "Quit your job and become a professional dog walker",
    "Learn to juggle flaming torches",
    "Start a podcast about conspiracy theories involving pigeons",
    "Eat dessert for breakfast (it's fine)",
    "Text your ex... just kidding, DON'T",
    "Buy that thing you don't need on Amazon",
    "Take a nap (you deserve it)",
    "Reorganize your entire closet by color",
    "Learn to yodel",
    "Start a TikTok dance channel",
    "Adopt 17 cats",
    "Move to a cabin in the woods with no WiFi",
    "Dye your hair a completely random color",
    "Learn to speak Klingon",
    "Start collecting vintage spoons",
    "Join a flash mob",
    "Write a strongly worded letter to a vegetable",
    "Take up competitive hot dog eating",
    "Become a street mime",
    "Start wearing a cape everywhere",
    "Learn the entire periodic table by heart",
    "Build a pillow fort and live in it",
    "Teach your pet to do taxes",
    "Start a band called 'The Semicolons'",
    "Pretend you're a time traveler for a day",
    "Master the art of balloon animals",
    "Create a signature dance move",
    "Speak only in movie quotes for 24 hours",
    "Start a garden (or at least buy a cactus)",
    "Learn to moonwalk",
    "Become a professional complainer",
    "Start writing your autobiography (you're fascinating!)",
    "Learn to whistle with your fingers",
    "Organize a synchronized swimming team",
    "Start calling everyone 'champ'",
    "Take up extreme ironing",
    "Become a professional food critic (of gas station snacks)",
    "Learn ancient hieroglyphics",
    "Start a revolution (a small one)",
    "Do absolutely nothing and feel great about it"
];

const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spinBtn');
const resultText = document.getElementById('resultText');
const spinCountEl = document.getElementById('spinCount');
const lastSpinEl = document.getElementById('lastSpin');

let spinCount = 0;
let currentRotation = 0;
let isSpinning = false;

const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
    '#F8B739', '#52B788', '#E76F51', '#2A9D8F'
];

function drawWheel() {
    const size = Math.min(canvas.parentElement.offsetWidth, canvas.parentElement.offsetHeight);
    canvas.width = size;
    canvas.height = size;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = (canvas.width / 2) - 10;
    const sliceAngle = (2 * Math.PI) / decisions.length;

    decisions.forEach((decision, i) => {
        const startAngle = i * sliceAngle;
        const endAngle = startAngle + sliceAngle;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px Arial';
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 3;
        
        ctx.fillText(i + 1, radius * 0.7, 5);
        
        ctx.restore();
    });
}

function spinWheel() {
    if (isSpinning) return;
    
    isSpinning = true;
    spinBtn.disabled = true;
    resultText.textContent = "Spinning...";
    
    const startTime = Date.now();
    const spinDuration = 4000;
    const extraSpins = 5 + Math.random() * 3;
    const randomDegree = Math.random() * 360;
    const totalRotation = (360 * extraSpins) + randomDegree;
    
    currentRotation += totalRotation;
    canvas.style.transform = `rotate(${currentRotation}deg)`;
    
    setTimeout(() => {
        const normalizedRotation = currentRotation % 360;
        const sliceAngle = 360 / decisions.length;
        const selectedIndex = Math.floor((360 - normalizedRotation + (sliceAngle / 2)) / sliceAngle) % decisions.length;
        
        resultText.textContent = decisions[selectedIndex];
        
        spinCount++;
        spinCountEl.textContent = spinCount;
        
        const timeElapsed = ((Date.now() - startTime) / 1000).toFixed(1);
        lastSpinEl.textContent = `${timeElapsed}s`;
        
        isSpinning = false;
        spinBtn.disabled = false;
    }, spinDuration);
}

spinBtn.addEventListener('click', spinWheel);

window.addEventListener('resize', drawWheel);
drawWheel();