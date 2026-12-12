// --- Typing animation for the hero ---
const nameElement = document.getElementById('name-type');
const roleElement = document.getElementById('role-type');

const nameText = 'Mohammad Shamin Ihsan';
const rolesArray = ['AI/ML Engineer', 'Researcher', 'Full-Stack Developer'];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeWriter(element, textData, isArray = false) {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentString = isArray ? textData[textIndex] : textData;
        charIndex += isDeleting ? -1 : 1;
        element.textContent = currentString.substring(0, charIndex);

        let typeSpeed = isDeleting ? 40 : 90;

        if (!isDeleting && charIndex === currentString.length) {
            if (!isArray) {
                // Name finished: hide its cursor and stop
                element.nextElementSibling.style.display = 'none';
                return;
            }
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textData.length;
            typeSpeed = 400;
        }
        setTimeout(type, typeSpeed);
    }
    type();
}

if (nameElement && roleElement) {
    if (prefersReducedMotion) {
        // Show static text for users who prefer less motion
        nameElement.textContent = nameText;
        roleElement.textContent = rolesArray.join(' · ');
        document.querySelectorAll('.cursor').forEach((c) => (c.style.display = 'none'));
    } else {
        // The name is in the HTML (for SEO and no-JS visitors); clear it to animate
        nameElement.textContent = '';
        typeWriter(nameElement, nameText, false);
        setTimeout(() => typeWriter(roleElement, rolesArray, true), 1000);
    }
}
