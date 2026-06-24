// Sab animated elements select karo
const animatedElements = document.querySelectorAll(".animate");

// Observer options
const options = {
  threshold: 0.2 // 20% element visible ho to trigger
};

// Observer function
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");

      // Ek dafa animation ke baad observer hata do
      observer.unobserve(entry.target);
    }
  });
}, options);

// Har element ko observe karo
animatedElements.forEach(el => {
  observer.observe(el);
});

// About section Animation

// index.js

// --- 1. Paragraph Words ko Wrap Karne ka Function ---
function wrapWords(selector) {
    const element = document.querySelector(selector);
    if (!element) return;

    // Content ko text aur HTML (span tags) mein divide karein
    const content = element.innerHTML.trim();
    
    // Yahan hum pehle se maujood span tags ko preserve karna chahte hain,
    // isliye hum poora content le kar har word ko wrap karenge.
    
    let newHTML = content
        .split(/(\s+)/) // Space aur text dono ko alag-alag array items banayein
        .map(segment => {
            // Agar segment sirf space ya line break hai, toh usko wapas kar dein
            if (segment === '' || segment === '\n' || segment.match(/^\s+$/)) {
                return segment;
            }
            // Agar segment mein pehle se span hai, usko rehne dein
            if (segment.includes('<span')) {
                 return segment;
            }
            // Baaki words ko span mein wrap kar dein
            return `<span class="reveal-word">${segment}</span>`;
        })
        .join('');

    element.innerHTML = newHTML;
    // Main paragraph par class lagayein taake CSS styles apply hon
    element.classList.add('word-by-word-reveal');
}


// --- 2. Word-by-Word Reveal Animation Function ---
function animateWords(targetElement) {
    // Agar element pehle hi reveal ho chuka hai toh ruk jayein
    if (targetElement.dataset.revealed === 'true') {
        return;
    }

    const words = targetElement.querySelectorAll('.reveal-word');
    words.forEach((word, index) => {
        // Har word ko thoda delay dein taake woh ek ke baad ek dikhe
        setTimeout(() => {
            word.style.opacity = 1;
        }, index * 100); // 40ms ka delay har word ke beech mein
    });

    targetElement.dataset.revealed = 'true'; // Mark as revealed
}


// --- 3. Main Logic (Intersection Observer ke andar) ---

document.addEventListener('DOMContentLoaded', () => {
    // Step 1: About section ke words ko wrap karein
    wrapWords('.about-para');

    const aboutSection = document.getElementById('about-container');
    
    // Agar about section nahi mila toh ruk jayein
    if (!aboutSection) return;

    // Intersection Observer setup
    const options = {
        root: null,
        threshold: 0.5, // Jab about section ka 50% screen par ho, tab trigger ho
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Jab section visible ho, toh animation chalao
                animateWords(document.querySelector('.about-para'));
                
                // Animation chalane ke baad observe karna band kar dein
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // About section ko observe karein
    observer.observe(aboutSection);
    
    // ... (Aapka pichla scroll animation JS code yahan continue karega)
});