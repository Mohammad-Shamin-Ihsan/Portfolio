

// --- Typing Animation Logic ---
const nameElement = document.getElementById('name-type');
const roleElement = document.getElementById('role-type');

const nameText = "Mohammad Shamin Ihsan";
const rolesArray = [
    "AI/ML Engineer", 
    "Researcher", 
    "Full-Stack Developer", 
    "AI/ML Engineer, Researcher & Full-Stack Developer"
];

// Reusable Typewriter Function
function typeWriter(element, textData, isArray = false) { 
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        // Determine the current string to type
        const currentString = isArray ? textData[textIndex] : textData;

        // Add or remove characters
        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        // Update the DOM
        element.textContent = currentString.substring(0, charIndex);

        let typeSpeed = isDeleting ? 40 : 100; 

        // Logic for pausing, stopping, and switching directions
        if (!isDeleting && charIndex === currentString.length) {
            
            if (!isArray) {
                
                element.nextElementSibling.style.display = 'none'; 
                return; 
            }

            typeSpeed = 2000; 
            isDeleting = true;
            
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            if (isArray) {
                textIndex = (textIndex + 1) % textData.length;
            }
            typeSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

document.addEventListener('DOMContentLoaded', () => {

    typeWriter(nameElement, nameText, false);

    setTimeout(() => {
        typeWriter(roleElement, rolesArray, true);
    }, 1000); 
});




const fortunes = ["Sages told the king that prince Siddhartha would become a Sanyasi, To avoid it, king kept him within the luxuries of the palace for years. When prince went out, he suddenly saw sick, old, dead and suffering people. He became a Sanyasi.Had prince gone out and seen suffering from childhood, he would have become used to it like we have. He wouldn't have become a Sanyasi. Telling the destiny and avoiding the destiny are a part of destiny.― Shunya",
    "The best way to predict the future is to create it. -Peter Drucker",
    "Life is what happens when you're busy making other plans. -John Lennon",
    "So many books, so little time.― Frank Zappa",
    "The journey of a thousand miles begins with a single step. -Lao Tzu",
    "Do what you can, with what you have, where you are. -Theodore Roosevelt",
    "Stay hungry. Stay foolish. -Steve Jobs",
    "Everything you can imagine is real. -Pablo Picasso",
    "It always seems impossible until it's done. -Nelson Mandela",
    "Happiness depends upon ourselves. -Aristotle",
  ];

const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];


document.getElementById("fortune-text").textContent = randomFortune;

const box = document.getElementById("fortune-box");

function setTheme(theme) {
    box.className = "fortune " + theme;
}

blue.onclick = () => setTheme("theme-blue");
green.onclick = () => setTheme("theme-green");
orange.onclick = () => setTheme("theme-orange");
purple.onclick = () => setTheme("theme-purple");

