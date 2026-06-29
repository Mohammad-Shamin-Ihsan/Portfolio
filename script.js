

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

        // Determine typing speed
        let typeSpeed = isDeleting ? 40 : 100; // Faster when deleting

        // Logic for pausing, stopping, and switching directions
        if (!isDeleting && charIndex === currentString.length) {
            
            // --- NEW LOGIC: Stop the loop if it's just a single string ---
            if (!isArray) {
                // Remove the blinking cursor for a cleaner finish (optional but recommended)
                element.nextElementSibling.style.display = 'none'; 
                return; // Exits the function entirely
            }

            typeSpeed = 2000; // Pause at the end of the word
            isDeleting = true;
            
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next word if it's an array
            if (isArray) {
                textIndex = (textIndex + 1) % textData.length;
            }
            typeSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }

    // Start the loop
    type();
}

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    // Type the name (passing false because it's a single string)
    typeWriter(nameElement, nameText, false);
    
    // Type the roles (passing true because it's an array of strings)
    // Adding a slight delay to the subtitle so they don't start perfectly in sync
    setTimeout(() => {
        typeWriter(roleElement, rolesArray, true);
    }, 1000); 
});



  function displayPageDetails() {
    const footer = document.getElementById('page-info');
    
    if (footer) {
      const pageUrl = window.location.href;
      const lastModified = new Date(document.lastModified).toLocaleDateString();
      
      // We use createElement to safely add content without deleting existing HTML
      const details = document.createElement('div');
      details.innerHTML = `
        <p><strong>Page URL:</strong> ${pageUrl}</p>
        <p><strong>Last Updated:</strong> ${lastModified}</p>
      `;
      footer.appendChild(details);
    }
  }

  // Run when the page content is ready
  window.addEventListener('DOMContentLoaded', displayPageDetails);



