/* --- 1. TYPEWRITER EFFECT --- */
const textArr = [
  "Software Engineering Student",
  "Problem Solver",
  "Full-Stack Developer",
];
let i = 0, j = 0, currentText = "", isDeleting = false;

function type() {
  const target = document.getElementById("typewriter");
  if (!target) return; 

  const fullText = textArr[i];
  currentText = isDeleting
    ? fullText.substring(0, j--)
    : fullText.substring(0, j++);
  
  // Using a span for the cursor to style it in CSS if you want
  target.innerHTML = ${currentText}<span class="cursor">|</span>;

  if (!isDeleting && j === fullText.length + 1) {
    isDeleting = true;
    setTimeout(type, 2000); // Pause at the end
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % textArr.length;
    setTimeout(type, 500); // Pause before starting new word
  } else {
    setTimeout(type, isDeleting ? 50 : 100);
  }
}

/* --- 2. SCROLL REVEAL ANIMATION --- */
// We consolidated your two observers into one efficient one
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-show');
      }
    });
  }, { threshold: 0.1 });

/* --- 3. INITIALIZE EVERYTHING --- */
document.addEventListener("DOMContentLoaded", () => {
  // Start typewriter
  type();

  // Setup scroll reveal for all sections
  document.querySelectorAll('section').forEach((section) => {
    section.classList.add('section-hidden');
    observer.observe(section);
  });
});

/* --- 4. UTILITIES --- */
function sendEmail() {
  window.location.href = "mailto:betelhem755@gmail.com?subject=Contact from Portfolio";
}